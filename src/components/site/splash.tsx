"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { LogoMark } from "@/components/site/logo";

/** Branded loading animation, shown once per browser session and kept short to protect page speed. */
export function Splash() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("nx-splash") === "1";
      sessionStorage.setItem("nx-splash", "1");
    } catch {}
    const t = setTimeout(() => setShow(false), seen ? 0 : 1100);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-surface"
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          aria-hidden
        >
          <div className="flex flex-col items-center gap-5">
            <motion.div
              initial={{ scale: 0.6, rotate: -20, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 16 }}
              className="relative"
            >
              <span className="absolute inset-0 animate-pulse-ring rounded-2xl bg-sky-300" />
              <LogoMark className="relative size-16" />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-center">
              <p className="font-display text-xl font-extrabold tracking-tight text-ink">Nexora Infotech</p>
              <div className="mx-auto mt-3 h-1 w-36 overflow-hidden rounded-full bg-sky-100">
                <motion.div className="h-full rounded-full bg-gradient-to-r from-primary to-accent" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 0.9, ease: "easeInOut" }} />
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
