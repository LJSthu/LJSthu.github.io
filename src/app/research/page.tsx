import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import MarkdownContent from "@/components/MarkdownContent";
import { getMarkdownContent } from "@/lib/markdown";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Publications and preprints by Jiashuo Liu on LLM evaluation, synthetic data, out-of-distribution generalization, and distributionally robust optimization.",
};

export default function ResearchPage() {
  const { content } = getMarkdownContent("research");

  return (
    <SiteShell currentPage="Research">
      <header className="mb-8">
        <h1 className="font-editorial text-[34px] sm:text-[40px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--ink)] mb-2.5">
          Research
        </h1>
        <p className="text-[14.5px] text-[var(--mute)] m-0">
          * equal contribution · † corresponding author ·{" "}
          <a
            href="https://scholar.google.com/citations?user=b7bpt5MAAAAJ&hl=en&oi=ao"
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link"
          >
            Google Scholar
          </a>
        </p>
      </header>
      <MarkdownContent content={content} variant="bibliography" />
    </SiteShell>
  );
}
