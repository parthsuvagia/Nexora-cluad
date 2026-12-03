import { EntryForm } from "@/components/admin/knowledge-client";
import { Panel } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";

export const metadata = { title: "Add knowledge" };

export default async function NewKnowledgePage() {
  await requireAdmin();
  return (
    <Panel title="Add knowledge">
      <EntryForm />
    </Panel>
  );
}
