import type { ReactNode } from "react";
import { LineReveal, Reveal } from "@/components/ui/motion";
import { cn } from "@/lib/utils";

/**
 * Section heading: eyebrow chip, display title revealed word by word, and a
 * supporting paragraph. Left aligned by default.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  id,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  className?: string;
  id?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <Reveal y={10}>
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <h2 id={id} className={cn("t-h2", eyebrow && "mt-5")}>
        {typeof title === "string" ? <LineReveal text={title} /> : <Reveal y={20}>{title}</Reveal>}
      </h2>
      {description && (
        <Reveal delay={0.1} y={14}>
          <p className={cn("t-lead mt-5 max-w-2xl", align === "center" && "mx-auto")}>{description}</p>
        </Reveal>
      )}
    </div>
  );
}
