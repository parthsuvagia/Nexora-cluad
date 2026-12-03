"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { services } from "@/content/services";
import { serviceShot, shots } from "@/content/media";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Editorial services index: large rows that slide on hover while a framed
 * preview of that kind of product follows the cursor (desktop). On touch
 * screens each row shows its preview inline.
 */
export function ServicesList({ summaries = {} }: { summaries?: Record<string, string> }) {
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 150, damping: 20, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 150, damping: 20, mass: 0.5 });

  return (
    <div
      data-m="svc-list"
      className="relative"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onPointerLeave={() => setActive(null)}
    >
      <ul className="border-t border-slate-200">
        {services.map((s, i) => {
          const shot = shots[serviceShot[s.slug]];
          return (
            <motion.li
              key={s.slug}
              data-m="fade"
              className="border-b border-slate-200"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 1, ease, delay: i * 0.06 }}
            >
              <Link
                href={`/services/${s.slug}`}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className="group grid gap-4 py-8 md:grid-cols-[1.1fr_1fr_auto] md:items-center md:gap-10 md:py-10"
              >
                <h3
                  className={cn(
                    "font-display text-[1.9rem] font-bold leading-[1.05] tracking-[-0.035em] transition-[transform,color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:text-[2.6rem] lg:text-[3.2rem]",
                    active === i ? "md:translate-x-4 text-accent" : active !== null ? "md:text-slate-300" : "text-ink",
                  )}
                >
                  {s.name}
                </h3>
                <p className="max-w-md text-[0.95rem] leading-relaxed text-muted">{summaries[s.slug] || s.short}</p>
                <span className="hidden size-14 place-items-center rounded-full border border-slate-300 text-ink transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-white md:grid">
                  <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
                </span>
                <div className="frame mt-2 md:hidden">
                  <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} sizes="100vw" className="h-auto w-full" />
                </div>
              </Link>
            </motion.li>
          );
        })}
      </ul>

      {/* Cursor-following preview (desktop) */}
      {!reduce && (
        <motion.div className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block" style={{ x: sx, y: sy }} aria-hidden>
          <AnimatePresence>
            {active !== null && (
              <motion.div
                key="preview"
                className="frame -translate-x-1/2 -translate-y-1/2"
                style={{ width: 380 }}
                initial={{ opacity: 0, scale: 0.6, rotate: -6 }}
                animate={{ opacity: 1, scale: 1, rotate: -2 }}
                exit={{ opacity: 0, scale: 0.6, rotate: 4 }}
                transition={{ duration: 0.5, ease }}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  {services.map((s, i) => {
                    const shot = shots[serviceShot[s.slug]];
                    return (
                      <motion.div key={s.slug} className="absolute inset-0" animate={{ y: `${(i - active) * 100}%` }} transition={{ duration: 0.7, ease }}>
                        <Image src={shot.src} alt="" fill sizes="380px" className="object-cover object-left-top" />
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
