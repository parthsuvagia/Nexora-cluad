/**
 * Portfolio entries.
 *
 * These are SAMPLE CONCEPT PROJECTS that demonstrate the kind of work Nexora
 * delivers. They intentionally contain no client names or results.
 * Replace them with real case studies (and real screenshots in /public/portfolio)
 * before launch. Set `sample: false` and add `url` for live projects.
 */

export type PortfolioCategory = "Websites" | "E-commerce" | "Web Applications" | "CRM" | "Custom Software";

export type Project = {
  slug: string;
  name: string;
  category: PortfolioCategory;
  description: string;
  tech: string[];
  visual: "website" | "shop" | "dashboard" | "crm" | "software" | "portal";
  palette: [string, string];
  url?: string;
  sample: boolean;
};

export const portfolioCategories: PortfolioCategory[] = ["Websites", "E-commerce", "Web Applications", "CRM", "Custom Software"];

export const projects: Project[] = [
  {
    slug: "corporate-website-concept",
    name: "Corporate Website Concept",
    category: "Websites",
    description: "A multi-page corporate website concept with a bold hero, service showcase, case studies and inquiry-focused layouts.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    visual: "website",
    palette: ["#38BDF8", "#0284C7"],
    sample: true,
  },
  {
    slug: "fashion-store-concept",
    name: "Fashion E-commerce Concept",
    category: "E-commerce",
    description: "A modern online store concept with product filters, quick view, cart, secure checkout flow and order tracking.",
    tech: ["Next.js", "Stripe-ready", "PostgreSQL"],
    visual: "shop",
    palette: ["#0EA5E9", "#22D3EE"],
    sample: true,
  },
  {
    slug: "analytics-dashboard-concept",
    name: "Analytics Dashboard Concept",
    category: "Web Applications",
    description: "A real-time SaaS analytics dashboard concept with KPI cards, interactive charts, team workspaces and role-based access.",
    tech: ["React", "TypeScript", "Supabase"],
    visual: "dashboard",
    palette: ["#0284C7", "#38BDF8"],
    sample: true,
  },
  {
    slug: "sales-crm-concept",
    name: "Sales CRM Concept",
    category: "CRM",
    description: "A custom CRM concept with a visual sales pipeline, WhatsApp conversations, follow-up reminders and sales reports.",
    tech: ["Next.js", "Node.js", "WhatsApp API"],
    visual: "crm",
    palette: ["#06B6D4", "#0EA5E9"],
    sample: true,
  },
  {
    slug: "inventory-billing-concept",
    name: "Inventory & Billing Software Concept",
    category: "Custom Software",
    description: "A business software concept combining stock management, GST-ready invoicing, purchase tracking and automated low-stock alerts.",
    tech: ["TypeScript", "PostgreSQL", "REST APIs"],
    visual: "software",
    palette: ["#0EA5E9", "#6366F1"],
    sample: true,
  },
  {
    slug: "customer-portal-concept",
    name: "Customer Portal Concept",
    category: "Web Applications",
    description: "A self-service customer portal concept for orders, support tickets, documents and account management.",
    tech: ["Next.js", "Supabase Auth", "Tailwind CSS"],
    visual: "portal",
    palette: ["#38BDF8", "#14B8A6"],
    sample: true,
  },
  {
    slug: "landing-page-concept",
    name: "Product Landing Page Concept",
    category: "Websites",
    description: "A high-conversion landing page concept with clear value proposition, social proof sections and a lead capture form.",
    tech: ["Next.js", "Framer Motion", "Vercel"],
    visual: "website",
    palette: ["#0EA5E9", "#A78BFA"],
    sample: true,
  },
  {
    slug: "grocery-store-concept",
    name: "Grocery Delivery Store Concept",
    category: "E-commerce",
    description: "An e-commerce concept for local delivery with categories, slot booking, offers and a mobile-first checkout.",
    tech: ["React", "Node.js", "Payment Gateway"],
    visual: "shop",
    palette: ["#22C55E", "#0EA5E9"],
    sample: true,
  },
  {
    slug: "workflow-automation-concept",
    name: "Workflow Automation Concept",
    category: "Custom Software",
    description: "An approvals and workflow automation concept that routes requests, sends notifications and logs every action.",
    tech: ["TypeScript", "Webhooks", "PostgreSQL"],
    visual: "software",
    palette: ["#0284C7", "#06B6D4"],
    sample: true,
  },
];
