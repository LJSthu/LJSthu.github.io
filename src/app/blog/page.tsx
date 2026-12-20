import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import { BLOG_POSTS } from "@/data/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes and essays by Jiashuo Liu on LLMs, data, evaluation, and out-of-distribution generalization.",
};

export default function BlogIndexPage() {
  return (
    <SiteShell currentPage="Blog" maxWidth="reading">
      <header className="mb-10">
        <h1 className="font-editorial text-[34px] sm:text-[40px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--ink)] mb-3">
          Writing
        </h1>
        <p className="text-[15.5px] text-[var(--mute)] m-0">
          Notes on LLM data, evaluation, and lessons from distribution shift research.
        </p>
      </header>

      <div className="divide-y divide-[var(--hair)] border-t border-[var(--hair)]">
        {BLOG_POSTS.map((post) => (
          <article key={post.slug} className="py-7 first:pt-7">
            <Link
              href={`/blog/${post.slug}`}
              className="group block no-underline"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[var(--mute)] mb-2">
                <time className="tabular-nums">{post.date}</time>
                <span>·</span>
                <span>{post.readingTime}</span>
                {post.bilingual && (
                  <span className="inline-flex items-center px-1.5 py-0.5 text-[11px] font-medium rounded bg-[var(--surface)] border border-[var(--hair)] text-[var(--mute)]">
                    EN / 中文
                  </span>
                )}
              </div>

              <h2 className="font-editorial text-[24px] sm:text-[26px] font-medium leading-[1.25] tracking-[-0.015em] text-[var(--ink)] group-hover:text-[var(--accent-text)] transition-colors mb-1.5">
                {post.title}
              </h2>
              <p className="font-editorial-zh text-[16px] text-[var(--mute)] mb-2.5">
                {post.titleZh}
              </p>
              <p className="text-[15px] leading-[1.7] text-[var(--ink2)] m-0">
                {post.summary}
              </p>
            </Link>
          </article>
        ))}
      </div>
    </SiteShell>
  );
}
