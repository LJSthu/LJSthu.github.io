import Link from "next/link";

export type NavSection = "Home" | "Research" | "Blog" | "Talks" | "Misc";

interface NavigationProps {
  currentPage: NavSection;
}

const NAV_ITEMS: { name: NavSection; label: string; path: string }[] = [
  { name: "Home", label: "Home", path: "/" },
  { name: "Research", label: "Research", path: "/research" },
  { name: "Blog", label: "Blog", path: "/blog" },
  { name: "Talks", label: "Talks", path: "/talks" },
  { name: "Misc", label: "Misc", path: "/misc" },
];

export default function Navigation({ currentPage }: NavigationProps) {
  return (
    <header className="border-b border-[var(--hair)] pb-4 mb-10 md:mb-12">
      <nav
        aria-label="Primary"
        className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3"
      >
        <Link
          href="/"
          className="group inline-flex items-baseline gap-2 text-[15px] font-medium tracking-[-0.01em] text-[var(--ink)] no-underline hover:opacity-80 transition-opacity"
        >
          <span>Jiashuo Liu</span>
          <span className="font-editorial-zh text-[13.5px] font-normal text-[var(--mute)]">
            刘家硕
          </span>
        </Link>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[14px]">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.name;
            return (
              <Link
                key={item.path}
                href={item.path}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "font-medium text-[var(--ink)] no-underline relative after:content-[''] after:block after:h-[1.5px] after:bg-[var(--accent)] after:mt-[2px] after:rounded-full"
                    : "text-[var(--mute)] hover:text-[var(--ink)] no-underline transition-colors pb-[3.5px]"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
