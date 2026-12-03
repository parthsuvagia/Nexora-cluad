import { services } from "@/content/services";
import { defaultSettings, processSteps, whyChoose, fullAddress } from "@/content/site";
import { mission, vision, story } from "@/content/about";

export const knowledgeCategories = ["About Us", "Services", "Pricing", "FAQs", "Policies", "Project Information", "General"] as const;

/** Approved starter knowledge generated from the website's own content. */
export function starterKnowledge(settings = defaultSettings) {
  const entries: { title: string; category: string; question: string; answer: string }[] = [
    { title: "About Nexora Infotech", category: "About Us", question: "Who is Nexora Infotech?", answer: `${settings.companyDescription} ${story.join(" ")}` },
    { title: "Mission and vision", category: "About Us", question: "What is Nexora's mission and vision?", answer: `Mission: ${mission} Vision: ${vision}` },
    { title: "Experience and track record", category: "About Us", question: "How experienced is Nexora Infotech?", answer: "Nexora Infotech has 4+ years of experience and has delivered 32+ customized solutions and developed 192+ websites." },
    { title: "Founders", category: "About Us", question: "Who founded Nexora Infotech?", answer: "Nexora Infotech was founded by Parth Suvagia and Vimla Shiroya." },
    {
      title: "Contact details",
      category: "General",
      question: "How can I contact Nexora Infotech?",
      answer: `Phone: ${settings.phone}. Email: ${settings.email}. WhatsApp: ${settings.phone}. Office: ${fullAddress(settings)}. Business hours: ${settings.businessHours.map((h) => `${h.days} ${h.hours}`).join(", ")}.`,
    },
    { title: "Services overview", category: "Services", question: "What services does Nexora offer?", answer: `Nexora Infotech offers five core services: ${services.map((s) => `${s.name} (${s.offerings.join(", ")})`).join("; ")}.` },
    ...services.map((s) => ({
      title: s.name,
      category: "Services",
      question: `Tell me about ${s.name.toLowerCase()}.`,
      answer: `${s.description} Offerings: ${s.offerings.join(", ")}. Key features: ${s.features.map((f) => `${f.title} – ${f.text}`).join(" ")} Business benefits: ${s.benefits.join("; ")}. Typical technology: ${s.stack.join(", ")}.`,
    })),
    { title: "Development process", category: "Project Information", question: "What is your project process?", answer: `Our process has six stages: ${processSteps.map((p, i) => `${i + 1}. ${p.title} – ${p.text}`).join(" ")}` },
    { title: "Why choose Nexora", category: "About Us", question: "Why should I choose Nexora Infotech?", answer: whyChoose.map((w) => `${w.title}: ${w.text}`).join(" ") },
    { title: "Free consultation", category: "Project Information", question: "How do I book a consultation?", answer: "You can book a free consultation by sharing your requirements in this chat, submitting the form on the Contact page, calling us or messaging us on WhatsApp. Our team will get back to you shortly." },
    ...settings.faqs.map((f) => ({ title: f.question, category: f.category === "Pricing" ? "Pricing" : "FAQs", question: f.question, answer: f.answer })),
  ];
  return entries;
}
