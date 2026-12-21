import {
  personalInfo,
  skillCategories,
  experiences,
  aiCapabilities,
} from "@/data/portfolio-data";
import { caseStudies } from "@/data/case-studies";
import { faqs } from "@/data/seo";
import type { Chunk } from "@/lib/mini-rag";

function describe(kind: string, subtitle: string) {
  if (kind === "freelance") return "a freelance client project";
  return `${/^[aeiou]/i.test(subtitle) ? "an" : "a"} ${subtitle}`;
}

/** Everything the in-browser RAG demo can search, built from portfolio data. */
export const knowledgeBase: Chunk[] = [
  {
    id: "about",
    source: "About",
    href: "#about",
    text: personalInfo.about,
  },
  {
    id: "location",
    source: "Location & availability",
    href: "#contact",
    text: `${personalInfo.name} is based in ${personalInfo.location}. He works with clients in Kolkata and remotely with clients worldwide, and is available for freelance, contract and full-time work. You can reach him at ${personalInfo.email} or through the contact form.`,
  },
  ...faqs.map((f, i) => ({
    id: `faq-${i}`,
    source: "FAQ",
    href: "#faq",
    keywords: f.question,
    text: f.answer,
  })),
  ...caseStudies.map((c) => ({
    id: `project-${c.slug}`,
    source: `${c.title} (${c.kind === "freelance" ? "freelance" : "project"})`,
    href: `/projects/${c.slug}`,
    keywords: `${c.kind} project built ${c.keywords.join(" ")}`,
    text: `${c.title} is ${describe(c.kind, c.subtitle)}. ${c.overview} Built with ${c.tech.join(", ")}.`,
  })),
  ...experiences.map((e, i) => ({
    id: `experience-${i}`,
    source: `Experience: ${e.company}`,
    href: "#experience",
    text: `${personalInfo.name} works as ${e.role} at ${e.company} (${e.period}). ${e.highlights.join(". ")}. Tech used: ${e.tech.join(", ")}.`,
  })),
  ...skillCategories.map((c) => ({
    id: `skills-${c.title}`,
    source: `Skills: ${c.title}`,
    href: "#skills",
    text: `His ${c.title} skills include ${c.skills.map((s) => s.name).join(", ")}.`,
  })),
  ...aiCapabilities.map((a) => ({
    id: `ai-${a.title}`,
    source: `AI: ${a.title}`,
    href: "#ai",
    text: `${a.title}: ${a.description}`,
  })),
];

export const samplePrompts = [
  "What AI projects has he built?",
  "Is he available for freelance work?",
  "Which databases does he use?",
  "What does he do at Azmth Labs?",
  "Where is he based?",
];
