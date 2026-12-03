import type { Metadata } from "next";
import Image from "next/image";
import { founders, foundersMessage, timeline } from "@/content/about";
import { CtaSection } from "@/components/site/cta-section";
import { PageHero } from "@/components/site/sections";
import { LinkedInIcon } from "@/components/ui/brand-icons";
import { ImageReveal, Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { getSiteSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Our Founders",
  description: "Meet Parth Suvagia and Vimla Shiroya, the founders of Nexora Infotech, and learn about their vision for technology-driven business growth.",
  alternates: { canonical: "/founders" },
};

const initials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("");

export default async function FoundersPage() {
  const settings = await getSiteSettings();
  return (
    <>
      <PageHero eyebrow="Founders" title="The people behind Nexora Infotech" description="Our founders lead with a simple promise: build technology that genuinely moves our clients' businesses forward." />

      <section className="pb-24 sm:pb-32" aria-label="Founder profiles">
        <div className="container-x grid gap-x-10 gap-y-16 md:grid-cols-2">
          {founders.map((f, i) => (
            <article key={f.name}>
              <ImageReveal delay={i * 0.12} className="rounded-[1.25rem]">
                <div className="relative aspect-[4/4.6] overflow-hidden rounded-[1.25rem] bg-gradient-to-br from-sky-light via-sky-100 to-sky-200">
                  {f.photo ? (
                    <Image src={f.photo} alt={`Portrait of ${f.name}`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                  ) : (
                    <span aria-hidden className="absolute inset-0 grid place-items-center font-display text-[clamp(7rem,18vw,14rem)] font-extrabold tracking-[-0.06em] text-white/80">
                      {initials(f.name)}
                    </span>
                  )}
                </div>
              </ImageReveal>
              <Reveal className="mt-8">
                <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-6">
                  <div>
                    <h2 className="t-h3 text-[2rem]">{f.name}</h2>
                    <p className="mt-2 font-medium text-accent">{f.role}, Nexora Infotech</p>
                  </div>
                  {f.linkedin && (
                    <a href={f.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${f.name} on LinkedIn`} className="grid size-11 place-items-center rounded-full border border-slate-300 text-slate-600 transition hover:border-accent hover:bg-accent hover:text-white">
                      <LinkedInIcon className="size-4" />
                    </a>
                  )}
                </div>
                {f.intro && <p className="mt-6 text-lg leading-relaxed text-muted">{f.intro}</p>}
                {f.philosophy && <blockquote className="mt-6 border-l-2 border-primary pl-5 text-lg leading-relaxed text-ink">{f.philosophy}</blockquote>}
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="vision-title">
        <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading id="vision-title" title="Leading with craft, honesty and partnership" description="Great technology starts with listening. Every project is guided by clear communication, thoughtful design and a long-term commitment to client success." />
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

      {foundersMessage && (
        <section className="section" aria-labelledby="message-title">
          <div className="container-x max-w-4xl">
            <h2 id="message-title" className="kicker">
              A message from our founders
            </h2>
            <Reveal>
              <p className="mt-8 font-display text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-[1.25] tracking-[-0.03em] text-ink">{foundersMessage}</p>
              <p className="mt-8 font-semibold text-ink">Parth Suvagia & Vimla Shiroya</p>
            </Reveal>
          </div>
        </section>
      )}

      <CtaSection phoneHref={settings.phoneHref} />
    </>
  );
}
