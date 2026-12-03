import type { Metadata } from "next";
import Image from "next/image";
import { coreValues, story, mission, vision, timeline, teamRoles } from "@/content/about";
import { shots } from "@/content/media";
import { CtaSection } from "@/components/site/cta-section";
import { PageHero, StatsSection, TechMarquee } from "@/components/site/sections";
import { ButtonLink } from "@/components/ui/button";
import { ImageReveal, Parallax, Reveal, ScrollText, Stagger, StaggerItem } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { getSiteSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Nexora Infotech: a technology-driven software development company in Surat helping businesses grow with customized digital solutions.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const settings = await getSiteSettings();
  return (
    <>
      <PageHero eyebrow="About Nexora" title="Technology, innovation and ideas that create impact." description={settings.companyDescription} />

      {/* Wide image band */}
      <section aria-hidden className="container-x">
        <ImageReveal className="rounded-[1.25rem] bg-sky-light">
          <div className="grid grid-cols-12 items-end gap-4 p-4 sm:gap-8 sm:p-10">
            <Parallax offset={30} className="col-span-8">
              <div className="frame">
                <Image src={shots.dashboard.src} alt="" width={shots.dashboard.w} height={shots.dashboard.h} sizes="60vw" className="h-auto w-full" />
              </div>
            </Parallax>
            <Parallax offset={70} className="col-span-4">
              <div className="frame">
                <Image src={shots.portal.src} alt="" width={shots.portal.w} height={shots.portal.h} sizes="30vw" className="h-auto w-full" />
              </div>
              <div className="frame mt-4 sm:mt-8">
                <Image src={shots.store.src} alt="" width={shots.store.w} height={shots.store.h} sizes="30vw" className="h-auto w-full" />
              </div>
            </Parallax>
          </div>
        </ImageReveal>
      </section>

      <StatsSection className="pt-16 sm:pt-24" />

      <section className="section" aria-labelledby="story-title">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="story-title" title="From a bold idea to a trusted technology partner" />
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-muted lg:col-span-6 lg:col-start-7">
            {story.map((p, i) => (
              <Reveal key={i} delay={0.05 * i}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white" aria-label="Mission and vision">
        <div className="container-x space-y-20">
          <div className="grid gap-6 lg:grid-cols-12">
            <h2 className="kicker lg:col-span-3">Our mission</h2>
            <ScrollText className="font-display text-[clamp(1.6rem,3vw,2.6rem)] font-semibold leading-[1.2] tracking-[-0.03em] text-ink lg:col-span-9" text={mission} />
          </div>
          <div className="grid gap-6 lg:grid-cols-12">
            <h2 className="kicker lg:col-span-3">Our vision</h2>
            <ScrollText className="font-display text-[clamp(1.6rem,3vw,2.6rem)] font-semibold leading-[1.2] tracking-[-0.03em] text-ink lg:col-span-9" text={vision} />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="values-title">
        <div className="container-x">
          <SectionHeading id="values-title" title="The principles behind every project" />
          <Stagger className="mt-16 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((v) => (
              <StaggerItem key={v.title} className="border-t border-slate-200 py-8">
                <h3 className="font-display text-xl font-bold tracking-[-0.02em]">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{v.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="timeline-title">
        <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading id="timeline-title" title="How we got here" description="From custom websites to software, CRMs and web applications." />
          </div>
          <ol className="border-t border-slate-200">
            {timeline.map((t) => (
              <Reveal as="li" key={t.title} className="grid gap-2 border-b border-slate-200 py-8 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <span className="text-sm font-semibold text-accent">{t.period}</span>
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-[-0.03em]">{t.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{t.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="team-title">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading id="team-title" title="A multidisciplinary team, one shared goal" description="Designers, engineers, testers and project managers working together to deliver your project with care." />
            <Reveal>
              <ButtonLink href="/founders" variant="secondary" arrow>
                Meet our founders
              </ButtonLink>
            </Reveal>
          </div>
          <Stagger className="mt-16 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {teamRoles.map((r) => (
              <StaggerItem key={r.role} className="border-t border-slate-200 py-8">
                <h3 className="font-display text-xl font-bold tracking-[-0.02em]">{r.role}</h3>
                <p className="mt-3 leading-relaxed text-muted">{r.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="overflow-hidden border-y border-slate-200 py-10" aria-label="Technology expertise">
        <TechMarquee />
      </section>

      <CtaSection phoneHref={settings.phoneHref} />
    </>
  );
}
