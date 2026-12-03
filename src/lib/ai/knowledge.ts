import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getEmbeddingConfig } from "@/lib/ai/config";
import { embedTexts, toPgVector } from "@/lib/ai/providers";

export type RetrievedChunk = {
  id: string;
  entry_id: string | null;
  document_id: string | null;
  title: string;
  category: string;
  content: string;
  score: number;
  via: "semantic" | "keyword";
};

/** Split long text into overlapping chunks on paragraph/sentence boundaries. */
export function chunkText(text: string, size = 1200, overlap = 180): string[] {
  const clean = text.replace(/\r/g, "").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
  if (!clean) return [];
  if (clean.length <= size) return [clean];
  const parts = clean.split(/\n\n|(?<=[.!?])\s+/);
  const chunks: string[] = [];
  let current = "";
  for (const part of parts) {
    if ((current + " " + part).length > size && current) {
      chunks.push(current.trim());
      current = current.slice(-overlap) + " " + part;
    } else {
      current = current ? `${current} ${part}` : part;
    }
    while (current.length > size * 1.5) {
      chunks.push(current.slice(0, size).trim());
      current = current.slice(size - overlap);
    }
  }
  if (current.trim()) chunks.push(current.trim());
  return chunks;
}

export function entryToText(e: { title: string; category: string; question?: string | null; answer: string }) {
  return [`Topic: ${e.title}`, `Category: ${e.category}`, e.question ? `Question: ${e.question}` : "", `Answer: ${e.answer}`].filter(Boolean).join("\n");
}

async function maybeEmbed(texts: string[]): Promise<(string | null)[]> {
  if (!getEmbeddingConfig().configured) return texts.map(() => null);
  const vectors = await embedTexts(texts);
  return vectors.map(toPgVector);
}

/** (Re)build the retrieval chunk for a knowledge entry. */
export async function indexEntry(db: SupabaseClient, entry: { id: string; title: string; category: string; question?: string | null; answer: string }) {
  const content = entryToText(entry);
  const [embedding] = await maybeEmbed([content]);
  await db.from("knowledge_chunks").delete().eq("entry_id", entry.id);
  const { error } = await db.from("knowledge_chunks").insert({ entry_id: entry.id, chunk_index: 0, content, embedding });
  if (error) throw error;
}

/** Chunk, embed and store the text of an uploaded document. */
export async function indexDocument(db: SupabaseClient, documentId: string, filename: string, text: string) {
  const chunks = chunkText(text).map((c) => `Source document: ${filename}\n${c}`);
  if (!chunks.length) throw new Error("No readable text was found in this document.");
  const embeddings = await maybeEmbed(chunks);
  await db.from("knowledge_chunks").delete().eq("document_id", documentId);
  const rows = chunks.map((content, i) => ({ document_id: documentId, chunk_index: i, content, embedding: embeddings[i] }));
  for (let i = 0; i < rows.length; i += 200) {
    const { error } = await db.from("knowledge_chunks").insert(rows.slice(i, i + 200));
    if (error) throw error;
  }
  return chunks.length;
}

const STOP = new Set("a an and are as at be but by can do does for from have how i in is it me my of on or our please should so that the their them there this to us we what when where which who why will with would you your hi hello hey tell about need want".split(" "));

export function keywordQuery(q: string) {
  const words = Array.from(new Set(q.toLowerCase().replace(/[^a-z0-9\s-]/g, " ").split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w))));
  return words.slice(0, 12).join(" or ");
}

/** Hybrid retrieval: semantic (pgvector) + keyword (Postgres full-text), de-duplicated. */
export async function retrieveKnowledge(db: SupabaseClient, query: string, limit = 6): Promise<RetrievedChunk[]> {
  const results = new Map<string, RetrievedChunk>();

  if (getEmbeddingConfig().configured) {
    try {
      const [vec] = await embedTexts([query]);
      const { data, error } = await db.rpc("match_knowledge", { query_embedding: toPgVector(vec), match_count: limit, min_similarity: 0.25 });
      if (error) throw error;
      for (const r of data ?? []) results.set(r.id, { ...r, score: r.similarity, via: "semantic" });
    } catch (err) {
      console.error("[rag] semantic search failed, falling back to keyword search", err);
    }
  }

  const kq = keywordQuery(query);
  if (kq) {
    const { data, error } = await db.rpc("search_knowledge_text", { query_text: kq, match_count: limit });
    if (error) console.error("[rag] keyword search failed", error);
    for (const r of data ?? []) {
      if (!results.has(r.id)) results.set(r.id, { ...r, score: Math.min(0.99, r.rank), via: "keyword" });
    }
  }

  return Array.from(results.values())
    .sort((a, b) => (a.via === b.via ? b.score - a.score : a.via === "semantic" ? -1 : 1))
    .slice(0, limit);
}

export async function logHistory(
  db: SupabaseClient,
  row: { entry_id?: string | null; document_id?: string | null; action: string; title?: string | null; snapshot?: unknown; actor_email?: string | null },
) {
  const { error } = await db.from("knowledge_history").insert(row);
  if (error) console.error("[knowledge] failed to log history", error);
}
