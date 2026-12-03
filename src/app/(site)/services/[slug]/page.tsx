import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getService, services } from "@/content/services";
import { CtaSection } from "@/components/site/cta-section";
import { InquiryForm } from "@/components/site/inquiry-form";
import { CheckList, PageHero } from "@/components/site/sections";
import { ServiceIllustration } from "@/components/site/service-illustration";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { getSiteSettings } from "@/lib/settings";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: `${s.name} Company in Surat`,
    description: `${s.short} ${s.offerings.join(", ")}.`,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.name} | Nexora Infotech`, description: s.short },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const settings = await getSiteSettings();
  const idx = services.findIndex((x) => x.slug === s.slug);
  const next = services[(idx + 1) % services.length];

  return (
    <>
      <PageHero eyebrow={s.name} title={s.headline} description={settings.serviceSummaries[s.slug] || s.short}>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="#inquiry" size="lg" arrow>
            {s.cta}
          </ButtonLink>
          <ButtonLink href="/contact" size="lg" variant="secondary">
            Get a Free Consultation
          </ButtonLink>
        </div>
      </PageHero>

      <section className="pb-20" aria-labelledby="overview-title">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <ServiceIllustration service={s} />
          </Reveal>
          <div>
            <SectionHeading align="left" eyebrow="Overview" title={<span id="overview-title">What we deliver</span>} />
            <Reveal delay={0.1}>
              <p className="mt-5 leading-relaxed text-muted">{s.description}</p>
            </Reveal>
            <Reveal delay={0.15}>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {s.offerings.map((o) => (
                  <li key={o} className="flex items-center gap-2.5 rounded-xl border border-line bg-white px-4 py-3 text-sm font-medium">
                    <Icon name={s.icon} className="size-4 text-secondary" />
                    {o}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="features-title">
        <div className="container-x">
          <SectionHeading eyebrow="Key Features" title={<span id="features-title">Everything you need, built in</span>} />
          <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {s.features.map((f, i) => (
              <StaggerItem key={f.title}>
                <div className="group card h-full p-7 transition hover:-translate-y-1 hover:shadow-lift">
                  <span className="font-display text-sm font-bold text-secondary">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-lg font-bold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section" aria-labelledby="benefits-title">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="Business Benefits" title={<span id="benefits-title">Why it matters for your business</span>} />
            <Reveal delay={0.1}>
              <CheckList className="mt-8" items={s.benefits} />
            </Reveal>
          </div>
          <div>
            <SectionHeading align="left" eyebrow="Technology Stack" title="Built with modern technology" />
            <Stagger className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {s.stack.map((t) => (
                <StaggerItem key={t}>
                  <div className="card px-4 py-5 text-center text-sm font-semibold text-ink transition hover:-translate-y-1 hover:border-sky-200">{t}</div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <section id="inquiry" className="section scroll-mt-24 bg-white" aria-labelledby="inquiry-title">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <Reveal>
              <span className="eyebrow">Start your project</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="inquiry-title" className="mt-5 text-3xl font-bold sm:text-4xl">
                Let&apos;s plan your {s.name.toLowerCase()} project
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 leading-relaxed text-muted">Share a few details and our team will get back to you with next steps and a free consultation.</p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-wrap gap-4 text-sm">
                <Link href="/services" className="inline-flex items-center gap-2 font-semibold text-muted hover:text-accent">
                  <ArrowLeft className="size-4" aria-hidden /> All services
                </Link>
                <Link href={`/services/${next.slug}`} className="inline-flex items-center gap-2 font-semibold text-accent">
                  Next: {next.name} <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal>
            <InquiryForm source="service_form" defaultService={s.name} title={`${s.name} inquiry`} subtitle="No commitment. We usually respond within one business day." />
          </Reveal>
        </div>
      </section>

      <div className="pt-20 sm:pt-28">
        <CtaSection phoneHref={settings.phoneHref} />
      </div>
    </>
  );
}
