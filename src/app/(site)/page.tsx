import type { Metadata } from "next";
import { Award, Clock3, ShieldCheck, Star } from "lucide-react";
import { CtaSection } from "@/components/site/cta-section";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { HeroVisual } from "@/components/site/hero-visual";
import { InquiryForm } from "@/components/site/inquiry-form";
import { PortfolioGrid } from "@/components/site/portfolio-grid";
import { ProcessSection, ServicesGrid, StatsSection, TechMarquee, Testimonials, WhyChooseSection } from "@/components/site/sections";
import { ButtonLink } from "@/components/ui/button";
import { Reveal, TextReveal } from "@/components/ui/motion";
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
      <section className="relative overflow-hidden pb-10 pt-32 sm:pt-40 lg:pb-20" aria-labelledby="hero-title">
        <div aria-hidden className="grid-bg noise-mask absolute inset-0" />
        <div aria-hidden className="absolute -left-40 top-10 size-[34rem] rounded-full bg-sky-200/50 blur-3xl animate-float-slow" />
        <div aria-hidden className="absolute -right-40 top-40 size-[30rem] rounded-full bg-cyan-100/70 blur-3xl animate-float" />

        <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
          <div className="text-center lg:text-left">
            <Reveal>
              <span className="eyebrow">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-secondary" />
                </span>
                Your Technology Partner for Digital Growth
              </span>
            </Reveal>
            <h1 id="hero-title" className="mt-7 text-[2.6rem] font-extrabold leading-[1.06] sm:text-6xl lg:text-[4.1rem]">
              <TextReveal text="Building Digital Solutions That Move Your Business Forward." highlight={["Digital", "Solutions"]} delay={0.15} />
            </h1>
            <Reveal delay={0.55}>
              <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-muted lg:mx-0">
                We transform ambitious ideas into powerful websites, intelligent software and scalable digital experiences.
              </p>
            </Reveal>
            <Reveal delay={0.7}>
              <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <ButtonLink href="/contact" size="lg" arrow>
                  Start Your Project
                </ButtonLink>
                <ButtonLink href="/services" size="lg" variant="secondary">
                  Explore Our Services
                </ButtonLink>
              </div>
            </Reveal>
            <Reveal delay={0.85}>
              <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-slate-600 lg:justify-start">
                <li className="flex items-center gap-2">
                  <Award className="size-4 text-secondary" aria-hidden /> 4+ years of experience
                </li>
                <li className="flex items-center gap-2">
                  <Star className="size-4 text-secondary" aria-hidden /> 192+ websites delivered
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-secondary" aria-hidden /> Free consultation
                </li>
              </ul>
            </Reveal>
          </div>
          <div className="relative">
            <HeroVisual />
          </div>
        </div>
      </section>

      <StatsSection />

      {/* SERVICES */}
      <section className="section" aria-labelledby="services-title">
        <div className="container-x">
          <SectionHeading
            eyebrow="What We Do"
            title={
              <span id="services-title">
                End-to-end technology services <span className="text-gradient">built for growth</span>
              </span>
            }
            description="From your first website to complex enterprise software, we design and build digital solutions tailored to your goals."
          />
          <div className="mt-14">
            <ServicesGrid summaries={settings.serviceSummaries} />
          </div>
          <Reveal className="mt-10 text-center">
            <ButtonLink href="/services" variant="secondary" arrow>
              View all services
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <WhyChooseSection />
      <ProcessSection />

      {/* FEATURED PROJECTS */}
      <section className="section" aria-labelledby="projects-title">
        <div className="container-x">
          <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:items-end md:text-left">
            <SectionHeading
              align="left"
              className="md:max-w-2xl"
              eyebrow="Featured Work"
              title={<span id="projects-title">Digital products we love to build</span>}
              description="A glimpse of the websites, platforms and software solutions we design and engineer."
            />
            <Reveal>
              <ButtonLink href="/portfolio" variant="secondary" arrow>
                View portfolio
              </ButtonLink>
            </Reveal>
          </div>
          <div className="mt-12">
            <PortfolioGrid limit={3} showFilters={false} />
          </div>
        </div>
      </section>

      <section className="pb-6" aria-label="Technologies">
        <div className="container-x">
          <p className="mb-2 text-center text-sm font-semibold uppercase tracking-[0.18em] text-muted">Modern technologies we build with</p>
          <TechMarquee />
        </div>
      </section>

      <Testimonials items={settings.testimonials} />

      {/* FAQ + FORM */}
      <section className="section bg-white" aria-labelledby="home-faq-title">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="FAQ" title={<span id="home-faq-title">Questions, answered</span>} description="Everything you need to know before starting your project with us." />
            <FaqAccordion className="mt-10" items={settings.faqs.slice(0, 5)} />
            <Reveal className="mt-6">
              <ButtonLink href="/faq" variant="ghost" arrow className="px-0">
                See all FAQs
              </ButtonLink>
            </Reveal>
          </div>
          <div>
            <Reveal>
              <div className="mb-6 flex items-center gap-3 rounded-2xl bg-sky-light/60 px-5 py-4 text-sm text-accent">
                <Clock3 className="size-5 shrink-0" aria-hidden />
                Share your idea and our team will get back to you shortly.
              </div>
              <InquiryForm title="Get a Free Consultation" subtitle="Tell us about your project. No commitment required." />
            </Reveal>
          </div>
        </div>
      </section>

      <div className="pt-20 sm:pt-28">
        <CtaSection phoneHref={settings.phoneHref} />
      </div>
    </>
  );
}
