import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail, MessageSquareText, Phone } from "lucide-react";
import { AddNoteForm, DeleteNoteButton, LeadStatusForm } from "@/components/admin/lead-forms";
import { Transcript, type ChatMessage } from "@/components/admin/transcript";
import { btn, PageHeader, Panel, SourceBadge, StatusBadge } from "@/components/admin/ui";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { whatsappLink } from "@/content/site";
import { requireAdmin } from "@/lib/auth";
import { formatDate } from "@/lib/utils";
import type { LeadSource, LeadStatus } from "@/lib/validation";

export const metadata = { title: "Lead details" };

export default async function LeadDetailPage({ params }: PageProps<"/admin/leads/[id]">) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { db } = await requireAdmin();
  const [{ data: lead }, { data: notes }, { data: conv }] = await Promise.all([
    db.from("leads").select("*").eq("id", id).maybeSingle(),
    db.from("lead_notes").select("*").eq("lead_id", id).order("created_at", { ascending: false }),
    db.from("conversations").select("id, started_at, services_discussed, qualification").eq("lead_id", id).order("started_at", { ascending: false }).limit(1).maybeSingle(),
  ]);
  if (!lead) notFound();
  const { data: messages } = conv
    ? await db.from("chat_messages").select("id, role, content, created_at").eq("conversation_id", conv.id).in("role", ["user", "assistant"]).order("created_at")
    : { data: null };

  const qual = { ...(lead.qualification ?? {}) } as Record<string, unknown>;
  const details: [string, string | null][] = [
    ["Contact number", lead.phone],
    ["Email", lead.email],
    ["Company", lead.company],
    ["Interested service", lead.service],
    ["Budget", lead.budget],
    ["Timeline", (qual.timeline as string) || null],
    ["Wants consultation", qual.wants_consultation ? "Yes" : null],
    ["Submitted from", lead.page],
    ["Received", formatDate(lead.created_at, true)],
  ];

  return (
    <>
      <Link href="/admin/leads" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-accent">
        <ArrowLeft className="size-4" aria-hidden /> Back to leads
      </Link>
      <PageHeader
        title={lead.full_name}
        description={`Lead ID ${lead.id.slice(0, 8)}`}
        actions={
          <>
            <a href={`tel:${lead.phone}`} className={btn.secondary}>
              <Phone className="size-4" aria-hidden /> Call
            </a>
            <a href={whatsappLink(lead.phone.replace(/\D/g, "").length === 10 ? `91${lead.phone.replace(/\D/g, "")}` : lead.phone)} target="_blank" rel="noopener noreferrer" className={btn.secondary}>
              <WhatsAppIcon className="size-4" /> WhatsApp
            </a>
            {lead.email && (
              <a href={`mailto:${lead.email}`} className={btn.secondary}>
                <Mail className="size-4" aria-hidden /> Email
              </a>
            )}
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <Panel title="Lead details" actions={<div className="flex gap-2"><SourceBadge source={lead.source as LeadSource} /><StatusBadge status={lead.status as LeadStatus} /></div>}>
            <dl className="grid gap-x-6 gap-y-4 p-5 sm:grid-cols-2">
              {details.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs font-medium uppercase tracking-wide text-muted">{k}</dt>
                  <dd className="mt-1 break-words text-sm text-ink">{v || "—"}</dd>
                </div>
              ))}
            </dl>
            {lead.message && (
              <div className="border-t border-line p-5">
                <p className="text-xs font-medium uppercase tracking-wide text-muted">{lead.source === "chatbot" ? "Requirements (summarised by AI)" : "Project description"}</p>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">{lead.message}</p>
              </div>
            )}
          </Panel>

          <Panel
            title="Conversation history"
            actions={conv && <Link href={`/admin/chats/${conv.id}`} className="text-sm font-semibold text-accent">Open full chat</Link>}
          >
            {messages?.length ? (
              <Transcript messages={messages as ChatMessage[]} />
            ) : (
              <p className="flex items-center gap-2 p-5 text-sm text-muted">
                <MessageSquareText className="size-4" aria-hidden /> No chatbot conversation is linked to this lead.
              </p>
            )}
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel title="Update lead">
            <LeadStatusForm leadId={lead.id} status={lead.status} qualified={lead.qualified} followUpAt={lead.follow_up_at} />
          </Panel>
          <Panel title="Internal notes">
            <AddNoteForm leadId={lead.id} />
            {notes?.length ? (
              <ul className="divide-y divide-line border-t border-line">
                {notes.map((n) => (
                  <li key={n.id} className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <p className="whitespace-pre-wrap text-sm text-slate-700">{n.note}</p>
                      <DeleteNoteButton leadId={lead.id} noteId={n.id} />
                    </div>
                    <p className="mt-2 text-[11px] text-muted">
                      {n.author_email} · {formatDate(n.created_at, true)}
                    </p>
                  </li>
                ))}
              </ul>
            ) : null}
          </Panel>
        </div>
      </div>
    </>
  );
}
