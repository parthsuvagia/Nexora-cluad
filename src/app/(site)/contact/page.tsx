import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { fullAddress, whatsappLink } from "@/content/site";
import { InquiryForm } from "@/components/site/inquiry-form";
import { PageHero } from "@/components/site/sections";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { ButtonLink } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { getSiteSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Nexora Infotech in Surat, Gujarat. Call +91 99988 72699, email us or send an inquiry for a free consultation on your website, software or CRM project.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const s = await getSiteSettings();
  const address = fullAddress(s);
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

  const cards = [
    { icon: Phone, title: "Call us", value: s.phone, href: `tel:${s.phoneHref}`, cta: "Call now" },
    { icon: Mail, title: "Email us", value: s.email, href: `mailto:${s.email}`, cta: "Send email" },
    { icon: WhatsAppIcon, title: "WhatsApp", value: s.phone, href: whatsappLink(s.whatsappNumber, s.whatsappMessage), cta: "Start chat" },
  ];

  return (
    <>
      <PageHero eyebrow="Contact" title="Let's build your next big idea." description="Tell us about your project and get a free consultation. Our team will get back to you shortly." />

      <section className="pb-20" aria-label="Contact options">
        <div className="container-x">
          <Stagger className="grid border-y border-slate-200 md:grid-cols-3">
            {cards.map(({ icon: I, title, value, href, cta }, i) => (
              <StaggerItem key={title} className={i > 0 ? "border-t border-slate-200 md:border-l md:border-t-0 md:pl-8" : "md:pr-8"}>
                <a
                  href={href}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full flex-col py-8"
                >
                  <span className="flex items-center gap-2 text-sm font-semibold text-accent">
                    <I className="size-4" aria-hidden /> {title}
                  </span>
                  <p className="mt-4 break-all font-display text-xl font-bold tracking-[-0.02em] text-ink transition-colors group-hover:text-accent sm:text-2xl">{value}</p>
                  <span className="link-underline mt-4 self-start text-sm font-medium text-muted">{cta}</span>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="pb-28" aria-label="Inquiry form and office">
        <div className="container-x grid gap-8 lg:grid-cols-[1.25fr_1fr]">
          <Reveal>
            <InquiryForm title="Send us an inquiry" subtitle="Fields marked * are required. All inquiries go straight to our team." />
          </Reveal>
          <div className="space-y-6">
            <Reveal delay={0.05}>
              <div className="card p-7">
                <h2 className="flex items-center gap-2 text-lg font-bold">
                  <MapPin className="size-5 text-secondary" aria-hidden /> Office address
                </h2>
                <address className="mt-3 not-italic leading-relaxed text-muted">
                  {s.address.line1},<br />
                  {s.address.line2},<br />
                  {s.address.city}, {s.address.state} – {s.address.postalCode}, {s.address.country}.
                </address>
                <ButtonLink href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`} variant="secondary" size="sm" className="mt-5">
                  Get directions
                </ButtonLink>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="card p-7">
                <h2 className="flex items-center gap-2 text-lg font-bold">
                  <Clock className="size-5 text-secondary" aria-hidden /> Business hours
                </h2>
                <dl className="mt-4 space-y-2.5 text-sm">
                  {s.businessHours.map((h) => (
                    <div key={h.days} className="flex justify-between gap-4 border-b border-line pb-2.5 last:border-0 last:pb-0">
                      <dt className="text-muted">{h.days}</dt>
                      <dd className="font-semibold text-ink">{h.hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="card overflow-hidden p-2">
                <iframe
                  title="Nexora Infotech office location on Google Maps"
                  src={mapSrc}
                  className="h-72 w-full rounded-2xl border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
