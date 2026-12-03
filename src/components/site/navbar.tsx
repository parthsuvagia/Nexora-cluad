"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks } from "@/content/site";
import { Logo } from "@/components/site/logo";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar({ phone, phoneHref }: { phone: string; phoneHref: string }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 12));

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={cn("transition-all duration-500", scrolled ? "pt-2 sm:pt-3" : "pt-4 sm:pt-5")}>
        <nav
          aria-label="Main"
          className={cn(
            "container-x flex h-16 items-center justify-between rounded-2xl transition-all duration-500",
            scrolled ? "glass max-w-6xl shadow-lift" : "border border-transparent",
          )}
        >
          <Link href="/" aria-label="Nexora Infotech home" className="shrink-0" onClick={() => setOpen(false)}>
            <Logo />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                    isActive(l.href) ? "text-accent" : "text-slate-600 hover:text-ink",
                  )}
                >
                  {isActive(l.href) && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-sky-light" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                  )}
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <a href={`tel:${phoneHref}`} className="flex items-center gap-2 text-sm font-semibold text-ink transition hover:text-accent">
              <span className="grid size-8 place-items-center rounded-full bg-sky-light text-accent">
                <Phone className="size-3.5" aria-hidden />
              </span>
              <span className="hidden xl:inline">{phone}</span>
            </a>
            <ButtonLink href="/contact" size="sm" className="px-5">
              Start Your Project
            </ButtonLink>
          </div>

          <button
            type="button"
            className="grid size-11 place-items-center rounded-xl border border-line bg-white/80 text-ink lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 top-0 -z-10 h-dvh bg-white/95 px-5 pt-28 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((l, i) => (
                <motion.li key={l.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={cn("block rounded-xl px-4 py-3.5 font-display text-2xl font-semibold", isActive(l.href) ? "bg-sky-light text-accent" : "text-ink")}
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <ButtonLink href="/contact" size="lg" onClick={() => setOpen(false)}>
                Start Your Project
              </ButtonLink>
              <ButtonLink href={`tel:${phoneHref}`} size="lg" variant="secondary">
                <Phone className="size-4" aria-hidden /> {phone}
              </ButtonLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
