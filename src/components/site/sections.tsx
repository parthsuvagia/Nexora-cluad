import Link from "next/link";
import { ArrowUpRight, Check, Quote } from "lucide-react";
import { processSteps, stats, techStack, whyChoose, type SiteSettings } from "@/content/site";
import { services } from "@/content/services";
import { Counter, Reveal, Stagger, StaggerItem, TiltCard } from "@/components/ui/motion";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

export function PageHero({ eyebrow, title, description, children }: { eyebrow: string; title: string; description?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden pb-16 pt-36 sm:pb-20 sm:pt-44">
      <div aria-hidden className="grid-bg noise-mask absolute inset-0" />
      <div aria-hidden className="absolute -top-32 left-1/2 h-[28rem] w-[48rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-sky-200/70 via-cyan-100/60 to-transparent blur-3xl animate-float-slow" />
      <div className="container-x relative text-center">
        <Reveal>
          <span className="eyebrow">
            <span className="size-1.5 rounded-full bg-secondary" aria-hidden /> {eyebrow}
          </span>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl">{title}</h1>
        </Reveal>
        {description && (
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{description}</p>
          </Reveal>
        )}
        {children && <Reveal delay={0.24}>{children}</Reveal>}
      </div>
    </section>
  );
}

export function StatsSection({ compact = false }: { compact?: boolean }) {
  return (
    <section aria-label="Company statistics" className={cn(compact ? "py-6" : "py-10 sm:py-14")}>
      <div className="container-x">
        <Stagger className="glass grid divide-y divide-sky-100 rounded-[2rem] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((s) => (
            <StaggerItem key={s.label} className="px-6 py-8 text-center sm:py-10">
              <Counter value={s.value} suffix={s.suffix} className="font-display text-5xl font-extrabold text-gradient sm:text-6xl" />
              <p className="mt-2 text-sm font-medium text-muted sm:text-base">{s.label}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function ServicesGrid({ summaries = {} }: { summaries?: Record<string, string> }) {
  return (
    <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
      {services.map((s, i) => (
        <StaggerItem key={s.slug} className={cn(i < 2 ? "lg:col-span-3" : "lg:col-span-2")}>
          <TiltCard className="h-full rounded-[var(--radius-card)]">
            <Link
              href={`/services/${s.slug}`}
              className="card relative flex h-full flex-col overflow-hidden p-7 transition-colors duration-300 hover:border-sky-200"
            >
              <div className={cn("absolute -right-12 -top-12 size-40 rounded-full bg-gradient-to-br opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40", s.accent)} aria-hidden />
              <div className="flex items-start justify-between">
                <span className={cn("grid size-14 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-glow transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110", s.accent)}>
                  <Icon name={s.icon} className="size-6" />
                </span>
                <span className="grid size-10 place-items-center rounded-full border border-line text-slate-400 transition-all duration-300 group-hover:border-secondary group-hover:bg-secondary group-hover:text-white">
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" aria-hidden />
                </span>
              </div>
              <h3 className="mt-6 text-xl font-bold">{s.name}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{summaries[s.slug] || s.short}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.offerings.slice(0, i < 2 ? 5 : 3).map((o) => (
                  <li key={o} className="rounded-full bg-sky-light/70 px-3 py-1 text-xs font-medium text-accent">
                    {o}
                  </li>
                ))}
              </ul>
            </Link>
          </TiltCard>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function WhyChooseSection() {
  return (
    <section className="section relative overflow-hidden" aria-labelledby="why-title">
      <div className="container-x">
        <SectionHeading eyebrow="Why Nexora" title={<span id="why-title">Why businesses choose <span className="text-gradient">Nexora Infotech</span></span>} description="We combine design excellence, engineering discipline and genuine partnership to deliver technology that moves your business forward." />
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((w) => (
            <StaggerItem key={w.title}>
              <div className="group card h-full p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <span className="grid size-12 place-items-center rounded-xl bg-sky-light text-accent transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-accent group-hover:text-white">
                  <Icon name={w.icon} className="size-5 transition-transform duration-500 group-hover:scale-110" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{w.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="section relative overflow-hidden bg-white" aria-labelledby="process-title">
      <div aria-hidden className="grid-bg noise-mask absolute inset-0 opacity-70" />
      <div className="container-x relative">
        <SectionHeading eyebrow="Our Process" title={<span id="process-title">A proven process from idea to launch</span>} description="Six clear stages keep your project transparent, predictable and focused on results." />
        <div className="relative mt-16">
          <div aria-hidden className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-primary via-sky-200 to-transparent lg:left-0 lg:top-7 lg:h-px lg:w-full lg:bg-gradient-to-r" />
          <Stagger className="grid gap-8 lg:grid-cols-6 lg:gap-5">
            {processSteps.map((p, i) => (
              <StaggerItem key={p.title} className="relative pl-16 lg:pl-0">
                <div className="absolute left-0 top-0 grid size-12 place-items-center rounded-2xl border border-sky-200 bg-white font-display text-lg font-bold text-accent shadow-soft lg:relative lg:size-14">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="text-base font-bold lg:mt-6">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

export function TechMarquee() {
  const items = [...techStack, ...techStack];
  return (
    <div className="relative overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]" aria-label="Technologies we work with">
      <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
        {items.map((t, i) => (
          <span key={i} className="whitespace-nowrap rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 shadow-soft" aria-hidden={i >= techStack.length}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Testimonials({ items }: { items: SiteSettings["testimonials"] }) {
  if (!items.length) return null;
  return (
    <section className="section" aria-labelledby="testimonials-title">
      <div className="container-x">
        <SectionHeading eyebrow="Testimonials" title={<span id="testimonials-title">What our clients say</span>} description="Feedback from the businesses we've partnered with." />
        <Stagger className="mt-14 grid gap-5 md:grid-cols-3">
          {items.map((t, i) => (
            <StaggerItem key={i}>
              <figure className={cn("card relative h-full p-7", t.placeholder && "border-dashed")}>
                <Quote className="size-8 text-sky-200" aria-hidden />
                <blockquote className={cn("mt-4 text-[0.95rem] leading-relaxed", t.placeholder ? "italic text-slate-400" : "text-slate-700")}>“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <span className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-primary to-accent font-display font-bold text-white">{t.name.charAt(0)}</span>
                  <span>
                    <span className="block text-sm font-semibold text-ink">{t.name}</span>
                    <span className="block text-xs text-muted">{t.role}</span>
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
        <li key={b} className="flex items-start gap-3 text-sm text-slate-700 sm:text-base">
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-accent text-white">
            <Check className="size-3" strokeWidth={3} aria-hidden />
          </span>
          {b}
        </li>
      ))}
    </ul>
  );
}
