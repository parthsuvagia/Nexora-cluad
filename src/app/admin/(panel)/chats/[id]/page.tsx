import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Transcript, type ChatMessage } from "@/components/admin/transcript";
import { btn, PageHeader, Panel } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Conversation" };

export default async function ChatDetailPage({ params }: PageProps<"/admin/chats/[id]">) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { db } = await requireAdmin();
  const [{ data: c }, { data: messages }] = await Promise.all([
    db.from("conversations").select("*").eq("id", id).maybeSingle(),
    db.from("chat_messages").select("id, role, content, created_at").eq("conversation_id", id).in("role", ["user", "assistant"]).order("created_at"),
  ]);
  if (!c) notFound();
  const qual = (c.qualification ?? {}) as Record<string, string | boolean | null>;
  const questions = (messages ?? []).filter((m) => m.role === "user");

  return (
    <>
      <Link href="/admin/chats" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-accent">
        <ArrowLeft className="size-4" aria-hidden /> Back to chat history
      </Link>
      <PageHeader
        title={`Chat with ${c.visitor_name}`}
        description={`Started ${formatDate(c.started_at, true)} · ${c.message_count} messages`}
        actions={c.lead_id && <Link href={`/admin/leads/${c.lead_id}`} className={btn.primary}>Open lead</Link>}
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <Panel title="Complete conversation">{messages?.length ? <Transcript messages={messages as ChatMessage[]} /> : <p className="p-5 text-sm text-muted">No messages.</p>}</Panel>
        <div className="space-y-6">
          <Panel title="Visitor">
            <dl className="space-y-3 p-5 text-sm">
              {[
                ["Name", c.visitor_name],
                ["Contact number", c.visitor_phone],
                ["Email", c.visitor_email],
                ["Conversation date", formatDate(c.started_at, true)],
              ].map(([k, v]) => (
                <div key={k as string}>
                  <dt className="text-xs uppercase tracking-wide text-muted">{k}</dt>
                  <dd className="mt-0.5 font-medium text-ink">{v || "—"}</dd>
                </div>
              ))}
            </dl>
          </Panel>
          <Panel title="Lead qualification">
            <dl className="space-y-3 p-5 text-sm">
              {[
                ["Services discussed", c.services_discussed?.join(", ")],
                ["Budget", qual.budget],
                ["Requirements", qual.requirements],
                ["Timeline", qual.timeline],
                ["Wants consultation", qual.wants_consultation ? "Yes" : null],
                ["Needs team follow-up", qual.needs_human ? "Yes" : null],
              ].map(([k, v]) => (
                <div key={k as string}>
                  <dt className="text-xs uppercase tracking-wide text-muted">{k}</dt>
                  <dd className="mt-0.5 text-ink">{(v as string) || "—"}</dd>
                </div>
              ))}
            </dl>
          </Panel>
          <Panel title={`Questions asked (${questions.length})`}>
            <ul className="list-disc space-y-1.5 py-5 pl-9 pr-5 text-sm text-slate-700">
              {questions.length ? questions.map((m) => <li key={m.id}>{m.content}</li>) : <li className="list-none text-muted">None yet</li>}
            </ul>
          </Panel>
        </div>
      </div>
    </>
  );
}
