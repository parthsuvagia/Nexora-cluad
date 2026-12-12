import type { Metadata } from "next";
import { CtaSection } from "@/components/site/cta-section";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { PageHero } from "@/components/site/sections";
import { ButtonLink } from "@/components/ui/button";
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
      <PageHero eyebrow="FAQ" title="Frequently asked questions" description="Everything you need to know about working with Nexora Infotech. Can't find your answer? Ask our AI assistant or contact our team." />

      <section className="pb-20 sm:pb-28" aria-label="Questions">
        <div className="container-x grid gap-10 lg:grid-cols-[17rem_1fr] lg:gap-14">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <nav aria-label="FAQ categories" className="fade-x -mx-5 overflow-x-auto px-5 pb-2 lg:mx-0 lg:overflow-visible lg:px-0 lg:[mask-image:none]">
              <ul className="flex w-max gap-2 lg:w-auto lg:flex-col lg:gap-1">
                {categories.map((c) => (
                  <li key={c}>
                    <a href={`#${slug(c)}`} className="flex items-center justify-between gap-3 whitespace-nowrap rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-ink/80 transition hover:border-accent/30 hover:text-accent lg:rounded-xl lg:border-transparent lg:bg-transparent lg:hover:bg-white">
                      {c}
                      <span className="rounded-full bg-sky-light px-2 py-0.5 text-xs text-accent">{settings.faqs.filter((f) => f.category === c).length}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-6 hidden rounded-2xl bg-gradient-to-br from-accent to-primary p-6 text-white lg:block">
              <p className="font-display text-lg font-bold">Still have a question?</p>
              <p className="mt-2 text-sm text-white/85">Our team usually replies within one business day.</p>
              <ButtonLink href="/contact" variant="white" size="sm" className="mt-5" arrow>
                Contact us
              </ButtonLink>
            </div>
          </aside>
          <div className="space-y-14">
            {categories.map((c) => (
              <div key={c} id={slug(c)} className="scroll-mt-28">
                <Reveal>
                  <h2 className="flex items-center gap-3 font-display text-2xl font-bold tracking-[-0.025em]">
                    <span className="h-6 w-1 rounded-full bg-gradient-to-b from-accent to-primary" aria-hidden />
                    {c}
                  </h2>
                </Reveal>
                <FaqAccordion className="mt-6" items={settings.faqs.filter((f) => f.category === c)} defaultOpen={null} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection title="Still have questions?" text="Talk to our team directly. We'll answer your questions and help you plan the right solution." phoneHref={settings.phoneHref} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
