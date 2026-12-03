import { z } from "zod";

const phone = z
  .string({ error: "Please enter a valid phone number" })
  .trim()
  .min(7, "Please enter a valid phone number")
  .max(20, "Please enter a valid phone number")
  .regex(/^[+()\-\s\d]{7,20}$/, "Please enter a valid phone number");

const optionalEmail = z
  .string()
  .trim()
  .max(160)
  .optional()
  .transform((v) => (v ? v : undefined))
  .refine((v) => !v || z.email().safeParse(v).success, "Please enter a valid email address");

export const leadSources = ["contact_form", "service_form", "chatbot"] as const;
export const leadStatuses = ["new", "contacted", "interested", "follow_up", "converted", "lost"] as const;
export type LeadStatus = (typeof leadStatuses)[number];
export type LeadSource = (typeof leadSources)[number];

export const statusLabels: Record<LeadStatus, string> = {
  new: "New",
  contacted: "Contacted",
  interested: "Interested",
  follow_up: "Follow-up",
  converted: "Converted",
  lost: "Lost",
};
export const sourceLabels: Record<LeadSource, string> = {
  contact_form: "Contact form",
  service_form: "Service inquiry",
  chatbot: "AI chatbot",
};

export const leadSchema = z.object({
  fullName: z.string({ error: "Please enter your full name" }).trim().min(2, "Please enter your full name").max(120),
  phone,
  email: optionalEmail,
  company: z.string().trim().max(160).optional(),
  service: z.string().trim().max(120).optional(),
  budget: z.string().trim().max(80).optional(),
  message: z.string().trim().max(4000).optional(),
  source: z.enum(["contact_form", "service_form"]).default("contact_form"),
  page: z.string().max(200).optional(),
  // Honeypot: real users never fill this.
  website: z.string().max(500).optional(),
});
export type LeadInput = z.input<typeof leadSchema>;

export const chatRegisterSchema = z.object({
  fullName: z.string({ error: "Please enter your full name" }).trim().min(2, "Please enter your full name").max(120),
  phone,
  email: optionalEmail,
  website: z.string().max(500).optional(), // honeypot
});

export const chatMessageSchema = z.object({
  conversationId: z.uuid(),
  token: z.string().min(20).max(200),
  message: z.string().trim().min(1).max(2000),
});
