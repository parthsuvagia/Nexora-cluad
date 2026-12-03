"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { portfolioCategories, projects as allProjects, type Project } from "@/content/portfolio";
import { ProjectVisual } from "@/components/site/project-visual";
import { cn } from "@/lib/utils";

export function ProjectCard({ project }: { project: Project }) {
  const href = project.url || `/contact?project=${encodeURIComponent(project.name)}`;
  return (
    <article className="group card flex h-full flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
      <div className="relative">
        <ProjectVisual project={project} />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-accent shadow-soft backdrop-blur">{project.category}</span>
        {project.sample && <span className="absolute right-4 top-4 rounded-full bg-ink/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">Concept</span>}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold">{project.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tech.map((t) => (
            <li key={t} className="rounded-md border border-line bg-surface px-2 py-1 text-[11px] font-medium text-slate-600">
              {t}
            </li>
          ))}
        </ul>
        <Link
          href={href}
          {...(project.url ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-all group-hover:gap-2.5"
        >
          {project.url ? "View Project" : "Build something like this"} <ArrowUpRight className="size-4" aria-hidden />
        </Link>
      </div>
    </article>
  );
}

export function PortfolioGrid({ limit, showFilters = true }: { limit?: number; showFilters?: boolean }) {
  const [active, setActive] = useState<string>("All");
  const filtered = allProjects.filter((p) => active === "All" || p.category === active).slice(0, limit);
  return (
    <div>
      {showFilters && (
        <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter projects by category">
          {["All", ...portfolioCategories].map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={active === c}
              onClick={() => setActive(c)}
              className={cn("relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors", active === c ? "text-white" : "border border-line bg-white text-slate-600 hover:text-accent")}
            >
              {active === c && <motion.span layoutId="portfolio-filter" className="absolute inset-0 -z-0 rounded-full bg-gradient-to-r from-accent to-primary shadow-glow" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
      )}
      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.4 }}>
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {allProjects.some((p) => p.sample) && (
        <p className="mt-8 text-center text-xs text-muted">Projects marked “Concept” are design showcases that illustrate our capabilities.</p>
      )}
    </div>
  );
}
