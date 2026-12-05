import { projects, freelanceProjects } from "@/data/portfolio-data";

interface CaseStudyContent {
  slug: string;
  sourceId: string;
  kind: "project" | "freelance";
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  overview: string;
  challenge: string;
  approach: string[];
  role: string[];
  outcome: string;
}

export interface CaseStudy extends CaseStudyContent {
  title: string;
  subtitle: string;
  client?: string;
  description: string;
  features: string[];
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  gradient: string;
  icon: string;
}

const content: CaseStudyContent[] = [
  {
    slug: "foundry",
    sourceId: "foundry",
    kind: "project",
    seoTitle: "Foundry: AI Startup Validation Platform with LangChain & RAG",
    seoDescription:
      "Case study of Foundry, an AI startup validation platform built by Kolkata-based AI engineer Soumyajit Khan using Python, FastAPI, LangChain, OpenAI and a RAG pipeline with a vector database.",
    keywords: [
      "AI startup validation platform",
      "LangChain RAG project",
      "FastAPI LLM application",
      "AI engineer Kolkata project",
    ],
    overview:
      "Foundry is an AI-powered platform that helps founders validate startup ideas before they invest time and money. A founder describes an idea, and Foundry returns a structured analysis covering market fit, competition and actionable insights, generated with LLM reasoning grounded in retrieved data.",
    challenge:
      "Plain LLM answers about a startup idea tend to be generic and can hallucinate facts about markets and competitors. The product needed analysis that is grounded in relevant context, consistent in structure, and fast enough to feel interactive, even though each report involves several LLM calls.",
    approach: [
      "Built a retrieval augmented generation (RAG) pipeline: relevant context is embedded and stored in a vector database, then retrieved for each idea so the LLM reasons over real information instead of guessing.",
      "Used LangChain to orchestrate multi-step LLM reasoning: separate chains for market fit, competitive analysis and insight generation, each with focused prompts and structured outputs.",
      "Designed an asynchronous FastAPI backend so long-running analysis steps run as async pipelines without blocking the API, keeping the system responsive under load.",
      "Applied prompt engineering and output validation so every report follows the same predictable structure the frontend can render.",
    ],
    role: [
      "System architecture and RAG pipeline design",
      "Backend development in Python and FastAPI",
      "LLM orchestration with LangChain and the OpenAI API",
      "Prompt engineering and vector database integration",
    ],
    outcome:
      "A production-grade async architecture that turns a raw startup idea into a grounded, structured validation report, showing end-to-end skill in applied AI: retrieval, orchestration, prompt design and scalable backend engineering.",
  },
  {
    slug: "yoom",
    sourceId: "yoom",
    kind: "project",
    seoTitle: "Yoom: Video Conferencing App Built with Next.js, Stream & Clerk",
    seoDescription:
      "Case study of Yoom, a real-time video conferencing platform built by Kolkata full stack developer Soumyajit Khan with Next.js 14, TypeScript, Stream.io, Clerk and Tailwind CSS.",
    keywords: [
      "Next.js video conferencing app",
      "Stream.io video app",
      "Zoom clone Next.js",
      "full stack developer Kolkata project",
    ],
    overview:
      "Yoom is a modern video conferencing web application for instant and scheduled meetings. Users can sign in securely, start or join meetings in real time, schedule upcoming calls and manage their sessions from a clean, responsive interface.",
    challenge:
      "Real-time video needs low latency, reliable connections and correct handling of participants joining, leaving and changing state, along with secure authentication and access control so only the right people can enter a meeting.",
    approach: [
      "Built the application with Next.js 14 and TypeScript for a fast, type-safe full stack codebase with server and client components.",
      "Integrated Stream.io video infrastructure for real-time meetings, participant presence and call state management instead of reinventing WebRTC plumbing.",
      "Used Clerk for secure authentication and session management, with role-based access controlling who can create, join and manage meetings.",
      "Implemented meeting scheduling with upcoming, previous and instant meetings, plus shareable meeting links.",
      "Designed a responsive UI with Tailwind CSS that works across desktop and mobile browsers.",
    ],
    role: [
      "Full stack development in Next.js and TypeScript",
      "Real-time video integration with Stream.io",
      "Authentication and role-based access with Clerk",
      "UI and UX implementation with Tailwind CSS",
    ],
    outcome:
      "A live, production-deployed video conferencing platform that demonstrates real-time systems, third-party infrastructure integration and secure authentication in a modern Next.js stack.",
  },
  {
    slug: "ai-call-processing",
    sourceId: "ai-call",
    kind: "project",
    seoTitle: "AI Call Processing Pipeline: Transcription & Intent Detection",
    seoDescription:
      "Case study of an AI call-processing pipeline with transcription, intent detection and schedule extraction, built by Kolkata-based AI engineer Soumyajit Khan with Node.js, MongoDB, AI APIs and Docker.",
    keywords: [
      "AI call processing pipeline",
      "AI transcription and intent detection",
      "AI workflow automation developer",
      "Node.js AI automation Kolkata",
    ],
    overview:
      "An automated pipeline that turns recorded phone calls into structured, actionable data. Each call is transcribed with AI, analysed for the caller's intent, and scanned for scheduling details, which then trigger the right follow-up workflow automatically.",
    challenge:
      "Teams handling many calls spend hours listening to recordings, taking notes and manually creating follow-ups. The goal was to remove that manual work while keeping the extracted information reliable enough to act on.",
    approach: [
      "Designed a multi-stage processing pipeline in Node.js: ingest, transcribe, detect intent, extract entities, then dispatch workflows.",
      "Integrated AI APIs for speech-to-text transcription and LLM-based intent detection and schedule extraction, using structured outputs so results are machine-readable.",
      "Stored calls, transcripts and extracted data in MongoDB for search, auditing and downstream automation.",
      "Containerized the services with Docker for consistent environments and straightforward deployment and scaling.",
    ],
    role: [
      "Pipeline architecture and backend development in Node.js",
      "AI integration for transcription, intent and entity extraction",
      "Data modelling in MongoDB",
      "Containerization and deployment with Docker",
    ],
    outcome:
      "An end-to-end AI automation system that processes calls in near real time and converts conversations into structured data and automated actions, a practical example of applied AI in business workflows.",
  },
  {
    slug: "numberdepot",
    sourceId: "numberdepot",
    kind: "freelance",
    seoTitle: "NumberDepot Inc.: Phone Number Marketplace with Stripe Payments",
    seoDescription:
      "Freelance case study: a full stack phone number marketplace for NumberDepot Inc. with Stripe payments, area-code search and a 50,000+ number inventory, built by Kolkata freelance developer Soumyajit Khan.",
    keywords: [
      "freelance full stack developer",
      "Stripe integration developer",
      "React Node.js marketplace",
      "freelance web developer Kolkata",
    ],
    overview:
      "NumberDepot Inc. needed a platform where customers can browse, buy and manage vanity, local and toll-free phone numbers online. I built a full stack marketplace covering search, checkout, activation and plan management, plus an admin dashboard for the business.",
    challenge:
      "The platform had to let customers search a large inventory of 50,000+ numbers quickly, filter by area code and number type, pay securely, and get their number activated without manual back-and-forth, while giving the team tools to manage inventory and plans.",
    approach: [
      "Built a responsive React and Material UI frontend with fast number search and area-code filtering.",
      "Developed Node.js REST APIs to serve and manage a scalable inventory of 50,000+ numbers.",
      "Integrated Stripe for secure checkout and payments, followed by instant number activation.",
      "Implemented plan management so customers can choose and manage service plans.",
      "Built an admin dashboard for managing inventory, orders and plans.",
    ],
    role: [
      "End-to-end freelance delivery for an international client",
      "Frontend development with React and Material UI",
      "Backend REST APIs in Node.js",
      "Stripe payment integration",
    ],
    outcome:
      "A live production marketplace at numberdepotinc.com that lets customers find, buy and activate phone numbers online, delivered remotely for a client outside India.",
  },
];

export const caseStudies: CaseStudy[] = content.map((c) => {
  if (c.kind === "freelance") {
    const p = freelanceProjects.find((f) => f.id === c.sourceId);
    if (!p) throw new Error(`Unknown freelance project: ${c.sourceId}`);
    return { ...c, ...p, subtitle: "Freelance Client Project", slug: c.slug };
  }
  const p = projects.find((x) => x.id === c.sourceId);
  if (!p) throw new Error(`Unknown project: ${c.sourceId}`);
  return { ...c, ...p, slug: c.slug };
});

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

export function caseStudySlugFor(sourceId: string) {
  return content.find((c) => c.sourceId === sourceId)?.slug;
}
