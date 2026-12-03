import type { Metadata } from "next";
import Image from "next/image";
import { services } from "@/content/services";
import { serviceShot, shots } from "@/content/media";
import { CtaSection } from "@/components/site/cta-section";
import { InquiryForm } from "@/components/site/inquiry-form";
import { CheckList, PageHero, ProcessSection } from "@/components/site/sections";
import { ButtonLink } from "@/components/ui/button";
import { ImageReveal, LineReveal, Parallax, Reveal } from "@/components/ui/motion";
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
        <nav aria-label="Services" className="flex max-w-md flex-wrap gap-x-5 gap-y-2 lg:justify-end">
          {services.map((s) => (
            <a key={s.slug} href={`#${s.slug}`} className="link-underline text-sm font-medium text-slate-600 hover:text-ink">
              {s.name}
            </a>
          ))}
        </nav>
      </PageHero>

      {services.map((s, i) => {
        const shot = shots[serviceShot[s.slug]];
        return (
          <section key={s.slug} id={s.slug} className={cn("section scroll-mt-24", i % 2 === 0 && "bg-white")} aria-labelledby={`${s.slug}-title`}>
            <div className="container-x">
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-5">
                  <h2 id={`${s.slug}-title`} className="t-h2">
                    <LineReveal text={s.name} />
                  </h2>
                  <Reveal delay={0.1}>
                    <p className="t-lead mt-6">{settings.serviceSummaries[s.slug] || s.description}</p>
                  </Reveal>
                  <Reveal delay={0.15}>
                    <CheckList className="mt-8" items={s.benefits.slice(0, 3)} />
                  </Reveal>
                  <Reveal delay={0.2}>
                    <div className="mt-10 flex flex-wrap gap-3">
                      <ButtonLink href={`/services/${s.slug}`} arrow>
                        Explore {s.name.toLowerCase()}
                      </ButtonLink>
                      <ButtonLink href={`/services/${s.slug}#inquiry`} variant="secondary">
                        {s.cta}
                      </ButtonLink>
                    </div>
                  </Reveal>
                </div>
                <div className="lg:col-span-7">
                  <ImageReveal className="rounded-[1.25rem] bg-sky-light">
                    <div className="p-4 sm:p-8">
                      <Parallax offset={20}>
                        <div className="frame">
                          <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} sizes="(min-width: 1024px) 55vw, 100vw" className="h-auto w-full" />
                        </div>
                      </Parallax>
                    </div>
                  </ImageReveal>
                  <Reveal delay={0.1}>
                    <ul className="mt-8 flex flex-wrap gap-2">
                      {s.offerings.map((o) => (
                        <li key={o} className="rounded-full border border-slate-300/80 px-3.5 py-1.5 text-sm text-slate-600">
                          {o}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <ProcessSection />

      <section className="section" aria-labelledby="services-inquiry">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.15fr]">
          <SectionHeading id="services-inquiry" title="Not sure which service fits? Let's talk." description="Describe your goal and we'll recommend the right solution, technology and roadmap for your business." />
          <Reveal>
            <InquiryForm source="service_form" title="Request a proposal" subtitle="We usually respond within one business day." />
          </Reveal>
        </div>
      </section>

      <CtaSection phoneHref={settings.phoneHref} />
    </>
  );
}
