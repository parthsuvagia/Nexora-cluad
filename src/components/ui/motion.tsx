"use client";

import {
  animate,
  motion,
  MotionConfig,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
  type Variants,
} from "framer-motion";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export const ease = [0.16, 1, 0.3, 1] as const;

/* ------------------------------------------------------------------ */
/* Providers                                                           */
/* ------------------------------------------------------------------ */

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      {children}
    </MotionConfig>
  );
}

/** Inertia-based smooth scrolling (Lenis). Disabled for reduced motion and touch. */
function SmoothScroll() {
  const reduce = useReducedMotion();
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), anchors: { offset: -90 } });
    lenisRef.current = lenis;
    let id = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduce]);

  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}

/* Site "ready" signal: the splash screen announces when it has gone so the hero
   entrance plays in view instead of behind the loader. */
const READY_EVENT = "nx:ready";
function subscribeReady(cb: () => void) {
  window.addEventListener(READY_EVENT, cb);
  return () => window.removeEventListener(READY_EVENT, cb);
}
export function markSiteReady() {
  document.documentElement.dataset.ready = "1";
  window.dispatchEvent(new Event(READY_EVENT));
}
export function useSiteReady() {
  return useSyncExternalStore(
    subscribeReady,
    () => document.documentElement.dataset.ready === "1",
    () => false,
  );
}

/* ------------------------------------------------------------------ */
/* Reveal primitives                                                   */
/* ------------------------------------------------------------------ */

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "section" | "li" | "span";
}) {
  const Comp = motion[as];
  return (
    <Comp
      data-m="fade"
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </Comp>
  );
}

const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const staggerChild: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

export function Stagger({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div data-m="stagger" className={className} variants={staggerParent} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}>
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div data-m="item" className={className} variants={staggerChild}>
      {children}
    </motion.div>
  );
}

/**
 * Masked word-by-word reveal. Words rise out of an invisible mask.
 * `trigger="mount"` plays once the splash has cleared (for page heroes);
 * `trigger="view"` plays when scrolled into view.
 */
export function LineReveal({
  text,
  className,
  delay = 0,
  trigger = "view",
  stagger = 0.045,
}: {
  text: string;
  className?: string;
  delay?: number;
  trigger?: "view" | "mount";
  stagger?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const ready = useSiteReady();
  const go = trigger === "mount" ? ready : inView;
  const words = text.split(" ");
  return (
    <span ref={ref} data-m="line" data-trigger={trigger} className={className} aria-label={text} role="text">
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden>
          <motion.span
            className="lr-w inline-block will-change-transform"
            initial={{ y: "105%", rotate: 4 }}
            animate={go ? { y: "0%", rotate: 0 } : undefined}
            transition={{ duration: 1.1, ease, delay: delay + i * stagger }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Kept for compatibility: hero-style reveal that plays on mount. */
export function TextReveal({ text, className, delay = 0 }: { text: string; className?: string; delay?: number; highlight?: string[] }) {
  return <LineReveal text={text} className={className} delay={delay} trigger="mount" />;
}

/** Fade-up that waits for the splash to clear (hero copy, buttons). */
export function MountReveal({ children, className, delay = 0, y = 24 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  const ready = useSiteReady();
  return (
    <motion.div data-m="fade" data-trigger="mount" className={className} initial={{ opacity: 0, y }} animate={ready ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 1.1, ease, delay }}>
      {children}
    </motion.div>
  );
}

/**
 * Image reveal: a clip-path wipe from the bottom with a slow scale settle,
 * the signature editorial-studio entrance.
 */
export function ImageReveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  // The observer sits on an unclipped wrapper: a fully clipped element has no
  // visible area, so IntersectionObserver would never report it.
  return (
    <motion.div data-m="img" initial="hidden" whileInView="show" viewport={{ once: true, margin: "-10%" }}>
      <motion.div
        className={cn("ir-clip overflow-hidden", className)}
        variants={{
          hidden: { clipPath: "inset(100% 0% 0% 0% round 1.25rem)" },
          show: { clipPath: "inset(0% 0% 0% 0% round 1.25rem)", transition: { duration: 1.4, ease, delay } },
        }}
      >
        <motion.div className="ir-scale h-full w-full" variants={{ hidden: { scale: 1.18 }, show: { scale: 1, transition: { duration: 1.8, ease, delay } } }}>
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/** Scroll-linked vertical drift for depth. */
export function Parallax({ children, className, offset = 60 }: { children: ReactNode; className?: string; offset?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const reduce = useReducedMotion();
  return (
    <motion.div ref={ref} data-m="parallax" data-offset={offset} className={className} style={reduce ? undefined : { y }}>
      {children}
    </motion.div>
  );
}

/** Statement paragraph whose words light up as it scrolls through the viewport. */
export function ScrollText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} data-m="scrolltext" className={className} aria-label={text}>
      {words.map((w, i) => (
        <ScrollWord key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </ScrollWord>
      ))}
    </p>
  );
}
function ScrollWord({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span aria-hidden style={{ opacity }} className="inline">
      {children}{" "}
    </motion.span>
  );
}

/** Infinite marquee whose speed and direction respond to scroll velocity. */
export function VelocityMarquee({ children, baseVelocity = -2.2, className }: { children: ReactNode; baseVelocity?: number; className?: string }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const direction = useRef(1);
  const reduce = useReducedMotion();

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let moveBy = direction.current * baseVelocity * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) direction.current = -1;
    else if (vf > 0) direction.current = 1;
    moveBy += direction.current * moveBy * vf;
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div data-m="marquee" className={cn("overflow-hidden", className)}>
      <motion.div className="mq-track flex w-max flex-nowrap" style={{ x }}>
        <div className="flex shrink-0 flex-nowrap">{children}</div>
        <div className="flex shrink-0 flex-nowrap" aria-hidden>
          {children}
        </div>
      </motion.div>
    </div>
  );
}
function wrap(min: number, max: number, v: number) {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
}

/* ------------------------------------------------------------------ */
/* Counter and tilt                                                    */
/* ------------------------------------------------------------------ */

/** Animated counter: counts from 0 to `value` once it scrolls into view. */
export function Counter({ value, suffix = "", duration = 2.2, className }: { value: number; suffix?: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, duration, reduce]);

  return (
    <span ref={ref} data-m="count" data-value={value} data-suffix={suffix} className={className} aria-label={`${value}${suffix}`}>
      <span aria-hidden>
        {reduce && inView ? value : display}
        {suffix}
      </span>
    </span>
  );
}

/** Subtle 3D tilt on hover (mouse only). */
export function TiltCard({ children, className, intensity = 6 }: { children: ReactNode; className?: string; intensity?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(y, [0, 1], [intensity, -intensity]), { stiffness: 160, damping: 20 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-intensity, intensity]), { stiffness: 160, damping: 20 });
  const reduce = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={cn("group relative [transform-style:preserve-3d]", className)}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1200 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width);
        y.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        x.set(0.5);
        y.set(0.5);
      }}
    >
      {children}
    </motion.div>
  );
}
