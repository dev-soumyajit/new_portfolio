import { serializeJsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Footer } from "@/components/footer";
import { caseStudies } from "@/data/case-studies";
import { SITE_URL } from "@/data/seo";

const title = "Projects & Case Studies: Full Stack & AI Work";
const description =
  "Case studies of AI, LLM, RAG and full stack web projects built by Soumyajit Khan, a Full Stack Developer and AI Engineer in Kolkata, India, for clients in Kolkata and worldwide.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects" },
  openGraph: {
    type: "website",
    url: "/projects",
    title,
    description,
    siteName: "Soumyajit Khan",
    locale: "en_IN",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
};

export default function ProjectsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/projects#page`,
        url: `${SITE_URL}/projects`,
        name: title,
        description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#person` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: caseStudies.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/projects/${c.slug}`,
            name: c.title,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${SITE_URL}/projects`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(jsonLd),
        }}
      />
      <SiteHeader />
      <main className="relative z-10 px-4 py-12 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <header className="max-w-3xl">
            <span className="text-sm font-medium uppercase tracking-[0.25em] text-primary/80">
              Projects
            </span>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Full Stack &amp; <span className="gradient-text">AI Case Studies</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              A closer look at products I&apos;ve designed and built, from LLM and
              RAG systems to real-time web apps and client marketplaces. I&apos;m
              Soumyajit Khan, a Full Stack Developer and AI Engineer based in
              Kolkata, India, working with startups and businesses in Kolkata and
              remotely worldwide.
            </p>
          </header>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {caseStudies.map((c) => (
              <Link
                key={c.slug}
                href={`/projects/${c.slug}`}
                className="group overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] transition-all hover:border-primary/25 hover:bg-white/[0.03]"
              >
                <div className={`h-2 bg-gradient-to-r ${c.gradient}`} />
                <div className="p-6">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground/60">
                    {c.kind === "freelance" ? "Freelance" : "Project"} · {c.subtitle}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold">{c.title}</h2>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {c.overview}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {c.tech.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/[0.06] bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-muted-foreground/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                    Read case study
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
