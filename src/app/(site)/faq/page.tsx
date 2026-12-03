import type { Metadata } from "next";
import { CtaSection } from "@/components/site/cta-section";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { PageHero } from "@/components/site/sections";
import { Reveal } from "@/components/ui/motion";
import { getSiteSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers about website development, software and CRM development, timelines, pricing, maintenance, hosting and support at Nexora Infotech.",
  alternates: { canonical: "/faq" },
};

export default async function FaqPage() {
  const settings = await getSiteSettings();
  const categories = Array.from(new Set(settings.faqs.map((f) => f.category)));
  const slug = (c: string) => c.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: settings.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };

  return (
    <>
      <PageHero eyebrow="FAQ" title="Frequently asked questions" description="Everything you need to know about working with Nexora Infotech. Can't find your answer? Ask our AI assistant or contact our team.">
        <nav aria-label="FAQ categories" className="flex max-w-md flex-wrap gap-x-5 gap-y-2 lg:justify-end">
          {categories.map((c) => (
            <a key={c} href={`#${slug(c)}`} className="link-underline text-sm font-medium text-slate-600 hover:text-ink">
              {c}
            </a>
          ))}
        </nav>
      </PageHero>

      <section className="pb-24" aria-label="Questions">
        <div className="container-x space-y-20">
          {categories.map((c) => (
            <div key={c} id={slug(c)} className="grid scroll-mt-28 gap-6 lg:grid-cols-12">
              <Reveal className="lg:col-span-4">
                <h2 className="font-display text-2xl font-bold tracking-[-0.03em] lg:sticky lg:top-32">{c}</h2>
              </Reveal>
              <FaqAccordion className="lg:col-span-8" items={settings.faqs.filter((f) => f.category === c)} />
            </div>
          ))}
        </div>
      </section>

      <CtaSection title="Still have questions?" text="Talk to our team directly. We'll answer your questions and help you plan the right solution." phoneHref={settings.phoneHref} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
