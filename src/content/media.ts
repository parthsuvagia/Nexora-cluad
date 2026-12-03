/**
 * Product imagery. These are interface designs created by Nexora to illustrate
 * the kind of software we build (fictional data, no client names). Replace or
 * add real project screenshots in /public/work as case studies become public.
 */
export const shots = {
  crm: { src: "/work/crm.webp", alt: "Sales pipeline CRM interface with deal stages and KPI cards", w: 2160, h: 1350 },
  dashboard: { src: "/work/dashboard.webp", alt: "Business analytics dashboard with revenue trend, sales channels and recent orders", w: 2160, h: 1350 },
  billing: { src: "/work/billing.webp", alt: "Inventory and GST billing software interface", w: 2160, h: 1350 },
  portal: { src: "/work/portal.webp", alt: "Customer portal with order tracking, support tickets and documents", w: 2160, h: 1350 },
  store: { src: "/work/store.webp", alt: "E-commerce storefront with featured collections and bestsellers", w: 2160, h: 1350 },
  website: { src: "/work/website.webp", alt: "Corporate website hero section for a logistics company", w: 2160, h: 1350 },
  mobile: { src: "/work/mobile.webp", alt: "Mobile sales app showing revenue and today's follow-ups", w: 1170, h: 2532 },
} as const;

export type ShotKey = keyof typeof shots;

export const serviceShot: Record<string, ShotKey> = {
  "website-development": "website",
  "software-development": "dashboard",
  "crm-development": "crm",
  "web-application-development": "portal",
  "customized-software": "billing",
};

export const projectShot: Record<string, ShotKey> = {
  website: "website",
  shop: "store",
  dashboard: "dashboard",
  crm: "crm",
  software: "billing",
  portal: "portal",
};
