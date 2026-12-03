import Link from "next/link";
import { ArrowUpRight, Bot, CalendarClock, Inbox, MessagesSquare, Sparkles, Star, Users } from "lucide-react";
import { EmptyState, PageHeader, Panel, SourceBadge, StatusBadge } from "@/components/admin/ui";
import { aiStatus } from "@/lib/ai/config";
import { requireAdmin } from "@/lib/auth";
import { formatDate } from "@/lib/utils";
import { statusLabels, leadStatuses, type LeadSource, type LeadStatus } from "@/lib/validation";

export const metadata = { title: "Overview" };

type Stats = Record<"total_leads" | "website_leads" | "chatbot_visitors" | "total_conversations" | "new_inquiries" | "qualified_leads" | "pending_followups" | "converted", number>;

export default async function OverviewPage() {
  const { db, admin } = await requireAdmin();
  const [{ data: stats }, { data: leads }, { data: convs }, { data: statusRows }, { count: knowledgeCount }] = await Promise.all([
    db.rpc("dashboard_stats"),
    db.from("leads").select("id, full_name, phone, service, source, status, created_at").order("created_at", { ascending: false }).limit(6),
    db.from("conversations").select("id, visitor_name, visitor_phone, services_discussed, message_count, last_message_at").order("last_message_at", { ascending: false }).limit(5),
    db.from("leads").select("status"),
    db.from("knowledge_entries").select("id", { count: "exact", head: true }).eq("enabled", true),
  ]);
  const s = (stats ?? {}) as Stats;
  const ai = aiStatus();
  const statusCounts = leadStatuses.map((st) => ({ st, n: (statusRows ?? []).filter((r) => r.status === st).length }));
  const maxStatus = Math.max(1, ...statusCounts.map((x) => x.n));

  const cards = [
    { label: "Total Website Leads", value: s.website_leads ?? 0, icon: Inbox, tint: "from-sky-400 to-sky-600" },
    { label: "Total Chatbot Visitors", value: s.chatbot_visitors ?? 0, icon: Bot, tint: "from-cyan-400 to-sky-500" },
    { label: "Total Conversations", value: s.total_conversations ?? 0, icon: MessagesSquare, tint: "from-indigo-400 to-sky-500" },
    { label: "New Inquiries", value: s.new_inquiries ?? 0, icon: Sparkles, tint: "from-sky-500 to-blue-600" },
    { label: "Qualified Leads", value: s.qualified_leads ?? 0, icon: Star, tint: "from-emerald-400 to-teal-500" },
    { label: "Pending Follow-ups", value: s.pending_followups ?? 0, icon: CalendarClock, tint: "from-amber-400 to-orange-500" },
  ];

  return (
    <>
      <PageHeader title="Dashboard" description={`Welcome back, ${admin.email}. Here's what's happening with your leads today.`} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map(({ label, value, icon: I, tint }) => (
          <div key={label} className="relative overflow-hidden rounded-2xl border border-line bg-white p-5 shadow-soft">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted">{label}</p>
                <p className="mt-2 font-display text-3xl font-bold text-ink">{value}</p>
              </div>
              <span className={`grid size-11 place-items-center rounded-xl bg-gradient-to-br ${tint} text-white shadow-soft`}>
                <I className="size-5" aria-hidden />
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Panel
          className="xl:col-span-2"
          title="Recent leads"
          actions={
            <Link href="/admin/leads" className="inline-flex items-center gap-1 text-sm font-semibold text-accent">
              View all <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          }
        >
          {leads?.length ? (
            <ul className="divide-y divide-line">
              {leads.map((l) => (
                <li key={l.id}>
                  <Link href={`/admin/leads/${l.id}`} className="flex flex-wrap items-center gap-3 px-5 py-3.5 transition hover:bg-surface">
                    <span className="grid size-9 place-items-center rounded-full bg-sky-light font-semibold text-accent">{l.full_name.charAt(0).toUpperCase()}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-ink">{l.full_name}</span>
                      <span className="block truncate text-xs text-muted">
                        {l.phone} · {l.service || "Service not specified"}
                      </span>
                    </span>
                    <SourceBadge source={l.source as LeadSource} />
                    <StatusBadge status={l.status as LeadStatus} />
                    <span className="hidden w-24 text-right text-xs text-muted sm:block">{formatDate(l.created_at)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="No leads yet" text="Inquiries from the contact forms and the AI chatbot will appear here." />
          )}
        </Panel>

        <div className="space-y-6">
          <Panel title="Lead pipeline">
            <ul className="space-y-3 p-5">
              {statusCounts.map(({ st, n }) => (
                <li key={st}>
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-slate-600">{statusLabels[st]}</span>
                    <span className="font-semibold text-ink">{n}</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-sky-50">
                    <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: `${(n / maxStatus) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel title="AI assistant status">
            <dl className="space-y-3 p-5 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Chat model</dt>
                <dd className={ai.chatConfigured ? "font-semibold text-emerald-600" : "font-semibold text-amber-600"}>{ai.chatConfigured ? `${ai.chatProvider} · ${ai.chatModel}` : "Not configured"}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Embeddings</dt>
                <dd className={ai.embeddingsConfigured ? "font-semibold text-emerald-600" : "font-semibold text-amber-600"}>{ai.embeddingsConfigured ? ai.embeddingModel : "Keyword search only"}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Active knowledge entries</dt>
                <dd className="font-semibold text-ink">{knowledgeCount ?? 0}</dd>
              </div>
              {!ai.chatConfigured && <p className="rounded-lg bg-amber-50 p-3 text-xs text-amber-800">Without an AI key the chatbot answers with the closest approved knowledge entry, or hands off to your team. Add AI_API_KEY to enable full AI replies.</p>}
            </dl>
          </Panel>
        </div>
      </div>

      <Panel
        className="mt-6"
        title="Recent conversations"
        actions={
          <Link href="/admin/chats" className="inline-flex items-center gap-1 text-sm font-semibold text-accent">
            View all <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        }
      >
        {convs?.length ? (
          <ul className="divide-y divide-line">
            {convs.map((c) => (
              <li key={c.id}>
                <Link href={`/admin/chats/${c.id}`} className="flex flex-wrap items-center gap-3 px-5 py-3.5 transition hover:bg-surface">
                  <Users className="size-4 text-slate-400" aria-hidden />
                  <span className="min-w-0 flex-1 text-sm">
                    <span className="font-semibold text-ink">{c.visitor_name}</span> <span className="text-muted">· {c.visitor_phone}</span>
                  </span>
                  <span className="text-xs text-muted">{c.services_discussed?.join(", ") || "General enquiry"}</span>
                  <span className="text-xs text-muted">{c.message_count} msgs</span>
                  <span className="text-xs text-muted">{formatDate(c.last_message_at, true)}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState title="No conversations yet" />
        )}
      </Panel>
    </>
  );
}
