/**
 * Default site content. Everything that the admin can change lives in the
 * `site_settings` table (see /admin/settings); these values are the fallback
 * used when the database is not configured yet or a field is left empty.
 *
 * Items marked EDITABLE PLACEHOLDER must be confirmed or replaced before launch.
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.nexorainfotech.com").replace(/\/$/, "");

export type SiteSettings = {
  companyName: string;
  tagline: string;
  companyDescription: string;
  phone: string;
  phoneHref: string;
  email: string;
  whatsappNumber: string; // digits only, with country code
  whatsappMessage: string;
  address: { line1: string; line2: string; city: string; state: string; postalCode: string; country: string };
  businessHours: { days: string; hours: string }[];
  social: { linkedin: string; instagram: string; facebook: string; x: string; youtube: string };
  chatbotWelcome: string;
  serviceSummaries: Record<string, string>;
  faqs: { category: string; question: string; answer: string }[];
  testimonials: { quote: string; name: string; role: string; placeholder?: boolean }[];
};

export const defaultFaqs: SiteSettings["faqs"] = [
  // Website development
  { category: "Website Development", question: "What types of websites do you build?", answer: "We build business websites, corporate websites, portfolio websites, landing pages and e-commerce stores. Every site is custom designed, fully responsive and built with SEO and performance in mind." },
  { category: "Website Development", question: "Will my website work well on mobile devices?", answer: "Yes. Every website we deliver is designed mobile-first and tested across phones, tablets and desktops so it looks and works great on every screen size." },
  { category: "Website Development", question: "Can I update the website content myself?", answer: "Yes. If you need to manage content yourself, we can include an easy-to-use admin panel or CMS so your team can update text, images and pages without writing code." },
  { category: "Website Development", question: "Do you redesign existing websites?", answer: "Yes. We can audit your current website and redesign it with a modern look, better performance and a structure focused on generating inquiries." },
  // Software development
  { category: "Software Development", question: "What kind of software do you develop?", answer: "We develop business management software, enterprise applications, inventory management systems, billing software and automation tools that are tailored to how your business actually works." },
  { category: "Software Development", question: "Can you integrate the software with tools we already use?", answer: "In most cases, yes. We regularly build API and third-party integrations with payment gateways, accounting tools, messaging platforms and other business systems. We confirm feasibility during the requirement discussion." },
  { category: "Software Development", question: "Who owns the source code?", answer: "Ownership terms are defined in the project agreement before work begins. Please discuss your requirements with our team so they can be included in your proposal." },
  // CRM
  { category: "CRM Development", question: "Why build a custom CRM instead of using an off-the-shelf tool?", answer: "A custom CRM is designed around your exact sales process, so your team does not have to adapt to rigid workflows or pay for features you never use. It can also integrate directly with your existing systems." },
  { category: "CRM Development", question: "Can the CRM integrate with WhatsApp?", answer: "Yes. WhatsApp CRM integration is one of our core offerings, allowing your team to manage leads and customer conversations from one place." },
  // Timelines
  { category: "Project Timelines", question: "How long does a website take to build?", answer: "Timelines depend on the number of pages, features and how quickly content is available. After understanding your requirements, we share a clear project timeline with milestones before development begins." },
  { category: "Project Timelines", question: "How long does custom software development take?", answer: "Custom software timelines vary with scope and complexity. We break projects into phases so you can see progress regularly, and we provide a detailed schedule in your proposal." },
  // Pricing
  { category: "Pricing", question: "How much does a website or software project cost?", answer: "Every project is priced based on its scope, features and timeline, so we do not publish fixed prices. Share your requirements with us and we will prepare a detailed, transparent quotation." },
  { category: "Pricing", question: "Do you offer a free consultation?", answer: "Yes. You can book a free consultation to discuss your idea, goals and requirements with our team before committing to anything." },
  // Maintenance
  { category: "Maintenance", question: "Do you provide maintenance after launch?", answer: "Yes. We offer ongoing maintenance and support for updates, improvements, security patches and new features after your project goes live. The scope is agreed with you in advance." },
  // Hosting
  { category: "Hosting", question: "Can you help with domain and hosting?", answer: "Yes. We can guide you in choosing the right hosting, set up your domain and deploy your website or application on a reliable, secure platform." },
  // Support
  { category: "Support", question: "How do I reach your team for support?", answer: "You can contact us by phone, email or WhatsApp, or send an inquiry through this website. Our team will get back to you as soon as possible during business hours." },
  { category: "Support", question: "Will I have a dedicated point of contact?", answer: "Yes. Each project has a dedicated point of contact who keeps you updated on progress and answers your questions throughout the project." },
];

export const defaultSettings: SiteSettings = {
  companyName: "Nexora Infotech",
  tagline: "Your Technology Partner for Digital Growth.",
  companyDescription:
    "Nexora Infotech is a technology-driven software development company focused on building customized digital solutions for businesses. We help startups, entrepreneurs and established organizations transform their ideas into powerful digital products.",
  phone: "+91 99988 72699",
  phoneHref: "+919998872699",
  email: "Parth@nexorainfotech.com",
  whatsappNumber: "919998872699",
  whatsappMessage: "Hi Nexora Infotech, I'd like to discuss a project.",
  address: {
    line1: "329-330, Vikas Shopper",
    line2: "Sarthana Jakatnaka",
    city: "Surat",
    state: "Gujarat",
    postalCode: "395006",
    country: "India",
  },
  // EDITABLE PLACEHOLDER: confirm real business hours in /admin/settings.
  businessHours: [
    { days: "Monday – Saturday", hours: "10:00 AM – 7:00 PM" },
    { days: "Sunday", hours: "Closed" },
  ],
  // Leave empty to hide an icon. Add real profile URLs in /admin/settings.
  social: { linkedin: "", instagram: "", facebook: "", x: "", youtube: "" },
  chatbotWelcome:
    "Hi! Welcome to Nexora Infotech. I'm your AI assistant. I can help you understand our services, discuss your project requirements and connect you with our team.",
  serviceSummaries: {},
  faqs: defaultFaqs,
  // EDITABLE PLACEHOLDERS: replace with real client testimonials in /admin/settings.
  testimonials: [
    { quote: "Add a real client testimonial here. Share what the client valued most about working with Nexora Infotech.", name: "Client Name", role: "Designation, Company", placeholder: true },
    { quote: "Add a second testimonial here, ideally from a client of a software, CRM or web application project.", name: "Client Name", role: "Designation, Company", placeholder: true },
    { quote: "Add a third testimonial here. Specific, genuine feedback builds the most trust with new visitors.", name: "Client Name", role: "Designation, Company", placeholder: true },
  ],
};

export const stats = [
  { value: 4, suffix: "+", label: "Years of Experience" },
  { value: 32, suffix: "+", label: "Customized Solutions Delivered" },
  { value: 192, suffix: "+", label: "Websites Developed" },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/founders", label: "Founders" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export const budgetOptions = [
  "Under ₹50,000",
  "₹50,000 – ₹1,50,000",
  "₹1,50,000 – ₹5,00,000",
  "Above ₹5,00,000",
  "Not sure yet",
];

/** "Why choose Nexora" curved timeline (homepage). */
export const whyNexora = [
  { icon: "Puzzle", title: "Tailored Solutions", text: "We create digital solutions based on your actual business requirements." },
  { icon: "Users", title: "Client-Centric", text: "Your goals and requirements guide our decisions throughout the project." },
  { icon: "Target", title: "Results-Driven", text: "We focus on building useful digital products that improve business operations." },
  { icon: "Eye", title: "Transparent Process", text: "Clear communication, project milestones and regular progress updates." },
  { icon: "Handshake", title: "Long-Term Partnership", text: "We support, maintain and improve your solutions after launch." },
] as const;

/** "Why businesses work with us" feature cards. */
export const whyChoose = [
  { icon: "Puzzle", title: "Custom-built solutions", text: "No templates squeezed to fit. Every product is shaped around your workflows, customers and goals." },
  { icon: "Cpu", title: "Modern technology", text: "Proven, modern frameworks that keep your product fast, secure and easy to evolve." },
  { icon: "Layers", title: "Scalable architecture", text: "Clean, modular foundations that grow with you, from first launch to many more users." },
  { icon: "MessageSquare", title: "Responsive communication", text: "A dedicated point of contact, quick replies and regular updates you never have to chase." },
  { icon: "ShieldCheck", title: "Quality assurance", text: "Every feature is tested across devices, browsers and real scenarios before it goes live." },
  { icon: "Headphones", title: "Long-term support", text: "Maintenance, improvements and new features long after launch day." },
] as const;

/**
 * "Impact, Measured" metrics, supplied by Nexora Infotech (from the live site
 * plus the 24-hour resolution figure added 2026-12-12). Keep these accurate.
 */
export const featuredMetric = {
  value: 90,
  suffix: "%",
  label: "We solve 90% of customer problems within 24 hours.",
  supporting: "Fast responses. Practical solutions. Dedicated support.",
  pillars: ["Fast responses", "Practical solutions", "Dedicated support"],
};

export const impactMetrics: { icon: string; value: number; suffix: string; label: string; progress?: number }[] = [
  { icon: "TrendingUp", value: 3, suffix: "×", label: "Avg. inbound leads after launch" },
  { icon: "Zap", value: 20, suffix: " hrs", label: "Saved per week with automation" },
  { icon: "Gauge", value: 99, suffix: "%", label: "Lighthouse performance score", progress: 99 },
  { icon: "Puzzle", value: 100, suffix: "%", label: "Custom-built, zero templates", progress: 100 },
];

/** Capabilities shown in the trust strip under the hero. */
export const capabilities = [
  "Business Websites", "E-commerce Stores", "Custom CRM", "SaaS Platforms", "Admin Panels",
  "Customer Portals", "Billing & Inventory", "WhatsApp Integration", "API Integrations", "Workflow Automation", "AI Assistants",
];

export const processSteps = [
  { icon: "Search", title: "Understand Your Requirements", text: "We listen first. We map your goals, users, challenges and success criteria." },
  { icon: "Map", title: "Strategy & Planning", text: "We define scope, features, architecture and a realistic roadmap with milestones." },
  { icon: "PenTool", title: "UI/UX Design", text: "We design intuitive, beautiful interfaces and validate the experience with you." },
  { icon: "Code2", title: "Development", text: "Our developers build your product with clean code and regular progress updates." },
  { icon: "ShieldCheck", title: "Testing & Quality Assurance", text: "Every feature is tested across devices and scenarios before it reaches your users." },
  { icon: "Rocket", title: "Deployment & Support", text: "We launch smoothly and stay with you for maintenance, improvements and growth." },
];

// EDITABLE: adjust to the technologies your team actually works with.
// `logo` points to a locally bundled brand SVG in /public/tech (from Devicon,
// Simple Icons and Lobe Icons); entries without one use a Lucide `icon`.
export type Technology = { name: string; logo?: string; icon?: string };

export const techGroups: { name: string; icon: string; items: Technology[] }[] = [
  {
    name: "Frontend",
    icon: "Monitor",
    items: [
      { name: "React", logo: "/tech/react.svg" },
      { name: "Next.js", logo: "/tech/nextjs.svg" },
      { name: "TypeScript", logo: "/tech/typescript.svg" },
      { name: "HTML5", logo: "/tech/html5.svg" },
      { name: "CSS3", logo: "/tech/css3.svg" },
      { name: "Tailwind CSS", logo: "/tech/tailwindcss.svg" },
    ],
  },
  {
    name: "Backend",
    icon: "Server",
    items: [
      { name: "Node.js", logo: "/tech/nodejs.svg" },
      { name: "PHP", logo: "/tech/php.svg" },
      { name: "Laravel", logo: "/tech/laravel.svg" },
      { name: "REST APIs", icon: "Network" },
    ],
  },
  {
    name: "Database",
    icon: "Database",
    items: [
      { name: "PostgreSQL", logo: "/tech/postgresql.svg" },
      { name: "MySQL", logo: "/tech/mysql.svg" },
      { name: "Supabase", logo: "/tech/supabase.svg" },
    ],
  },
  {
    name: "Mobile",
    icon: "Smartphone",
    items: [
      { name: "Flutter", logo: "/tech/flutter.svg" },
      { name: "React Native", logo: "/tech/react.svg" },
    ],
  },
  {
    name: "Cloud & Deployment",
    icon: "Cloud",
    items: [
      { name: "Vercel", logo: "/tech/vercel.svg" },
      { name: "AWS", logo: "/tech/aws.svg" },
      { name: "Cloudflare", logo: "/tech/cloudflare.svg" },
    ],
  },
  {
    name: "AI & Automation",
    icon: "Sparkles",
    items: [
      { name: "OpenAI", logo: "/tech/openai.svg" },
      { name: "AI Integrations", icon: "BrainCircuit" },
      { name: "WhatsApp API", logo: "/tech/whatsapp.svg" },
      { name: "Automation Tools", icon: "Workflow" },
    ],
  },
];

export const techStack = techGroups.flatMap((g) => g.items.map((t) => t.name));

export function whatsappLink(number: string, message?: string) {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${number.replace(/\D/g, "")}${text}`;
}

export function fullAddress(s: SiteSettings) {
  const a = s.address;
  return `${a.line1}, ${a.line2}, ${a.city}, ${a.state} – ${a.postalCode}, ${a.country}`;
}
