"use client";

import { Loader2, Power, RefreshCw, RotateCcw, Sparkles, Trash2, Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import { useActionState, useState, useTransition } from "react";
import { deleteDocument, deleteEntry, importStarterKnowledge, reindexAll, reindexDocument, reindexEntry, reindexFailed, saveEntry, toggleDocument, toggleEntry, uploadDocument } from "@/app/admin/knowledge-actions";
import { btn } from "@/components/admin/ui";
import { knowledgeCategories } from "@/content/starter-knowledge";
import { cn } from "@/lib/utils";

export function EntryForm({ entry }: { entry?: { id: string; title: string; category: string; question: string | null; answer: string; enabled: boolean } }) {
  const router = useRouter();
  const [state, action, pending] = useActionState(async (prev: Awaited<ReturnType<typeof saveEntry>> | undefined, fd: FormData) => {
    const res = await saveEntry(entry?.id ?? null, prev, fd);
    if (res.ok && !entry && res.id) router.push(`/admin/knowledge/${res.id}?created=1`);
    return res;
  }, undefined);
  const categories = Array.from(new Set([...knowledgeCategories, ...(entry ? [entry.category] : [])]));

  return (
    <form action={action} className="space-y-5 p-6">
      <div className="grid gap-5 sm:grid-cols-[1fr_240px]">
        <div>
          <label htmlFor="title" className="label">Title</label>
          <input id="title" name="title" required defaultValue={entry?.title} className="input" placeholder="e.g. Website maintenance plans" />
        </div>
        <div>
          <label htmlFor="category" className="label">Category</label>
          <select id="category" name="category" defaultValue={entry?.category ?? "General"} className="input">
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="question" className="label">Question <span className="font-normal text-muted">(how visitors might ask it, optional)</span></label>
        <input id="question" name="question" defaultValue={entry?.question ?? ""} className="input" placeholder="e.g. Do you offer website maintenance?" />
      </div>
      <div>
        <label htmlFor="answer" className="label">Approved answer / information</label>
        <textarea id="answer" name="answer" required rows={9} defaultValue={entry?.answer} className="input resize-y" placeholder="Write the approved answer. Only include information you are happy for the chatbot to share (e.g. confirmed pricing, policies, timelines)." />
      </div>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <input type="checkbox" name="enabled" defaultChecked={entry?.enabled ?? true} className="size-4 accent-sky-500" /> Enabled (the chatbot can use this knowledge)
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <button disabled={pending} className={btn.primary}>
          {pending && <Loader2 className="size-4 animate-spin" />} {entry ? "Save changes" : "Add knowledge"}
        </button>
        {state?.message && <p className="text-sm text-emerald-600">{state.message}</p>}
        {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
      </div>
    </form>
  );
}

function ReindexButton({ run }: { run: () => Promise<{ ok?: boolean; error?: string; message?: string }> }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  return (
    <span className="flex items-center gap-1.5">
      {msg && <span className={cn("max-w-[260px] text-xs", msg.ok ? "text-emerald-600" : "text-red-600")}>{msg.text}</span>}
      <button
        disabled={pending}
        onClick={() =>
          start(async () => {
            const r = await run();
            setMsg({ ok: !r.error, text: r.error || r.message || "Done" });
            router.refresh();
          })
        }
        className={cn(btn.small, "text-accent")}
        title="Rebuild the search index for this item"
      >
        {pending ? <Loader2 className="size-3.5 animate-spin" /> : <RotateCcw className="size-3.5" />} Reindex
      </button>
    </span>
  );
}

export function EntryRowActions({ id, enabled, needsIndex = false }: { id: string; enabled: boolean; needsIndex?: boolean }) {
  const [pending, start] = useTransition();
  return (
    <div className="flex items-center gap-1.5">
      {needsIndex && <ReindexButton run={() => reindexEntry(id)} />}
      <button
        disabled={pending}
        onClick={() => start(() => toggleEntry(id, !enabled))}
        className={cn(btn.small, enabled ? "text-emerald-700" : "text-slate-500")}
        title={enabled ? "Disable" : "Enable"}
      >
        <Power className="size-3.5" /> {enabled ? "On" : "Off"}
      </button>
      <button
        disabled={pending}
        onClick={() => {
          if (confirm("Delete this knowledge entry? This cannot be undone.")) start(() => deleteEntry(id));
        }}
        className={cn(btn.small, "hover:border-red-200 hover:text-red-600")}
        aria-label="Delete entry"
      >
        {pending ? <Loader2 className="size-3.5 animate-spin" /> : <Trash2 className="size-3.5" />}
      </button>
    </div>
  );
}

export function KnowledgeBulkActions({ empty }: { empty: boolean }) {
  const [msg, setMsg] = useState<{ ok?: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();
  const run = (fn: () => Promise<{ ok?: boolean; error?: string; message?: string }>) =>
    start(async () => {
      const r = await fn();
      setMsg({ ok: !r.error, text: r.error || r.message || "Done" });
    });
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button disabled={pending} onClick={() => run(importStarterKnowledge)} className={empty ? btn.primary : btn.secondary}>
        {pending ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />} Import starter knowledge
      </button>
      <button disabled={pending} onClick={() => run(reindexFailed)} className={btn.secondary} title="Index entries and documents whose indexing failed earlier, without creating duplicates">
        <RotateCcw className="size-4" /> Retry failed indexing
      </button>
      <button disabled={pending} onClick={() => run(reindexAll)} className={btn.secondary} title="Rebuild embeddings, e.g. after adding an embedding API key">
        <RefreshCw className="size-4" /> Re-index
      </button>
      {msg && <span className={cn("text-sm", msg.ok ? "text-emerald-600" : "text-red-600")}>{msg.text}</span>}
    </div>
  );
}

export function UploadForm() {
  const [state, action, pending] = useActionState(uploadDocument, undefined);
  return (
    <form action={action} className="grid gap-4 p-6 md:grid-cols-[1fr_220px_auto] md:items-end">
      <div>
        <label htmlFor="file" className="label">Document (PDF, TXT or DOCX, max 4 MB)</label>
        <input id="file" name="file" type="file" required accept=".pdf,.txt,.docx,application/pdf,text/plain,application/vnd.openxmlformats-officedocument.wordprocessingml.document" className="input file:mr-3 file:rounded-lg file:border-0 file:bg-sky-light file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-accent" />
      </div>
      <div>
        <label htmlFor="doc-category" className="label">Category</label>
        <select id="doc-category" name="category" className="input">
          {[...knowledgeCategories, "Documents"].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <button disabled={pending} className={cn(btn.primary, "h-[46px]")}>
        {pending ? <Loader2 className="size-4 animate-spin" /> : <Upload className="size-4" />} {pending ? "Processing..." : "Upload & train"}
      </button>
      {(state?.message || state?.error) && <p className={cn("text-sm md:col-span-3", state.error ? "text-red-600" : "text-emerald-600")}>{state.error || state.message}</p>}
    </form>
  );
}

export function DocumentActions({ id, enabled, canReindex = false }: { id: string; enabled: boolean; canReindex?: boolean }) {
  const [pending, start] = useTransition();
  return (
    <div className="flex items-center gap-1.5">
      {canReindex && <ReindexButton run={() => reindexDocument(id)} />}
      <button disabled={pending} onClick={() => start(() => toggleDocument(id, !enabled))} className={cn(btn.small, enabled ? "text-emerald-700" : "text-slate-500")}>
        <Power className="size-3.5" /> {enabled ? "On" : "Off"}
      </button>
      <button
        disabled={pending}
        onClick={() => {
          if (confirm("Delete this document and its knowledge? This cannot be undone.")) start(() => deleteDocument(id));
        }}
        className={cn(btn.small, "hover:border-red-200 hover:text-red-600")}
        aria-label="Delete document"
      >
        <Trash2 className="size-3.5" />
      </button>
    </div>
  );
}
