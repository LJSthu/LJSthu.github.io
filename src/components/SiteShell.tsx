import type { ReactNode } from "react";
import Navigation, { type NavSection } from "./Navigation";

interface SiteShellProps {
  currentPage: NavSection;
  children: ReactNode;
  maxWidth?: "default" | "reading";
}

export default function SiteShell({
  currentPage,
  children,
  maxWidth = "default",
}: SiteShellProps) {
  const widthClass =
    maxWidth === "reading" ? "max-w-[720px]" : "max-w-[760px]";

  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--ink2)]">
      <div
        className={`mx-auto ${widthClass} px-6 sm:px-8 pt-10 pb-20 md:pt-14 md:pb-24`}
      >
        <Navigation currentPage={currentPage} />
        <main>{children}</main>
        <footer className="mt-16 pt-6 border-t border-[var(--hair)] flex flex-wrap items-center justify-between gap-3 text-[13px] text-[var(--mute)] no-print">
          <span>© {new Date().getFullYear()} Jiashuo Liu</span>
          <div className="flex items-center gap-4">
            <a
              href="mailto:liujiashuo77@gmail.com"
              className="hover:text-[var(--ink)] transition-colors no-underline"
            >
              Email
            </a>
            <a
              href="https://scholar.google.com/citations?user=b7bpt5MAAAAJ&hl=en&oi=ao"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink)] transition-colors no-underline"
            >
              Scholar
            </a>
            <a
              href="https://github.com/LJSthu"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink)] transition-colors no-underline"
            >
              GitHub
            </a>
            <a
              href="https://x.com/liujiashuo77"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink)] transition-colors no-underline"
            >
              X
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
