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
        <nav aria-label="FAQ categories" className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <a key={c} href={`#${slug(c)}`} className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-soft transition hover:border-secondary hover:text-accent">
              {c}
            </a>
          ))}
        </nav>
      </PageHero>

      <section className="pb-24" aria-label="Questions">
        <div className="container-x max-w-4xl space-y-14">
          {categories.map((c) => (
            <div key={c} id={slug(c)} className="scroll-mt-28">
              <Reveal>
                <h2 className="mb-5 text-2xl font-bold">{c}</h2>
              </Reveal>
              <FaqAccordion items={settings.faqs.filter((f) => f.category === c)} />
            </div>
          ))}
        </div>
      </section>

      <CtaSection title="Still have questions?" text="Talk to our team directly. We'll answer your questions and help you plan the right solution." phoneHref={settings.phoneHref} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
