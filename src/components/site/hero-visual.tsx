"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { Bell, CheckCircle2, Code2, Gauge, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

function Float({ children, className, delay = 0, depth = 20, mx, my }: { children: ReactNode; className?: string; delay?: number; depth?: number; mx: MotionValue<number>; my: MotionValue<number> }) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return (
    <motion.div
      className={className}
      style={{ x, y }}
      initial={{ opacity: 0, scale: 0.85, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

export function HeroVisual() {
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 18 });
  const my = useSpring(rawY, { stiffness: 60, damping: 18 });
  const bars = [38, 62, 48, 80, 58, 92, 72];

  return (
    <div
      className="relative mx-auto aspect-[1/0.92] w-full max-w-[600px] select-none"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        rawX.set((e.clientX - r.left) / r.width - 0.5);
        rawY.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        rawX.set(0);
        rawY.set(0);
      }}
      aria-hidden
    >
      {/* Orbits & glow */}
      <div className="absolute inset-[6%] rounded-full border border-dashed border-sky-200 animate-spin-slow" />
      <div className="absolute inset-[18%] rounded-full border border-sky-100" />
      <div className="absolute left-1/2 top-1/2 size-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-sky-200/70 via-cyan-100/50 to-transparent blur-3xl" />
      <span className="absolute left-[8%] top-[22%] size-3 rounded-full bg-primary shadow-glow animate-float" />
      <span className="absolute right-[10%] top-[12%] size-2 rounded-full bg-accent animate-float-slow" />
      <span className="absolute bottom-[12%] right-[22%] size-2.5 rounded-full bg-cyan-300 animate-float" />

      {/* Main browser window */}
      <Float mx={mx} my={my} depth={-14} delay={0.25} className="absolute left-[9%] top-[14%] w-[78%]">
        <div className="glass overflow-hidden rounded-2xl shadow-lift">
          <div className="flex items-center gap-1.5 border-b border-sky-100/80 bg-white/70 px-4 py-3">
            <span className="size-2.5 rounded-full bg-rose-300" />
            <span className="size-2.5 rounded-full bg-amber-300" />
            <span className="size-2.5 rounded-full bg-emerald-300" />
            <span className="ml-3 h-5 flex-1 rounded-md bg-sky-50 px-2 text-[10px] leading-5 text-slate-400">nexora.app/dashboard</span>
          </div>
          <div className="grid grid-cols-[72px_1fr] bg-white/80">
            <div className="space-y-2.5 border-r border-sky-50 p-3">
              <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-primary to-accent" />
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className={`h-2 rounded-full ${i === 1 ? "w-12 bg-sky-300" : "w-10 bg-sky-100"}`} />
              ))}
            </div>
            <div className="p-4">
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { l: "Revenue", v: "+24%" },
                  { l: "Leads", v: "1.2k" },
                  { l: "Uptime", v: "99.9%" },
                ].map((k) => (
                  <div key={k.l} className="rounded-xl border border-sky-100 bg-white p-2.5">
                    <p className="text-[9px] font-medium uppercase tracking-wide text-slate-400">{k.l}</p>
                    <p className="mt-0.5 font-display text-sm font-bold text-ink">{k.v}</p>
                  </div>
                ))}
              </div>
              <div className="mt-3 rounded-xl border border-sky-100 bg-gradient-to-b from-sky-50/80 to-white p-3">
                <div className="flex items-center justify-between">
                  <div className="h-2 w-16 rounded-full bg-sky-200" />
                  <TrendingUp className="size-3.5 text-secondary" />
                </div>
                <div className="mt-3 flex h-24 items-end gap-2">
                  {bars.map((h, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 rounded-t-md bg-gradient-to-t from-secondary to-primary"
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 1, ease, delay: 0.8 + i * 0.08 }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Float>

      {/* Lead notification */}
      <Float mx={mx} my={my} depth={26} delay={0.7} className="absolute right-0 top-[4%] w-[46%] min-w-[190px]">
        <div className="glass animate-float rounded-2xl p-3.5 shadow-lift">
          <div className="flex items-center gap-3">
            <span className="relative grid size-9 shrink-0 place-items-center rounded-xl bg-sky-light text-accent">
              <Bell className="size-4" />
              <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-emerald-400 ring-2 ring-white" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-ink">New project inquiry</p>
              <p className="truncate text-[10px] text-slate-500">Web App · Qualified lead</p>
            </div>
          </div>
        </div>
      </Float>

      {/* Performance score */}
      <Float mx={mx} my={my} depth={34} delay={0.9} className="absolute bottom-[10%] left-0 w-[34%] min-w-[150px]">
        <div className="glass animate-float-slow rounded-2xl p-4 shadow-lift">
          <div className="flex items-center gap-3">
            <div className="relative size-12">
              <svg viewBox="0 0 36 36" className="size-12 -rotate-90">
                <circle cx="18" cy="18" r="15" fill="none" stroke="#E0F2FE" strokeWidth="4" />
                <motion.circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  stroke="url(#hv-ring)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray="94.25"
                  initial={{ strokeDashoffset: 94.25 }}
                  animate={{ strokeDashoffset: 94.25 * 0.04 }}
                  transition={{ duration: 1.6, ease, delay: 1.1 }}
                />
                <defs>
                  <linearGradient id="hv-ring" x1="0" x2="1">
                    <stop stopColor="#38BDF8" />
                    <stop offset="1" stopColor="#0284C7" />
                  </linearGradient>
                </defs>
              </svg>
              <Gauge className="absolute inset-0 m-auto size-4 text-accent" />
            </div>
            <div>
              <p className="font-display text-lg font-bold leading-none text-ink">Fast</p>
              <p className="mt-1 text-[10px] text-slate-500">Performance first</p>
            </div>
          </div>
        </div>
      </Float>

      {/* Code card */}
      <Float mx={mx} my={my} depth={20} delay={1.05} className="absolute bottom-[2%] right-[4%] w-[44%] min-w-[180px]">
        <div className="animate-float rounded-2xl border border-slate-800/10 bg-ink p-4 font-mono text-[10px] leading-relaxed shadow-lift [animation-delay:1.5s]">
          <div className="mb-2 flex items-center gap-2 text-sky-300">
            <Code2 className="size-3.5" /> <span className="text-slate-400">build.ts</span>
          </div>
          <p>
            <span className="text-sky-400">const</span> <span className="text-white">idea</span> <span className="text-slate-400">=</span> <span className="text-emerald-300">&quot;yours&quot;</span>;
          </p>
          <p>
            <span className="text-sky-400">await</span> <span className="text-cyan-200">nexora</span>
            <span className="text-slate-400">.</span>
            <span className="text-amber-200">build</span>
            <span className="text-slate-400">(idea);</span>
          </p>
          <p className="mt-1 flex items-center gap-1 text-emerald-300">
            <CheckCircle2 className="size-3" /> Deployed successfully
          </p>
        </div>
      </Float>

      {/* Security chip */}
      <Float mx={mx} my={my} depth={40} delay={1.2} className="absolute left-[2%] top-[6%]">
        <div className="glass flex items-center gap-2 rounded-full px-3 py-2 shadow-soft animate-float-slow">
          <ShieldCheck className="size-4 text-secondary" />
          <span className="text-[11px] font-semibold text-ink">Secure by design</span>
        </div>
      </Float>
      <Float mx={mx} my={my} depth={46} delay={1.3} className="absolute right-[2%] top-[46%]">
        <div className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent text-white shadow-glow animate-float">
          <Sparkles className="size-5" />
        </div>
      </Float>
    </div>
  );
}
