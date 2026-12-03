import { EmptyState, Panel } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Knowledge history" };

export default async function HistoryPage() {
  const { db } = await requireAdmin();
  const { data } = await db.from("knowledge_history").select("id, action, title, actor_email, created_at").order("created_at", { ascending: false }).limit(200);
  return (
    <Panel title="Knowledge update history">
      {data?.length ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-surface text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-5 py-3">When</th>
                <th className="px-5 py-3">Action</th>
                <th className="px-5 py-3">Item</th>
                <th className="px-5 py-3">By</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {data.map((h) => (
                <tr key={h.id}>
                  <td className="whitespace-nowrap px-5 py-3 text-muted">{formatDate(h.created_at, true)}</td>
                  <td className="px-5 py-3 font-medium capitalize">{h.action}</td>
                  <td className="px-5 py-3 text-slate-700">{h.title || "—"}</td>
                  <td className="px-5 py-3 text-muted">{h.actor_email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState title="No changes yet" />
      )}
    </Panel>
  );
}
