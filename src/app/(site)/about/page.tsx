import type { Metadata } from "next";
import Image from "next/image";
import { Compass, Rocket } from "lucide-react";
import { coreValues, story, mission, vision, timeline, teamRoles } from "@/content/about";
import { shots } from "@/content/media";
import { CtaSection } from "@/components/site/cta-section";
import { PageHero, StatsSection, TrustStrip } from "@/components/site/sections";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { getSiteSettings } from "@/lib/settings";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Nexora Infotech: a technology-driven software development company in Surat helping businesses grow with customized digital solutions.",
  alternates: { canonical: "/about" },
};

function AboutCollage() {
  return (
    <div className="relative mx-auto aspect-[1/0.85] w-full max-w-[560px]" aria-hidden>
      <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(closest-side,rgba(39,188,208,0.2),transparent)]" />
      <div className="animate-float-slow absolute left-0 top-[6%] w-[78%]">
        <BrowserFrame url="app.yourbusiness.in/overview">
          <Image src={shots.dashboard.src} alt="" width={shots.dashboard.w} height={shots.dashboard.h} priority sizes="(min-width: 1024px) 440px, 78vw" className="h-auto w-full" />
        </BrowserFrame>
      </div>
      <div className="animate-float absolute bottom-0 right-0 w-[56%] [animation-delay:-3s]">
        <BrowserFrame url="portal.yourbusiness.in" compact>
          <Image src={shots.portal.src} alt="" width={shots.portal.w} height={shots.portal.h} sizes="320px" className="h-auto w-full" />
        </BrowserFrame>
      </div>
      <div className="absolute bottom-[8%] left-[6%] size-20 overflow-hidden rounded-3xl bg-navy shadow-[0_20px_40px_-16px_rgba(16,45,70,0.6)] ring-4 ring-white sm:size-24">
        <Image src="/brand/n-symbol.webp" alt="" fill sizes="96px" className="object-cover" />
      </div>
    </div>
  );
}

export default async function AboutPage() {
  const settings = await getSiteSettings();
  return (
    <>
      <PageHero
        eyebrow="About Nexora"
        crumbs={[]}
        title="Technology, innovation and ideas that create impact"
        description={settings.companyDescription}
        aside={<AboutCollage />}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact" size="lg" arrow>
            Start Your Project
          </ButtonLink>
          <ButtonLink href="/founders" size="lg" variant="secondary">
            Meet the founders
          </ButtonLink>
        </div>
      </PageHero>

      <StatsSection className="pb-6 pt-0" />

      {/* Story */}
      <section className="section" aria-labelledby="story-title">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Our story" id="story-title" title="From a bold idea to a trusted technology partner" />
          </div>
          <div className="relative lg:col-span-7">
            <span aria-hidden className="absolute bottom-2 left-0 top-2 w-[2px] rounded-full bg-gradient-to-b from-accent via-primary to-transparent" />
            <div className="space-y-6 pl-7 text-lg leading-relaxed">
              {story.map((p, i) => (
                <Reveal key={i} delay={0.05 * i}>
                  <p className={cn(i === 0 && "font-display text-xl font-semibold leading-snug tracking-[-0.015em] text-ink sm:text-2xl")}>{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="section bg-white" aria-label="Mission and vision">
        <div className="container-x grid gap-5 md:grid-cols-2">
          {[
            { title: "Our mission", text: mission, I: Rocket },
            { title: "Our vision", text: vision, I: Compass },
          ].map(({ title, text, I }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <div className={cn("relative h-full overflow-hidden rounded-[1.75rem] p-8 sm:p-10", i === 0 ? "bg-gradient-to-br from-accent to-primary text-white" : "soft-panel")}>
                <div aria-hidden className={cn("absolute -right-16 -top-16 size-56 rounded-full", i === 0 ? "bg-white/10" : "bg-white/70")} />
                <span className={cn("relative grid size-12 place-items-center rounded-2xl", i === 0 ? "bg-white/15 text-white" : "bg-white text-accent shadow-sm")}>
                  <I className="size-5" aria-hidden />
                </span>
                <h2 className={cn("relative mt-6 text-sm font-bold uppercase tracking-[0.16em]", i === 0 ? "text-white/85" : "text-accent")}>{title}</h2>
                <p className={cn("relative mt-3 font-display text-[clamp(1.35rem,2.2vw,1.8rem)] font-semibold leading-snug tracking-[-0.02em]", i === 0 ? "text-white" : "text-ink")}>{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="section" aria-labelledby="values-title">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Core values" id="values-title" title="The principles behind every project" />
          <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((v) => (
              <StaggerItem key={v.title}>
                <div className="group card card-hover h-full p-7">
                  <span className="icon-tile-soft transition-colors duration-500 group-hover:bg-accent group-hover:text-white">
                    <Icon name={v.icon} className="size-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold tracking-[-0.02em] text-ink">{v.title}</h3>
                  <p className="mt-2 leading-relaxed">{v.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Journey */}
      <section className="section bg-white" aria-labelledby="timeline-title">
        <div className="container-x">
          <SectionHeading eyebrow="Our journey" id="timeline-title" title="How we got here" description="From custom websites to software, CRMs and web applications." />
          <ol className="relative mt-14 grid gap-5 md:grid-cols-4">
            <span aria-hidden className="absolute left-0 right-0 top-[1.15rem] hidden h-[2px] bg-gradient-to-r from-accent via-primary to-line md:block" />
            {timeline.map((t, i) => (
              <Reveal as="li" key={t.title} delay={i * 0.08} className="relative">
                <span className="relative z-10 grid size-9 place-items-center rounded-full bg-gradient-to-br from-accent to-primary font-display text-xs font-bold text-white ring-[6px] ring-white">{i + 1}</span>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-accent">{t.period}</p>
                <h3 className="mt-2 font-display text-xl font-bold tracking-[-0.02em] text-ink">{t.title}</h3>
                <p className="mt-2 leading-relaxed">{t.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Team */}
      <section className="section" aria-labelledby="team-title">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Our team" id="team-title" title="A multidisciplinary team, one shared goal" description="Designers, engineers, testers and project managers working together to deliver your project with care." />
            <Reveal>
              <ButtonLink href="/founders" variant="secondary" arrow>
                Meet our founders
              </ButtonLink>
            </Reveal>
          </div>
          <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {teamRoles.map((r, i) => (
              <StaggerItem key={r.role}>
                <div className="card flex h-full items-start gap-4 p-6">
                  <span className="font-display text-3xl font-extrabold leading-none tracking-[-0.04em] num-gradient">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-ink">{r.role}</h3>
                    <p className="mt-1.5 leading-relaxed">{r.text}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <TrustStrip />

      <CtaSection phoneHref={settings.phoneHref} />
    </>
  );
}
