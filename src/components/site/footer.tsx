import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { fullAddress, navLinks, whatsappLink, type SiteSettings } from "@/content/site";
import { services } from "@/content/services";
import { Logo } from "@/components/site/logo";
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon, XIcon, YouTubeIcon } from "@/components/ui/brand-icons";

export function Footer({ settings }: { settings: SiteSettings }) {
  const wa = whatsappLink(settings.whatsappNumber, settings.whatsappMessage);
  const socials = [
    { href: settings.social.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: settings.social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: settings.social.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: settings.social.x, label: "X", Icon: XIcon },
    { href: settings.social.youtube, label: "YouTube", Icon: YouTubeIcon },
    { href: wa, label: "WhatsApp", Icon: WhatsAppIcon },
  ].filter((s) => s.href);

  return (
    <footer className="relative overflow-hidden border-t border-line bg-white">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgba(39,188,208,0.12),transparent)]" />

      {/* WhatsApp strip */}
      <div className="container-x relative pt-14">
        <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-line bg-surface p-6 sm:flex-row sm:items-center sm:p-7">
          <div>
            <p className="font-display text-xl font-bold tracking-[-0.02em] text-ink">Prefer a quick chat?</p>
            <p className="mt-1 text-sm">Message our team on WhatsApp and get a reply during business hours.</p>
          </div>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-12 shrink-0 items-center gap-2.5 rounded-full bg-[#25D366] px-6 text-sm font-semibold text-white shadow-[0_12px_28px_-12px_rgba(37,211,102,0.8)] transition-transform duration-300 hover:-translate-y-0.5"
          >
            <WhatsAppIcon className="size-5" /> Chat on WhatsApp
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </a>
        </div>
      </div>

      <div className="container-x relative grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.8fr_1.1fr_1.35fr]">
        <div>
          <Link href="/" aria-label="Nexora Infotech home" className="inline-block">
            <Logo height={56} />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">{settings.companyDescription}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid size-10 place-items-center rounded-full border border-line text-muted transition hover:-translate-y-0.5 hover:border-accent/40 hover:bg-sky-light hover:text-accent"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer">
          <h3 className="text-sm font-bold text-ink">Quick links</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-bold text-ink">Services</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="transition hover:text-accent">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold text-ink">Get in touch</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li>
              <a href={`tel:${settings.phoneHref}`} className="flex items-start gap-3 transition hover:text-accent">
                <Phone className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden /> {settings.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${settings.email}`} className="flex items-start gap-3 break-all transition hover:text-accent">
                <Mail className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden /> {settings.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              <address className="not-italic leading-relaxed">{fullAddress(settings)}</address>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-line">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} Nexora Infotech. All rights reserved.</p>
          <p>Designed &amp; developed in Surat, India.</p>
        </div>
      </div>
    </footer>
  );
}
