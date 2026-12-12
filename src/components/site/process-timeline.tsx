"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { processSteps } from "@/content/site";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;
const AUTO_MS = 4200;

/**
 * Six-stage development workflow. Desktop: numbered nodes on a connecting
 * line that fills up to the active step, with a detail panel below. Steps
 * advance on their own while in view until the visitor interacts.
 * Mobile: a vertical connected list with every step visible.
 */
export function ProcessTimeline() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20%" });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!auto || !inView || reduce) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % processSteps.length), AUTO_MS);
    return () => clearTimeout(t);
  }, [active, auto, inView, reduce]);

  const select = (i: number) => {
    setAuto(false);
    setActive(i);
  };
  const step = processSteps[active];
  const pct = (active / (processSteps.length - 1)) * 100;

  return (
    <div ref={ref}>
      {/* Desktop */}
      <div className="hidden lg:block">
        <div className="relative" role="tablist" aria-label="Development process stages">
          <div aria-hidden className="absolute left-[8.33%] right-[8.33%] top-7 h-[3px] rounded-full bg-line">
            <motion.div className="h-full rounded-full bg-gradient-to-r from-accent to-primary" animate={{ width: `${pct}%` }} transition={{ duration: 0.7, ease }} />
          </div>
          <div className="relative grid grid-cols-6">
            {processSteps.map((s, i) => {
              const done = i <= active;
              return (
                <button
                  key={s.title}
                  type="button"
                  role="tab"
                  id={`process-tab-${i}`}
                  aria-selected={i === active}
                  aria-controls="process-panel"
                  onClick={() => select(i)}
                  onMouseEnter={() => select(i)}
                  className="group flex flex-col items-center px-2 text-center focus-visible:outline-none"
                >
                  <span
                    className={cn(
                      "relative grid size-14 place-items-center rounded-full border-2 bg-white font-display text-sm font-bold tabular-nums transition-all duration-500 group-focus-visible:ring-4 group-focus-visible:ring-sky-200",
                      done ? "border-accent text-accent" : "border-line text-slate-400 group-hover:border-accent/50",
                      i === active && "scale-110 border-transparent bg-gradient-to-br from-accent to-primary text-white shadow-[0_12px_28px_-10px_rgba(8,127,184,0.8)]",
                    )}
                  >
                    {i === active && <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-full bg-primary/25" />}
                    <span className="relative">{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  <span className={cn("mt-4 text-sm font-semibold leading-snug transition-colors", i === active ? "text-ink" : "text-muted group-hover:text-ink")}>{s.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div id="process-panel" role="tabpanel" aria-labelledby={`process-tab-${active}`} className="relative mt-12 overflow-hidden rounded-[1.75rem] border border-line bg-white p-10 shadow-[var(--shadow-soft)]">
          <div aria-hidden className="dot-bg absolute inset-y-0 right-0 w-1/2 opacity-50 [mask-image:linear-gradient(to_left,black,transparent)]" />
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className="relative grid grid-cols-[auto_1fr_auto] items-center gap-10"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease }}
            >
              <span className="icon-tile size-20 rounded-3xl">
                <Icon name={step.icon} className="size-8" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  Stage {String(active + 1).padStart(2, "0")} of {String(processSteps.length).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-ink">{step.title}</h3>
                <p className="mt-3 max-w-xl text-lg leading-relaxed">{step.text}</p>
              </div>
              <span aria-hidden className="num-gradient font-display text-[7rem] font-extrabold leading-none tracking-[-0.06em]">
                {String(active + 1).padStart(2, "0")}
              </span>
            </motion.div>
          </AnimatePresence>
          {auto && !reduce && (
            <motion.div key={`bar-${active}-${inView}`} aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gradient-to-r from-accent to-primary" initial={{ scaleX: 0 }} animate={{ scaleX: inView ? 1 : 0 }} transition={{ duration: AUTO_MS / 1000, ease: "linear" }} />
          )}
        </div>
      </div>

      {/* Mobile / tablet */}
      <ol className="relative lg:hidden">
        <span aria-hidden className="absolute bottom-6 left-[1.6rem] top-6 w-[2px] bg-gradient-to-b from-accent to-primary/30" />
        {processSteps.map((s, i) => (
          <motion.li
            key={s.title}
            className="relative grid grid-cols-[3.25rem_1fr] gap-4 pb-6 last:pb-0"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease, delay: 0.04 * i }}
          >
            <span className="relative z-10 grid size-[3.25rem] place-items-center rounded-full border-2 border-accent bg-white font-display text-sm font-bold text-accent">{String(i + 1).padStart(2, "0")}</span>
            <div className="card p-5">
              <div className="flex items-center gap-3">
                <span className="icon-tile-soft size-9 rounded-xl">
                  <Icon name={s.icon} className="size-4" />
                </span>
                <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-ink">{s.title}</h3>
              </div>
              <p className="mt-3 text-[0.95rem] leading-relaxed">{s.text}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
