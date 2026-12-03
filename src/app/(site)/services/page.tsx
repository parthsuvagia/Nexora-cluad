import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/content/services";
import { CtaSection } from "@/components/site/cta-section";
import { InquiryForm } from "@/components/site/inquiry-form";
import { CheckList, PageHero, ProcessSection } from "@/components/site/sections";
import { ServiceIllustration } from "@/components/site/service-illustration";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/motion";
import { getSiteSettings } from "@/lib/settings";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services: Website, Software, CRM & Web App Development",
  description: "Explore Nexora Infotech's services: website development, software development, CRM development, web application development and customized software.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const settings = await getSiteSettings();
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Technology services that power business growth"
        description="Five core services, one goal: building digital solutions that make your business faster, smarter and easier to grow."
      >
        <nav aria-label="Services" className="mt-10 flex flex-wrap justify-center gap-2">
          {services.map((s) => (
            <a key={s.slug} href={`#${s.slug}`} className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-soft transition hover:border-secondary hover:text-accent">
              {s.name}
            </a>
          ))}
        </nav>
      </PageHero>

      {services.map((s, i) => (
        <section key={s.slug} id={s.slug} className={cn("section scroll-mt-24", i % 2 === 1 && "bg-white")} aria-labelledby={`${s.slug}-title`}>
          <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal className={cn(i % 2 === 1 && "lg:order-2")}>
              <ServiceIllustration service={s} />
            </Reveal>
            <div>
              <Reveal>
                <span className="eyebrow">0{i + 1} · Service</span>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 id={`${s.slug}-title`} className="mt-5 text-3xl font-bold sm:text-4xl">
                  {s.name}
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-4 leading-relaxed text-muted">{settings.serviceSummaries[s.slug] || s.description}</p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {s.offerings.map((o) => (
                    <div key={o} className="flex items-center gap-2.5 rounded-xl border border-line bg-white px-4 py-3 text-sm font-medium text-ink">
                      <span className="size-2 rounded-full bg-gradient-to-br from-primary to-accent" aria-hidden />
                      {o}
                    </div>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <CheckList className="mt-6" items={s.benefits.slice(0, 3)} />
              </Reveal>
              <Reveal delay={0.25}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href={`/services/${s.slug}`} arrow>
                    Explore {s.name}
                  </ButtonLink>
                  <ButtonLink href={`/services/${s.slug}#inquiry`} variant="secondary">
                    {s.cta}
                  </ButtonLink>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      <ProcessSection />

      <section className="section" aria-labelledby="services-inquiry">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <Reveal>
              <span className="eyebrow">Service inquiry</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="services-inquiry" className="mt-5 text-3xl font-bold sm:text-4xl">
                Not sure which service fits? Let&apos;s talk.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 leading-relaxed text-muted">Describe your goal and we&apos;ll recommend the right solution, technology and roadmap for your business.</p>
            </Reveal>
            <ul className="mt-8 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="group flex items-center justify-between rounded-xl border border-line bg-white px-5 py-4 text-sm font-semibold transition hover:border-secondary hover:text-accent">
                    {s.name}
                    <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Reveal>
            <InquiryForm source="service_form" title="Request a proposal" subtitle="We usually respond within one business day." />
          </Reveal>
        </div>
      </section>

      <CtaSection phoneHref={settings.phoneHref} />
    </>
  );
}
