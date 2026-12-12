import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/content/services";
import { serviceShot, shots } from "@/content/media";
import { Icon } from "@/components/ui/icon";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import { cn } from "@/lib/utils";

/**
 * Services bento: the first two services get wide cards with a product
 * preview, the remaining three sit in a row beneath. Hover lifts the card,
 * tints the border, animates the icon and slides the arrow.
 */
export function ServicesGrid({ summaries = {} }: { summaries?: Record<string, string> }) {
  return (
    <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
      {services.map((s, i) => {
        const wide = i < 2;
        const shot = shots[serviceShot[s.slug]];
        return (
          <StaggerItem key={s.slug} className={cn(wide ? "lg:col-span-3" : "lg:col-span-2", i === 4 && "md:col-span-2 lg:col-span-2")}>
            <Link
              href={`/services/${s.slug}`}
              className="group card card-hover relative flex h-full flex-col overflow-hidden p-6 sm:p-7"
              aria-label={`${s.name}: learn more`}
            >
              <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-accent to-primary transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
              <div className="flex items-start justify-between gap-4">
                <span className="icon-tile transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-6 group-hover:scale-110">
                  <Icon name={s.icon} className="size-5" />
                </span>
                <span className="font-display text-sm font-bold tabular-nums text-slate-300 transition-colors group-hover:text-accent">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-6 font-display text-xl font-bold tracking-[-0.02em] text-ink sm:text-[1.35rem]">{s.name}</h3>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed">{summaries[s.slug] || s.short}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${s.name} capabilities`}>
                {s.offerings.slice(0, wide ? 4 : 3).map((o) => (
                  <li key={o} className="chip">
                    {o}
                  </li>
                ))}
              </ul>
              {wide && (
                <div aria-hidden className="relative -mb-7 -mr-7 mt-7 overflow-hidden rounded-tl-xl border-l border-t border-line sm:-mb-8 sm:-mr-8">
                  <Image
                    src={shot.src}
                    alt=""
                    width={shot.w}
                    height={shot.h}
                    sizes="(min-width: 1024px) 560px, 92vw"
                    className="h-44 w-full object-cover object-left-top transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] sm:h-52"
                  />
                </div>
              )}
              <span className={cn("inline-flex items-center gap-2 text-sm font-semibold text-accent", wide ? "absolute bottom-6 left-6 z-10 rounded-full bg-white px-4 py-2 shadow-md sm:left-7" : "mt-auto pt-6")}>
                Learn More
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
