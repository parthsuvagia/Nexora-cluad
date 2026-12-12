"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { portfolioCategories, projects as allProjects, type Project } from "@/content/portfolio";
import { ConceptBadge, ProjectImage, projectHref } from "@/components/site/project-bits";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

export function ProjectCard({ project }: { project: Project }) {
  const href = projectHref(project);
  const ext = project.url ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <article className="group card card-hover flex h-full flex-col overflow-hidden">
      <Link href={href} {...ext} aria-label={`${project.name}: ${project.url ? "view project" : "discuss a similar project"}`} className="relative block overflow-hidden bg-gradient-to-br from-sky-light to-white p-5 sm:p-7">
        <div aria-hidden className="dot-bg absolute inset-0 opacity-60" />
        <div className="relative transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.02]">
          <BrowserFrame url={`${project.slug.replace(/-concept$/, "")}.demo`} compact>
            <ProjectImage project={project} sizes="(min-width: 1024px) 45vw, 100vw" />
          </BrowserFrame>
        </div>
        <div className="absolute left-4 top-4 flex gap-2">
          {project.sample ? <ConceptBadge /> : <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-emerald-700 ring-1 ring-emerald-200">Client project</span>}
        </div>
      </Link>
      <div className="flex flex-1 flex-col border-t border-line p-6 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{project.category}</p>
        <h3 className="mt-2 font-display text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">{project.name}</h3>
        <p className="mt-2.5 flex-1 leading-relaxed">{project.description}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <li key={t} className="chip-soft">
              {t}
            </li>
          ))}
        </ul>
        <Link href={href} {...ext} className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-ink transition-colors hover:text-accent">
          {project.url ? "View Project" : "Discuss a similar build"}
          <ArrowUpRight className="size-4 text-accent transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
        </Link>
      </div>
    </article>
  );
}

export function PortfolioGrid({ limit, showFilters = true }: { limit?: number; showFilters?: boolean }) {
  const [active, setActive] = useState<string>("All");
  const cats = portfolioCategories.filter((c) => allProjects.some((p) => p.category === c));
  const filtered = allProjects.filter((p) => active === "All" || p.category === active).slice(0, limit);
  const count = (c: string) => (c === "All" ? allProjects.length : allProjects.filter((p) => p.category === c).length);
  return (
    <div>
      {showFilters && (
        <div className="fade-x -mx-5 mb-10 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0 sm:[mask-image:none]">
          <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap" role="tablist" aria-label="Filter projects by category">
            {["All", ...cats].map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={active === c}
                onClick={() => setActive(c)}
                className={cn("relative whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-300", active === c ? "border-transparent text-white" : "border-line bg-white text-ink/75 hover:border-accent/30 hover:text-ink")}
              >
                {active === c && <motion.span layoutId="portfolio-filter" className="absolute inset-0 rounded-full bg-accent" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="relative">
                  {c} <span className={cn("ml-1 text-xs", active === c ? "text-white/75" : "text-slate-400")}>{count(c)}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <motion.div key={p.slug} data-cat={p.category} layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.55, ease }}>
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
