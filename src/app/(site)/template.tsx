"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";

let hasNavigated = false;

/**
 * Smooth page transition between public routes. The very first page load is
 * rendered without the entrance animation so content is visible immediately
 * (better LCP); client-side navigations animate in.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const animateIn = hasNavigated;
  useEffect(() => {
    hasNavigated = true;
  }, []);
  return (
    <motion.div
      initial={animateIn ? { opacity: 0, y: 14 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
