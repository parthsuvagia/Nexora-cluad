"use client";

import { animate, AnimatePresence, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { LogoMark } from "@/components/site/logo";
import { markSiteReady } from "@/components/ui/motion";

const ease = [0.76, 0, 0.24, 1] as const;

/**
 * Branded loader: logo and a 0–100 count, then a curtain lifts to reveal the page.
 * Shown once per browser session and kept short to protect page speed.
 */
export function Splash() {
  const [show, setShow] = useState(true);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => String(Math.round(v)).padStart(3, "0"));

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("nx-splash") === "1";
      sessionStorage.setItem("nx-splash", "1");
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      const t0 = setTimeout(() => {
        setShow(false);
        markSiteReady();
      }, 0);
      return () => clearTimeout(t0);
    }
    const controls = animate(count, 100, { duration: 1.1, ease: [0.65, 0, 0.35, 1] });
    const t = setTimeout(() => setShow(false), 1250);
    return () => {
      controls.stop();
      clearTimeout(t);
    };
  }, [count]);

  return (
    <AnimatePresence onExitComplete={markSiteReady}>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-accent p-6 text-white sm:p-10"
          exit={{ y: "-100%", transition: { duration: 0.9, ease } }}
          aria-hidden
        >
          <motion.div className="flex items-center gap-3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <LogoMark className="size-9 ring-1 ring-white/40" />
            <span className="font-display text-lg font-bold tracking-tight">Nexora Infotech</span>
          </motion.div>
          <div className="flex items-end justify-between gap-6">
            <p className="max-w-xs text-sm text-sky-100">Websites, software and CRM systems, built in Surat.</p>
            <motion.span className="font-display text-7xl font-extrabold tabular-nums leading-none tracking-[-0.05em] sm:text-9xl">{rounded}</motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
