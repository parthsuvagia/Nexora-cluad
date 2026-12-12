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
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { BrowserFrame } from "@/components/ui/browser-frame";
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

  const related = services.filter((x) => x.slug !== s.slug);

  return (
    <>
      <PageHero
        eyebrow={s.name}
        crumbs={[{ href: "/services", label: "Services" }]}
        title={s.headline}
        description={settings.serviceSummaries[s.slug] || s.short}
        aside={
          <div className="relative">
            <div aria-hidden className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-sky-light to-transparent" />
            <BrowserFrame url={`${s.slug.split("-")[0]}.yourbusiness.in`} className="relative">
              <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} priority sizes="(min-width: 1024px) 520px, 92vw" className="h-auto w-full" />
            </BrowserFrame>
            <div className="glass absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl px-4 py-3">
              <span className="icon-tile size-10 rounded-xl">
                <Icon name={s.icon} className="size-4" />
              </span>
              <span className="text-sm font-semibold text-ink">{s.offerings.length} specialised offerings</span>
            </div>
          </div>
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#inquiry" size="lg" arrow>
            {s.cta}
          </ButtonLink>
          <ButtonLink href="/contact" size="lg" variant="secondary">
            Free consultation
          </ButtonLink>
        </div>
      </PageHero>

      {/* Overview + use cases */}
      <section className="section pt-10" aria-labelledby="overview-title">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Overview" id="overview-title" title="What we deliver" />
            <Reveal delay={0.08}>
              <p className="t-lead mt-6">{s.description}</p>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">Use cases</p>
            </Reveal>
            <Stagger className="mt-5 grid gap-3 sm:grid-cols-2">
              {s.offerings.map((o, i) => (
                <StaggerItem key={o}>
                  <div className="group card card-hover flex items-center gap-4 p-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sky-light font-display text-sm font-bold text-accent transition-colors group-hover:bg-accent group-hover:text-white">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-semibold text-ink">{o}</span>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section bg-white" aria-labelledby="features-title">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Features" id="features-title" title="Everything you need, built in" />
          <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {s.features.map((f) => (
              <StaggerItem key={f.title}>
                <div className="group card card-hover h-full p-7">
                  <span className="icon-tile-soft transition-colors duration-500 group-hover:bg-accent group-hover:text-white">
                    <Icon name={s.icon} className="size-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold tracking-[-0.02em] text-ink">{f.title}</h3>
                  <p className="mt-2 leading-relaxed">{f.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Benefits + stack */}
      <section className="section" aria-labelledby="benefits-title">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="card h-full p-8 sm:p-10">
              <h2 id="benefits-title" className="t-h3">
                Why it matters for your business
              </h2>
              <CheckList className="mt-7" items={s.benefits} />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="soft-panel h-full p-8 sm:p-10">
              <h2 className="t-h3">Built with modern technology</h2>
              <ul className="mt-7 flex flex-wrap gap-2.5">
                {s.stack.map((t) => (
                  <li key={t} className="rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-ink shadow-sm ring-1 ring-line">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Inquiry */}
      <section id="inquiry" className="section scroll-mt-20 bg-white" aria-labelledby="inquiry-title">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Start a project" id="inquiry-title" title={`Let's plan your ${s.name.toLowerCase()} project`} description="Share a few details and our team will get back to you with next steps and a free consultation." />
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

      {/* Related services */}
      <section className="section" aria-labelledby="related-title">
        <div className="container-x">
          <SectionHeading eyebrow="Related services" id="related-title" title="Often combined with" />
          <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <StaggerItem key={r.slug}>
                <Link href={`/services/${r.slug}`} className="group card card-hover flex h-full flex-col p-6">
                  <span className="icon-tile-soft transition-colors duration-500 group-hover:bg-accent group-hover:text-white">
                    <Icon name={r.icon} className="size-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold tracking-[-0.02em] text-ink">{r.name}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed">{r.short}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-accent">
                    Learn More <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaSection phoneHref={settings.phoneHref} />
    </>
  );
}
