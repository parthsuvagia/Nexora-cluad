import Image from "next/image";
import { MessageCircle, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { LineReveal, Reveal } from "@/components/ui/motion";

/**
 * Closing call to action: a brand-gradient panel with abstract rings and the
 * N symbol, inset in the page container.
 */
export function CtaSection({
  title = "Have an Idea? Let's Build Something Great.",
  text = "Tell us about your business challenges. Let's create the right digital solution together.",
  phoneHref,
  secondary = { href: "/contact", label: "Contact Us" },
}: {
  title?: string;
  text?: string;
  phoneHref?: string;
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="py-16 sm:py-24" aria-labelledby="cta-title">
      <div className="container-x">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-accent via-[#0a92c4] to-primary px-6 py-14 text-white shadow-[0_40px_80px_-40px_rgba(8,127,184,0.8)] sm:px-12 sm:py-20 lg:px-16">
          {/* Abstract elements */}
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,0.18)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]" />
            <svg className="animate-spin-slow absolute -right-32 -top-32 size-[30rem] text-white/20" viewBox="0 0 200 200" fill="none">
              <circle cx="100" cy="100" r="98" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 6" />
            </svg>
            <svg className="absolute -right-12 -top-12 size-[20rem] text-white/15" viewBox="0 0 200 200" fill="none">
              <circle cx="100" cy="100" r="98" stroke="currentColor" strokeWidth="1" />
            </svg>
            <div className="absolute -bottom-40 -left-24 size-[28rem] rounded-full bg-[radial-gradient(closest-side,rgba(16,45,70,0.35),transparent)]" />
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div>
              <h2 id="cta-title" className="max-w-3xl font-display text-[clamp(2rem,4.4vw,3.5rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-white">
                <LineReveal text={title} />
              </h2>
              <Reveal delay={0.1}>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">{text}</p>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href="/contact" variant="white" size="lg" arrow>
                    Start Your Project
                  </ButtonLink>
                  <ButtonLink href={secondary.href} size="lg" variant="ghost" className="border border-white/45 text-white hover:-translate-y-0.5 hover:border-white hover:bg-white/10 hover:text-white">
                    <MessageCircle className="size-4" aria-hidden /> {secondary.label}
                  </ButtonLink>
                  {phoneHref && (
                    <a href={`tel:${phoneHref}`} className="inline-flex h-14 items-center justify-center gap-2 px-3 text-sm font-semibold text-white/90 hover:text-white">
                      <Phone className="size-4" aria-hidden /> Call us
                    </a>
                  )}
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.2} className="hidden lg:block">
              <div className="relative size-56 rotate-6 overflow-hidden rounded-[2.5rem] bg-navy shadow-[0_30px_60px_-20px_rgba(16,45,70,0.7)] ring-1 ring-white/20 transition-transform duration-700 hover:rotate-0">
                <Image src="/brand/n-symbol.webp" alt="" fill sizes="224px" className="object-cover" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
