import { TestConsole } from "@/components/admin/test-console";
import { Panel } from "@/components/admin/ui";
import { aiStatus } from "@/lib/ai/config";
import { requireAdmin } from "@/lib/auth";

export const metadata = { title: "Test chatbot" };

export default async function TestPage() {
  await requireAdmin();
  const ai = aiStatus();
  return (
    <div className="space-y-4">
      {!ai.chatConfigured && (
        <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
          No AI provider key is configured, so the assistant runs in knowledge-only mode: it returns the closest approved answer or hands off to your team. Set <code>AI_API_KEY</code> to enable AI replies.
        </p>
      )}
      <Panel title="Test & preview chatbot answers" actions={<span className="text-xs text-muted">Test chats are not saved and do not create leads.</span>}>
        <TestConsole />
      </Panel>
    </div>
  );
}
