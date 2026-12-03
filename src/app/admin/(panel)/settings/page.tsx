import { SettingsEditor } from "@/components/admin/settings-editor";
import { PageHeader } from "@/components/admin/ui";
import { services } from "@/content/services";
import { requireAdmin } from "@/lib/auth";
import { getStoredSettings } from "@/lib/settings";

export const metadata = { title: "Website Settings" };

export default async function SettingsPage() {
  await requireAdmin();
  const settings = await getStoredSettings();
  return (
    <>
      <PageHeader title="Website Settings" description="Update contact details, company information, services, FAQs, social links and the chatbot welcome message. Changes go live immediately." />
      <SettingsEditor initial={settings} services={services.map((s) => ({ slug: s.slug, name: s.name, placeholder: s.short }))} />
    </>
  );
}
