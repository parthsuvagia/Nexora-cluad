import type { Metadata } from "next";
import Image from "next/image";
import { Handshake, MessageSquare, Sparkles } from "lucide-react";
import { founders, foundersMessage } from "@/content/about";
import { CtaSection } from "@/components/site/cta-section";
import { PageHero } from "@/components/site/sections";
import { LinkedInIcon } from "@/components/ui/brand-icons";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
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

const principles = [
  { I: MessageSquare, title: "Listen first", text: "Every engagement starts with understanding your business, not with a technology pitch." },
  { I: Sparkles, title: "Craft in the details", text: "Thoughtful design and clean engineering, because quality is what clients feel every day." },
  { I: Handshake, title: "Partnership for the long run", text: "Honest estimates, clear communication and support that continues after launch." },
];

export default async function FoundersPage() {
  const settings = await getSiteSettings();
  return (
    <>
      <PageHero eyebrow="Founders" title="The people behind Nexora Infotech" description="Our founders lead with a simple promise: build technology that genuinely moves our clients' businesses forward." />

      <section className="pb-20 sm:pb-28" aria-label="Founder profiles">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {founders.map((f, i) => (
            <Reveal key={f.name} delay={i * 0.1}>
              <article className="group card card-hover flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[4/3.4] overflow-hidden bg-gradient-to-br from-sky-light via-white to-sky-mist">
                  <div aria-hidden className="grid-bg noise-mask absolute inset-0" />
                  {f.photo ? (
                    <Image src={f.photo} alt={`Portrait of ${f.name}`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-[1.03]" />
                  ) : (
                    <div aria-hidden className="absolute inset-0 grid place-items-center">
                      <span className="relative grid size-44 place-items-center rounded-full bg-gradient-to-br from-accent to-primary shadow-[0_30px_60px_-24px_rgba(8,127,184,0.8)] ring-[14px] ring-white/70 sm:size-52">
                        <span className="font-display text-6xl font-extrabold tracking-[-0.05em] text-white sm:text-7xl">{initials(f.name)}</span>
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-ink sm:text-[1.75rem]">{f.name}</h2>
                      <p className="mt-1.5 font-semibold text-accent">{f.role}, Nexora Infotech</p>
                    </div>
                    {f.linkedin && (
                      <a href={f.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${f.name} on LinkedIn`} className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-muted transition hover:border-accent hover:bg-accent hover:text-white">
                        <LinkedInIcon className="size-4" />
                      </a>
                    )}
                  </div>
                  {f.intro && <p className="mt-5 leading-relaxed">{f.intro}</p>}
                  {f.philosophy && <blockquote className="mt-5 rounded-2xl bg-sky-light/70 p-5 leading-relaxed text-ink">“{f.philosophy}”</blockquote>}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="vision-title">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Leadership" id="vision-title" title="Leading with craft, honesty and partnership" description="Great technology starts with listening. Every project is guided by clear communication, thoughtful design and a long-term commitment to client success." />
          <Stagger className="mt-14 grid gap-4 md:grid-cols-3">
            {principles.map(({ I, title, text }, i) => (
              <StaggerItem key={title}>
                <div className="card h-full p-7">
                  <div className="flex items-center justify-between">
                    <span className="icon-tile">
                      <I className="size-5" aria-hidden />
                    </span>
                    <span className="num-gradient font-display text-5xl font-extrabold leading-none tracking-[-0.05em]">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink">{title}</h3>
                  <p className="mt-2 leading-relaxed">{text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {foundersMessage && (
        <section className="section" aria-labelledby="message-title">
          <div className="container-x max-w-4xl">
            <h2 id="message-title" className="kicker">
              A message from our founders
            </h2>
            <Reveal>
              <p className="mt-8 font-display text-[clamp(1.5rem,2.8vw,2.2rem)] font-semibold leading-[1.3] tracking-[-0.025em] text-ink">{foundersMessage}</p>
              <p className="mt-8 font-semibold text-ink">Parth Suvagia &amp; Vimla Shiroya</p>
            </Reveal>
          </div>
        </section>
      )}

      <CtaSection phoneHref={settings.phoneHref} />
    </>
  );
}
