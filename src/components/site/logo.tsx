import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Official brand assets (supplied by Nexora Infotech):
 *   /public/brand/logo.svg      primary logo (85.5 × 30 aspect, never stretch)
 *   /public/brand/n-symbol.webp secondary N symbol on its dark textured tile
 */
const LOGO_RATIO = 85.5 / 30;

export function Logo({ className, height = 44, priority = false }: { className?: string; height?: number; priority?: boolean; light?: boolean }) {
  return (
    <Image
      src="/brand/logo.svg"
      alt="Nexora Infotech"
      width={Math.round(height * LOGO_RATIO)}
      height={height}
      priority={priority}
      unoptimized
      className={cn("block h-auto max-w-none select-none", className)}
      style={{ width: Math.round(height * LOGO_RATIO), height }}
    />
  );
}

/** The N symbol, presented on a dark rounded tile so its textured background reads as intentional. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-block size-10 shrink-0 overflow-hidden rounded-[28%] bg-navy shadow-[0_10px_24px_-10px_rgba(16,45,70,0.6)] ring-1 ring-white/10", className)} aria-hidden>
      <Image src="/brand/n-symbol.webp" alt="" fill sizes="160px" className="object-cover" />
    </span>
  );
}
