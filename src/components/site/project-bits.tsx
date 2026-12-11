import Image from "next/image";
import type { Project } from "@/content/portfolio";
import { projectShot, shots } from "@/content/media";
import { cn } from "@/lib/utils";

export function projectHref(p: Project) {
  return p.url || `/contact?project=${encodeURIComponent(p.name)}`;
}

export function ProjectImage({ project, sizes = "100vw", className, priority }: { project: Project; sizes?: string; className?: string; priority?: boolean }) {
  const shot = shots[projectShot[project.visual]];
  return <Image src={shot.src} alt={`${project.name}: ${shot.alt}`} width={shot.w} height={shot.h} sizes={sizes} priority={priority} className={cn("h-auto w-full", className)} />;
}

export function ConceptBadge({ className }: { className?: string }) {
  return (
    <span className={cn("badge-concept", className)} title="Design concept created by Nexora to show our capabilities. Not a client project.">
      <span className="size-1.5 rounded-full bg-amber-500" aria-hidden />
      Concept
    </span>
  );
}

