import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { EntryForm, EntryRowActions } from "@/components/admin/knowledge-client";
import { Panel } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Edit knowledge" };

export default async function EditKnowledgePage({ params, searchParams }: PageProps<"/admin/knowledge/[id]">) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { db } = await requireAdmin();
  const created = (await searchParams).created;
  const [{ data: entry }, { data: history }] = await Promise.all([
    db.from("knowledge_entries").select("*").eq("id", id).maybeSingle(),
    db.from("knowledge_history").select("id, action, actor_email, created_at").eq("entry_id", id).order("created_at", { ascending: false }).limit(20),
  ]);
  if (!entry) notFound();
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <div>
        <Link href="/admin/knowledge" className="mb-3 inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent">
          <ArrowLeft className="size-4" /> All knowledge
        </Link>
        {created && <p className="mb-3 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">Knowledge added. The chatbot will use it immediately.</p>}
        <Panel title="Edit knowledge" actions={<EntryRowActions id={entry.id} enabled={entry.enabled} />}>
          <EntryForm entry={entry} />
        </Panel>
      </div>
      <Panel title="History" className="self-start lg:mt-8">
        <ul className="divide-y divide-line text-sm">
          {(history ?? []).map((h) => (
            <li key={h.id} className="px-5 py-3">
              <p className="font-medium capitalize text-ink">{h.action}</p>
              <p className="text-xs text-muted">
                {h.actor_email} · {formatDate(h.created_at, true)}
              </p>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
