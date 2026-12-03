import { MessageSquareText, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/motion";

export function CtaSection({
  title = "Let's Build Your Next Big Idea.",
  text = "Tell us about your goals. We'll help you plan the right solution, timeline and technology, starting with a free consultation.",
  phoneHref,
}: {
  title?: string;
  text?: string;
  phoneHref?: string;
}) {
  return (
    <section className="section pt-0" aria-labelledby="cta-title">
      <div className="container-x">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-accent via-secondary to-primary bg-[length:200%_200%] px-6 py-16 text-center animate-gradient sm:px-16 sm:py-20">
            <div aria-hidden className="grid-bg absolute inset-0 -z-10 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
            <div aria-hidden className="absolute -left-24 -top-24 -z-10 size-72 animate-float-slow rounded-full bg-white/20 blur-3xl" />
            <div aria-hidden className="absolute -bottom-24 -right-16 -z-10 size-80 animate-float rounded-full bg-cyan-200/30 blur-3xl" />
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur">
              Free consultation
            </span>
            <h2 id="cta-title" className="mx-auto mt-6 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-5xl">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base text-sky-50 sm:text-lg">{text}</p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink href="/contact" variant="white" size="lg" arrow>
                Get a Free Consultation
              </ButtonLink>
              {phoneHref ? (
                <ButtonLink href={`tel:${phoneHref}`} size="lg" variant="ghost" className="border border-white/40 text-white hover:bg-white/10">
                  <Phone className="size-4" aria-hidden /> Call us now
                </ButtonLink>
              ) : (
                <ButtonLink href="/services" size="lg" variant="ghost" className="border border-white/40 text-white hover:bg-white/10">
                  <MessageSquareText className="size-4" aria-hidden /> Explore services
                </ButtonLink>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
