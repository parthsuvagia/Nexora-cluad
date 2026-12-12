import { FileText } from "lucide-react";
import { DocumentActions, UploadForm } from "@/components/admin/knowledge-client";
import { EmptyState, Panel } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Knowledge documents" };

export default async function DocumentsPage() {
  const { db } = await requireAdmin();
  const { data: docs } = await db.from("knowledge_documents").select("*").order("created_at", { ascending: false });
  return (
    <div className="space-y-6">
      <Panel title="Upload documents">
        <UploadForm />
        <p className="border-t border-line px-6 py-3 text-xs text-muted">
          Files are stored privately in Supabase Storage, split into chunks and indexed for retrieval. Only upload information you approve for the chatbot to share.
        </p>
      </Panel>
      <Panel title="Uploaded documents">
        {docs?.length ? (
          <ul className="divide-y divide-line">
            {docs.map((d) => (
              <li key={d.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                <span className="grid size-10 place-items-center rounded-xl bg-sky-light text-accent">
                  <FileText className="size-5" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className={`truncate font-semibold ${d.enabled ? "text-ink" : "text-slate-400 line-through"}`}>{d.filename}</p>
                  <p className="text-xs text-muted">
                    {d.category} · {Math.round((d.size_bytes ?? 0) / 1024)} KB · {d.chunk_count} chunks · {formatDate(d.created_at, true)}
                  </p>
                  {d.status === "failed" && <p className="mt-1 text-xs text-red-600">Processing failed: {d.error}</p>}
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${d.status === "ready" ? "bg-emerald-50 text-emerald-700" : d.status === "failed" ? "bg-red-50 text-red-700" : "bg-amber-50 text-amber-700"}`}
                >
                  {d.status}
                </span>
                <DocumentActions id={d.id} enabled={d.enabled} canReindex={d.status !== "ready" || d.chunk_count === 0} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState title="No documents yet" text="Upload brochures, pricing sheets, policies or project details to train the chatbot." />
        )}
      </Panel>
    </div>
  );
}
