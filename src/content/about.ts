// About & Founders page content.
// Text in [square brackets] is an EDITABLE PLACEHOLDER: replace it with real information.

export const story = [
  "Nexora Infotech started with a simple belief: every business, regardless of its size, deserves technology that is built around its goals rather than forced into a template.",
  "Over 4+ years, that belief has grown into a team that has delivered 192+ websites and 32+ customized software solutions for startups, entrepreneurs and established organizations.",
  "Today, we combine thoughtful design, modern engineering and honest communication to help our clients launch, grow and scale their digital presence from Surat to the world.",
];

export const mission =
  "To empower businesses with customized, reliable and scalable digital solutions that simplify operations, strengthen their brand and accelerate growth.";

export const vision =
  "To be a trusted global technology partner known for craftsmanship, innovation and long-term client relationships.";

export const coreValues = [
  { icon: "Handshake", title: "Partnership", text: "We treat every project as a long-term partnership and your goals as our own." },
  { icon: "Sparkles", title: "Craftsmanship", text: "We care about the details, from pixel-perfect design to clean, maintainable code." },
  { icon: "ShieldCheck", title: "Integrity", text: "Transparent communication, honest estimates and no hidden surprises." },
  { icon: "Lightbulb", title: "Innovation", text: "We embrace modern technology to solve real business problems." },
  { icon: "Target", title: "Ownership", text: "We take responsibility for outcomes, timelines and quality." },
  { icon: "TrendingUp", title: "Growth", text: "We keep learning so our clients always get our best work." },
] as const;

// EDITABLE PLACEHOLDER: replace the "period" labels with real years once confirmed.
export const timeline = [
  { period: "The Beginning", title: "Nexora Infotech is founded", text: "Started in Surat, Gujarat with a focus on custom websites for growing businesses." },
  { period: "Growing", title: "Expanding into software", text: "Added business software, billing and inventory solutions to our services." },
  { period: "Scaling", title: "CRM & web applications", text: "Began delivering custom CRMs, SaaS platforms, dashboards and customer portals." },
  { period: "Today", title: "192+ websites, 32+ custom solutions", text: "4+ years of experience helping businesses grow with technology." },
];

export const teamRoles = [
  { role: "UI/UX Design", text: "Research-driven interface and experience design." },
  { role: "Frontend Engineering", text: "Fast, accessible and responsive user interfaces." },
  { role: "Backend Engineering", text: "Secure APIs, databases and integrations." },
  { role: "Quality Assurance", text: "Testing across devices, browsers and real scenarios." },
  { role: "Project Management", text: "Clear timelines, updates and a single point of contact." },
  { role: "Support & Maintenance", text: "Long-term care for everything we build." },
];

export type Founder = {
  name: string;
  role: string;
  intro: string;
  philosophy: string;
  linkedin?: string;
  photo?: string; // e.g. "/founders/parth.jpg" — leave undefined to show the placeholder portrait
};

export const founders: Founder[] = [
  {
    name: "Parth Suvagia",
    role: "Co-Founder",
    intro: "[Add Parth's introduction here: background, areas of expertise and the role they play at Nexora Infotech.]",
    philosophy: "[Add Parth's leadership philosophy or a short quote about how they approach technology and clients.]",
  },
  {
    name: "Vimla Shiroya",
    role: "Co-Founder",
    intro: "[Add Vimla's introduction here: background, areas of expertise and the role they play at Nexora Infotech.]",
    philosophy: "[Add Vimla's leadership philosophy or a short quote about how they approach technology and clients.]",
  },
];

export const foundersMessage =
  "[Add a personal message from the founders to visitors and future clients here. For example: why you started Nexora Infotech, what clients can expect when working with you, and your commitment to their success.]";
