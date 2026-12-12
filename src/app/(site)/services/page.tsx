import type { Metadata } from "next";
import Image from "next/image";
import { services } from "@/content/services";
import { serviceShot, shots } from "@/content/media";
import { CtaSection } from "@/components/site/cta-section";
import { InquiryForm } from "@/components/site/inquiry-form";
import { CheckList, PageHero, ProcessSection } from "@/components/site/sections";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { ImageReveal, LineReveal, Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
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
        eyebrow="Services"
        title="Technology services that power business growth"
        description="Five core services, one goal: digital products that make your business faster, smarter and easier to grow."
      >
        <nav aria-label="Jump to a service" className="flex flex-wrap gap-2">
          {services.map((s) => (
            <a key={s.slug} href={`#${s.slug}`} className="group inline-flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-4 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent">
              <span className="grid size-7 place-items-center rounded-full bg-sky-light text-accent">
                <Icon name={s.icon} className="size-3.5" />
              </span>
              {s.name}
            </a>
          ))}
        </nav>
      </PageHero>

      {services.map((s, i) => {
        const shot = shots[serviceShot[s.slug]];
        const flip = i % 2 === 1;
        return (
          <section key={s.slug} id={s.slug} className={cn("section scroll-mt-20", i % 2 === 0 && "bg-white")} aria-labelledby={`${s.slug}-title`}>
            <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className={cn("lg:col-span-5", flip && "lg:order-2")}>
                <Reveal y={12}>
                  <div className="flex items-center gap-3">
                    <span className="icon-tile">
                      <Icon name={s.icon} className="size-5" />
                    </span>
                    <span className="font-display text-sm font-bold tabular-nums text-slate-300">{String(i + 1).padStart(2, "0")} / 05</span>
                  </div>
                </Reveal>
                <h2 id={`${s.slug}-title`} className="t-h2 mt-6">
                  <LineReveal text={s.name} />
                </h2>
                <Reveal delay={0.08}>
                  <p className="mt-3 font-display text-lg font-semibold tracking-[-0.01em] text-accent">{s.headline}</p>
                  <p className="t-lead mt-4">{settings.serviceSummaries[s.slug] || s.description}</p>
                </Reveal>
                <Reveal delay={0.14}>
                  <CheckList className="mt-7" items={s.benefits.slice(0, 3)} />
                </Reveal>
                <Reveal delay={0.2}>
                  <div className="mt-9 flex flex-wrap gap-3">
                    <ButtonLink href={`/services/${s.slug}`} arrow>
                      Learn more
                    </ButtonLink>
                    <ButtonLink href={`/services/${s.slug}#inquiry`} variant="secondary">
                      {s.cta}
                    </ButtonLink>
                  </div>
                </Reveal>
              </div>
              <div className={cn("lg:col-span-7", flip && "lg:order-1")}>
                <ImageReveal className="rounded-[1.75rem]">
                  <div className="relative bg-gradient-to-br from-sky-light to-sky-mist p-5 sm:p-9">
                    <div aria-hidden className="dot-bg absolute inset-0 opacity-60" />
                    <BrowserFrame url={`${s.slug.split("-")[0]}.yourbusiness.in`} className="relative">
                      <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} sizes="(min-width: 1024px) 55vw, 100vw" className="h-auto w-full" />
                    </BrowserFrame>
                  </div>
                </ImageReveal>
                <Reveal delay={0.1}>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${s.name} offerings`}>
                    {s.offerings.map((o) => (
                      <li key={o} className="chip">
                        {o}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}

      <ProcessSection className="bg-surface" />

      <section className="section bg-white" aria-labelledby="services-inquiry">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <SectionHeading eyebrow="Free consultation" id="services-inquiry" title="Not sure which service fits? Let's talk." description="Describe your goal and we'll recommend the right solution, technology and roadmap for your business." />
          <Reveal>
            <InquiryForm source="service_form" title="Request a proposal" subtitle="We usually respond within one business day." />
          </Reveal>
        </div>
      </section>

      <CtaSection phoneHref={settings.phoneHref} />
    </>
  );
}
