import Link from "next/link";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { btn, EmptyState, PageHeader, Panel } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Chat History" };
const PAGE_SIZE = 25;

export default async function ChatsPage({ searchParams }: PageProps<"/admin/chats">) {
  const { db } = await requireAdmin();
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.replace(/[%,()*\\:"']/g, " ").trim().slice(0, 80) : "";
  const page = Math.max(1, Number(sp.page) || 1);

  let query = db
    .from("conversations")
    .select("id, lead_id, visitor_name, visitor_phone, visitor_email, services_discussed, qualification, message_count, started_at, last_message_at", { count: "exact" })
    .order("last_message_at", { ascending: false })
    .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
  if (q) query = query.or(`visitor_name.ilike.%${q}%,visitor_phone.ilike.%${q}%,visitor_email.ilike.%${q}%`);
  const { data, count } = await query;
  const pages = Math.max(1, Math.ceil((count ?? 0) / PAGE_SIZE));

  return (
    <>
      <PageHeader title="Chat History" description={`${count ?? 0} chatbot conversation${count === 1 ? "" : "s"}. Open any conversation to see the complete chat.`} />
      <Panel>
        <form className="flex gap-2 border-b border-line p-4" role="search">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden />
            <input name="q" defaultValue={q} placeholder="Search visitor name, phone or email" className="input py-2.5 pl-10" aria-label="Search conversations" />
          </div>
          <button className={btn.primary}>Search</button>
        </form>
        {data?.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-left text-sm">
              <thead className="bg-surface text-xs uppercase tracking-wide text-muted">
                <tr>
                  {["Visitor", "Contact number", "Email", "Services discussed", "Qualification", "Messages", "Date", ""].map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data.map((c) => {
                  const qual = (c.qualification ?? {}) as Record<string, string | boolean>;
                  return (
                    <tr key={c.id} className="hover:bg-surface/70">
                      <td className="px-4 py-3 font-semibold text-ink">{c.visitor_name}</td>
                      <td className="px-4 py-3">{c.visitor_phone}</td>
                      <td className="max-w-[160px] truncate px-4 py-3 text-slate-600">{c.visitor_email || "—"}</td>
                      <td className="px-4 py-3 text-slate-600">{c.services_discussed?.join(", ") || "—"}</td>
                      <td className="px-4 py-3 text-xs text-slate-600">
                        {[qual.budget && `Budget: ${qual.budget}`, qual.timeline && `Timeline: ${qual.timeline}`, qual.wants_consultation && "Wants consultation"].filter(Boolean).join(" · ") || "—"}
                      </td>
                      <td className="px-4 py-3">{c.message_count}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-slate-500">{formatDate(c.last_message_at, true)}</td>
                      <td className="px-4 py-3">
                        <Link href={`/admin/chats/${c.id}`} className={btn.small}>Open chat</Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState title="No conversations yet" text="When visitors chat with Nexora AI Assistant, their conversations appear here." />
        )}
        {pages > 1 && (
          <div className="flex justify-between border-t border-line px-4 py-3 text-sm">
            <span className="text-muted">Page {page} of {pages}</span>
            <div className="flex gap-2">
              {page > 1 && <Link className={btn.small} href={`/admin/chats?page=${page - 1}${q ? `&q=${encodeURIComponent(q)}` : ""}`}><ChevronLeft className="size-3.5" /> Previous</Link>}
              {page < pages && <Link className={btn.small} href={`/admin/chats?page=${page + 1}${q ? `&q=${encodeURIComponent(q)}` : ""}`}>Next <ChevronRight className="size-3.5" /></Link>}
            </div>
          </div>
        )}
      </Panel>
    </>
  );
}
