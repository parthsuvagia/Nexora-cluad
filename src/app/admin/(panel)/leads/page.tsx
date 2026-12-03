import Link from "next/link";
import { ChevronLeft, ChevronRight, Download, Eye, Search } from "lucide-react";
import { btn, EmptyState, PageHeader, Panel, SourceBadge, StatusBadge } from "@/components/admin/ui";
import { serviceNames } from "@/content/services";
import { requireAdmin } from "@/lib/auth";
import { applyLeadFilters, leadsBase, readFilters } from "@/lib/leads-query";
import { formatDate } from "@/lib/utils";
import { leadSources, leadStatuses, sourceLabels, statusLabels, type LeadSource, type LeadStatus } from "@/lib/validation";

export const metadata = { title: "Leads" };
const PAGE_SIZE = 25;

type LeadRow = { id: string; full_name: string; phone: string; email: string | null; service: string | null; budget: string | null; source: LeadSource; status: LeadStatus; qualified: boolean; created_at: string };

export default async function LeadsPage({ searchParams }: PageProps<"/admin/leads">) {
  const { db } = await requireAdmin();
  const sp = await searchParams;
  const filters = readFilters(sp);
  const page = Math.max(1, Number(sp.page) || 1);

  const query = applyLeadFilters(leadsBase(db, "id, full_name, phone, email, service, budget, source, status, qualified, created_at", true), filters)
    .order("created_at", { ascending: false })
    .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
  const { data, count, error } = await query;
  const leads = (data ?? []) as unknown as LeadRow[];
  const total = count ?? 0;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const qs = (extra: Record<string, string | number | undefined>) => {
    const p = new URLSearchParams();
    Object.entries({ ...filters, ...extra }).forEach(([k, v]) => v !== undefined && v !== "" && p.set(k, String(v)));
    return p.toString();
  };

  return (
    <>
      <PageHeader
        title="Lead Management"
        description={`${total} lead${total === 1 ? "" : "s"} from website forms, service inquiries and the AI chatbot.`}
        actions={
          <a href={`/api/admin/leads/export?${qs({})}`} className={btn.secondary}>
            <Download className="size-4" aria-hidden /> Export CSV
          </a>
        }
      />

      <Panel>
        <form className="grid gap-3 border-b border-line p-4 md:grid-cols-[1fr_auto_auto_auto_auto]" role="search">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden />
            <input name="q" defaultValue={filters.q} placeholder="Search name, phone, email or company" className="input py-2.5 pl-10" aria-label="Search leads" />
          </div>
          <select name="service" defaultValue={filters.service ?? ""} className="input py-2.5" aria-label="Filter by service">
            <option value="">All services</option>
            {serviceNames.map((s) => (
              <option key={s}>{s}</option>
            ))}
            <option>Other / Not sure</option>
          </select>
          <select name="status" defaultValue={filters.status ?? ""} className="input py-2.5" aria-label="Filter by status">
            <option value="">All statuses</option>
            {leadStatuses.map((s) => (
              <option key={s} value={s}>
                {statusLabels[s]}
              </option>
            ))}
          </select>
          <select name="source" defaultValue={filters.source ?? ""} className="input py-2.5" aria-label="Filter by source">
            <option value="">All sources</option>
            {leadSources.map((s) => (
              <option key={s} value={s}>
                {sourceLabels[s]}
              </option>
            ))}
          </select>
          <div className="flex gap-2">
            <button className={btn.primary}>Apply</button>
            {(filters.q || filters.service || filters.status || filters.source) && (
              <Link href="/admin/leads" className={btn.secondary}>
                Clear
              </Link>
            )}
          </div>
        </form>

        {error && <p className="m-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">Could not load leads: {error.message}</p>}

        {leads.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[960px] text-left text-sm">
              <thead className="bg-surface text-xs uppercase tracking-wide text-muted">
                <tr>
                  {["Name", "Contact Number", "Email", "Interested Service", "Budget", "Source", "Lead Status", "Date", "Actions"].map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {leads.map((l) => (
                  <tr key={l.id} className="transition hover:bg-surface/70">
                    <td className="px-4 py-3">
                      <Link href={`/admin/leads/${l.id}`} className="font-semibold text-ink hover:text-accent">
                        {l.full_name}
                      </Link>
                      {l.qualified && <span className="ml-2 rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">Qualified</span>}
                    </td>
                    <td className="px-4 py-3">
                      <a href={`tel:${l.phone}`} className="text-slate-700 hover:text-accent">
                        {l.phone}
                      </a>
                    </td>
                    <td className="max-w-[180px] truncate px-4 py-3 text-slate-600">{l.email || "—"}</td>
                    <td className="px-4 py-3 text-slate-700">{l.service || "—"}</td>
                    <td className="px-4 py-3 text-slate-600">{l.budget || "—"}</td>
                    <td className="px-4 py-3">
                      <SourceBadge source={l.source} />
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={l.status} />
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-500">{formatDate(l.created_at)}</td>
                    <td className="px-4 py-3">
                      <Link href={`/admin/leads/${l.id}`} className={btn.small}>
                        <Eye className="size-3.5" aria-hidden /> View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState title="No leads found" text="Try adjusting your search or filters." />
        )}

        {pages > 1 && (
          <div className="flex items-center justify-between border-t border-line px-4 py-3 text-sm">
            <span className="text-muted">
              Page {page} of {pages}
            </span>
            <div className="flex gap-2">
              {page > 1 && (
                <Link href={`/admin/leads?${qs({ page: page - 1 })}`} className={btn.small}>
                  <ChevronLeft className="size-3.5" /> Previous
                </Link>
              )}
              {page < pages && (
                <Link href={`/admin/leads?${qs({ page: page + 1 })}`} className={btn.small}>
                  Next <ChevronRight className="size-3.5" />
                </Link>
              )}
            </div>
          </div>
        )}
      </Panel>
    </>
  );
}
