import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "white";

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold tracking-[-0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] disabled:pointer-events-none disabled:opacity-60 active:scale-[0.98]";
const sizes = { md: "h-12 px-6 text-sm", lg: "h-14 px-7 text-[0.95rem]", sm: "h-10 px-4 text-sm" };
const variants: Record<Variant, string> = {
  primary: "bg-accent text-white shadow-[0_10px_28px_-12px_rgba(8,127,184,0.75)] hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-14px_rgba(8,127,184,0.8)]",
  secondary: "border border-line bg-white text-ink shadow-[0_1px_2px_rgba(16,45,70,0.05)] hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent",
  ghost: "text-accent hover:text-ink",
  white: "bg-white text-accent shadow-[0_10px_30px_-12px_rgba(16,45,70,0.4)] hover:-translate-y-0.5 hover:text-navy",
};

/** Blue-to-cyan sheen that slides in on hover (primary buttons). */
function Shine() {
  return (
    <span
      aria-hidden
      className="absolute inset-0 bg-gradient-to-r from-accent via-secondary to-primary opacity-0 transition-opacity duration-500 group-hover:opacity-100"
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
