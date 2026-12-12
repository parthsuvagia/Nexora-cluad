import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { EntryRowActions, KnowledgeBulkActions } from "@/components/admin/knowledge-client";
import { btn, EmptyState, Panel } from "@/components/admin/ui";
import { knowledgeCategories } from "@/content/starter-knowledge";
import { requireAdmin } from "@/lib/auth";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "AI Knowledge Base" };

export default async function KnowledgePage({ searchParams }: PageProps<"/admin/knowledge">) {
  const { db } = await requireAdmin();
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 100) : "";
  const category = typeof sp.category === "string" ? sp.category : "";

  let query = db.from("knowledge_entries").select("id, title, category, question, answer, enabled, updated_at, updated_by").order("updated_at", { ascending: false }).limit(500);
  if (q) {
    const term = q.replace(/[%,()*\\:"']/g, " ").trim();
    query = query.or(`title.ilike.%${term}%,question.ilike.%${term}%,answer.ilike.%${term}%`);
  }
  if (category) query = query.eq("category", category);
  const [{ data: entries }, { count: total }] = await Promise.all([query, db.from("knowledge_entries").select("id", { count: "exact", head: true })]);
  // An entry is indexed when it has a retrieval chunk; entries saved while indexing failed have none.
  const ids = (entries ?? []).map((e) => e.id);
  const { data: chunkRows, error: chunkErr } = ids.length ? await db.from("knowledge_chunks").select("entry_id").in("entry_id", ids) : { data: [], error: null };
  const indexed = new Set((chunkRows ?? []).map((r) => r.entry_id));

  return (
    <Panel>
      <div className="flex flex-col gap-4 border-b border-line p-4 lg:flex-row lg:items-center lg:justify-between">
        <form className="flex flex-1 flex-wrap gap-2" role="search">
          <div className="relative min-w-[220px] flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden />
            <input name="q" defaultValue={q} placeholder="Search knowledge" className="input py-2.5 pl-10" aria-label="Search knowledge" />
          </div>
          <select name="category" defaultValue={category} className="input w-auto py-2.5" aria-label="Category">
            <option value="">All categories</option>
            {[...knowledgeCategories, "Documents"].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <button className={btn.secondary}>Filter</button>
        </form>
        <div className="flex flex-wrap items-center gap-2">
          <KnowledgeBulkActions empty={!total} />
          <Link href="/admin/knowledge/new" className={btn.primary}>
            <Plus className="size-4" /> Add knowledge
          </Link>
        </div>
      </div>
      {chunkErr && (
        <p className="border-b border-line bg-red-50 px-4 py-2 text-sm text-red-700">
          Could not check indexing status: {chunkErr.message}. Run the latest Supabase migration (see deployment guide).
        </p>
      )}
      {entries?.length ? (
        <ul className="divide-y divide-line">
          {entries.map((e) => (
            <li key={e.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
              <Link href={`/admin/knowledge/${e.id}`} className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-sky-light px-2 py-0.5 text-[11px] font-semibold text-accent">{e.category}</span>
                  <span className={`font-semibold ${e.enabled ? "text-ink" : "text-slate-400 line-through"}`}>{e.title}</span>
                  {!chunkErr && !indexed.has(e.id) && <span className="rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-700">Not indexed</span>}
                </div>
                <p className="mt-1 line-clamp-2 text-sm text-muted">{e.answer}</p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Updated {formatDate(e.updated_at, true)} {e.updated_by && `by ${e.updated_by}`}
                </p>
              </Link>
              <EntryRowActions id={e.id} enabled={e.enabled} needsIndex={!chunkErr && !indexed.has(e.id)} />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title={q || category ? "No matching knowledge" : "Your knowledge base is empty"}
          text={q || category ? "Try a different search." : "Import starter knowledge generated from your website content, then add pricing, policies and other approved information."}
        />
      )}
    </Panel>
  );
}
