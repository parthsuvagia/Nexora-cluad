import type { Metadata } from "next";
import { Check } from "lucide-react";
import { CtaSection } from "@/components/site/cta-section";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { HeroStage } from "@/components/site/hero-stage";
import { ImpactMetrics } from "@/components/site/impact-metrics";
import { HeroBackdrop, ProcessSection, Testimonials, TrustStrip, WhyChooseSection, WorkShowcase } from "@/components/site/sections";
import { ServicesGrid } from "@/components/site/services-grid";
import { TechStack } from "@/components/site/tech-stack";
import { WhyTimeline } from "@/components/site/why-timeline";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { getSiteSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: { absolute: "Nexora Infotech | Website, Software & CRM Development Company in Surat" },
  description:
    "Your imagination. Our development. Nexora Infotech builds websites, custom software, CRM systems and web applications for growing businesses, from Surat to the world.",
  alternates: { canonical: "/" },
};

/** CSS-only staggered word reveal so the LCP heading paints without waiting for hydration. */
function HeroWords({ text, start = 0, className }: { text: string; start?: number; className?: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.1em] align-bottom" aria-hidden>
          <span className={`word-in ${className ?? ""}`} style={{ animationDelay: `${0.05 + (start + i) * 0.08}s` }}>
            {w}&nbsp;
          </span>
        </span>
      ))}
    </>
  );
}

const heroPoints = ["Custom-built, no templates", "Mobile-first and SEO-ready", "Support after launch"];

export default async function HomePage() {
  const settings = await getSiteSettings();

  return (
    <>
      {/* A. HERO */}
      <section className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36 lg:pb-28" aria-labelledby="hero-title">
        <HeroBackdrop />
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
          <div className="max-w-2xl">
            <span className="eyebrow rise-in" style={{ animationDelay: "0s" }}>
              <span className="eyebrow-dot">
                <span className="absolute inset-0 animate-pulse-ring rounded-full bg-primary" />
              </span>
              Software development company<span className="hidden sm:inline"> · Surat, India</span>
            </span>
            <h1 id="hero-title" className="t-hero mt-6" aria-label="Your Imagination. Our Development.">
              <HeroWords text="Your Imagination." />
              <br className="hidden sm:block" />
              <HeroWords text="Our Development." start={2} className="text-gradient" />
            </h1>
            <p className="t-lead rise-in mt-6 max-w-xl" style={{ animationDelay: "0.4s" }}>
              We transform ambitious ideas into powerful websites, intelligent software and scalable digital experiences for growing businesses.
            </p>
            <div className="rise-in mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.5s" }}>
              <ButtonLink href="/contact" size="lg" arrow>
                Start Your Project
              </ButtonLink>
              <ButtonLink href="#services" size="lg" variant="secondary">
                Explore Our Services
              </ButtonLink>
            </div>
            <ul className="rise-in mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-ink/80" style={{ animationDelay: "0.6s" }}>
              {heroPoints.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <span className="grid size-5 place-items-center rounded-full bg-sky-light text-accent">
                    <Check className="size-3" strokeWidth={3.5} aria-hidden />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <HeroStage />
        </div>
      </section>

      {/* B. TRUST & CAPABILITIES */}
      <TrustStrip />

      {/* C. SERVICES */}
      <section id="services" className="section scroll-mt-20" aria-labelledby="services-title">
        <div className="container-x">
          <div className="mb-12 flex flex-col justify-between gap-8 lg:mb-14 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="What we build"
              id="services-title"
              title="Digital products engineered around your business"
              description="From your first website to software your whole team runs on. Five focused services, one team accountable for all of it."
            />
            <Reveal>
              <ButtonLink href="/services" variant="secondary" arrow>
                All services
              </ButtonLink>
            </Reveal>
          </div>
          <ServicesGrid summaries={settings.serviceSummaries} />
        </div>
      </section>

      {/* D. WHY CHOOSE NEXORA: curved timeline */}
      <section className="section relative overflow-hidden bg-white" aria-labelledby="why-nexora-title">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[28rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(234,247,252,1),transparent)]" />
        <div className="container-x relative">
          <SectionHeading
            align="center"
            eyebrow="Why choose Nexora"
            id="why-nexora-title"
            title="How we turn your idea into a product that works"
            description="Five commitments that shape every website, CRM and software project we take on."
          />
          <div className="mt-14 sm:mt-20">
            <WhyTimeline />
          </div>
        </div>
      </section>

      {/* IMPACT, MEASURED */}
      <ImpactMetrics />

      {/* E. PORTFOLIO */}
      <section className="section" aria-labelledby="projects-title">
        <div className="container-x">
          <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Featured work"
              id="projects-title"
              title="Products we design and engineer"
              description="Concept builds that show the kind of software we deliver. Each is clearly labelled as a concept: these are Nexora designs, not client projects."
            />
            <Reveal>
              <ButtonLink href="/portfolio" variant="secondary" arrow>
                View portfolio
              </ButtonLink>
            </Reveal>
          </div>
          <WorkShowcase slugs={["sales-crm-concept", "analytics-dashboard-concept", "fashion-store-concept"]} />
        </div>
      </section>

      {/* F. PROCESS */}
      <ProcessSection />

      {/* G. TECHNOLOGIES */}
      <section className="section" aria-labelledby="tech-title">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Technologies & tools" id="tech-title" title="A modern, proven technology stack" description="We choose the right tools for each product, not the trendiest ones." />
          <div className="mt-10">
            <TechStack />
          </div>
        </div>
      </section>

      {/* H. WHY BUSINESSES WORK WITH US */}
      <div className="bg-white">
        <WhyChooseSection />
      </div>

      {/* I. TESTIMONIALS (renders only when real testimonials exist) */}
      <Testimonials items={settings.testimonials} />

      {/* J. FAQ */}
      <section className="section" aria-labelledby="home-faq-title">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading eyebrow="FAQ" id="home-faq-title" title="Questions, answered" description="What clients usually ask before starting a project with us." />
            <Reveal delay={0.1}>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/faq" variant="secondary" arrow>
                  See all FAQs
                </ButtonLink>
                <ButtonLink href="/contact" variant="ghost">
                  Ask us directly
                </ButtonLink>
              </div>
            </Reveal>
          </div>
          <FaqAccordion items={settings.faqs.slice(0, 6)} />
        </div>
      </section>

      {/* K. FINAL CTA */}
      <CtaSection phoneHref={settings.phoneHref} />
    </>
  );
}
