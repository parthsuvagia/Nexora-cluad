import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Quote } from "lucide-react";
import { processSteps, stats, techStack, whyChoose, type SiteSettings } from "@/content/site";
import { projects, type Project } from "@/content/portfolio";
import { projectShot, shots } from "@/content/media";
import { Counter, ImageReveal, LineReveal, MountReveal, Parallax, Reveal, Stagger, StaggerItem, VelocityMarquee } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Inner-page hero                                                     */
/* ------------------------------------------------------------------ */

export function PageHero({ eyebrow, title, description, children }: { eyebrow: string; title: string; description?: string; children?: React.ReactNode }) {
  return (
    <section className="relative pb-16 pt-36 sm:pb-24 sm:pt-48">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[radial-gradient(60%_60%_at_85%_0%,rgba(186,230,253,0.55),transparent_70%)]" />
      <div className="container-x">
        <MountReveal y={12}>
          <span className="kicker">{eyebrow}</span>
        </MountReveal>
        <h1 className="t-h1 mt-6 max-w-5xl">
          <LineReveal text={title} trigger="mount" delay={0.1} />
        </h1>
        {(description || children) && (
          <div className="mt-10 grid gap-8 border-t border-slate-200 pt-8 lg:grid-cols-[1fr_auto] lg:items-end">
            {description && (
              <MountReveal delay={0.45}>
                <p className="t-lead max-w-2xl">{description}</p>
              </MountReveal>
            )}
            {children && <MountReveal delay={0.55}>{children}</MountReveal>}
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Stats                                                               */
/* ------------------------------------------------------------------ */

export function StatsSection({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <section aria-label="Company statistics" className={cn(compact ? "py-8" : "py-14 sm:py-20", className)}>
      <div className="container-x">
        <Stagger className="grid border-y border-slate-200 sm:grid-cols-3">
          {stats.map((s, i) => (
            <StaggerItem key={s.label} className={cn("py-8 sm:px-8 sm:py-10", i > 0 && "border-t border-slate-200 sm:border-l sm:border-t-0", i === 0 && "sm:pl-0")}>
              <Counter value={s.value} suffix={s.suffix} className="font-display text-6xl font-extrabold tracking-[-0.05em] text-ink sm:text-7xl" />
              <p className="mt-3 text-sm font-medium text-muted sm:text-base">{s.label}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Selected work                                                       */
/* ------------------------------------------------------------------ */

export function ProjectImage({ project, sizes = "100vw", className }: { project: Project; sizes?: string; className?: string }) {
  const shot = shots[projectShot[project.visual]];
  return <Image src={shot.src} alt={`${project.name}: ${shot.alt}`} width={shot.w} height={shot.h} sizes={sizes} className={cn("h-auto w-full", className)} />;
}

export function WorkShowcase({ slugs }: { slugs: string[] }) {
  const items = slugs.map((s) => projects.find((p) => p.slug === s)).filter(Boolean) as Project[];
  return (
    <div className="space-y-24 sm:space-y-36">
      {items.map((p, i) => {
        const href = p.url || `/contact?project=${encodeURIComponent(p.name)}`;
        const flip = i % 2 === 1;
        return (
          <article key={p.slug} className={cn("grid items-center gap-10 lg:grid-cols-12 lg:gap-14")}>
            <div className={cn("lg:col-span-8", flip && "lg:order-2")}>
              <Link href={href} className="group block" aria-label={`${p.name}: ${p.url ? "view project" : "start a similar project"}`}>
                <ImageReveal className="rounded-[1.25rem] bg-sky-light">
                  <div className="p-4 sm:p-8 lg:p-10">
                    <Parallax offset={24}>
                      <div className="frame transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]">
                        <ProjectImage project={p} sizes="(min-width: 1024px) 60vw, 100vw" />
                      </div>
                    </Parallax>
                  </div>
                </ImageReveal>
              </Link>
            </div>
            <div className={cn("lg:col-span-4", flip && "lg:order-1")}>
              <Reveal>
                <p className="text-sm font-medium text-muted">
                  {p.category}
                  {p.sample && <span className="ml-2 rounded-full border border-slate-300 px-2 py-0.5 text-xs text-slate-500">Concept</span>}
                </p>
                <h3 className="t-h3 mt-4">{p.name}</h3>
                <p className="mt-4 leading-relaxed text-muted">{p.description}</p>
                <p className="mt-5 text-sm text-slate-500">{p.tech.join(", ")}</p>
                <Link href={href} className="group mt-8 inline-flex items-center gap-2 font-semibold text-ink">
                  <span className="link-underline">{p.url ? "View project" : "Build something like this"}</span>
                  <ArrowUpRight className="size-4 text-accent transition-transform duration-500 group-hover:rotate-45" aria-hidden />
                </Link>
              </Reveal>
            </div>
          </article>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Why Nexora                                                          */
/* ------------------------------------------------------------------ */

export function WhyChooseSection() {
  return (
    <section className="section" aria-labelledby="why-title">
      <div className="container-x">
        <SectionHeading id="why-title" title="Why businesses choose Nexora Infotech" description="Design quality, engineering discipline and a team that stays with you after launch." />
        <Stagger className="mt-16 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((w) => (
            <StaggerItem key={w.title} className="border-t border-slate-200 py-8">
              <h3 className="font-display text-xl font-bold tracking-[-0.02em]">{w.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{w.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Process (a real sequence, so it is numbered)                        */
/* ------------------------------------------------------------------ */

export function ProcessSection() {
  return (
    <section className="section bg-white" aria-labelledby="process-title">
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading id="process-title" title="How a project runs, from first call to launch" description="Six clear stages keep your project transparent, predictable and focused on results. You see progress at every step." />
        </div>
        <ol className="border-t border-slate-200">
          {processSteps.map((p, i) => (
            <Reveal as="li" key={p.title} className="grid grid-cols-[3.5rem_1fr] gap-4 border-b border-slate-200 py-8 sm:grid-cols-[5rem_1fr] sm:py-10">
              <span className="font-display text-sm font-bold tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-display text-2xl font-bold tracking-[-0.03em] sm:text-[1.7rem]">{p.title}</h3>
                <p className="mt-3 max-w-lg leading-relaxed text-muted">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Technology marquee                                                  */
/* ------------------------------------------------------------------ */

export function TechMarquee() {
  return (
    <div aria-label={`Technologies we work with: ${techStack.join(", ")}`} role="img" className="py-6">
      <VelocityMarquee>
        {techStack.map((t, i) => (
          <span key={t} className="flex items-center whitespace-nowrap font-display text-5xl font-extrabold tracking-[-0.04em] sm:text-7xl lg:text-8xl">
            <span className={i % 2 ? "text-transparent [-webkit-text-stroke:1.5px_#0ea5e9]" : "text-ink"}>{t}</span>
            <span className="mx-6 inline-block size-3 rounded-full bg-primary sm:mx-10 sm:size-4" />
          </span>
        ))}
      </VelocityMarquee>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Testimonials: only real ones are shown                              */
/* ------------------------------------------------------------------ */

export function Testimonials({ items }: { items: SiteSettings["testimonials"] }) {
  const real = items.filter((t) => !t.placeholder && t.quote.trim());
  if (!real.length) return null;
  return (
    <section className="section" aria-labelledby="testimonials-title">
      <div className="container-x">
        <SectionHeading id="testimonials-title" title="What our clients say" />
        <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {real.map((t, i) => (
            <StaggerItem key={i}>
              <figure className="h-full border-t border-slate-200 pt-8">
                <Quote className="size-7 text-primary" aria-hidden />
                <blockquote className="mt-5 text-lg leading-relaxed text-slate-700">“{t.quote}”</blockquote>
                <figcaption className="mt-6">
                  <span className="block font-semibold text-ink">{t.name}</span>
                  <span className="block text-sm text-muted">{t.role}</span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function CheckList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("border-t border-slate-200", className)}>
      {items.map((b) => (
        <li key={b} className="flex items-start gap-4 border-b border-slate-200 py-4 text-slate-700 sm:text-[1.05rem]">
          <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={3} aria-hidden />
          {b}
        </li>
      ))}
    </ul>
  );
}
