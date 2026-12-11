import type { Metadata } from "next";
import { Info } from "lucide-react";
import { projects } from "@/content/portfolio";
import { CtaSection } from "@/components/site/cta-section";
import { PortfolioGrid } from "@/components/site/portfolio-grid";
import { ConceptBadge, PageHero } from "@/components/site/sections";
import { getSiteSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Explore websites, e-commerce stores, web applications, CRMs and custom software designed and developed by Nexora Infotech.",
  alternates: { canonical: "/portfolio" },
};

export default async function PortfolioPage() {
  const settings = await getSiteSettings();
  const hasConcepts = projects.some((p) => p.sample);
  return (
    <>
      <PageHero eyebrow="Portfolio" title="Work that turns ideas into digital products" description="Browse the kinds of websites, platforms and software solutions we design and build for growing businesses." />
      <section className="pb-20 sm:pb-28" aria-label="Projects">
        <div className="container-x">
          {hasConcepts && (
            <div className="mb-10 flex items-start gap-3 rounded-2xl border border-amber-200/70 bg-amber-50/60 p-4 text-sm leading-relaxed text-amber-900 sm:items-center">
              <Info className="mt-0.5 size-4 shrink-0 text-amber-600 sm:mt-0" aria-hidden />
              <p>
                Projects marked <ConceptBadge className="mx-1 align-middle" /> are design concepts created by Nexora to illustrate our capabilities. They are not client projects and use fictional data. Client case studies will be added here as they are cleared for publication.
              </p>
            </div>
          )}
          <PortfolioGrid />
        </div>
      </section>
      <CtaSection title="Have a project in mind?" text="Let's turn it into your next success story. Tell us what you want to build and we'll show you how." phoneHref={settings.phoneHref} />
    </>
  );
}
