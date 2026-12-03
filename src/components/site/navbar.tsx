"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks } from "@/content/site";
import { Logo } from "@/components/site/logo";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ease = [0.76, 0, 0.24, 1] as const;

export function Navbar({ phone, phoneHref }: { phone: string; phoneHref: string }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(v > 16);
    setHidden(v > 320 && v > prev + 2);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50"
      animate={{ y: hidden && !open ? "-110%" : "0%" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={cn("border-b transition-colors duration-500", scrolled && !open ? "border-line bg-white/85 backdrop-blur-xl" : "border-transparent")}>
        <nav aria-label="Main" className="container-x flex h-[4.5rem] items-center justify-between">
          <Link href="/" aria-label="Nexora Infotech home" className="relative z-10 shrink-0" onClick={() => setOpen(false)}>
            <Logo light={open} />
          </Link>

          <ul className="hidden items-center gap-8 lg:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={cn("link-underline py-1 text-[0.92rem] font-medium transition-colors", isActive(l.href) ? "text-ink [background-size:100%_1px]" : "text-slate-600 hover:text-ink")}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-5 lg:flex">
            <a href={`tel:${phoneHref}`} className="hidden items-center gap-2 text-sm font-semibold text-ink transition hover:text-accent xl:flex">
              <Phone className="size-4 text-accent" aria-hidden />
              {phone}
            </a>
            <ButtonLink href="/contact" size="sm" className="px-5">
              Start a project
            </ButtonLink>
          </div>

          <button
            type="button"
            className={cn("relative z-10 flex h-11 items-center gap-3 rounded-full px-4 text-sm font-semibold lg:hidden", open ? "bg-white text-accent" : "bg-ink text-white")}
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span className="relative block h-2.5 w-4" aria-hidden>
              <span className={cn("absolute left-0 block h-0.5 w-4 rounded bg-current transition-transform duration-300", open ? "top-1 rotate-45" : "top-0")} />
              <span className={cn("absolute left-0 block h-0.5 w-4 rounded bg-current transition-transform duration-300", open ? "top-1 -rotate-45" : "top-2")} />
            </span>
            {open ? "Close" : "Menu"}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 -z-10 flex h-dvh flex-col bg-accent px-5 pb-8 pt-28 text-white lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease }}
          >
            <ul className="flex flex-col">
              {navLinks.map((l, i) => (
                <li key={l.href} className="overflow-hidden border-b border-white/15">
                  <motion.div initial={{ y: "100%" }} animate={{ y: "0%" }} transition={{ delay: 0.25 + 0.05 * i, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
                    <Link href={l.href} onClick={() => setOpen(false)} className={cn("block py-3.5 font-display text-[2rem] font-bold tracking-[-0.03em]", isActive(l.href) ? "text-white" : "text-sky-100")}>
                      {l.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
            <motion.div className="mt-auto grid gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
              <ButtonLink href="/contact" size="lg" variant="white" onClick={() => setOpen(false)}>
                Start a project
              </ButtonLink>
              <a href={`tel:${phoneHref}`} className="flex h-14 items-center justify-center gap-2 rounded-full border border-white/40 font-semibold">
                <Phone className="size-4" aria-hidden /> {phone}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
