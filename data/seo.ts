import { personalInfo, skillCategories, experiences } from "@/data/portfolio-data";

export const SITE_URL = "https://www.devsoumyajit.in";

export const SEO_TITLE =
  "Soumyajit Khan | Full Stack Developer & AI Engineer in Kolkata, India";

export const SEO_DESCRIPTION =
  "Soumyajit Khan is a Kolkata-based Full Stack Developer and AI Engineer building scalable web apps, AI/LLM products, RAG pipelines and REST APIs with Next.js, React, Node.js, Python and Docker. Available for freelance, contract and full-time work in Kolkata and remotely with clients worldwide.";

export const SEO_KEYWORDS = [
  // Brand
  "Soumyajit Khan",
  "Soumyajit Khan developer",
  "devsoumyajit",
  // Local intent: Kolkata
  "full stack developer in Kolkata",
  "best full stack developer in Kolkata",
  "AI engineer in Kolkata",
  "best developer in Kolkata",
  "web developer in Kolkata",
  "freelance web developer Kolkata",
  "freelance developer Kolkata",
  "Next.js developer Kolkata",
  "React developer Kolkata",
  "Node.js developer Kolkata",
  "MERN stack developer Kolkata",
  "Python developer Kolkata",
  "LLM developer Kolkata",
  "AI developer Kolkata",
  "software developer Kolkata",
  "DevOps engineer Kolkata",
  "hire developer in Kolkata",
  // Regional
  "full stack developer West Bengal",
  "AI engineer West Bengal",
  "full stack developer India",
  "AI engineer India",
  // Global / remote
  "remote full stack developer",
  "hire remote full stack developer",
  "freelance AI engineer",
  "hire AI engineer remote",
  "freelance Next.js developer",
  "offshore developer India",
  // Skills
  "Full Stack Developer",
  "AI Engineer",
  "Next.js",
  "React",
  "Node.js",
  "LangChain",
  "RAG",
  "Docker",
];

export const faqs = [
  {
    question: "Who is a good full stack developer in Kolkata?",
    answer:
      "Soumyajit Khan is a full stack developer based in Kolkata, India. He builds production web applications end to end, from Next.js and React frontends to Node.js, FastAPI and MongoDB backends, with Docker, CI/CD and AWS deployments.",
  },
  {
    question: "Can I hire an AI engineer in Kolkata for LLM or RAG projects?",
    answer:
      "Yes. Soumyajit Khan is an AI engineer in Kolkata who builds LLM-powered products, RAG pipelines with vector databases, AI agents and workflow automation using LangChain, OpenAI APIs and Python.",
  },
  {
    question: "Do you take freelance web development projects in Kolkata?",
    answer:
      "Yes. Soumyajit takes freelance projects for startups and businesses in Kolkata and across India, including websites, SaaS products, e-commerce platforms, dashboards, REST APIs and AI integrations.",
  },
  {
    question: "Do you work remotely with international clients?",
    answer:
      "Yes. Soumyajit works remotely with clients anywhere in the world, including the USA, UK, Europe, the Middle East and Australia. He has delivered production projects for international clients such as NumberDepot Inc. and adjusts to your time zone for meetings and updates.",
  },
  {
    question: "What technologies does Soumyajit Khan work with?",
    answer:
      "Next.js, React, TypeScript, Tailwind CSS, Node.js, Express, FastAPI, Django, MongoDB, SQL, LangChain, OpenAI API, vector databases, Docker, AWS, GitHub Actions, Jenkins, Nginx and Linux.",
  },
  {
    question: "How can I contact Soumyajit Khan for a project?",
    answer: `Use the contact form on this website or email ${personalInfo.email}. He usually replies within 24 hours.`,
  },
];

const sameAs = Object.values(personalInfo.social).filter((url) =>
  url.startsWith("http")
);

const knowsAbout = Array.from(
  new Set(skillCategories.flatMap((c) => c.skills.map((s) => s.name)))
);

const address = {
  "@type": "PostalAddress",
  addressLocality: "Kolkata",
  addressRegion: "West Bengal",
  addressCountry: "IN",
};

const LOGO_URL = `${SITE_URL}/apple-icon`;

const geo = {
  "@type": "GeoCoordinates",
  latitude: 22.5726,
  longitude: 88.3639,
};

const areaServed = [
  { "@type": "City", name: "Kolkata" },
  { "@type": "State", name: "West Bengal" },
  { "@type": "Country", name: "India" },
  { "@type": "Place", name: "Worldwide" },
];

/** Site-wide entities, rendered on every page. */
export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Soumyajit Khan",
      alternateName: ["Soumyajit Khan Portfolio", "devsoumyajit"],
      description: SEO_DESCRIPTION,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: personalInfo.name,
      url: SITE_URL,
      image: `${SITE_URL}/opengraph-image`,
      jobTitle: ["Full Stack Developer", "AI Engineer"],
      description: personalInfo.about,
      email: `mailto:${personalInfo.email}`,
      address,
      homeLocation: { "@type": "Place", name: "Kolkata, West Bengal, India" },
      nationality: { "@type": "Country", name: "India" },
      worksFor: experiences.map((e) => ({
        "@type": "Organization",
        name: e.company,
      })),
      knowsAbout,
      sameAs,
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: "Soumyajit Khan: Full Stack Development & AI Engineering",
      url: SITE_URL,
      image: `${SITE_URL}/opengraph-image`,
      description:
        "Full stack web development, AI/LLM application development, RAG pipelines, REST APIs and DevOps services from Kolkata, India for clients worldwide (remote).",
      logo: LOGO_URL,
      email: personalInfo.email,
      address,
      geo,
      areaServed,
      priceRange: "$$",
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "20:00",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: personalInfo.email,
        url: `${SITE_URL}/#contact`,
        availableLanguage: ["English", "Hindi", "Bengali"],
        areaServed: "Worldwide",
      },
      sameAs,
      founder: { "@id": `${SITE_URL}/#person` },
      knowsAbout,
      serviceType: [
        "Full Stack Web Development",
        "AI Engineering",
        "LLM Application Development",
        "RAG Pipeline Development",
        "Next.js Development",
        "REST API Development",
        "DevOps & Cloud Deployment",
      ],
    },
  ],
};

/** Entities that describe the home page only (its FAQ is visible there). */
export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: SEO_TITLE,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en-IN",
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};
