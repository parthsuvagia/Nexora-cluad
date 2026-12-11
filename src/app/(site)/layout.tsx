import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { Splash } from "@/components/site/splash";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { ChatWidget } from "@/components/chat/chat-widget";
import { MotionProvider } from "@/components/ui/motion";
import { fullAddress, SITE_URL } from "@/content/site";
import { services } from "@/content/services";
import { getSiteSettings } from "@/lib/settings";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();
  const sameAs = Object.values(settings.social).filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: settings.companyName,
        url: SITE_URL,
        logo: `${SITE_URL}/brand/logo.svg`,
        description: settings.companyDescription,
        email: settings.email,
        telephone: settings.phoneHref,
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#localbusiness`,
        name: settings.companyName,
        image: `${SITE_URL}/opengraph-image`,
        url: SITE_URL,
        telephone: settings.phoneHref,
        email: settings.email,
        priceRange: "Contact for quote",
        address: {
          "@type": "PostalAddress",
          streetAddress: `${settings.address.line1}, ${settings.address.line2}`,
          addressLocality: settings.address.city,
          addressRegion: settings.address.state,
          postalCode: settings.address.postalCode,
          addressCountry: "IN",
        },
        areaServed: "Worldwide",
        parentOrganization: { "@id": `${SITE_URL}/#organization` },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Technology services",
          itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, description: s.short } })),
        },
        description: `${settings.companyName}, ${fullAddress(settings)}`,
      },
    ],
  };

  return (
    <MotionProvider>
      <a href="#main" className="sr-only z-[200] rounded-lg bg-white px-4 py-2 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Splash />
      <Navbar phone={settings.phone} phoneHref={settings.phoneHref} email={settings.email} />
      <main id="main" className="min-h-screen overflow-x-clip">{children}</main>
      <Footer settings={settings} />
      <WhatsAppButton number={settings.whatsappNumber} message={settings.whatsappMessage} />
      <ChatWidget welcome={settings.chatbotWelcome} whatsappNumber={settings.whatsappNumber} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </MotionProvider>
  );
}
