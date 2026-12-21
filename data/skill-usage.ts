import { experiences } from "@/data/portfolio-data";
import { caseStudies } from "@/data/case-studies";

export interface SkillUsage {
  label: string;
  kind: "project" | "freelance" | "job" | "site";
  href: string;
}

/** Things built with a known tech list, used to answer "where did you use X?". */
const sources: (SkillUsage & { tech: string[] })[] = [
  ...caseStudies.map((c) => ({
    label: c.title,
    kind: c.kind,
    href: `/projects/${c.slug}`,
    tech: c.tech,
  })),
  ...experiences.map((e) => ({
    label: e.company,
    kind: "job" as const,
    href: "#experience",
    tech: e.tech,
  })),
  {
    label: "This website",
    kind: "site",
    href: "/",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "ShadCN UI", "Framer Motion"],
  },
];

/** "Next.js 14" -> "next", "React.js" -> "react", "Vector DBs" -> "vectordbs". */
function normalize(name: string) {
  return name
    .toLowerCase()
    .replace(/\d+/g, "")
    .replace(/[^a-z]/g, "")
    .replace(/js$/, "");
}

function sameTech(skill: string, tech: string) {
  const a = normalize(skill);
  const b = normalize(tech);
  if (a === b) return true;
  // "RAG Pipelines" ~ "RAG", "Vector DBs" ~ "Vector DB"
  const [short, long] = a.length < b.length ? [a, b] : [b, a];
  return short.length >= 3 && long.startsWith(short) && !(short === "java" && long.startsWith("javascript"));
}

export function usageFor(skill: string): SkillUsage[] {
  return sources
    .filter((s) => s.tech.some((t) => sameTech(skill, t)))
    .map(({ label, kind, href }) => ({ label, kind, href }));
}
