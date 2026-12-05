import Link from "next/link";
import { Terminal } from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.04] bg-[oklch(0.13_0.004_60/80%)] backdrop-blur-xl">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10">
            <Terminal className="h-3.5 w-3.5 text-primary" />
          </span>
          <span className="gradient-text">Soumyajit</span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          {links.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-white/[0.04] hover:text-foreground"
            >
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
