import { KnowledgeTabs } from "@/components/admin/knowledge-tabs";
import { PageHeader } from "@/components/admin/ui";

export default function KnowledgeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageHeader title="AI Knowledge Base" description="Train Nexora AI Assistant with approved company knowledge. The chatbot only answers from enabled entries and documents." />
      <KnowledgeTabs />
      {children}
    </>
  );
}
