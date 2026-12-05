import { serializeJsonLd } from "@/lib/json-ld";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import {
  SITE_URL,
  SEO_TITLE,
  SEO_DESCRIPTION,
  SEO_KEYWORDS,
  jsonLd,
} from "@/data/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#1a1714",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: {
    default: SEO_TITLE,
    template: "%s | Soumyajit Khan",
  },
  description: SEO_DESCRIPTION,
  applicationName: "Soumyajit Khan Portfolio",
  icons: {
    icon: "/favicon.svg",
  },
  keywords: SEO_KEYWORDS,
  authors: [{ name: "Soumyajit Khan", url: SITE_URL }],
  creator: "Soumyajit Khan",
  publisher: "Soumyajit Khan",
  category: "technology",
  openGraph: {
    type: "profile",
    locale: "en_IN",
    url: SITE_URL,
    title: SEO_TITLE,
    description:
      "Kolkata-based Full Stack Developer & AI Engineer building scalable web apps, LLM products and RAG pipelines.",
    siteName: "Soumyajit Khan",
    firstName: "Soumyajit",
    lastName: "Khan",
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description:
      "Kolkata-based Full Stack Developer & AI Engineer building scalable web apps, LLM products and RAG pipelines.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "geo.region": "IN-WB",
    "geo.placename": "Kolkata",
    "geo.position": "22.5726;88.3639",
    ICBM: "22.5726, 88.3639",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(jsonLd),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <TooltipProvider>{children}</TooltipProvider>
        <div className="noise-overlay" aria-hidden="true" />
      </body>
    </html>
  );
}
