import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getService, services } from "@/content/services";
import { CtaSection } from "@/components/site/cta-section";
import { InquiryForm } from "@/components/site/inquiry-form";
import { CheckList, PageHero } from "@/components/site/sections";
import { serviceShot, shots } from "@/content/media";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { ImageReveal, Parallax, Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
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

  const shot = shots[serviceShot[s.slug]];

  return (
    <>
      <PageHero eyebrow={s.name} title={s.headline} description={settings.serviceSummaries[s.slug] || s.short}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#inquiry" size="lg" arrow>
            {s.cta}
          </ButtonLink>
          <ButtonLink href="/contact" size="lg" variant="secondary">
            Free consultation
          </ButtonLink>
        </div>
      </PageHero>

      <section className="container-x" aria-hidden>
        <ImageReveal className="rounded-[1.25rem] bg-sky-light">
          <div className="px-4 pt-4 sm:px-14 sm:pt-14">
            <Parallax offset={30}>
              <div className="frame rounded-b-none">
                <Image src={shot.src} alt="" width={shot.w} height={shot.h} priority sizes="(min-width: 1280px) 1100px, 92vw" className="h-auto w-full" />
              </div>
            </Parallax>
          </div>
        </ImageReveal>
      </section>

      <section className="section" aria-labelledby="overview-title">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="overview-title" title="What we deliver" />
          </div>
          <div className="lg:col-span-7">
            <Reveal>
              <p className="t-lead">{s.description}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="mt-10 grid gap-x-8 border-t border-slate-200 sm:grid-cols-2">
                {s.offerings.map((o) => (
                  <li key={o} className="flex items-center gap-3 border-b border-slate-200 py-4 font-medium text-ink">
                    <Icon name={s.icon} className="size-4 text-accent" />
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
          <SectionHeading id="features-title" title="Everything you need, built in" />
          <Stagger className="mt-16 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {s.features.map((f) => (
              <StaggerItem key={f.title} className="border-t border-slate-200 py-8">
                <h3 className="font-display text-xl font-bold tracking-[-0.02em]">{f.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{f.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section" aria-labelledby="benefits-title">
        <div className="container-x grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading id="benefits-title" title="Why it matters for your business" />
            <Reveal delay={0.1}>
              <CheckList className="mt-10" items={s.benefits} />
            </Reveal>
          </div>
          <div>
            <SectionHeading title="Built with modern technology" />
            <Reveal delay={0.1}>
              <ul className="mt-10 flex flex-wrap gap-2.5">
                {s.stack.map((t) => (
                  <li key={t} className="rounded-full border border-slate-300/80 bg-white px-4 py-2 text-sm font-medium text-ink">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="inquiry" className="section scroll-mt-24 bg-white" aria-labelledby="inquiry-title">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <SectionHeading id="inquiry-title" title={`Let's plan your ${s.name.toLowerCase()} project`} description="Share a few details and our team will get back to you with next steps and a free consultation." />
            <Reveal delay={0.15}>
              <div className="mt-10 flex flex-wrap gap-6 text-sm">
                <Link href="/services" className="inline-flex items-center gap-2 font-semibold text-muted hover:text-ink">
                  <ArrowLeft className="size-4" aria-hidden /> All services
                </Link>
                <Link href={`/services/${next.slug}`} className="inline-flex items-center gap-2 font-semibold text-accent hover:text-ink">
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

      <CtaSection phoneHref={settings.phoneHref} />
    </>
  );
}
