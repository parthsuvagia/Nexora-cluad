"use server";

import { randomUUID } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";
import { unstable_rethrow } from "next/navigation";
import { z } from "zod";
import { runAssistant } from "@/lib/ai/assistant";
import { ALLOWED_DOC_TYPES, docKind, extractText, MAX_DOC_BYTES } from "@/lib/ai/extract";
import { getEmbeddingConfig } from "@/lib/ai/config";
import { explainDbError, indexDocument, indexEntry, logHistory } from "@/lib/ai/knowledge";
import { embedTexts, toPgVector } from "@/lib/ai/providers";
import type { ChatTurn } from "@/lib/ai/providers";
import { requireAdmin } from "@/lib/auth";
import { getAdminWriteClient } from "@/lib/supabase/admin";
import { env } from "@/lib/env";
import { getSiteSettings } from "@/lib/settings";
import { starterKnowledge } from "@/content/starter-knowledge";
import type { ActionResult } from "@/app/admin/actions";

const entrySchema = z.object({
  title: z.string().trim().min(2, "Title is required").max(200),
  category: z.string().trim().min(1).max(80),
  question: z.string().trim().max(500).optional(),
  answer: z.string().trim().min(5, "Answer is required").max(8000),
  enabled: z.boolean(),
});

function refresh() {
  revalidatePath("/admin/knowledge", "layout");
  revalidatePath("/admin");
}

/**
 * Verify the signed-in admin (cookie session + admin_users row), then hand back a
 * service-role client for the privileged knowledge writes. The service key never
 * leaves the server: this file is a server action module.
 */
async function adminWriter() {
  const { admin } = await requireAdmin();
  return { admin, svc: getAdminWriteClient() };
}

function fail(prefix: string, err: unknown) {
  const message = explainDbError(err);
  console.error(`[knowledge] ${prefix}`, err);
  return `${prefix}: ${message}`;
}

export async function saveEntry(id: string | null, _: ActionResult | undefined, formData: FormData): Promise<ActionResult & { id?: string }> {
  let ctx;
  try {
    ctx = await adminWriter();
  } catch (err) {
    unstable_rethrow(err);
    return { error: (err as Error).message };
  }
  const { svc, admin } = ctx;
  const parsed = entrySchema.safeParse({
    title: formData.get("title"),
    category: formData.get("category"),
    question: (formData.get("question") as string) || undefined,
    answer: formData.get("answer"),
    enabled: formData.get("enabled") === "on",
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const values = { ...parsed.data, question: parsed.data.question || null, updated_by: admin.email };

  const { data, error } = id
    ? await svc.from("knowledge_entries").update(values).eq("id", id).select().single()
    : await svc.from("knowledge_entries").insert({ ...values, created_by: admin.email }).select().single();
  if (error) return { error: explainDbError(error) };

  try {
    await indexEntry(svc, data);
  } catch (err) {
    refresh();
    return { error: `${fail("Saved, but indexing failed", err)} Use “Reindex” on this entry after fixing it.`, id: data.id };
  }
  await logHistory(svc, { entry_id: data.id, action: id ? "updated" : "created", title: data.title, snapshot: values, actor_email: admin.email });
  refresh();
  return { ok: true, message: id ? "Knowledge updated and indexed. The chatbot will use it immediately." : "Knowledge added and indexed. The chatbot will use it immediately.", id: data.id };
}

export async function toggleEntry(id: string, enabled: boolean) {
  const { svc, admin } = await adminWriter();
  const { data } = await svc.from("knowledge_entries").update({ enabled, updated_by: admin.email }).eq("id", id).select("title").single();
  await logHistory(svc, { entry_id: id, action: enabled ? "enabled" : "disabled", title: data?.title, actor_email: admin.email });
  refresh();
}

export async function deleteEntry(id: string) {
  const { svc, admin } = await adminWriter();
  const { data } = await svc.from("knowledge_entries").select("*").eq("id", id).single();
  await svc.from("knowledge_entries").delete().eq("id", id);
  await logHistory(svc, { entry_id: id, action: "deleted", title: data?.title, snapshot: data, actor_email: admin.email });
  refresh();
}

/** Rebuild the chunk of one existing entry (no new entry is created). */
export async function reindexEntry(id: string): Promise<ActionResult> {
  const { svc, admin } = await adminWriter();
  const { data: entry, error } = await svc.from("knowledge_entries").select("id, title, category, question, answer").eq("id", id).maybeSingle();
  if (error) return { error: explainDbError(error) };
  if (!entry) return { error: "This knowledge entry no longer exists." };
  try {
    await indexEntry(svc, entry);
  } catch (err) {
    return { error: fail("Reindex failed", err) };
  }
  await logHistory(svc, { entry_id: id, action: "re-indexed", title: entry.title, actor_email: admin.email });
  refresh();
  return { ok: true, message: `“${entry.title}” indexed.` };
}

/** Extract, chunk and index a document that is already stored. Updates its status either way. */
async function processStoredDocument(svc: SupabaseClient, doc: { id: string; filename: string; storage_path: string; mime_type: string | null }, buffer?: Buffer) {
  const kind = kindFromName(doc.filename, doc.mime_type);
  if (!kind) throw new Error("Only PDF, TXT and DOCX files are supported.");
  await svc.from("knowledge_documents").update({ status: "processing", error: null }).eq("id", doc.id);
  try {
    let bytes = buffer;
    if (!bytes) {
      const { data: blob, error: dlErr } = await svc.storage.from(env.storageBucket).download(doc.storage_path);
      if (dlErr || !blob) throw new Error(`The stored file could not be read (${dlErr?.message ?? "not found"}). Delete this document and upload it again.`);
      bytes = Buffer.from(await blob.arrayBuffer());
    }
    const text = await extractText(bytes, kind);
    // replace_knowledge_chunks() marks the document ready in the same transaction.
    return await indexDocument(svc, doc.id, doc.filename, text);
  } catch (err) {
    const message = explainDbError(err);
    await svc.from("knowledge_documents").update({ status: "failed", chunk_count: 0, error: message.slice(0, 500) }).eq("id", doc.id);
    throw new Error(message);
  }
}

function kindFromName(filename: string, mime: string | null): "pdf" | "txt" | "docx" | null {
  const byType = mime ? ALLOWED_DOC_TYPES[mime] : undefined;
  if (byType) return byType as "pdf" | "txt" | "docx";
  const ext = filename.toLowerCase().split(".").pop();
  return ext === "pdf" || ext === "txt" || ext === "docx" ? ext : null;
}

export async function uploadDocument(_: ActionResult | undefined, formData: FormData): Promise<ActionResult> {
  let ctx;
  try {
    ctx = await adminWriter();
  } catch (err) {
    unstable_rethrow(err);
    return { error: (err as Error).message };
  }
  const { svc, admin } = ctx;
  const file = formData.get("file");
  const category = String(formData.get("category") || "Documents").slice(0, 80);
  if (!(file instanceof File) || file.size === 0) return { error: "Choose a PDF, TXT or DOCX file." };
  const kind = docKind(file);
  if (!kind) return { error: "Only PDF, TXT and DOCX files are supported." };
  if (file.size > MAX_DOC_BYTES) return { error: "File is larger than 4 MB. Split it into smaller documents." };

  const buffer = Buffer.from(await file.arrayBuffer());
  const safeName = file.name.replace(/[^\w.\- ]+/g, "_").slice(0, 120);

  // Same file uploaded again (same name and size): reuse the existing record instead of creating a duplicate.
  const { data: existing } = await svc
    .from("knowledge_documents")
    .select("id, filename, storage_path, mime_type, status")
    .eq("filename", safeName)
    .eq("size_bytes", file.size)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  let doc: { id: string; filename: string; storage_path: string; mime_type: string | null };
  let reused = false;
  if (existing) {
    reused = true;
    const { error: upErr } = await svc.storage.from(env.storageBucket).upload(existing.storage_path, buffer, { contentType: file.type || "application/octet-stream", upsert: true });
    if (upErr) return { error: `Upload failed: ${upErr.message}` };
    await svc.from("knowledge_documents").update({ category, mime_type: file.type || existing.mime_type }).eq("id", existing.id);
    doc = existing;
  } else {
    const path = `${new Date().toISOString().slice(0, 7)}/${randomUUID()}-${safeName}`;
    const { error: upErr } = await svc.storage.from(env.storageBucket).upload(path, buffer, { contentType: file.type || "application/octet-stream", upsert: false });
    if (upErr) return { error: `Upload failed: ${upErr.message}` };
    const { data, error } = await svc
      .from("knowledge_documents")
      .insert({ filename: safeName, storage_path: path, mime_type: file.type, size_bytes: file.size, category, uploaded_by: admin.email })
      .select("id, filename, storage_path, mime_type")
      .single();
    if (error) {
      await svc.storage.from(env.storageBucket).remove([path]);
      return { error: explainDbError(error) };
    }
    doc = data;
  }

  try {
    const count = await processStoredDocument(svc, doc, buffer);
    await logHistory(svc, { document_id: doc.id, action: reused ? "document re-uploaded" : "document uploaded", title: safeName, snapshot: { chunks: count, category }, actor_email: admin.email });
    refresh();
    return { ok: true, message: `${reused ? "This file was already uploaded, so it was re-processed instead of duplicated. " : ""}“${safeName}” processed into ${count} knowledge chunk${count === 1 ? "" : "s"}.` };
  } catch (err) {
    refresh();
    return { error: `Could not process the document: ${(err as Error).message}` };
  }
}

/** Re-process a stored document from Supabase Storage (no re-upload, no duplicate record). */
export async function reindexDocument(id: string): Promise<ActionResult> {
  const { svc, admin } = await adminWriter();
  const { data: doc, error } = await svc.from("knowledge_documents").select("id, filename, storage_path, mime_type").eq("id", id).maybeSingle();
  if (error) return { error: explainDbError(error) };
  if (!doc) return { error: "This document no longer exists." };
  try {
    const count = await processStoredDocument(svc, doc);
    await logHistory(svc, { document_id: id, action: "document re-indexed", title: doc.filename, snapshot: { chunks: count }, actor_email: admin.email });
    refresh();
    return { ok: true, message: `“${doc.filename}” processed into ${count} chunk${count === 1 ? "" : "s"}.` };
  } catch (err) {
    refresh();
    return { error: `Reindex failed: ${(err as Error).message}` };
  }
}

/** Retry everything that failed: entries without a chunk, and documents that are failed or stuck processing. */
export async function reindexFailed(): Promise<ActionResult> {
  const { svc, admin } = await adminWriter();
  const [{ data: entries, error: e1 }, { data: indexed, error: e2 }, { data: docs, error: e3 }] = await Promise.all([
    svc.from("knowledge_entries").select("id, title, category, question, answer"),
    svc.from("knowledge_chunks").select("entry_id").not("entry_id", "is", null),
    svc.from("knowledge_documents").select("id, filename, storage_path, mime_type, status, chunk_count").or("status.neq.ready,chunk_count.eq.0"),
  ]);
  const firstErr = e1 || e2 || e3;
  if (firstErr) return { error: explainDbError(firstErr) };

  const have = new Set((indexed ?? []).map((r) => r.entry_id));
  const missing = (entries ?? []).filter((e) => !have.has(e.id));
  let okEntries = 0;
  let okDocs = 0;
  const failures: string[] = [];
  for (const e of missing) {
    try {
      await indexEntry(svc, e);
      okEntries++;
    } catch (err) {
      failures.push(`${e.title}: ${explainDbError(err)}`);
      if ((err as Error).message.includes("migration")) break; // same root cause for every item
    }
  }
  for (const d of docs ?? []) {
    try {
      await processStoredDocument(svc, d);
      okDocs++;
    } catch (err) {
      failures.push(`${d.filename}: ${(err as Error).message}`);
    }
  }
  await logHistory(svc, { action: "retried failed indexing", title: `${okEntries} entries, ${okDocs} documents fixed, ${failures.length} still failing`, actor_email: admin.email });
  refresh();
  if (!missing.length && !docs?.length) return { ok: true, message: "Nothing to retry: every entry and document is indexed." };
  const summary = `Indexed ${okEntries} of ${missing.length} entries and ${okDocs} of ${docs?.length ?? 0} documents.`;
  return failures.length ? { error: `${summary} Still failing: ${failures.slice(0, 3).join(" | ")}` } : { ok: true, message: summary };
}

export async function toggleDocument(id: string, enabled: boolean) {
  const { svc, admin } = await adminWriter();
  const { data } = await svc.from("knowledge_documents").update({ enabled }).eq("id", id).select("filename").single();
  await logHistory(svc, { document_id: id, action: enabled ? "document enabled" : "document disabled", title: data?.filename, actor_email: admin.email });
  refresh();
}

export async function deleteDocument(id: string) {
  const { svc, admin } = await adminWriter();
  const { data } = await svc.from("knowledge_documents").select("*").eq("id", id).single();
  if (data) await svc.storage.from(env.storageBucket).remove([data.storage_path]);
  await svc.from("knowledge_documents").delete().eq("id", id);
  await logHistory(svc, { document_id: id, action: "document deleted", title: data?.filename, actor_email: admin.email });
  refresh();
}

export async function importStarterKnowledge(): Promise<ActionResult> {
  const { svc, admin } = await adminWriter();
  const settings = await getSiteSettings();
  const { data: existing } = await svc.from("knowledge_entries").select("title");
  const have = new Set((existing ?? []).map((e) => e.title));
  const toAdd = starterKnowledge(settings).filter((e) => !have.has(e.title));
  if (!toAdd.length) return { ok: true, message: "Starter knowledge is already imported." };

  const { data, error } = await svc
    .from("knowledge_entries")
    .insert(toAdd.map((e) => ({ ...e, created_by: admin.email, updated_by: admin.email })))
    .select();
  if (error) return { error: explainDbError(error) };
  try {
    for (const entry of data) await indexEntry(svc, entry);
  } catch (err) {
    refresh();
    return { error: `${fail("Entries were added but indexing failed", err)} Use “Retry failed indexing” after fixing it.` };
  }
  await logHistory(svc, { action: "starter knowledge imported", title: `${data.length} entries`, actor_email: admin.email });
  refresh();
  return { ok: true, message: `Imported ${data.length} approved knowledge entries from your website content.` };
}

export async function reindexAll(): Promise<ActionResult> {
  const { svc, admin } = await adminWriter();
  const { data: entries } = await svc.from("knowledge_entries").select("id, title, category, question, answer");
  const { data: docChunks } = await svc.from("knowledge_chunks").select("id, content").not("document_id", "is", null);
  try {
    for (const e of entries ?? []) await indexEntry(svc, e);
    if (docChunks?.length && getEmbeddingConfig().configured) {
      const vectors = await embedTexts(docChunks.map((c) => c.content));
      for (let i = 0; i < docChunks.length; i++) {
        const { error } = await svc.from("knowledge_chunks").update({ embedding: toPgVector(vectors[i]) }).eq("id", docChunks[i].id);
        if (error) throw error;
      }
    }
  } catch (err) {
    return { error: fail("Re-indexing failed", err) };
  }
  const total = (entries?.length ?? 0) + (docChunks?.length ?? 0);
  await logHistory(svc, { action: "re-indexed", title: `${entries?.length ?? 0} entries, ${docChunks?.length ?? 0} document chunks`, actor_email: admin.email });
  refresh();
  return { ok: true, message: `Re-indexed ${total} knowledge items.` };
}

export async function testAssistant(message: string, history: ChatTurn[]) {
  await requireAdmin();
  const db = getAdminWriteClient(); // same client and retrieval path as the public chatbot
  const msg = message.trim().slice(0, 2000);
  if (!msg) return { error: "Type a question." };
  try {
    const settings = await getSiteSettings();
    const result = await runAssistant(db, settings, history.slice(-10), msg);
    return { ok: true, ...result };
  } catch (err) {
    return { error: (err as Error).message };
  }
}
