import { AppWindow, Code2, Globe, Puzzle, Users } from "lucide-react";
import type { Service } from "@/content/services";
import { cn } from "@/lib/utils";

const icons = { Globe, Code2, Users, AppWindow, Puzzle };

/** Layered, animated illustration for a service. Pure CSS so it stays light. */
export function ServiceIllustration({ service, className }: { service: Service; className?: string }) {
  const Icon = icons[service.icon];
  return (
    <div className={cn("relative aspect-[5/4] w-full overflow-hidden rounded-[2rem] border border-sky-100 bg-gradient-to-br from-white via-sky-50 to-sky-100", className)} aria-hidden>
      <div className="grid-bg noise-mask absolute inset-0" />
      <div className={cn("absolute -right-16 -top-16 size-64 rounded-full bg-gradient-to-br opacity-40 blur-3xl animate-float-slow", service.accent)} />
      <div className="absolute inset-[14%] rounded-full border border-dashed border-sky-200 animate-spin-slow" />

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className={cn("grid size-28 place-items-center rounded-[2rem] bg-gradient-to-br text-white shadow-glow animate-float sm:size-32", service.accent)}>
          <Icon className="size-12 sm:size-14" strokeWidth={1.6} />
        </div>
      </div>

      {service.offerings.slice(0, 4).map((o, i) => {
        const pos = ["left-[6%] top-[12%]", "right-[6%] top-[18%]", "left-[8%] bottom-[14%]", "right-[5%] bottom-[10%]"][i];
        return (
          <div
            key={o}
            className={cn("glass absolute flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-ink shadow-soft", i % 2 ? "animate-float-slow" : "animate-float", pos)}
            style={{ animationDelay: `${i * 0.7}s` }}
          >
            <span className={cn("size-2 rounded-full bg-gradient-to-br", service.accent)} />
            {o}
          </div>
        );
      })}
    </div>
  );
}
