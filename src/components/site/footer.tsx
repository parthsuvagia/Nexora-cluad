import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { fullAddress, navLinks, whatsappLink, type SiteSettings } from "@/content/site";
import { services } from "@/content/services";
import { Logo } from "@/components/site/logo";
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon, XIcon, YouTubeIcon } from "@/components/ui/brand-icons";

export function Footer({ settings }: { settings: SiteSettings }) {
  const socials = [
    { href: settings.social.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: settings.social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: settings.social.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: settings.social.x, label: "X", Icon: XIcon },
    { href: settings.social.youtube, label: "YouTube", Icon: YouTubeIcon },
    { href: whatsappLink(settings.whatsappNumber, settings.whatsappMessage), label: "WhatsApp", Icon: WhatsAppIcon },
  ].filter((s) => s.href);

  return (
    <footer className="relative overflow-hidden border-t border-line bg-white">
      <div className="container-x relative grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.3fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">{settings.tagline} We design and build websites, software, CRMs and web applications that help businesses grow.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid size-10 place-items-center rounded-full border border-line text-slate-500 transition hover:-translate-y-0.5 hover:border-secondary hover:bg-sky-light hover:text-accent"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-ink">Company</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted transition hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-ink">Services</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="text-muted transition hover:text-accent">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-ink">Get in touch</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li>
              <a href={`tel:${settings.phoneHref}`} className="flex items-start gap-3 text-muted transition hover:text-accent">
                <Phone className="mt-0.5 size-4 shrink-0 text-secondary" aria-hidden /> {settings.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${settings.email}`} className="flex items-start gap-3 break-all text-muted transition hover:text-accent">
                <Mail className="mt-0.5 size-4 shrink-0 text-secondary" aria-hidden /> {settings.email}
              </a>
            </li>
            <li className="flex items-start gap-3 text-muted">
              <MapPin className="mt-0.5 size-4 shrink-0 text-secondary" aria-hidden />
              <address className="not-italic leading-relaxed">{fullAddress(settings)}</address>
            </li>
          </ul>
        </div>
      </div>
      <div aria-hidden className="container-x select-none overflow-hidden">
        <p className="translate-y-[18%] whitespace-nowrap bg-gradient-to-b from-sky-200/80 to-white bg-clip-text font-display text-[min(26vw,20rem)] font-extrabold leading-[0.8] tracking-[-0.06em] text-transparent">Nexora</p>
      </div>
      <div className="relative border-t border-line bg-white">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Nexora Infotech. All rights reserved.</p>
          <p>Designed & developed in Surat, India.</p>
        </div>
      </div>
    </footer>
  );
}
