"use server";

import { revalidatePath, updateTag } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { SETTINGS_TAG } from "@/lib/settings";
import { leadStatuses } from "@/lib/validation";
import type { SiteSettings } from "@/content/site";

export type ActionResult = { ok?: boolean; error?: string; message?: string };

// ---------------- Leads ----------------

export async function updateLead(leadId: string, _: ActionResult | undefined, formData: FormData): Promise<ActionResult> {
  const { db } = await requireAdmin();
  const schema = z.object({
    status: z.enum(leadStatuses),
    qualified: z.boolean(),
    follow_up_at: z.string().optional(),
  });
  const parsed = schema.safeParse({
    status: formData.get("status"),
    qualified: formData.get("qualified") === "on",
    follow_up_at: (formData.get("follow_up_at") as string) || undefined,
  });
  if (!parsed.success) return { error: "Invalid values." };
  const { error } = await db
    .from("leads")
    .update({ status: parsed.data.status, qualified: parsed.data.qualified, follow_up_at: parsed.data.follow_up_at ? new Date(parsed.data.follow_up_at).toISOString() : null })
    .eq("id", leadId);
  if (error) return { error: error.message };
  revalidatePath(`/admin/leads/${leadId}`);
  revalidatePath("/admin/leads");
  return { ok: true, message: "Lead updated." };
}

export async function addLeadNote(leadId: string, _: ActionResult | undefined, formData: FormData): Promise<ActionResult> {
  const { db, admin } = await requireAdmin();
  const note = String(formData.get("note") || "").trim();
  if (!note) return { error: "Write a note first." };
  if (note.length > 4000) return { error: "Note is too long." };
  const { error } = await db.from("lead_notes").insert({ lead_id: leadId, note, author_email: admin.email });
  if (error) return { error: error.message };
  revalidatePath(`/admin/leads/${leadId}`);
  return { ok: true, message: "Note added." };
}

export async function deleteLeadNote(leadId: string, noteId: string) {
  const { db } = await requireAdmin();
  await db.from("lead_notes").delete().eq("id", noteId);
  revalidatePath(`/admin/leads/${leadId}`);
}

// ---------------- Settings ----------------

const settingsSchema = z.object({
  companyName: z.string().min(1).max(120),
  tagline: z.string().max(200),
  companyDescription: z.string().max(2000),
  phone: z.string().max(40),
  phoneHref: z.string().regex(/^\+?\d{7,15}$/, "Click-to-call number must be digits with optional +"),
  email: z.email(),
  whatsappNumber: z.string().regex(/^\d{8,15}$/, "WhatsApp number must be digits only, including country code"),
  whatsappMessage: z.string().max(300),
  address: z.object({ line1: z.string().max(200), line2: z.string().max(200), city: z.string().max(80), state: z.string().max(80), postalCode: z.string().max(20), country: z.string().max(80) }),
  businessHours: z.array(z.object({ days: z.string().max(60), hours: z.string().max(60) })).max(10),
  social: z.object({ linkedin: z.string().max(300), instagram: z.string().max(300), facebook: z.string().max(300), x: z.string().max(300), youtube: z.string().max(300) }),
  chatbotWelcome: z.string().min(1).max(800),
  serviceSummaries: z.record(z.string(), z.string().max(1500)),
  faqs: z.array(z.object({ category: z.string().min(1).max(80), question: z.string().min(1).max(300), answer: z.string().min(1).max(3000) })).max(200),
  testimonials: z.array(z.object({ quote: z.string().max(1000), name: z.string().max(120), role: z.string().max(160), placeholder: z.boolean().optional() })).max(30),
});

export async function saveSettings(settings: SiteSettings): Promise<ActionResult> {
  const { db, admin } = await requireAdmin();
  const parsed = settingsSchema.safeParse(settings);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return { error: `${first.path.join(" → ")}: ${first.message}` };
  }
  for (const url of Object.values(parsed.data.social)) {
    if (url && !/^https:\/\//.test(url)) return { error: "Social links must start with https://" };
  }
  const { error } = await db.from("site_settings").upsert({ id: 1, data: parsed.data, updated_by: admin.email, updated_at: new Date().toISOString() });
  if (error) return { error: error.message };
  updateTag(SETTINGS_TAG);
  revalidatePath("/", "layout");
  return { ok: true, message: "Settings saved. The website is updated." };
}
