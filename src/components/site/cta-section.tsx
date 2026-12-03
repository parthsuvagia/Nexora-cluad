import { Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { LineReveal, Reveal } from "@/components/ui/motion";

export function CtaSection({
  title = "Let's build your next big idea.",
  text = "Tell us about your goals. We'll help you plan the right solution, timeline and technology, starting with a free consultation.",
  phoneHref,
}: {
  title?: string;
  text?: string;
  phoneHref?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-accent text-white" aria-labelledby="cta-title">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgba(125,211,252,0.55),transparent)]" />
      <div className="container-x relative py-24 sm:py-32">
        <h2 id="cta-title" className="max-w-5xl font-display text-[clamp(2.6rem,7vw,6rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-white">
          <LineReveal text={title} />
        </h2>
        <div className="mt-12 grid gap-8 border-t border-white/25 pt-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <Reveal>
            <p className="max-w-xl text-lg leading-relaxed text-sky-50">{text}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" variant="white" size="lg" arrow>
                Get a free consultation
              </ButtonLink>
              {phoneHref && (
                <ButtonLink href={`tel:${phoneHref}`} size="lg" variant="ghost" className="border border-white/40 text-white hover:border-white hover:text-white">
                  <Phone className="size-4" aria-hidden /> Call us now
                </ButtonLink>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
