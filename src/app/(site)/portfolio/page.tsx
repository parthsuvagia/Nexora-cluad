import type { Metadata } from "next";
import { CtaSection } from "@/components/site/cta-section";
import { PortfolioGrid } from "@/components/site/portfolio-grid";
import { PageHero, StatsSection } from "@/components/site/sections";
import { getSiteSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Explore websites, e-commerce stores, web applications, CRMs and custom software designed and developed by Nexora Infotech.",
  alternates: { canonical: "/portfolio" },
};

export default async function PortfolioPage() {
  const settings = await getSiteSettings();
  return (
    <>
      <PageHero eyebrow="Portfolio" title="Work that turns ideas into digital products" description="Browse the kinds of websites, platforms and software solutions we design and build for growing businesses." />
      <section className="pb-24" aria-label="Projects">
        <div className="container-x">
          <PortfolioGrid />
        </div>
      </section>
      <StatsSection className="pb-24 sm:pb-32" />
      <div>
        <CtaSection title="Have a project in mind?" text="Let's turn it into your next success story. Tell us what you want to build and we'll show you how." phoneHref={settings.phoneHref} />
      </div>
    </>
  );
}
