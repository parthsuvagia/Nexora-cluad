"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { runAssistant } from "@/lib/ai/assistant";
import { docKind, extractText, MAX_DOC_BYTES } from "@/lib/ai/extract";
import { getEmbeddingConfig } from "@/lib/ai/config";
import { indexDocument, indexEntry, logHistory } from "@/lib/ai/knowledge";
import { embedTexts, toPgVector } from "@/lib/ai/providers";
import type { ChatTurn } from "@/lib/ai/providers";
import { requireAdmin } from "@/lib/auth";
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

export async function saveEntry(id: string | null, _: ActionResult | undefined, formData: FormData): Promise<ActionResult & { id?: string }> {
  const { db, admin } = await requireAdmin();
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
    ? await db.from("knowledge_entries").update(values).eq("id", id).select().single()
    : await db.from("knowledge_entries").insert({ ...values, created_by: admin.email }).select().single();
  if (error) return { error: error.message };

  try {
    await indexEntry(db, data);
  } catch (err) {
    console.error("[knowledge] indexing failed", err);
    return { error: `Saved, but indexing failed: ${(err as Error).message}`, id: data.id };
  }
  await logHistory(db, { entry_id: data.id, action: id ? "updated" : "created", title: data.title, snapshot: values, actor_email: admin.email });
  refresh();
  return { ok: true, message: id ? "Knowledge updated. The chatbot will use it immediately." : "Knowledge added. The chatbot will use it immediately.", id: data.id };
}

export async function toggleEntry(id: string, enabled: boolean) {
  const { db, admin } = await requireAdmin();
  const { data } = await db.from("knowledge_entries").update({ enabled, updated_by: admin.email }).eq("id", id).select("title").single();
  await logHistory(db, { entry_id: id, action: enabled ? "enabled" : "disabled", title: data?.title, actor_email: admin.email });
  refresh();
}

export async function deleteEntry(id: string) {
  const { db, admin } = await requireAdmin();
  const { data } = await db.from("knowledge_entries").select("*").eq("id", id).single();
  await db.from("knowledge_entries").delete().eq("id", id);
  await logHistory(db, { entry_id: id, action: "deleted", title: data?.title, snapshot: data, actor_email: admin.email });
  refresh();
}

export async function uploadDocument(_: ActionResult | undefined, formData: FormData): Promise<ActionResult> {
  const { db, admin } = await requireAdmin();
  const file = formData.get("file");
  const category = String(formData.get("category") || "Documents").slice(0, 80);
  if (!(file instanceof File) || file.size === 0) return { error: "Choose a PDF, TXT or DOCX file." };
  const kind = docKind(file);
  if (!kind) return { error: "Only PDF, TXT and DOCX files are supported." };
  if (file.size > MAX_DOC_BYTES) return { error: "File is larger than 4 MB. Split it into smaller documents." };

  const buffer = Buffer.from(await file.arrayBuffer());
  const safeName = file.name.replace(/[^\w.\- ]+/g, "_").slice(0, 120);
  const path = `${new Date().toISOString().slice(0, 7)}/${randomUUID()}-${safeName}`;

  const { error: upErr } = await db.storage.from(env.storageBucket).upload(path, buffer, { contentType: file.type || "application/octet-stream", upsert: false });
  if (upErr) return { error: `Upload failed: ${upErr.message}` };

  const { data: doc, error } = await db
    .from("knowledge_documents")
    .insert({ filename: safeName, storage_path: path, mime_type: file.type, size_bytes: file.size, category, uploaded_by: admin.email })
    .select()
    .single();
  if (error) return { error: error.message };

  try {
    const text = await extractText(buffer, kind);
    const count = await indexDocument(db, doc.id, safeName, text);
    await db.from("knowledge_documents").update({ status: "ready", chunk_count: count, error: null }).eq("id", doc.id);
    await logHistory(db, { document_id: doc.id, action: "document uploaded", title: safeName, snapshot: { chunks: count, category }, actor_email: admin.email });
    refresh();
    return { ok: true, message: `“${safeName}” processed into ${count} knowledge chunk${count === 1 ? "" : "s"}.` };
  } catch (err) {
    const message = (err as Error).message;
    await db.from("knowledge_documents").update({ status: "failed", error: message.slice(0, 500) }).eq("id", doc.id);
    refresh();
    return { error: `Could not process the document: ${message}` };
  }
}

export async function toggleDocument(id: string, enabled: boolean) {
  const { db, admin } = await requireAdmin();
  const { data } = await db.from("knowledge_documents").update({ enabled }).eq("id", id).select("filename").single();
  await logHistory(db, { document_id: id, action: enabled ? "document enabled" : "document disabled", title: data?.filename, actor_email: admin.email });
  refresh();
}

export async function deleteDocument(id: string) {
  const { db, admin } = await requireAdmin();
  const { data } = await db.from("knowledge_documents").select("*").eq("id", id).single();
  if (data) await db.storage.from(env.storageBucket).remove([data.storage_path]);
  await db.from("knowledge_documents").delete().eq("id", id);
  await logHistory(db, { document_id: id, action: "document deleted", title: data?.filename, actor_email: admin.email });
  refresh();
}

export async function importStarterKnowledge(): Promise<ActionResult> {
  const { db, admin } = await requireAdmin();
  const settings = await getSiteSettings();
  const { data: existing } = await db.from("knowledge_entries").select("title");
  const have = new Set((existing ?? []).map((e) => e.title));
  const toAdd = starterKnowledge(settings).filter((e) => !have.has(e.title));
  if (!toAdd.length) return { ok: true, message: "Starter knowledge is already imported." };

  const { data, error } = await db
    .from("knowledge_entries")
    .insert(toAdd.map((e) => ({ ...e, created_by: admin.email, updated_by: admin.email })))
    .select();
  if (error) return { error: error.message };
  try {
    for (const entry of data) await indexEntry(db, entry);
  } catch (err) {
    return { error: `Entries were added but indexing failed: ${(err as Error).message}` };
  }
  await logHistory(db, { action: "starter knowledge imported", title: `${data.length} entries`, actor_email: admin.email });
  refresh();
  return { ok: true, message: `Imported ${data.length} approved knowledge entries from your website content.` };
}

export async function reindexAll(): Promise<ActionResult> {
  const { db, admin } = await requireAdmin();
  const { data: entries } = await db.from("knowledge_entries").select("id, title, category, question, answer");
  const { data: docChunks } = await db.from("knowledge_chunks").select("id, content").not("document_id", "is", null);
  try {
    for (const e of entries ?? []) await indexEntry(db, e);
    if (docChunks?.length && getEmbeddingConfig().configured) {
      const vectors = await embedTexts(docChunks.map((c) => c.content));
      for (let i = 0; i < docChunks.length; i++) {
        const { error } = await db.from("knowledge_chunks").update({ embedding: toPgVector(vectors[i]) }).eq("id", docChunks[i].id);
        if (error) throw error;
      }
    }
  } catch (err) {
    return { error: `Re-indexing failed: ${(err as Error).message}` };
  }
  const total = (entries?.length ?? 0) + (docChunks?.length ?? 0);
  await logHistory(db, { action: "re-indexed", title: `${entries?.length ?? 0} entries, ${docChunks?.length ?? 0} document chunks`, actor_email: admin.email });
  refresh();
  return { ok: true, message: `Re-indexed ${total} knowledge items.` };
}

export async function testAssistant(message: string, history: ChatTurn[]) {
  const { db } = await requireAdmin();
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
