"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { Clock3, Gauge, Puzzle, TrendingUp, Zap, type LucideIcon } from "lucide-react";
import { useRef } from "react";
import { impactMetrics, featuredMetric } from "@/content/site";
import { Counter } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;
const icons: Record<string, LucideIcon> = { TrendingUp, Zap, Gauge, Puzzle };

const cardMotion = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  show: (i: number) => ({ opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease, delay: i * 0.08 } }),
};

/** Check mark inside a ring that draws itself once when visible (no loop). */
function ResolvedIcon({ go }: { go: boolean }) {
  const reduce = useReducedMotion();
  const draw = reduce ? { pathLength: 1 } : go ? { pathLength: 1 } : { pathLength: 0 };
  return (
    <svg viewBox="0 0 48 48" className="size-7" fill="none" aria-hidden>
      <motion.circle cx="24" cy="24" r="19" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" initial={{ pathLength: reduce ? 1 : 0 }} animate={draw} transition={{ duration: 1, ease }} />
      <motion.path d="M15.5 24.5l6 6 11-12" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: reduce ? 1 : 0 }} animate={draw} transition={{ duration: 0.6, ease, delay: 0.7 }} />
    </svg>
  );
}

function ProgressBar({ value, go, delay = 0.2, className }: { value: number; go: boolean; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={cn("h-2 overflow-hidden rounded-full bg-sky-light", className)} role="presentation">
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-accent to-primary"
        initial={{ width: reduce ? `${value}%` : "0%" }}
        animate={go || reduce ? { width: `${value}%` } : undefined}
        transition={{ duration: 1.8, ease, delay }}
      />
    </div>
  );
}

function FeaturedCard() {
  const ref = useRef<HTMLDivElement>(null);
  const go = useInView(ref, { once: true, margin: "-80px" });
  const m = featuredMetric;
  return (
    <motion.article
      ref={ref}
      custom={0}
      variants={cardMotion}
      className="group relative col-span-full flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-accent/20 bg-gradient-to-br from-white via-white to-sky-light p-6 shadow-[var(--shadow-soft)] transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[var(--shadow-lift)] sm:p-8 lg:col-span-2 lg:row-span-2 lg:p-10"
    >
      <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-[radial-gradient(closest-side,rgba(39,188,208,0.18),transparent)]" />
      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent ring-1 ring-accent/15">
          <Clock3 className="size-3.5 transition-transform duration-500 group-hover:rotate-12" aria-hidden /> Within 24 hours
        </span>
        <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-accent to-primary text-white shadow-[0_10px_24px_-10px_rgba(8,127,184,0.7)] transition-transform duration-500 group-hover:-translate-y-0.5">
          <ResolvedIcon go={go} />
        </span>
      </div>

      <p className="relative mt-6 font-display text-[clamp(4.5rem,11vw,7.5rem)] font-extrabold leading-none tracking-[-0.05em] tabular-nums">
        <Counter value={m.value} suffix={m.suffix} duration={2} className="text-gradient" />
      </p>
      <h3 className="relative mt-4 max-w-md font-display text-xl font-bold leading-snug tracking-[-0.02em] text-ink sm:text-2xl">{m.label}</h3>
      <p className="relative mt-2 text-[0.98rem] leading-relaxed">{m.supporting}</p>

      <div className="relative mt-auto pt-8">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold">
          <span className="text-muted">Customer problems solved</span>
          <span className="text-accent">{m.value}% in 24 hrs</span>
        </div>
        <ProgressBar value={m.value} go={go} className="h-2.5" />
        <ul className="mt-6 flex flex-wrap gap-2">
          {m.pillars.map((p) => (
            <li key={p} className="chip-soft">
              {p}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

function MetricCard({ metric, index }: { metric: (typeof impactMetrics)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = useInView(ref, { once: true, margin: "-60px" });
  const I = icons[metric.icon] ?? TrendingUp;
  return (
    <motion.article
      ref={ref}
      custom={index}
      variants={cardMotion}
      className="group flex h-full flex-col rounded-[1.5rem] border border-line bg-white p-5 shadow-[0_1px_2px_rgba(16,45,70,0.04)] transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[var(--shadow-lift)] sm:p-6"
    >
      <span className="icon-tile-soft size-10 rounded-xl transition-[transform,background-color,color] duration-500 group-hover:-translate-y-0.5 group-hover:bg-accent group-hover:text-white sm:size-11">
        <I className="size-[18px]" aria-hidden />
      </span>
      <p className="mt-5 font-display text-[clamp(2.1rem,4.4vw,2.9rem)] font-extrabold leading-none tracking-[-0.04em] tabular-nums">
        <Counter value={metric.value} suffix={metric.suffix} duration={1.8} className="text-gradient" />
      </p>
      <p className="mt-2 text-sm font-medium leading-snug text-ink/80">{metric.label}</p>
      <div className="mt-auto pt-5">
        {metric.progress != null ? (
          <ProgressBar value={metric.progress} go={go} delay={0.15 + index * 0.05} />
        ) : (
          <div className="flex h-2 items-end gap-1" aria-hidden>
            {[0.35, 0.6, 1].map((h, i) => (
              <motion.span
                key={i}
                className="w-full rounded-full bg-gradient-to-r from-accent to-primary"
                initial={{ opacity: 0.25 }}
                animate={go ? { opacity: h } : undefined}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                style={{ height: "100%" }}
              />
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}

/** "Impact, Measured": the featured 24-hour resolution metric plus four supporting metrics. */
export function ImpactMetrics() {
  return (
    <section className="section" aria-labelledby="impact-title">
      <div className="container-x">
        <SectionHeading eyebrow="Impact, Measured" id="impact-title" title="Numbers that move the business." />
        <motion.div
          className="mt-12 grid grid-cols-1 gap-4 min-[370px]:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:grid-rows-2"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <FeaturedCard />
          {impactMetrics.map((m, i) => (
            <MetricCard key={m.label} metric={m} index={i + 1} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
