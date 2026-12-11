"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { techGroups, type Technology } from "@/content/site";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;
const ALL = "All";

/** One technology: brand logo (or a Lucide icon for generic capabilities), name and category. */
export function TechnologyCard({ tech, category, categoryIcon }: { tech: Technology; category: string; categoryIcon: string }) {
  return (
    <div className="group flex h-full min-h-[4.75rem] items-center gap-3 rounded-2xl border border-line bg-white p-3 sm:gap-3.5 sm:p-3.5 sm:pr-4 shadow-[0_1px_2px_rgba(16,45,70,0.04)] transition-[border-color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-accent/30 hover:shadow-[var(--shadow-lift)]">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl sm:size-12 bg-surface ring-1 ring-line/80 transition-[background-color,transform] duration-500 group-hover:scale-105 group-hover:bg-white">
        {tech.logo ? (
          <Image
            src={tech.logo}
            alt={`${tech.name} logo`}
            width={40}
            height={40}
            unoptimized
            className="size-9 object-contain sm:size-10 transition-transform duration-500 group-hover:-rotate-3"
          />
        ) : (
          <span className="grid size-9 place-items-center rounded-lg bg-gradient-to-br from-accent to-primary text-white sm:size-10">
            <Icon name={tech.icon ?? "Sparkles"} className="size-5" />
          </span>
        )}
      </span>
      <span className="min-w-0">
        <span className="block text-[0.92rem] font-semibold leading-tight text-ink sm:text-base">{tech.name}</span>
        <span className="mt-1 flex items-center gap-1 text-[0.7rem] leading-tight text-muted sm:text-xs">
          <Icon name={categoryIcon} className="hidden size-3 shrink-0 sm:block" />
          {category}
        </span>
      </span>
    </div>
  );
}

/** Categorised technology grid with filter tabs. */
export function TechStack() {
  const [active, setActive] = useState<string>(ALL);
  const groups = active === ALL ? techGroups : techGroups.filter((g) => g.name === active);
  const items = groups.flatMap((g) => g.items.map((t) => ({ tech: t, group: g.name, icon: g.icon })));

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
              aria-controls="tech-grid"
              onClick={() => setActive(c)}
              className={cn("relative whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-300", active === c ? "border-transparent text-white" : "border-line bg-white text-ink/75 hover:border-accent/30 hover:text-ink")}
            >
              {active === c && <motion.span layoutId="tech-tab" className="absolute inset-0 rounded-full bg-accent" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
      </div>

      <motion.ul layout id="tech-grid" role="tabpanel" aria-label={`${active} technologies`} className="mt-10 grid grid-cols-1 gap-3 min-[370px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((t) => (
            <motion.li
              key={`${t.group}-${t.tech.name}`}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.4, ease }}
            >
              <TechnologyCard tech={t.tech} category={t.group} categoryIcon={t.icon} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
