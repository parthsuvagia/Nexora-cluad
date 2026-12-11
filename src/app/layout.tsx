import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { SITE_URL } from "@/content/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: ["500", "600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Nexora Infotech | Website, Software & CRM Development Company in Surat",
    template: "%s | Nexora Infotech",
  },
  description:
    "Nexora Infotech is a Surat-based software development company building premium websites, custom software, CRM systems and web applications. Your imagination. Our development.",
  applicationName: "Nexora Infotech",
  keywords: ["website development Surat", "software development company Surat", "CRM development", "web application development", "custom software", "Nexora Infotech"],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Nexora Infotech",
    url: SITE_URL,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#087FB8",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${jakarta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
