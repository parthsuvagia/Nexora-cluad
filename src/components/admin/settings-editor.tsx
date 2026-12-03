"use client";

import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import { useState, useTransition, type ReactNode } from "react";
import { saveSettings } from "@/app/admin/actions";
import { btn, Panel } from "@/components/admin/ui";
import type { SiteSettings } from "@/content/site";
import { cn } from "@/lib/utils";

function Field({ label, hint, children, className }: { label: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <label className={cn("block", className)}>
      <span className="label">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

export function SettingsEditor({ initial, services }: { initial: SiteSettings; services: { slug: string; name: string; placeholder: string }[] }) {
  const [s, setS] = useState<SiteSettings>(initial);
  const [pending, start] = useTransition();
  const [result, setResult] = useState<{ ok?: boolean; text: string } | null>(null);

  const set = <K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) => setS((p) => ({ ...p, [key]: value }));
  const save = () =>
    start(async () => {
      const r = await saveSettings(s);
      setResult({ ok: !r.error, text: r.error || r.message || "Saved" });
    });

  return (
    <div className="space-y-6 pb-24">
      <Panel title="Company information">
        <div className="grid gap-5 p-6 md:grid-cols-2">
          <Field label="Company name">
            <input className="input" value={s.companyName} onChange={(e) => set("companyName", e.target.value)} />
          </Field>
          <Field label="Tagline">
            <input className="input" value={s.tagline} onChange={(e) => set("tagline", e.target.value)} />
          </Field>
          <Field label="Company description" className="md:col-span-2" hint="Used on the About page, in search results and by the chatbot.">
            <textarea className="input resize-y" rows={4} value={s.companyDescription} onChange={(e) => set("companyDescription", e.target.value)} />
          </Field>
        </div>
      </Panel>

      <Panel title="Contact information">
        <div className="grid gap-5 p-6 md:grid-cols-2">
          <Field label="Phone (display)">
            <input className="input" value={s.phone} onChange={(e) => set("phone", e.target.value)} />
          </Field>
          <Field label="Phone (click-to-call)" hint="Digits with country code, e.g. +919998872699">
            <input className="input" value={s.phoneHref} onChange={(e) => set("phoneHref", e.target.value)} />
          </Field>
          <Field label="Email">
            <input className="input" type="email" value={s.email} onChange={(e) => set("email", e.target.value)} />
          </Field>
          <Field label="WhatsApp number" hint="Digits only with country code, e.g. 919998872699">
            <input className="input" value={s.whatsappNumber} onChange={(e) => set("whatsappNumber", e.target.value)} />
          </Field>
          <Field label="WhatsApp pre-filled message" className="md:col-span-2">
            <input className="input" value={s.whatsappMessage} onChange={(e) => set("whatsappMessage", e.target.value)} />
          </Field>
          {(["line1", "line2", "city", "state", "postalCode", "country"] as const).map((k) => (
            <Field key={k} label={{ line1: "Address line 1", line2: "Address line 2", city: "City", state: "State", postalCode: "Postal code", country: "Country" }[k]}>
              <input className="input" value={s.address[k]} onChange={(e) => set("address", { ...s.address, [k]: e.target.value })} />
            </Field>
          ))}
        </div>
        <div className="border-t border-line p-6">
          <p className="label">Business hours</p>
          <div className="space-y-2">
            {s.businessHours.map((h, i) => (
              <div key={i} className="flex gap-2">
                <input className="input" placeholder="Days" value={h.days} onChange={(e) => set("businessHours", s.businessHours.map((x, j) => (j === i ? { ...x, days: e.target.value } : x)))} />
                <input className="input" placeholder="Hours" value={h.hours} onChange={(e) => set("businessHours", s.businessHours.map((x, j) => (j === i ? { ...x, hours: e.target.value } : x)))} />
                <button type="button" className={btn.secondary} onClick={() => set("businessHours", s.businessHours.filter((_, j) => j !== i))} aria-label="Remove row">
                  <Trash2 className="size-4" />
                </button>
              </div>
            ))}
            <button type="button" className={btn.small} onClick={() => set("businessHours", [...s.businessHours, { days: "", hours: "" }])}>
              <Plus className="size-3.5" /> Add row
            </button>
          </div>
        </div>
      </Panel>

      <Panel title="Social media links">
        <div className="grid gap-5 p-6 md:grid-cols-2">
          {(Object.keys(s.social) as (keyof SiteSettings["social"])[]).map((k) => (
            <Field key={k} label={{ linkedin: "LinkedIn", instagram: "Instagram", facebook: "Facebook", x: "X (Twitter)", youtube: "YouTube" }[k]} hint="Leave empty to hide">
              <input className="input" placeholder="https://" value={s.social[k]} onChange={(e) => set("social", { ...s.social, [k]: e.target.value })} />
            </Field>
          ))}
        </div>
      </Panel>

      <Panel title="Chatbot">
        <div className="p-6">
          <Field label="Chatbot welcome message">
            <textarea className="input resize-y" rows={3} value={s.chatbotWelcome} onChange={(e) => set("chatbotWelcome", e.target.value)} />
          </Field>
        </div>
      </Panel>

      <Panel title="Service information">
        <div className="space-y-5 p-6">
          <p className="text-sm text-muted">Optional custom summaries shown on service cards and pages. Leave blank to use the default text.</p>
          {services.map((svc) => (
            <Field key={svc.slug} label={svc.name}>
              <textarea
                className="input resize-y"
                rows={2}
                placeholder={svc.placeholder}
                value={s.serviceSummaries[svc.slug] ?? ""}
                onChange={(e) => set("serviceSummaries", { ...s.serviceSummaries, [svc.slug]: e.target.value })}
              />
            </Field>
          ))}
        </div>
      </Panel>

      <Panel title={`FAQ content (${s.faqs.length})`} actions={<button type="button" className={btn.small} onClick={() => set("faqs", [...s.faqs, { category: "General", question: "", answer: "" }])}><Plus className="size-3.5" /> Add FAQ</button>}>
        <div className="divide-y divide-line">
          {s.faqs.map((f, i) => (
            <div key={i} className="grid gap-3 p-5 md:grid-cols-[200px_1fr_auto]">
              <input className="input" placeholder="Category" value={f.category} onChange={(e) => set("faqs", s.faqs.map((x, j) => (j === i ? { ...x, category: e.target.value } : x)))} aria-label="FAQ category" />
              <div className="space-y-2">
                <input className="input" placeholder="Question" value={f.question} onChange={(e) => set("faqs", s.faqs.map((x, j) => (j === i ? { ...x, question: e.target.value } : x)))} aria-label="FAQ question" />
                <textarea className="input resize-y" rows={2} placeholder="Answer" value={f.answer} onChange={(e) => set("faqs", s.faqs.map((x, j) => (j === i ? { ...x, answer: e.target.value } : x)))} aria-label="FAQ answer" />
              </div>
              <button type="button" className={cn(btn.secondary, "self-start")} onClick={() => set("faqs", s.faqs.filter((_, j) => j !== i))} aria-label="Remove FAQ">
                <Trash2 className="size-4" />
              </button>
            </div>
          ))}
        </div>
        <p className="border-t border-line px-6 py-3 text-xs text-muted">Tip: after changing FAQs, add or update matching entries in the AI Knowledge Base so the chatbot gives the same answers.</p>
      </Panel>

      <Panel title="Testimonials" actions={<button type="button" className={btn.small} onClick={() => set("testimonials", [...s.testimonials, { quote: "", name: "", role: "" }])}><Plus className="size-3.5" /> Add testimonial</button>}>
        <div className="divide-y divide-line">
          {s.testimonials.map((t, i) => (
            <div key={i} className="grid gap-3 p-5 md:grid-cols-[1fr_auto]">
              <div className="space-y-2">
                <textarea className="input resize-y" rows={2} placeholder="Quote" value={t.quote} onChange={(e) => set("testimonials", s.testimonials.map((x, j) => (j === i ? { ...x, quote: e.target.value, placeholder: false } : x)))} aria-label="Quote" />
                <div className="grid gap-2 sm:grid-cols-2">
                  <input className="input" placeholder="Client name" value={t.name} onChange={(e) => set("testimonials", s.testimonials.map((x, j) => (j === i ? { ...x, name: e.target.value, placeholder: false } : x)))} aria-label="Client name" />
                  <input className="input" placeholder="Designation, Company" value={t.role} onChange={(e) => set("testimonials", s.testimonials.map((x, j) => (j === i ? { ...x, role: e.target.value, placeholder: false } : x)))} aria-label="Client role" />
                </div>
                {t.placeholder && <p className="text-xs text-amber-700">Placeholder: replace with a real testimonial or remove it.</p>}
              </div>
              <button type="button" className={cn(btn.secondary, "self-start")} onClick={() => set("testimonials", s.testimonials.filter((_, j) => j !== i))} aria-label="Remove testimonial">
                <Trash2 className="size-4" />
              </button>
            </div>
          ))}
          {!s.testimonials.length && <p className="p-5 text-sm text-muted">No testimonials. The section is hidden on the website.</p>}
        </div>
      </Panel>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-white/90 backdrop-blur lg:left-64">
        <div className="mx-auto flex max-w-7xl items-center justify-end gap-4 px-4 py-3 sm:px-8">
          {result && <p className={cn("text-sm", result.ok ? "text-emerald-600" : "text-red-600")}>{result.text}</p>}
          <button onClick={save} disabled={pending} className={btn.primary}>
            {pending ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />} Save settings
          </button>
        </div>
      </div>
    </div>
  );
}
