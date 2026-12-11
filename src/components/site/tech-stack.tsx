"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { techGroups } from "@/content/site";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;
const ALL = "All";

/** Two-letter monogram tile used instead of third-party logos (no trademark assets shipped). */
function Monogram({ name }: { name: string }) {
  const letters = name
    .replace(/[^A-Za-z0-9 .]/g, "")
    .split(/[\s.]+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sky-light font-display text-sm font-extrabold text-accent ring-1 ring-accent/10 transition-all duration-500 group-hover:bg-gradient-to-br group-hover:from-accent group-hover:to-primary group-hover:text-white">
      {letters}
    </span>
  );
}

/** Categorised technology grid with filter tabs. */
export function TechStack() {
  const [active, setActive] = useState<string>(ALL);
  const groups = active === ALL ? techGroups : techGroups.filter((g) => g.name === active);
  const items = groups.flatMap((g) => g.items.map((t) => ({ name: t, group: g.name, icon: g.icon })));

  return (
    <div>
      <div className="fade-x -mx-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0 sm:[mask-image:none]">
        <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap sm:justify-center" role="tablist" aria-label="Technology categories">
          {[ALL, ...techGroups.map((g) => g.name)].map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={active === c}
              onClick={() => setActive(c)}
              className={cn("relative whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-300", active === c ? "border-transparent text-white" : "border-line bg-white text-ink/75 hover:border-accent/30 hover:text-ink")}
            >
              {active === c && <motion.span layoutId="tech-tab" className="absolute inset-0 rounded-full bg-accent" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
      </div>

      <motion.ul layout className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4" role="tabpanel">
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((t) => (
            <motion.li
              key={t.name}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.4, ease }}
              className="group flex items-center gap-3 rounded-2xl border border-line bg-white p-3 pr-4 transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[var(--shadow-lift)]"
            >
              <Monogram name={t.name} />
              <span className="min-w-0">
                <span className="block truncate font-semibold text-ink">{t.name}</span>
                <span className="flex items-center gap-1 text-xs text-muted">
                  <Icon name={t.icon} className="size-3" />
                  {t.group}
                </span>
              </span>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
