"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { portfolioCategories, projects as allProjects, type Project } from "@/content/portfolio";
import { ProjectImage } from "@/components/site/sections";
import { cn } from "@/lib/utils";

export function ProjectCard({ project }: { project: Project }) {
  const href = project.url || `/contact?project=${encodeURIComponent(project.name)}`;
  return (
    <article className="group flex h-full flex-col">
      <Link href={href} {...(project.url ? { target: "_blank", rel: "noopener noreferrer" } : {})} aria-label={`${project.name}: ${project.url ? "view project" : "start a similar project"}`} className="block overflow-hidden rounded-[1.25rem] bg-sky-light p-4 sm:p-6">
        <div className="frame transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:scale-[1.03]">
          <ProjectImage project={project} sizes="(min-width: 1024px) 45vw, 100vw" />
        </div>
      </Link>
      <div className="flex flex-1 flex-col pt-6">
        <p className="text-sm font-medium text-muted">
          {project.category}
          {project.sample && <span className="ml-2 rounded-full border border-slate-300 px-2 py-0.5 text-xs text-slate-500">Concept</span>}
        </p>
        <h3 className="t-h3 mt-3">{project.name}</h3>
        <p className="mt-3 flex-1 leading-relaxed text-muted">{project.description}</p>
        <p className="mt-4 text-sm text-slate-500">{project.tech.join(", ")}</p>
        <Link href={href} {...(project.url ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="mt-6 inline-flex items-center gap-2 font-semibold text-ink">
          <span className="link-underline">{project.url ? "View project" : "Build something like this"}</span>
          <ArrowUpRight className="size-4 text-accent transition-transform duration-500 group-hover:rotate-45" aria-hidden />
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
        <div className="mb-14 flex flex-wrap gap-2 border-b border-slate-200 pb-6" role="tablist" aria-label="Filter projects by category">
          {["All", ...portfolioCategories].map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={active === c}
              onClick={() => setActive(c)}
              className={cn("relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300", active === c ? "text-white" : "text-slate-600 hover:text-ink")}
            >
              {active === c && <motion.span layoutId="portfolio-filter" className="absolute inset-0 -z-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
      )}
      <motion.div layout className="grid gap-x-10 gap-y-20 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <motion.div key={p.slug} data-cat={p.category} layout initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {allProjects.some((p) => p.sample) && (
        <p className="mt-16 text-sm text-muted">Projects marked “Concept” are design showcases that illustrate our capabilities.</p>
      )}
    </div>
  );
}
