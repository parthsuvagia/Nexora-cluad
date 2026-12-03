import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  // Gradient lives in CSS (not an SVG <defs> id) so multiple instances never clash.
  return (
    <span className={cn("relative inline-grid size-9 shrink-0 place-items-center rounded-[30%] bg-gradient-to-br from-primary to-accent", className)} aria-hidden>
      <svg viewBox="0 0 40 40" className="size-full">
        <path d="M12 28V12l16 16V12" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="28" cy="12" r="2.6" fill="#E0F2FE" />
      </svg>
    </span>
  );
}

export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-[1.15rem] font-extrabold tracking-tight", light ? "text-white" : "text-ink")}>Nexora</span>
        <span className={cn("text-[0.62rem] font-semibold uppercase tracking-[0.32em]", light ? "text-sky-100" : "text-accent")}>Infotech</span>
      </span>
    </span>
  );
}
