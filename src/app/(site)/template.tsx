"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";

let hasNavigated = false;

/**
 * Page transition between public routes: a brand-blue panel sweeps up and away
 * while the new page settles in. The first load skips it (the splash covers it).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const animateIn = hasNavigated;
  useEffect(() => {
    hasNavigated = true;
  }, []);
  return (
    <>
      {animateIn && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[90] origin-top bg-accent"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        />
      )}
      <motion.div
        initial={animateIn ? { opacity: 0, y: 40 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: animateIn ? 0.25 : 0 }}
      >
        {children}
      </motion.div>
    </>
  );
}
