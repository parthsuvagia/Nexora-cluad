import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { SITE_URL } from "@/content/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap", weight: ["500", "600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Nexora Infotech | Website, Software & CRM Development Company in Surat",
    template: "%s | Nexora Infotech",
  },
  description:
    "Nexora Infotech is a Surat-based technology company building premium websites, custom software, CRM systems and web applications. Your technology partner for digital growth.",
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
  themeColor: "#38BDF8",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
