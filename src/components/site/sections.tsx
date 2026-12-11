import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronRight, Quote } from "lucide-react";
import { capabilities, stats, techStack, whyChoose, type SiteSettings } from "@/content/site";
import { projects, type Project } from "@/content/portfolio";
import { ProcessTimeline } from "@/components/site/process-timeline";
import { ConceptBadge, ProjectImage, projectHref } from "@/components/site/project-bits";
export { ConceptBadge, ProjectImage, projectHref };
import { BrowserFrame } from "@/components/ui/browser-frame";
import { Icon } from "@/components/ui/icon";
import { Counter, LineReveal, MountReveal, Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Inner-page hero                                                     */
/* ------------------------------------------------------------------ */

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  crumbs,
  aside,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
  crumbs?: { href: string; label: string }[];
  aside?: React.ReactNode;
}) {
  const trail = [{ href: "/", label: "Home" }, ...(crumbs ?? [])];
  return (
    <section className="relative overflow-hidden pb-14 pt-32 sm:pb-20 sm:pt-40">
      <HeroBackdrop />
      <div className={cn("container-x relative", aside && "grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]")}>
        <div>
          <MountReveal y={10}>
            <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted">
              {trail.map((c) => (
                <span key={c.href} className="inline-flex items-center gap-1.5">
                  <Link href={c.href} className="transition hover:text-accent">
                    {c.label}
                  </Link>
                  <ChevronRight className="size-3 text-slate-300" aria-hidden />
                </span>
              ))}
              <span className="text-ink" aria-current="page">
                {eyebrow}
              </span>
            </nav>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              {eyebrow}
            </span>
          </MountReveal>
          <h1 className="t-h1 mt-6 max-w-4xl">
            <LineReveal text={title} trigger="mount" delay={0.08} stagger={0.04} />
          </h1>
          {description && (
            <MountReveal delay={0.35}>
              <p className="t-lead mt-6 max-w-2xl">{description}</p>
            </MountReveal>
          )}
          {children && (
            <MountReveal delay={0.45} className="mt-9">
              {children}
            </MountReveal>
          )}
        </div>
        {aside && (
          <MountReveal delay={0.3} y={30}>
            {aside}
          </MountReveal>
        )}
      </div>
    </section>
  );
}

/** Soft brand backdrop shared by heroes: a faint grid, two drifting blue/cyan glows. */
export function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="grid-bg noise-mask absolute inset-0 opacity-70" />
      <div className="animate-drift absolute -right-[10%] -top-[20%] size-[42rem] rounded-full bg-[radial-gradient(closest-side,rgba(39,188,208,0.22),transparent)]" />
      <div className="animate-drift absolute -left-[15%] top-[10%] size-[36rem] rounded-full bg-[radial-gradient(closest-side,rgba(8,127,184,0.12),transparent)] [animation-delay:-8s]" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-surface" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Stats (verified company figures from content/site.ts)               */
/* ------------------------------------------------------------------ */

export function StatsSection({ className }: { compact?: boolean; className?: string }) {
  return (
    <section aria-label="Company statistics" className={cn("py-10", className)}>
      <div className="container-x">
        <Stagger className="grid gap-4 sm:grid-cols-3">
          {stats.map((s) => (
            <StaggerItem key={s.label} className="card relative overflow-hidden px-7 py-8">
              <div aria-hidden className="absolute -right-10 -top-10 size-32 rounded-full bg-sky-light" />
              <Counter value={s.value} suffix={s.suffix} className="relative font-display text-5xl font-extrabold tracking-[-0.04em] text-gradient sm:text-6xl" />
              <p className="relative mt-2 text-sm font-medium text-muted">{s.label}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Trust / capability strip                                            */
/* ------------------------------------------------------------------ */

function MarqueeRow({ items, reverse = false, className }: { items: string[]; reverse?: boolean; className?: string }) {
  const row = (hidden?: boolean) => (
    <ul className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={hidden}>
      {items.map((t) => (
        <li key={t} className={className}>
          {t}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee-wrap fade-x overflow-hidden">
      <div className={cn("marquee-track animate-marquee flex w-max", reverse && "[animation-direction:reverse]")}>
        {row()}
        {row(true)}
      </div>
    </div>
  );
}

export function TrustStrip() {
  return (
    <section aria-label="What we build and the technology we use" className="relative border-y border-line bg-white py-8">
      <div className="container-x mb-5 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
        <p className="text-sm font-semibold text-ink">Capabilities and technology behind every Nexora build</p>
        <p className="text-xs text-muted">Websites · Software · CRM · Web apps · Custom solutions</p>
      </div>
      <div className="space-y-3">
        <MarqueeRow
          items={capabilities}
          className="flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-ink before:size-1.5 before:rounded-full before:bg-gradient-to-r before:from-accent before:to-primary before:content-['']"
        />
        <MarqueeRow reverse items={techStack} className="whitespace-nowrap rounded-full px-4 py-2 font-display text-sm font-semibold text-muted ring-1 ring-line/70" />
      </div>
    </section>
  );
}

/** Kept for pages that only want the technology row. */
export function TechMarquee() {
  return <MarqueeRow items={techStack} className="whitespace-nowrap rounded-full bg-white px-5 py-2.5 font-display text-sm font-semibold text-ink ring-1 ring-line" />;
}

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

/** Homepage featured work: one large project and two stacked ones. */
export function WorkShowcase({ slugs }: { slugs: string[] }) {
  const items = slugs.map((s) => projects.find((p) => p.slug === s)).filter(Boolean) as Project[];
  const [lead, ...rest] = items;
  if (!lead) return null;
  return (
    <div className="space-y-6">
      <Reveal>
        <FeatureProjectCard project={lead} large />
      </Reveal>
      <div className="grid gap-6 md:grid-cols-2">
        {rest.map((p, i) => (
          <Reveal key={p.slug} delay={0.08 * (i + 1)}>
            <FeatureProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function FeatureProjectCard({ project: p, large = false }: { project: Project; large?: boolean }) {
  const href = projectHref(p);
  return (
    <article className={cn("group card card-hover flex h-full flex-col overflow-hidden", large && "lg:grid lg:grid-cols-12")}>
      <Link href={href} className={cn("relative block overflow-hidden bg-gradient-to-br from-sky-light to-white p-5 sm:p-7", large && "lg:col-span-7 lg:p-10")} aria-label={`${p.name}: ${p.url ? "view project" : "discuss a similar project"}`}>
        <div aria-hidden className="dot-bg absolute inset-0 opacity-60" />
        <div className="relative w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.015]">
          <BrowserFrame url={`${p.slug.replace(/-concept$/, "")}.demo`} compact={!large}>
            <ProjectImage project={p} sizes={large ? "(min-width: 1024px) 680px, 100vw" : "(min-width: 768px) 46vw, 100vw"} />
          </BrowserFrame>
        </div>
        {p.sample && <ConceptBadge className="absolute left-4 top-4" />}
      </Link>
      <div className={cn("flex flex-1 flex-col border-t border-line p-6", large && "sm:p-8 lg:col-span-5 lg:justify-center lg:border-l lg:border-t-0 lg:p-10")}>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{p.category}</p>
        <h3 className={cn("mt-2 font-display font-bold tracking-[-0.02em] text-ink", large ? "text-2xl lg:text-3xl" : "text-xl")}>{p.name}</h3>
        <p className={cn("mt-2 text-[0.95rem] leading-relaxed", !large && "line-clamp-2")}>{p.description}</p>
        <div className={cn("flex flex-wrap items-center justify-between gap-4 pt-5", large ? "lg:mt-4" : "mt-auto")}>
          <ul className="flex flex-wrap gap-1.5">
            {p.tech.map((t) => (
              <li key={t} className="chip-soft">
                {t}
              </li>
            ))}
          </ul>
          <Link href={href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent">
            {p.url ? "View Project" : "Discuss a similar build"}
            <ArrowUpRight className="size-4 text-accent transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Why businesses work with us                                         */
/* ------------------------------------------------------------------ */

export function WhyChooseSection() {
  return (
    <section className="section" aria-labelledby="why-title">
      <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading eyebrow="Why businesses work with us" id="why-title" title="Engineering partners, not just developers" description="Design quality, engineering discipline and a team that stays with you after launch. Here is what that looks like day to day." />
          <Reveal delay={0.15}>
            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-line bg-white p-4 pr-6 shadow-[var(--shadow-soft)]">
              <span className="relative inline-block size-14 shrink-0 overflow-hidden rounded-2xl bg-navy">
                <Image src="/brand/n-symbol.webp" alt="" fill sizes="56px" className="object-cover" />
              </span>
              <p className="text-sm leading-relaxed">
                <strong className="font-semibold">One accountable team</strong> for design, development, testing and support, based in Surat and working with clients everywhere.
              </p>
            </div>
          </Reveal>
        </div>
        <Stagger className="grid gap-4 sm:grid-cols-2">
          {whyChoose.map((w, i) => (
            <StaggerItem key={w.title} className={cn(i % 2 === 1 && "sm:mt-8", i % 2 === 0 && "sm:mb-8")}>
              <div className="group card card-hover h-full p-6">
                <div className="flex items-center justify-between">
                  <span className="icon-tile-soft transition-all duration-500 group-hover:bg-accent group-hover:text-white">
                    <Icon name={w.icon} className="size-5 transition-transform duration-500 group-hover:scale-110" />
                  </span>
                  <span className="font-display text-sm font-bold tabular-nums text-slate-300">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold tracking-[-0.02em] text-ink">{w.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed">{w.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Testimonials: only real ones are shown                              */
/* ------------------------------------------------------------------ */

export function Testimonials({ items }: { items: SiteSettings["testimonials"] }) {
  const real = items.filter((t) => !t.placeholder && t.quote.trim());
  if (!real.length) return null;
  return (
    <section className="section pt-0" aria-labelledby="testimonials-title">
      <div className="container-x">
        <SectionHeading eyebrow="Client feedback" id="testimonials-title" title="What our clients say" align="center" />
        <Stagger className="mt-14 grid gap-5 md:grid-cols-3">
          {real.map((t, i) => (
            <StaggerItem key={i}>
              <figure className="card card-hover flex h-full flex-col p-7">
                <Quote className="size-8 text-primary" aria-hidden />
                <blockquote className="mt-5 flex-1 text-[1.02rem] leading-relaxed text-ink/85">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <span className="grid size-10 place-items-center rounded-full bg-sky-light font-display text-sm font-bold text-accent">
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">{t.name}</span>
                    <span className="block text-sm text-muted">{t.role}</span>
                  </span>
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
    <ul className={cn("space-y-3", className)}>
      {items.map((b) => (
        <li key={b} className="flex items-start gap-3 text-ink/85 sm:text-[1.02rem]">
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent to-primary text-white">
            <Check className="size-3" strokeWidth={3.5} aria-hidden />
          </span>
          {b}
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Process section (shared by home, services)                          */
/* ------------------------------------------------------------------ */

export function ProcessSection({ className }: { className?: string }) {
  return (
    <section className={cn("section bg-white", className)} aria-labelledby="process-title">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="Our development process"
          id="process-title"
          title="Six clear stages, from first call to launch"
          description="A predictable process keeps your project transparent. You see progress at every step."
        />
        <div className="mt-14">
          <ProcessTimeline />
        </div>
      </div>
    </section>
  );
}
