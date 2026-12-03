import type { Metadata } from "next";
import Image from "next/image";
import { Quote, UserRound } from "lucide-react";
import { founders, foundersMessage, timeline } from "@/content/about";
import { CtaSection } from "@/components/site/cta-section";
import { PageHero } from "@/components/site/sections";
import { LinkedInIcon } from "@/components/ui/brand-icons";
import { Reveal, Stagger, StaggerItem, TiltCard } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { getSiteSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Our Founders",
  description: "Meet Parth Suvagia and Vimla Shiroya, the founders of Nexora Infotech, and learn about their vision for technology-driven business growth.",
  alternates: { canonical: "/founders" },
};

export default async function FoundersPage() {
  const settings = await getSiteSettings();
  return (
    <>
      <PageHero eyebrow="Leadership" title="The people behind Nexora Infotech" description="Our founders lead with a simple promise: build technology that genuinely moves our clients' businesses forward." />

      <section className="pb-20" aria-label="Founder profiles">
        <div className="container-x">
          <Stagger className="grid gap-8 md:grid-cols-2">
            {founders.map((f) => (
              <StaggerItem key={f.name}>
                <TiltCard intensity={5} className="h-full rounded-[2rem]">
                  <article className="card h-full overflow-hidden rounded-[2rem]">
                    <div className="relative aspect-[4/3.4] overflow-hidden bg-gradient-to-br from-sky-100 via-sky-50 to-white">
                      {f.photo ? (
                        <Image src={f.photo} alt={`Portrait of ${f.name}`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                      ) : (
                        <div className="absolute inset-0 grid place-items-center">
                          <div className="grid-bg noise-mask absolute inset-0" />
                          <div className="relative text-center">
                            <div className="mx-auto grid size-36 place-items-center rounded-full bg-gradient-to-br from-primary to-accent text-white shadow-glow sm:size-44">
                              <UserRound className="size-20 sm:size-24" strokeWidth={1.2} aria-hidden />
                            </div>
                            <p className="mt-4 text-xs font-medium uppercase tracking-wider text-muted">Portrait coming soon</p>
                          </div>
                        </div>
                      )}
                      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
                    </div>
                    <div className="p-8 pt-2">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h2 className="text-2xl font-bold sm:text-3xl">{f.name}</h2>
                          <p className="mt-1 font-semibold text-accent">{f.role}, Nexora Infotech</p>
                        </div>
                        {f.linkedin && (
                          <a href={f.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${f.name} on LinkedIn`} className="grid size-10 place-items-center rounded-full border border-line text-slate-500 hover:border-secondary hover:text-accent">
                            <LinkedInIcon className="size-4" />
                          </a>
                        )}
                      </div>
                      <p className="mt-5 leading-relaxed text-muted">{f.intro}</p>
                      <div className="mt-6 rounded-2xl bg-sky-light/50 p-5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-accent">Leadership philosophy</p>
                        <p className="mt-2 text-sm italic leading-relaxed text-slate-600">{f.philosophy}</p>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="vision-title">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="Vision & Leadership" title={<span id="vision-title">Leading with craft, honesty and partnership</span>} description="Our founders believe great technology starts with listening. Every project is guided by clear communication, thoughtful design and a long-term commitment to client success." />
          </div>
          <div>
            <SectionHeading align="left" eyebrow="Company Journey" title="How we got here" />
            <ol className="mt-8 space-y-5">
              {timeline.map((t, i) => (
                <Reveal as="li" key={t.title} delay={0.05 * i} className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sky-light font-display text-sm font-bold text-accent">{i + 1}</span>
                  <div>
                    <h3 className="font-bold">{t.title}</h3>
                    <p className="mt-1 text-sm text-muted">{t.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="message-title">
        <div className="container-x">
          <Reveal>
            <div className="glass relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] p-8 text-center sm:p-14">
              <Quote className="mx-auto size-12 text-sky-200" aria-hidden />
              <h2 id="message-title" className="mt-4 text-2xl font-bold sm:text-3xl">
                A message from our founders
              </h2>
              <p className="mt-6 text-lg italic leading-relaxed text-slate-600">{foundersMessage}</p>
              <p className="mt-8 font-display font-bold text-ink">Parth Suvagia & Vimla Shiroya</p>
              <p className="text-sm text-muted">Founders, Nexora Infotech</p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaSection phoneHref={settings.phoneHref} />
    </>
  );
}
