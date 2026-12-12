import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Light browser-window chrome used for every product preview on the site. */
export function BrowserFrame({ url, children, className, compact = false }: { url?: string; children: ReactNode; className?: string; compact?: boolean }) {
  return (
    <div className={cn("frame", className)}>
      <div className={cn("flex items-center gap-1.5 border-b border-line bg-surface/90", compact ? "px-3 py-2" : "px-4 py-2.5")}>
        <span className="size-2.5 rounded-full bg-[#ff6159]/80" />
        <span className="size-2.5 rounded-full bg-[#ffbd2e]/80" />
        <span className="size-2.5 rounded-full bg-[#28c941]/80" />
        {url && (
          <span className={cn("mx-auto hidden min-w-0 truncate rounded-md bg-white px-4 py-0.5 text-center text-[11px] text-slate-400 ring-1 ring-line sm:block", compact ? "max-w-[60%]" : "max-w-[55%] sm:px-10")}>
            {url}
          </span>
        )}
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
