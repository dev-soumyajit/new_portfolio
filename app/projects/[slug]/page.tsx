import { serializeJsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight, ExternalLink } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Footer } from "@/components/footer";
import { caseStudies, getCaseStudy } from "@/data/case-studies";
import { SITE_URL } from "@/data/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  const url = `/projects/${study.slug}`;
  return {
    title: study.seoTitle,
    description: study.seoDescription,
    keywords: study.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: study.seoTitle,
      description: study.seoDescription,
      siteName: "Soumyajit Khan",
      locale: "en_IN",
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: study.seoTitle,
      description: study.seoDescription,
      images: ["/opengraph-image"],
    },
  };
}

export default async function CaseStudyPage(
  props: PageProps<"/projects/[slug]">
) {
  const { slug } = await props.params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = caseStudies.findIndex((c) => c.slug === study.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const pageUrl = `${SITE_URL}/projects/${study.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${pageUrl}#work`,
        name: `${study.title}: ${study.subtitle}`,
        headline: study.seoTitle,
        description: study.seoDescription,
        url: pageUrl,
        image: `${SITE_URL}/opengraph-image`,
        inLanguage: "en-IN",
        keywords: [...study.keywords, ...study.tech].join(", "),
        author: { "@id": `${SITE_URL}/#person` },
        creator: { "@id": `${SITE_URL}/#person` },
        isPartOf: { "@id": `${SITE_URL}/#website` },
        ...(study.liveUrl ? { sameAs: study.liveUrl } : {}),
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
          {
            "@type": "ListItem",
            position: 3,
            name: study.title,
            item: pageUrl,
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
        <article className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground/70">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-foreground">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/projects" className="hover:text-foreground">
                  Projects
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground/80">{study.title}</li>
            </ol>
          </nav>

          <header className="mt-8">
            <span className="text-sm font-medium uppercase tracking-[0.25em] text-primary/80">
              {study.kind === "freelance" ? "Freelance Case Study" : "Case Study"}
            </span>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              <span className="gradient-text">{study.title}</span>
            </h1>
            <p className="mt-3 text-xl text-foreground/70">{study.subtitle}</p>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {study.overview}
            </p>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {study.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/[0.06] bg-white/[0.03] px-3 py-1 text-xs text-muted-foreground/80"
                >
                  {t}
                </span>
              ))}
            </div>

            {study.liveUrl && (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-600/90 to-amber-500/90 px-5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                <ExternalLink className="h-3.5 w-3.5" /> Visit live site
              </a>
            )}
          </header>

          <div className={`my-12 h-px bg-gradient-to-r ${study.gradient} opacity-40`} />

          <section>
            <h2 className="text-2xl font-bold tracking-tight">The Challenge</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              {study.challenge}
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-bold tracking-tight">How I Built It</h2>
            <ul className="mt-4 space-y-3">
              {study.approach.map((step) => (
                <li key={step} className="flex gap-3 leading-relaxed text-muted-foreground">
                  <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-primary/70" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-bold tracking-tight">Key Features</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {study.features.map((f) => (
                <li
                  key={f}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-sm text-muted-foreground"
                >
                  {f}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-bold tracking-tight">My Role</h2>
            <ul className="mt-4 space-y-2">
              {study.role.map((r) => (
                <li key={r} className="flex gap-3 text-muted-foreground">
                  <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-primary/70" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-bold tracking-tight">Outcome</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              {study.outcome}
            </p>
          </section>

          <aside className="mt-16 rounded-2xl border border-primary/20 bg-primary/[0.04] p-6 sm:p-8">
            <h2 className="text-xl font-bold">Need something similar built?</h2>
            <p className="mt-2 text-muted-foreground">
              I&apos;m Soumyajit Khan, a Full Stack Developer &amp; AI Engineer based
              in Kolkata, India, working with clients in Kolkata and remotely
              worldwide.
            </p>
            <Link
              href="/#contact"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-600/90 to-amber-500/90 px-5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              Let&apos;s talk <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </aside>

          <nav className="mt-12 flex flex-col gap-4 border-t border-white/[0.04] pt-8 sm:flex-row sm:justify-between">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All projects
            </Link>
            <Link
              href={`/projects/${next.slug}`}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
              Next: {next.title} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </nav>
        </article>
      </main>
      <Footer />
    </>
  );
}
