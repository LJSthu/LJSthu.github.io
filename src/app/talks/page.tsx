import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import MarkdownContent from "@/components/MarkdownContent";
import { getMarkdownContent } from "@/lib/markdown";

export const metadata: Metadata = {
  title: "Talks",
  description: "Tutorials and invited talks by Jiashuo Liu.",
};

export default function TalksPage() {
  const { content } = getMarkdownContent("talks");

  return (
    <SiteShell currentPage="Talks">
      <header className="mb-8">
        <h1 className="font-editorial text-[34px] sm:text-[40px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--ink)] mb-2.5">
          Talks &amp; Tutorials
        </h1>
        <p className="text-[14.5px] text-[var(--mute)] m-0">
          Conference tutorials and invited talks on distribution shifts, data heterogeneity, and trustworthy ML.
        </p>
      </header>
      <MarkdownContent content={content} variant="bibliography" />
    </SiteShell>
  );
}
