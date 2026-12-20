import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import MarkdownContent from "@/components/MarkdownContent";
import { getMarkdownContent } from "@/lib/markdown";

export const metadata: Metadata = {
  title: "Misc",
  description: "Awards, honors, academic service, and teaching by Jiashuo Liu.",
};

export default function MiscPage() {
  const { content } = getMarkdownContent("misc");

  return (
    <SiteShell currentPage="Misc">
      <header className="mb-8">
        <h1 className="font-editorial text-[34px] sm:text-[40px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--ink)] mb-2.5">
          Miscellanea
        </h1>
        <p className="text-[14.5px] text-[var(--mute)] m-0">
          Awards, academic service, and teaching.
        </p>
      </header>
      <MarkdownContent content={content} />
    </SiteShell>
  );
}
