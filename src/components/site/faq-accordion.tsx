"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Accessible accordion: real <button>s with aria-expanded/aria-controls,
 * arrow-key navigation between questions and a height animation.
 */
export function FaqAccordion({ items, className, defaultOpen = 0 }: { items: { question: string; answer: string }[]; className?: string; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const base = useId();

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, i: number) => {
    const keys: Record<string, number> = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: items.length - 1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    const next = (keys[e.key] + items.length) % items.length;
    document.getElementById(`${base}-btn-${next}`)?.focus();
  };

  return (
    <div className={cn("space-y-3", className)}>
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.question} className={cn("faq-item overflow-hidden rounded-2xl border bg-white transition-[border-color,box-shadow] duration-500", isOpen ? "border-accent/30 shadow-[var(--shadow-soft)]" : "border-line hover:border-accent/20")}>
            <h3 className="font-sans text-base tracking-normal">
              <button
                type="button"
                id={`${base}-btn-${i}`}
                className="group flex w-full items-center justify-between gap-5 px-5 py-5 text-left text-[1rem] font-semibold text-ink transition-colors hover:text-accent sm:px-6 sm:text-[1.05rem]"
                aria-expanded={isOpen}
                aria-controls={`${base}-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                {f.question}
                <span className={cn("grid size-8 shrink-0 place-items-center rounded-full transition-all duration-500", isOpen ? "rotate-45 bg-gradient-to-br from-accent to-primary text-white" : "bg-sky-light text-accent")}>
                  <Plus className="size-4" aria-hidden />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${base}-${i}`}
                  role="region"
                  aria-labelledby={`${base}-btn-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="px-5 pb-6 pr-14 leading-relaxed sm:px-6 sm:pr-16">{f.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
