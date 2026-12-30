import Link from "next/link";
import { Download } from "lucide-react";
import { DossierButton } from "@/components/dossier/DossierButton";

const NAV_LINKS = [
  { href: "#press-room", label: "Press Room" },
  { href: "#case-studies", label: "Case Studies" },
  { href: "#cultural-notes", label: "Cultural Notes" },
  { href: "#credentials", label: "Credentials" },
] as const;

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-hairline bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Link
          href="#top"
          className="shrink-0 font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:text-accent-gully"
        >
          SHRUTI SHINDE
        </Link>

        <nav
          aria-label="Primary sections"
          className="hidden items-center gap-7 lg:flex xl:gap-9"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative whitespace-nowrap py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-secondary transition-colors hover:text-ink"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-ink transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <DossierButton
          route="/"
          className="inline-flex shrink-0 items-center gap-2 rounded-none bg-ink px-3.5 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-paper transition-colors hover:bg-[#2A2927] sm:px-4 sm:text-[11px]"
        >
          <Download className="h-3.5 w-3.5" strokeWidth={1.25} aria-hidden="true" />
          <span className="whitespace-nowrap">Download Resume (PDF)</span>
        </DossierButton>
      </div>
    </header>
  );
}
