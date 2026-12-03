"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { shots } from "@/content/media";
import { useSiteReady } from "@/components/ui/motion";

const ease = [0.16, 1, 0.3, 1] as const;

function BrowserBar({ url }: { url: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-slate-200/80 bg-slate-50/90 px-4 py-2.5">
      <span className="size-2.5 rounded-full bg-slate-300" />
      <span className="size-2.5 rounded-full bg-slate-300" />
      <span className="size-2.5 rounded-full bg-slate-300" />
      <span className="mx-auto hidden rounded-md bg-white px-16 py-1 text-[11px] text-slate-400 ring-1 ring-slate-200 sm:block">{url}</span>
    </div>
  );
}

/**
 * Hero "product stage": a browser window with a CRM build, a phone app and a
 * live-lead notification. It rises in after the splash, then straightens and
 * scales up as the visitor scrolls (scroll-linked perspective).
 */
export function HeroStage() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const ready = useSiteReady();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const rotateX = useTransform(p, [0, 0.45], [22, 0]);
  const scale = useTransform(p, [0, 0.45], [0.86, 1]);
  const phoneY = useTransform(p, [0.1, 0.9], [120, -80]);
  const cardY = useTransform(p, [0.1, 0.9], [60, -140]);

  return (
    <div ref={ref} data-m="stage" className="relative mx-auto max-w-6xl [perspective:1600px]" aria-hidden>
      {/* horizon glow */}
      <div className="pointer-events-none absolute inset-x-[-10%] top-[18%] -z-10 h-[70%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(56,189,248,0.38),rgba(224,242,254,0.5)_55%,transparent)] blur-2xl" />

      <motion.div
        data-m="rise" data-delay="0.55"
        initial={{ opacity: 0, y: 120 }}
        animate={ready ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 1.4, ease, delay: 0.55 }}
      >
        <motion.div style={reduce ? undefined : { rotateX, scale, transformOrigin: "50% 0%" }} className="stage-tilt frame">
          <BrowserBar url="app.yourcompany.in/pipeline" />
          <div className="relative aspect-[16/8.6] overflow-hidden">
            <Image src={shots.crm.src} alt="" fill priority sizes="(min-width: 1280px) 1150px, 94vw" className="object-cover object-left-top" />
          </div>
        </motion.div>
      </motion.div>

      {/* Phone */}
      <motion.div
        className="stage-phone absolute -right-2 bottom-[-12%] w-[24%] max-w-[250px] sm:right-[-3%] md:w-[21%]"
        style={reduce ? undefined : { y: phoneY }}
      >
        <motion.div
          data-m="rise" data-delay="0.9"
          initial={{ opacity: 0, y: 80 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1.3, ease, delay: 0.9 }}
          className="overflow-hidden rounded-[1.6rem] border-[5px] border-ink bg-ink shadow-[0_40px_80px_-30px_rgba(15,23,42,0.55)] sm:rounded-[2.2rem] sm:border-[7px]"
        >
          <Image src={shots.mobile.src} alt="" width={shots.mobile.w} height={shots.mobile.h} sizes="250px" className="block h-auto w-full rounded-[1.2rem] sm:rounded-[1.7rem]" />
        </motion.div>
      </motion.div>

      {/* Lead notification */}
      <motion.div className="stage-card absolute -left-2 top-[34%] hidden w-[270px] sm:block lg:-left-10" style={reduce ? undefined : { y: cardY }}>
        <motion.div
          data-m="rise" data-delay="1.15"
          initial={{ opacity: 0, x: -40 }}
          animate={ready ? { opacity: 1, x: 0 } : undefined}
          transition={{ duration: 1.2, ease, delay: 1.15 }}
          className="rounded-2xl border border-slate-200/80 bg-white/95 p-4 shadow-[0_30px_60px_-24px_rgba(2,132,199,0.45)] backdrop-blur"
        >
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-emerald-50 text-sm font-bold text-emerald-600">AP</span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink">New lead from your website</p>
              <p className="truncate text-xs text-muted">Website redesign · budget shared</p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between rounded-xl bg-sky-light/70 px-3 py-2 text-xs">
            <span className="font-medium text-accent">Assigned to sales</span>
            <span className="text-muted">just now</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
