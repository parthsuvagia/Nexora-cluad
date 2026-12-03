import type { Metadata } from "next";
import { Compass, Eye, Rocket } from "lucide-react";
import { coreValues, story, mission, vision, timeline, teamRoles } from "@/content/about";
import { CtaSection } from "@/components/site/cta-section";
import { PageHero, StatsSection, TechMarquee } from "@/components/site/sections";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Reveal, Stagger, StaggerItem, TiltCard } from "@/components/ui/motion";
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
      <PageHero eyebrow="About Nexora" title="Technology, Innovation & Ideas That Create Impact." description={settings.companyDescription} />
      <StatsSection compact />

      <section className="section" aria-labelledby="story-title">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-sky-100 bg-gradient-to-br from-white via-sky-50 to-sky-100">
                <div className="grid-bg noise-mask absolute inset-0" />
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                  <p className="font-display text-8xl font-extrabold text-gradient sm:text-9xl">4+</p>
                  <p className="mt-2 font-display text-lg font-semibold text-ink">Years of building</p>
                  <p className="text-sm text-muted">digital solutions</p>
                </div>
                <div className="glass absolute left-6 top-6 rounded-2xl px-4 py-3 animate-float">
                  <p className="font-display text-2xl font-bold text-ink">192+</p>
                  <p className="text-xs text-muted">Websites developed</p>
                </div>
                <div className="glass absolute bottom-6 right-6 rounded-2xl px-4 py-3 animate-float-slow">
                  <p className="font-display text-2xl font-bold text-ink">32+</p>
                  <p className="text-xs text-muted">Custom solutions</p>
                </div>
              </div>
            </div>
          </Reveal>
          <div>
            <SectionHeading align="left" eyebrow="Our Story" title={<span id="story-title">From a bold idea to a trusted technology partner</span>} />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              {story.map((p, i) => (
                <Reveal key={i} delay={0.05 * i}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white" aria-label="Mission and vision">
        <div className="container-x">
          <Stagger className="grid gap-6 md:grid-cols-3">
            {[
              { icon: Rocket, title: "Our Mission", text: mission },
              { icon: Eye, title: "Our Vision", text: vision },
              { icon: Compass, title: "Our Approach", text: "Understand deeply, design thoughtfully, build carefully and support reliably, so every solution delivers real business value." },
            ].map(({ icon: I, title, text }) => (
              <StaggerItem key={title}>
                <TiltCard className="h-full rounded-[var(--radius-card)]">
                  <div className="card h-full p-8">
                    <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent text-white shadow-glow">
                      <I className="size-6" aria-hidden />
                    </span>
                    <h2 className="mt-6 text-2xl font-bold">{title}</h2>
                    <p className="mt-3 leading-relaxed text-muted">{text}</p>
                  </div>
                </TiltCard>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section" aria-labelledby="values-title">
        <div className="container-x">
          <SectionHeading eyebrow="Core Values" title={<span id="values-title">The principles behind every project</span>} />
          <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((v) => (
              <StaggerItem key={v.title}>
                <div className="group card flex h-full gap-5 p-6 transition hover:-translate-y-1 hover:shadow-lift">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-sky-light text-accent transition group-hover:bg-secondary group-hover:text-white">
                    <Icon name={v.icon} className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">{v.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{v.text}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="timeline-title">
        <div className="container-x">
          <SectionHeading eyebrow="Our Journey" title={<span id="timeline-title">Company timeline</span>} />
          <ol className="relative mx-auto mt-14 max-w-3xl">
            <span aria-hidden className="absolute left-5 top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-primary via-sky-200 to-transparent sm:left-1/2" />
            {timeline.map((t, i) => (
              <Reveal as="li" key={t.title} delay={0.05 * i} className={`relative mb-10 pl-14 sm:w-1/2 sm:pl-0 ${i % 2 ? "sm:ml-auto sm:pl-12" : "sm:pr-12 sm:text-right"}`}>
                <span aria-hidden className={`absolute left-3 top-1.5 size-4 rounded-full border-4 border-white bg-secondary shadow-glow ${i % 2 ? "sm:-left-2" : "sm:-right-2 sm:left-auto"}`} />
                <span className="text-xs font-semibold uppercase tracking-wider text-accent">{t.period}</span>
                <h3 className="mt-1 text-lg font-bold">{t.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{t.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="team-title">
        <div className="container-x">
          <SectionHeading eyebrow="Our Team" title={<span id="team-title">A multidisciplinary team, one shared goal</span>} description="Designers, engineers, testers and project managers working together to deliver your project with care." />
          <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {teamRoles.map((r, i) => (
              <StaggerItem key={r.role}>
                <div className="card relative h-full overflow-hidden p-6">
                  <span className="font-display text-5xl font-extrabold text-sky-100">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-lg font-bold">{r.role}</h3>
                  <p className="mt-1.5 text-sm text-muted">{r.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-10 text-center">
            <ButtonLink href="/founders" variant="secondary" arrow>
              Meet our founders
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <section className="pb-20" aria-labelledby="tech-title">
        <div className="container-x">
          <SectionHeading eyebrow="Technology Expertise" title={<span id="tech-title">Modern tools for modern businesses</span>} />
          <div className="mt-10">
            <TechMarquee />
          </div>
        </div>
      </section>

      <CtaSection phoneHref={settings.phoneHref} />
    </>
  );
}
