export type Service = {
  slug: string;
  name: string;
  short: string;
  headline: string;
  description: string;
  icon: "Globe" | "Code2" | "Users" | "AppWindow" | "Puzzle";
  offerings: string[];
  features: { title: string; text: string }[];
  benefits: string[];
  stack: string[];
  cta: string;
  accent: string; // tailwind gradient classes for illustration accents
};

export const services: Service[] = [
  {
    slug: "website-development",
    name: "Website Development",
    short: "High-performance websites that look premium, load fast and turn visitors into inquiries.",
    headline: "Websites that build trust and generate business.",
    description:
      "Your website is often the first impression a customer has of your business. We design and develop modern, responsive websites with clear messaging, fast performance and conversion-focused layouts, so visitors understand your value and take action.",
    icon: "Globe",
    offerings: [
      "Business Websites",
      "Corporate Websites",
      "Portfolio Websites",
      "Landing Pages",
      "E-commerce Websites",
      "Responsive Website Development",
    ],
    features: [
      { title: "Custom UI/UX design", text: "Unique designs that reflect your brand instead of generic templates." },
      { title: "Mobile-first & responsive", text: "Pixel-perfect on phones, tablets and large desktop screens." },
      { title: "SEO-ready structure", text: "Semantic markup, metadata and fast load times that search engines reward." },
      { title: "Lead capture built in", text: "Inquiry forms, WhatsApp buttons and clear calls-to-action on every page." },
      { title: "Easy content management", text: "Optional admin panel so your team can update content without code." },
      { title: "Secure & reliable hosting", text: "Deployment on modern, secure infrastructure with SSL." },
    ],
    benefits: [
      "Stronger brand credibility from the first visit",
      "More qualified inquiries from search and referrals",
      "Faster pages that keep visitors engaged",
      "A website that scales as your business grows",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Headless CMS", "Payment Gateways"],
    cta: "Plan my website",
    accent: "from-sky-400 to-cyan-300",
  },
  {
    slug: "software-development",
    name: "Software Development",
    short: "Reliable business software that streamlines operations, billing, inventory and automation.",
    headline: "Software built around the way your business works.",
    description:
      "From day-to-day operations to enterprise workflows, we build dependable software that removes manual work, reduces errors and gives you clear visibility into your business. Every system is designed for your processes, your team and your growth plans.",
    icon: "Code2",
    offerings: [
      "Business Management Software",
      "Enterprise Software",
      "Inventory Management",
      "Billing Software",
      "Automation Solutions",
    ],
    features: [
      { title: "Process-first design", text: "We map your workflows before writing a single line of code." },
      { title: "Role-based access", text: "Secure permissions for owners, managers and staff." },
      { title: "Reports & analytics", text: "Real-time dashboards and exportable reports for better decisions." },
      { title: "Automation", text: "Automate repetitive tasks such as invoicing, reminders and stock alerts." },
      { title: "Cloud-based access", text: "Use your software securely from the office, home or on the go." },
      { title: "Integration-ready", text: "Connect with accounting, payment and communication tools." },
    ],
    benefits: [
      "Less manual work and fewer costly errors",
      "Accurate, real-time business data",
      "Processes that scale without adding headcount",
      "Software you control, tailored to you",
    ],
    stack: ["Node.js", "TypeScript", "PostgreSQL", "React", "REST APIs", "Cloud Hosting"],
    cta: "Discuss my software",
    accent: "from-blue-400 to-sky-300",
  },
  {
    slug: "crm-development",
    name: "CRM Development",
    short: "Custom CRM systems with lead pipelines, WhatsApp integration and sales automation.",
    headline: "A CRM designed for your sales process, not the other way round.",
    description:
      "Capture every lead, follow up at the right time and close more deals. We build custom CRM systems that match your sales stages, integrate with WhatsApp and automate the repetitive work, so your team can focus on relationships and revenue.",
    icon: "Users",
    offerings: [
      "Custom CRM Systems",
      "Lead Management",
      "Sales Pipeline Management",
      "Customer Management",
      "WhatsApp CRM Integration",
      "Sales Automation",
    ],
    features: [
      { title: "Visual sales pipeline", text: "Drag-and-drop stages that mirror how your team sells." },
      { title: "Lead capture & assignment", text: "Collect leads from your website, ads and WhatsApp automatically." },
      { title: "WhatsApp integration", text: "Message customers and track conversations inside the CRM." },
      { title: "Follow-up reminders", text: "Never miss a follow-up with smart tasks and notifications." },
      { title: "Customer 360° view", text: "Complete history of interactions, deals and notes per customer." },
      { title: "Sales reports", text: "Track conversion, team performance and revenue forecasts." },
    ],
    benefits: [
      "No more lost leads or forgotten follow-ups",
      "Shorter sales cycles and better conversion",
      "Clear visibility of your pipeline and team",
      "A CRM with only the features you need",
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "WhatsApp API", "TypeScript", "REST APIs"],
    cta: "Build my CRM",
    accent: "from-cyan-400 to-sky-400",
  },
  {
    slug: "web-application-development",
    name: "Web Application Development",
    short: "Custom web apps, SaaS platforms, admin panels, customer portals and dashboards.",
    headline: "Powerful web applications that feel effortless to use.",
    description:
      "We turn complex ideas into fast, secure and intuitive web applications. Whether you are launching a SaaS product, building a customer portal or replacing spreadsheets with a proper dashboard, we deliver applications engineered for performance and scale.",
    icon: "AppWindow",
    offerings: [
      "Custom Web Applications",
      "SaaS Platforms",
      "Admin Panels",
      "Customer Portals",
      "Dashboard Development",
    ],
    features: [
      { title: "Scalable architecture", text: "Built to handle growth in users, data and features." },
      { title: "Secure authentication", text: "Modern auth, role-based access and data protection." },
      { title: "Real-time dashboards", text: "Live data, charts and KPIs that update as your business moves." },
      { title: "Multi-tenant SaaS", text: "Subscriptions, workspaces and billing for SaaS products." },
      { title: "API-first development", text: "Clean APIs that power web, mobile and integrations." },
      { title: "Performance optimized", text: "Fast load times and smooth interactions on every device." },
    ],
    benefits: [
      "Launch new digital products with confidence",
      "Delight customers with self-service portals",
      "Replace spreadsheets with real-time insight",
      "Architecture ready for future features",
    ],
    stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Vercel"],
    cta: "Start my web app",
    accent: "from-sky-500 to-indigo-300",
  },
  {
    slug: "customized-software",
    name: "Customized Software",
    short: "Business-specific software, workflow automation and seamless API integrations.",
    headline: "Custom solutions for the problems off-the-shelf tools can't solve.",
    description:
      "Every business has unique challenges. We design customized software, automate workflows and connect your tools through reliable integrations, giving you a solution that fits your exact requirements and removes daily friction.",
    icon: "Puzzle",
    offerings: [
      "Business-Specific Software",
      "Workflow Automation",
      "API Integrations",
      "Third-Party Integrations",
      "Custom Business Solutions",
    ],
    features: [
      { title: "Requirement discovery", text: "Deep-dive workshops to understand your unique challenges." },
      { title: "Workflow automation", text: "Automate approvals, notifications, data entry and reporting." },
      { title: "API integrations", text: "Connect payment gateways, ERPs, CRMs and messaging tools." },
      { title: "Data migration", text: "Move data safely from spreadsheets or legacy systems." },
      { title: "Modular build", text: "Start with essentials and add modules as you grow." },
      { title: "Long-term support", text: "Ongoing improvements as your processes evolve." },
    ],
    benefits: [
      "A solution that fits your exact workflow",
      "Connected systems with no double data entry",
      "Time saved every single day",
      "A competitive edge competitors can't buy off the shelf",
    ],
    stack: ["TypeScript", "Node.js", "REST APIs", "Webhooks", "PostgreSQL", "Cloud Functions"],
    cta: "Discuss my requirements",
    accent: "from-teal-300 to-sky-400",
  },
];

export const serviceNames = services.map((s) => s.name);

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
