import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import MarkdownContent from "@/components/MarkdownContent";
import { getMarkdownContent } from "@/lib/markdown";

export const metadata: Metadata = {
  title: "Teaching",
  description: "Teaching experience of Jiashuo Liu.",
};

export default function TeachingPage() {
  const { content } = getMarkdownContent("teaching");

  return (
    <SiteShell currentPage="Misc">
      <header className="mb-8">
        <h1 className="font-editorial text-[34px] sm:text-[40px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--ink)] mb-2.5">
          Teaching
        </h1>
      </header>
      <MarkdownContent content={content} />
    </SiteShell>
  );
}
