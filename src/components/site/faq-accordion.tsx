"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";

export function FaqAccordion({ items, className }: { items: { question: string; answer: string }[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <div className={cn("border-t border-slate-200", className)}>
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.question} className="faq-item overflow-hidden border-b border-slate-200">
            <h3 className="font-sans text-base tracking-normal">
              <button
                type="button"
                className="group flex w-full items-center justify-between gap-6 py-6 text-left text-[1.05rem] font-semibold text-ink transition-colors hover:text-accent sm:text-lg"
                aria-expanded={isOpen}
                aria-controls={`${base}-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                {f.question}
                <span className={cn("grid size-9 shrink-0 place-items-center rounded-full border border-slate-300 transition-all duration-500", isOpen && "rotate-45 border-accent bg-accent text-white")}>
                  <Plus className="size-4" aria-hidden />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${base}-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="max-w-2xl pb-7 pr-12 leading-relaxed text-muted">{f.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
