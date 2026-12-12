"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { budgetOptions } from "@/content/site";
import { serviceNames } from "@/content/services";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  source?: "contact_form" | "service_form";
  defaultService?: string;
  title?: string;
  subtitle?: string;
  className?: string;
};

export function InquiryForm({ source = "contact_form", defaultService, title, subtitle, className }: Props) {
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setState("loading");
    setError(null);
    setFieldErrors({});
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source, page: window.location.pathname }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (json.fieldErrors) setFieldErrors(json.fieldErrors);
        throw new Error(json.error || "Something went wrong. Please try again.");
      }
      setState("success");
      form.reset();
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const fe = (name: string) =>
    fieldErrors[name] ? (
      <p className="mt-1 text-xs text-red-600" id={`${name}-error`}>
        {fieldErrors[name]}
      </p>
    ) : null;

  return (
    <div className={cn("card relative overflow-hidden p-6 sm:p-8", className)}>
      <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent to-primary" />
      <AnimatePresence mode="wait">
        {state === "success" ? (
          <motion.div
            key="ok"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex min-h-[420px] flex-col items-center justify-center text-center"
            role="status"
          >
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 220, damping: 14 }}>
              <CheckCircle2 className="size-16 text-secondary" aria-hidden />
            </motion.div>
            <h3 className="mt-5 text-2xl font-bold">Thank you! We&apos;ve received your inquiry.</h3>
            <p className="mt-3 max-w-sm text-muted">Our team will review your requirements and get back to you shortly.</p>
            <Button variant="secondary" className="mt-6" onClick={() => setState("idle")}>
              Send another inquiry
            </Button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} noValidate>
            {(title || subtitle) && (
              <div className="mb-6">
                {title && <h3 className="font-display text-2xl font-bold tracking-[-0.025em]">{title}</h3>}
                {subtitle && <p className="mt-2 text-sm text-muted">{subtitle}</p>}
              </div>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`${source}-name`} className="label">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input id={`${source}-name`} name="fullName" required autoComplete="name" className="input" placeholder="Your full name" aria-invalid={!!fieldErrors.fullName} />
                {fe("fullName")}
              </div>
              <div>
                <label htmlFor={`${source}-phone`} className="label">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input id={`${source}-phone`} name="phone" type="tel" required autoComplete="tel" className="input" placeholder="+91 98765 43210" aria-invalid={!!fieldErrors.phone} />
                {fe("phone")}
              </div>
              <div>
                <label htmlFor={`${source}-email`} className="label">Email Address</label>
                <input id={`${source}-email`} name="email" type="email" autoComplete="email" className="input" placeholder="you@company.com" aria-invalid={!!fieldErrors.email} />
                {fe("email")}
              </div>
              <div>
                <label htmlFor={`${source}-company`} className="label">Company Name</label>
                <input id={`${source}-company`} name="company" autoComplete="organization" className="input" placeholder="Your company" />
              </div>
              <div>
                <label htmlFor={`${source}-service`} className="label">Service Required</label>
                <select id={`${source}-service`} name="service" className="input" defaultValue={defaultService ?? ""}>
                  <option value="">Select a service</option>
                  {serviceNames.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                  <option>Other / Not sure</option>
                </select>
              </div>
              <div>
                <label htmlFor={`${source}-budget`} className="label">Project Budget</label>
                <select id={`${source}-budget`} name="budget" className="input" defaultValue="">
                  <option value="">Select a budget range</option>
                  {budgetOptions.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor={`${source}-message`} className="label">Project Description</label>
                <textarea id={`${source}-message`} name="message" rows={4} className="input resize-none" placeholder="Tell us about your project, goals and timeline..." />
              </div>
              <div className="hidden" aria-hidden>
                <label>
                  Website <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
                {error}
              </p>
            )}

            <Button type="submit" size="lg" className="mt-6 w-full" disabled={state === "loading"}>
              {state === "loading" ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Send className="size-4" aria-hidden />}
              {state === "loading" ? "Sending..." : "Let's Build Your Next Big Idea"}
            </Button>
            <p className="mt-3 text-center text-xs text-muted">We respect your privacy. Your details are only used to respond to your inquiry.</p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
