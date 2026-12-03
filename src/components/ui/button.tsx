import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "white";

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold transition-all duration-300 disabled:pointer-events-none disabled:opacity-60 active:scale-[0.98]";
const sizes = { md: "h-12 px-6 text-sm", lg: "h-14 px-8 text-base", sm: "h-10 px-4 text-sm" };
const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-accent via-secondary to-primary bg-[length:200%_auto] text-white shadow-glow hover:bg-right hover:shadow-[0_16px_44px_-12px_rgba(14,165,233,0.75)] hover:-translate-y-0.5",
  secondary:
    "border border-sky-200 bg-white text-ink shadow-soft hover:border-secondary hover:text-accent hover:-translate-y-0.5",
  ghost: "text-accent hover:bg-sky-light",
  white: "bg-white text-accent shadow-lift hover:-translate-y-0.5",
};

function Shine() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100"
    />
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  className,
  ...rest
}: { href: string; children: ReactNode; variant?: Variant; size?: keyof typeof sizes; arrow?: boolean; className?: string } & Omit<ComponentProps<"a">, "href">) {
  const external = /^(https?:|mailto:|tel:)/.test(href);
  const content = (
    <>
      {variant === "primary" && <Shine />}
      <span className="relative inline-flex items-center gap-2">{children}</span>
      {arrow && <ArrowRight className="relative size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />}
    </>
  );
  const cls = cn(base, sizes[size], variants[variant], className);
  if (external) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {content}
    </Link>
  );
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...rest
}: { variant?: Variant; size?: keyof typeof sizes } & ComponentProps<"button">) {
  return (
    <button className={cn(base, sizes[size], variants[variant], className)} {...rest}>
      {variant === "primary" && <Shine />}
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
