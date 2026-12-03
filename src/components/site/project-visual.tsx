import type { Project } from "@/content/portfolio";
import { cn } from "@/lib/utils";

/** Designed mockup visual for sample projects (used until real screenshots are added). */
export function ProjectVisual({ project, className }: { project: Pick<Project, "visual" | "palette" | "name">; className?: string }) {
  const [a, b] = project.palette;
  return (
    <div
      className={cn("relative aspect-[4/3] w-full overflow-hidden", className)}
      style={{ background: `linear-gradient(135deg, ${a}22, ${b}33)` }}
      role="img"
      aria-label={`${project.name} preview`}
    >
      <div className="grid-bg absolute inset-0 opacity-60" />
      <div className="absolute -right-10 -top-10 size-40 rounded-full blur-3xl" style={{ background: `${a}55` }} />
      <div className="absolute inset-x-[8%] top-[17%] bottom-0 overflow-hidden rounded-t-xl border border-white/80 bg-white shadow-lift transition-transform duration-700 group-hover:-translate-y-2 group-hover:scale-[1.02]">
        <div className="flex items-center gap-1 border-b border-slate-100 px-3 py-2">
          <span className="size-1.5 rounded-full bg-rose-300" />
          <span className="size-1.5 rounded-full bg-amber-300" />
          <span className="size-1.5 rounded-full bg-emerald-300" />
          <span className="ml-2 h-2.5 w-1/3 rounded bg-slate-100" />
        </div>
        <Body kind={project.visual} a={a} b={b} />
      </div>
    </div>
  );
}

function Body({ kind, a, b }: { kind: Project["visual"]; a: string; b: string }) {
  const grad = `linear-gradient(135deg, ${a}, ${b})`;
  switch (kind) {
    case "website":
      return (
        <div className="p-3">
          <div className="flex items-center justify-between">
            <span className="h-2 w-10 rounded" style={{ background: grad }} />
            <span className="flex gap-1.5">{[0, 1, 2, 3].map((i) => <span key={i} className="h-1.5 w-5 rounded bg-slate-200" />)}</span>
          </div>
          <div className="mt-4 grid grid-cols-2 items-center gap-3">
            <div className="space-y-1.5">
              <span className="block h-3 w-full rounded bg-slate-800/80" />
              <span className="block h-3 w-4/5 rounded" style={{ background: grad }} />
              <span className="block h-1.5 w-full rounded bg-slate-200" />
              <span className="block h-1.5 w-3/4 rounded bg-slate-200" />
              <span className="mt-2 block h-4 w-14 rounded-full" style={{ background: grad }} />
            </div>
            <div className="aspect-square rounded-lg" style={{ background: grad, opacity: 0.85 }} />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <div key={i} className="h-10 rounded-md border border-slate-100 bg-slate-50" />)}</div>
        </div>
      );
    case "shop":
      return (
        <div className="p-3">
          <div className="flex items-center justify-between">
            <span className="h-2 w-12 rounded" style={{ background: grad }} />
            <span className="h-3 w-16 rounded-full bg-slate-100" />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="rounded-md border border-slate-100 p-1.5">
                <div className="aspect-square rounded" style={{ background: grad, opacity: 0.25 + (i % 3) * 0.25 }} />
                <span className="mt-1.5 block h-1.5 w-4/5 rounded bg-slate-200" />
                <span className="mt-1 block h-1.5 w-1/2 rounded" style={{ background: a }} />
              </div>
            ))}
          </div>
        </div>
      );
    case "dashboard":
      return (
        <div className="grid grid-cols-[22%_1fr]">
          <div className="space-y-2 border-r border-slate-100 p-2">{[0, 1, 2, 3, 4].map((i) => <span key={i} className="block h-1.5 rounded" style={{ background: i === 0 ? a : "#e2e8f0" }} />)}</div>
          <div className="p-2.5">
            <div className="grid grid-cols-3 gap-1.5">{[0, 1, 2].map((i) => <div key={i} className="h-8 rounded-md border border-slate-100 p-1.5"><span className="block h-1 w-1/2 rounded bg-slate-200" /><span className="mt-1.5 block h-2 w-3/4 rounded" style={{ background: grad }} /></div>)}</div>
            <svg viewBox="0 0 200 70" className="mt-2 w-full">
              <defs>
                <linearGradient id={`pv-${a.slice(1)}`} x1="0" x2="0" y1="0" y2="1">
                  <stop stopColor={a} stopOpacity="0.45" />
                  <stop offset="1" stopColor={a} stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 55 C20 50 30 30 50 34 S80 50 100 30 S140 10 160 20 S190 8 200 6 V70 H0Z" fill={`url(#pv-${a.slice(1)})`} />
              <path d="M0 55 C20 50 30 30 50 34 S80 50 100 30 S140 10 160 20 S190 8 200 6" fill="none" stroke={b} strokeWidth="2.5" />
            </svg>
          </div>
        </div>
      );
    case "crm":
      return (
        <div className="grid grid-cols-3 gap-1.5 p-2.5">
          {["Lead", "Proposal", "Won"].map((col, ci) => (
            <div key={col} className="rounded-md bg-slate-50 p-1.5">
              <span className="block h-1.5 w-1/2 rounded" style={{ background: ci === 2 ? "#22c55e" : a }} />
              {Array.from({ length: 3 - ci + 1 }).map((_, i) => (
                <div key={i} className="mt-1.5 rounded border border-slate-100 bg-white p-1.5">
                  <span className="block h-1.5 w-4/5 rounded bg-slate-300" />
                  <span className="mt-1 block h-1 w-1/2 rounded bg-slate-200" />
                </div>
              ))}
            </div>
          ))}
        </div>
      );
    case "software":
      return (
        <div className="p-2.5">
          <div className="flex items-center justify-between">
            <span className="h-2 w-14 rounded bg-slate-700/70" />
            <span className="h-3.5 w-12 rounded-md" style={{ background: grad }} />
          </div>
          <div className="mt-2.5 overflow-hidden rounded-md border border-slate-100">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className={cn("grid grid-cols-4 gap-2 px-2 py-1.5", i === 0 ? "bg-slate-50" : "border-t border-slate-100")}>
                {[0, 1, 2, 3].map((j) => (
                  <span key={j} className="h-1.5 rounded" style={{ background: i === 0 ? "#cbd5e1" : j === 3 ? (i % 2 ? a : "#86efac") : "#e2e8f0" }} />
                ))}
              </div>
            ))}
          </div>
        </div>
      );
    case "portal":
    default:
      return (
        <div className="p-3">
          <div className="flex items-center gap-2">
            <span className="size-6 rounded-full" style={{ background: grad }} />
            <div className="space-y-1"><span className="block h-1.5 w-16 rounded bg-slate-700/70" /><span className="block h-1 w-10 rounded bg-slate-200" /></div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="rounded-lg border border-slate-100 p-2">
                <span className="grid size-4 place-items-center rounded" style={{ background: `${a}33` }} />
                <span className="mt-1.5 block h-1.5 w-3/4 rounded bg-slate-300" />
                <span className="mt-1 block h-1 w-1/2 rounded bg-slate-200" />
              </div>
            ))}
          </div>
        </div>
      );
  }
}
