import type { Metadata } from "next";
import { CtaSection } from "@/components/site/cta-section";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { HeroStage } from "@/components/site/hero-stage";
import { InquiryForm } from "@/components/site/inquiry-form";
import { ProcessSection, StatsSection, TechMarquee, Testimonials, WhyChooseSection, WorkShowcase } from "@/components/site/sections";
import { ServicesList } from "@/components/site/services-list";
import { ButtonLink } from "@/components/ui/button";
import { LineReveal, MountReveal, Reveal, ScrollText } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { getSiteSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: { absolute: "Nexora Infotech | Website, Software & CRM Development Company in Surat" },
  description:
    "We transform ambitious ideas into powerful websites, intelligent software and scalable digital experiences. 4+ years, 192+ websites and 32+ custom solutions delivered.",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const settings = await getSiteSettings();

  return (
    <>
      {/* HERO */}
      <section className="relative pt-32 sm:pt-36" aria-labelledby="hero-title">
        <div className="container-x">
          <h1 id="hero-title" className="t-hero max-w-[21ch]">
            <LineReveal text="Building digital solutions that move your business forward." trigger="mount" delay={0.05} stagger={0.06} />
          </h1>
          <div className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-[1fr_auto] lg:items-end">
            <MountReveal delay={0.5}>
              <p className="t-lead max-w-xl">
                We transform ambitious ideas into powerful websites, intelligent software and scalable digital experiences for growing businesses.
              </p>
            </MountReveal>
            <MountReveal delay={0.62}>
              <div className="flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/contact" size="lg" arrow>
                  Start your project
                </ButtonLink>
                <ButtonLink href="/services" size="lg" variant="secondary">
                  Explore our services
                </ButtonLink>
              </div>
            </MountReveal>
          </div>
        </div>
        <div className="container-x mt-16 pb-24 sm:mt-20 sm:pb-40">
          <HeroStage />
        </div>
      </section>

      <StatsSection className="pt-6 sm:pt-10" />

      {/* STATEMENT */}
      <section className="section" aria-label="About Nexora Infotech">
        <div className="container-x">
          <ScrollText
            className="max-w-5xl font-display text-[clamp(1.75rem,3.6vw,3.1rem)] font-semibold leading-[1.18] tracking-[-0.03em] text-ink"
            text="Nexora Infotech is a Surat-based team of designers and engineers. We build the websites, software and CRM systems that growing businesses run on, and we stay on after launch to keep them improving."
          />
          <Reveal className="mt-12">
            <ButtonLink href="/about" variant="secondary" arrow>
              About Nexora
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section pt-0" aria-labelledby="services-title">
        <div className="container-x">
          <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading id="services-title" title="What we build" description="From your first website to software your whole team runs on, designed and engineered around how your business works." />
            <Reveal>
              <ButtonLink href="/services" variant="secondary" arrow>
                All services
              </ButtonLink>
            </Reveal>
          </div>
          <ServicesList summaries={settings.serviceSummaries} />
        </div>
      </section>

      {/* WORK */}
      <section className="section bg-white" aria-labelledby="projects-title">
        <div className="container-x">
          <div className="mb-20 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading id="projects-title" title="Products we design and engineer" description="Concept builds that show the kind of software we deliver: fast, clear interfaces backed by solid engineering." />
            <Reveal>
              <ButtonLink href="/portfolio" variant="secondary" arrow>
                View portfolio
              </ButtonLink>
            </Reveal>
          </div>
          <WorkShowcase slugs={["sales-crm-concept", "analytics-dashboard-concept", "fashion-store-concept"]} />
        </div>
      </section>

      <ProcessSection />

      <section className="overflow-hidden border-y border-slate-200 bg-surface py-10" aria-label="Technologies">
        <TechMarquee />
      </section>

      <WhyChooseSection />

      <Testimonials items={settings.testimonials} />

      {/* FAQ + FORM */}
      <section className="section bg-white" aria-labelledby="home-faq-title">
        <div className="container-x grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading id="home-faq-title" title="Questions, answered" description="What clients usually ask before starting a project with us." />
            <FaqAccordion className="mt-12" items={settings.faqs.slice(0, 5)} />
            <Reveal className="mt-8">
              <ButtonLink href="/faq" variant="secondary" arrow>
                See all FAQs
              </ButtonLink>
            </Reveal>
          </div>
          <Reveal>
            <InquiryForm title="Get a free consultation" subtitle="Tell us about your project. No commitment required." />
          </Reveal>
        </div>
      </section>

      <CtaSection phoneHref={settings.phoneHref} />
    </>
  );
}
