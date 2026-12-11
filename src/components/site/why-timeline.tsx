"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import { whyNexora } from "@/content/site";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;
const ROWS = whyNexora.length;

/* Paths are authored in a 100 × (ROWS*100) box and scaled to the list size; every row is
   the same height (auto-rows-fr), so node k always sits at y = 50 + 100k. */
const LEFT = 28;
const RIGHT = 72;
const nodeX = (k: number) => (k % 2 === 0 ? LEFT : RIGHT);

function desktopPath() {
  let d = `M50 0 C50 22 ${nodeX(0)} 24 ${nodeX(0)} 50`;
  for (let k = 0; k < ROWS - 1; k++) {
    const y = 50 + k * 100;
    d += ` C${nodeX(k)} ${y + 52} ${nodeX(k + 1)} ${y + 48} ${nodeX(k + 1)} ${y + 100}`;
  }
  const last = 50 + (ROWS - 1) * 100;
  d += ` C${nodeX(ROWS - 1)} ${last + 26} 50 ${last + 28} 50 ${last + 50}`;
  return d;
}

function mobilePath() {
  let d = "M50 0 L50 50";
  for (let k = 0; k < ROWS - 1; k++) {
    const y = 50 + k * 100;
    const bulge = k % 2 === 0 ? 88 : 12;
    d += ` C${bulge} ${y + 35} ${bulge} ${y + 65} 50 ${y + 100}`;
  }
  d += ` L50 ${ROWS * 100}`;
  return d;
}

const D_DESKTOP = desktopPath();
const D_MOBILE = mobilePath();

/** Map a path authored in the 100 × ROWS*100 box onto real pixels, so the stroke is never stretched. */
function scalePath(d: string, w: number, h: number) {
  const sx = w / 100;
  const sy = h / (ROWS * 100);
  let i = 0;
  return d.replace(/-?\d+(\.\d+)?/g, (n) => {
    const v = parseFloat(n) * (i++ % 2 === 0 ? sx : sy);
    return v.toFixed(1);
  });
}

function TimelinePath({ d, width, height, progress, gradientId, className }: { d: string; width: number; height: number; progress: ReturnType<typeof useSpring>; gradientId: string; className: string }) {
  const reduce = useReducedMotion();
  if (!height) return null;
  const path = scalePath(d, width, height);
  return (
    <svg aria-hidden className={cn("pointer-events-none absolute top-0 overflow-visible", className)} width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2={height} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#087FB8" />
          <stop offset="1" stopColor="#27BCD0" />
        </linearGradient>
      </defs>
      <path d={path} stroke="#D6E6EF" strokeWidth="2" strokeDasharray="4 7" strokeLinecap="round" />
      <motion.path d={path} stroke={`url(#${gradientId})`} strokeWidth="3" strokeLinecap="round" style={reduce ? undefined : { pathLength: progress }} />
    </svg>
  );
}

/**
 * "Why choose Nexora": a curved central timeline with five alternating steps.
 * The connecting path draws as the visitor scrolls, nodes scale in, large
 * translucent numbers fade up and copy slides in from its own side. Below
 * `md` it becomes a left-aligned timeline with a gentler wave.
 */
export function WhyTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/:/g, "");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.65"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const listRef = useRef<HTMLOListElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative mx-auto max-w-5xl">
      <TimelinePath d={D_DESKTOP} width={160} height={height} progress={progress} gradientId={`tl-d-${uid}`} className="left-1/2 hidden -translate-x-1/2 md:block" />
      <TimelinePath d={D_MOBILE} width={56} height={height} progress={progress} gradientId={`tl-m-${uid}`} className="left-0 md:hidden" />

      <ol ref={listRef} className="relative grid auto-rows-fr">
        {whyNexora.map((item, k) => {
          const left = k % 2 === 0; // content on the left on desktop
          const num = String(k + 1).padStart(2, "0");
          return (
            <li key={item.title} className="grid min-h-[13.5rem] grid-cols-[3.5rem_1fr] gap-x-4 md:min-h-[15rem] md:grid-cols-[1fr_10rem_1fr] md:gap-x-0">
              {/* Node */}
              <div className="relative col-start-1 row-start-1 md:col-start-2">
                <motion.div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 md:left-[var(--nx)]"
                  style={{ ["--nx" as string]: `${nodeX(k)}%` }}
                  initial={{ opacity: 0, scale: 0.4 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-25% 0px -25% 0px" }}
                  transition={{ duration: 0.7, ease }}
                >
                  <span className="relative grid size-14 place-items-center rounded-full bg-sky-light ring-8 ring-sky-light/60 md:size-[4.5rem]">
                    <span className="absolute inset-0 animate-pulse-ring rounded-full bg-primary/15 [animation-duration:3.2s]" />
                    <span className="relative grid size-10 place-items-center rounded-full bg-gradient-to-br from-accent to-primary text-white shadow-[0_10px_24px_-8px_rgba(8,127,184,0.7)] md:size-12">
                      <Icon name={item.icon} className="size-[18px] animate-bob md:size-5" />
                    </span>
                  </span>
                </motion.div>
              </div>

              {/* Content */}
              <motion.div
                className={cn(
                  "col-start-2 row-start-1 flex flex-col justify-center py-6",
                  left ? "md:col-start-1 md:items-end md:pr-6 md:text-right" : "md:col-start-3 md:pl-6",
                )}
                initial={{ opacity: 0, x: left ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-20% 0px -20% 0px" }}
                transition={{ duration: 0.9, ease, delay: 0.1 }}
              >
                <span aria-hidden className="num-gradient font-display text-6xl font-extrabold leading-none tracking-[-0.05em] md:hidden">
                  {num}
                </span>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-accent md:mt-0">Step {num}</p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-ink md:text-[1.75rem]">{item.title}</h3>
                <p className="mt-2.5 max-w-sm text-[0.98rem] leading-relaxed">{item.text}</p>
              </motion.div>

              {/* Large number on the opposite side (desktop) */}
              <motion.div
                aria-hidden
                className={cn("row-start-1 hidden items-center md:flex", left ? "md:col-start-3 md:pl-10" : "md:col-start-1 md:justify-end md:pr-10")}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20% 0px -20% 0px" }}
                transition={{ duration: 1, ease, delay: 0.2 }}
              >
                <span className="num-gradient font-display text-[8.5rem] font-extrabold leading-none tracking-[-0.06em] lg:text-[10rem]">{num}</span>
              </motion.div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
