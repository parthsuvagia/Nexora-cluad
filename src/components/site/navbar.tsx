"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowRight, Mail, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navLinks } from "@/content/site";
import { Logo } from "@/components/site/logo";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

export function Navbar({ phone, phoneHref, email }: { phone: string; phoneHref: string; email?: string }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 12));

  // Close the drawer on route change.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const toggle = toggleRef.current;
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const indicator = hovered ?? navLinks.find((l) => isActive(l.href))?.href ?? null;

  return (
    <header className="fixed inset-x-0 top-0 z-[60]">
      <div
        className={cn(
          "border-b transition-[background-color,border-color,box-shadow] duration-500",
          scrolled ? "border-line/80 bg-white/90 shadow-[0_8px_30px_-18px_rgba(16,45,70,0.25)] backdrop-blur-xl" : "border-transparent bg-transparent",
        )}
      >
        <nav aria-label="Main" className={cn("container-x flex items-center justify-between gap-6 transition-[height] duration-500", scrolled ? "h-[4.25rem]" : "h-[5rem]")}>
          <Link href="/" aria-label="Nexora Infotech home" className="shrink-0">
            <Logo height={scrolled ? 42 : 46} priority className="transition-all duration-500" />
          </Link>

          <ul className="hidden items-center rounded-full border border-line/70 bg-white/70 p-1 backdrop-blur lg:flex" onPointerLeave={() => setHovered(null)}>
            {navLinks.map((l) => {
              const active = isActive(l.href);
              return (
                <li key={l.href} className="relative">
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    onPointerEnter={() => setHovered(l.href)}
                    className={cn("relative z-10 block rounded-full px-4 py-2 text-[0.9rem] font-medium transition-colors duration-300", active ? "text-accent" : "text-ink/75 hover:text-ink")}
                  >
                    {l.label}
                  </Link>
                  {indicator === l.href && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-sky-light" transition={{ type: "spring", stiffness: 420, damping: 36 }} />
                  )}
                  {active && <span aria-hidden className="absolute -bottom-[3px] left-1/2 z-10 size-1 -translate-x-1/2 rounded-full bg-accent" />}
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <ButtonLink href="/contact" size="sm" className="h-11 px-5" arrow>
              Start a Project
            </ButtonLink>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line bg-white text-ink shadow-sm lg:hidden"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Open menu"
          >
            <span className="relative block h-3 w-[18px]" aria-hidden>
              <span className="absolute left-0 top-0 h-0.5 w-full rounded bg-current" />
              <span className="absolute left-0 top-[5px] h-0.5 w-3/4 rounded bg-current" />
              <span className="absolute left-0 top-[10px] h-0.5 w-full rounded bg-current" />
            </span>
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="overlay"
              className="fixed inset-0 z-40 bg-navy/40 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <motion.div
              key="drawer"
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              className="fixed inset-y-0 right-0 z-50 flex w-[min(88vw,380px)] flex-col overflow-y-auto bg-white px-6 pb-8 pt-5 shadow-2xl lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease }}
              data-lenis-prevent
            >
              <div className="flex items-center justify-between">
                <Logo height={40} />
                <button ref={closeRef} type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="grid size-11 place-items-center rounded-full border border-line text-ink">
                  <X className="size-5" aria-hidden />
                </button>
              </div>
              <ul className="mt-8 flex flex-col gap-1">
                {navLinks.map((l, i) => {
                  const active = isActive(l.href);
                  return (
                    <motion.li key={l.href} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + i * 0.04, duration: 0.5, ease }}>
                      <Link
                        href={l.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-lg font-semibold transition-colors",
                          active ? "bg-sky-light text-accent" : "text-ink hover:bg-surface",
                        )}
                      >
                        {l.label}
                        <ArrowRight className={cn("size-4", active ? "text-accent" : "text-slate-300")} aria-hidden />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
              <div className="mt-auto space-y-3 pt-8">
                <ButtonLink href="/contact" size="lg" className="w-full" onClick={() => setOpen(false)} arrow>
                  Start a Project
                </ButtonLink>
                <a href={`tel:${phoneHref}`} className="flex items-center gap-3 rounded-2xl border border-line px-4 py-3 text-sm font-semibold text-ink">
                  <span className="icon-tile-soft size-9 rounded-xl">
                    <Phone className="size-4" aria-hidden />
                  </span>
                  {phone}
                </a>
                {email && (
                  <a href={`mailto:${email}`} className="flex items-center gap-3 break-all rounded-2xl border border-line px-4 py-3 text-sm font-semibold text-ink">
                    <span className="icon-tile-soft size-9 rounded-xl">
                      <Mail className="size-4" aria-hidden />
                    </span>
                    {email}
                  </a>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
