import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import { BLOG_POSTS } from "@/data/posts";
import { ArrowUpRight, FileText, Github, GraduationCap, Mail } from "lucide-react";

const SELECTED_PAPERS = [
  {
    title: "TERMS-Bench: Diagnosing LLM Negotiation Agents Beyond Deal Rate",
    meta: "Erica Zhang, Fangzhao Zhang, Aneesh Pappu, Batu El, Jose Blanchet, Susan Athey, Jiashuo Liu†, James Zou†",
    venue: "Technical Report, 2026",
    links: [
      { label: "paper", href: "https://arxiv.org/pdf/2605.13909" },
      { label: "website", href: "https://terms-bench.github.io" },
    ],
  },
  {
    title: "FutureX: An Advanced Live Benchmark for LLM Agents in Future Prediction",
    meta: "Project Lead · ByteDance Seed, Fudan, Stanford, Princeton",
    venue: "ICLR 2026",
    links: [
      { label: "paper", href: "https://arxiv.org/abs/2508.11987" },
      { label: "data", href: "https://huggingface.co/datasets/futurex-ai/Futurex-Online" },
      { label: "website", href: "https://futurex-ai.github.io/" },
    ],
  },
  {
    title: "FinSearchComp: Towards a Realistic, Expert-Level Evaluation of Financial Search and Reasoning",
    meta: "Core Contributor · ByteDance Seed, Columbia Business School",
    venue: "ICLR 2026 · Reported in MiniMax-M2 & Kimi-K2-Thinking",
    links: [
      { label: "paper", href: "https://arxiv.org/abs/2509.13160" },
      { label: "data", href: "https://huggingface.co/datasets/ByteSeedXpert/FinSearchComp" },
      { label: "website", href: "https://randomtutu.github.io/FinSearchComp/" },
    ],
  },
  {
    title: "On the Need of a Modeling Language for Distribution Shifts: Illustrations on Tabular Datasets (WhyShift)",
    meta: "Jiashuo Liu*, Tianyu Wang*, Peng Cui, Hongseok Namkoong",
    venue: "NeurIPS 2023 (D&B) · Management Science, 2026 · Two Sigma Favorite Paper (9/3500)",
    links: [
      { label: "paper", href: "https://arxiv.org/abs/2307.05284" },
      { label: "code", href: "https://github.com/namkoong-lab/whyshift" },
    ],
  },
];

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Home() {
  return (
    <SiteShell currentPage="Home">
      {/* Editorial Bio Hero */}
      <section className="flex flex-col-reverse sm:flex-row items-start justify-between gap-8 sm:gap-10">
        <div className="flex-1 min-w-0">
          <h1 className="font-editorial text-[36px] sm:text-[42px] font-medium leading-[1.12] tracking-[-0.02em] text-[var(--ink)] mb-5">
            Jiashuo Liu
            <span className="font-editorial-zh text-[22px] sm:text-[25px] font-normal text-[var(--mute)] ml-3 tracking-normal">
              刘家硕
            </span>
          </h1>

          <div className="space-y-4 text-[16px] leading-[1.78] text-[var(--ink2)]">
            <p>
              I work on <strong className="font-semibold text-[var(--ink)]">LLM evaluation</strong> and{" "}
              <strong className="font-semibold text-[var(--ink)]">synthetic data</strong>—building realistic
              benchmarks, diagnostic evals, and data pipelines for reasoning models and real-world agents.
            </p>
            <p>
              Previously, I was a researcher on the{" "}
              <a
                href="https://seed.bytedance.com/en/"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                ByteDance Seed
              </a>{" "}
              team (TopSeed Talent Program). I received my Ph.D. in Computer Science from Tsinghua University
              and spent time as a visiting student researcher at Stanford University and the University of
              Cambridge, working on out-of-distribution generalization and distributionally robust optimization.
            </p>
          </div>

          {/* Contact & Social Row */}
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2.5 text-[14px] text-[var(--mute)]">
            <a
              href="mailto:liujiashuo77@gmail.com"
              className="inline-flex items-center gap-1.5 font-mono text-[13px] text-[var(--ink2)] hover:text-[var(--accent-text)] transition-colors no-underline"
            >
              <Mail className="w-3.5 h-3.5 text-[var(--mute)]" />
              liujiashuo77@gmail.com
            </a>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-[13.5px]">
            <a
              href="https://scholar.google.com/citations?user=b7bpt5MAAAAJ&hl=en&oi=ao"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--hair)] text-[var(--ink2)] hover:border-[var(--ink)] hover:text-[var(--ink)] transition-colors no-underline"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Google Scholar</span>
            </a>
            <a
              href="https://github.com/LJSthu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--hair)] text-[var(--ink2)] hover:border-[var(--ink)] hover:text-[var(--ink)] transition-colors no-underline"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href="https://x.com/liujiashuo77"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--hair)] text-[var(--ink2)] hover:border-[var(--ink)] hover:text-[var(--ink)] transition-colors no-underline"
            >
              <XIcon className="w-3 h-3" />
              <span>X</span>
            </a>
            <a
              href="/jiashuo_cv_latest.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--hair)] text-[var(--ink2)] hover:border-[var(--ink)] hover:text-[var(--ink)] transition-colors no-underline"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>CV</span>
            </a>
          </div>
        </div>

        {/* Portrait */}
        <div className="flex-shrink-0 sm:mt-1">
          <img
            src="/ljs8.jpg"
            alt="Jiashuo Liu"
            width={176}
            height={176}
            className="w-[144px] h-[144px] sm:w-[176px] sm:h-[176px] object-cover rounded-xl ring-1 ring-black/[0.07] shadow-[0_8px_24px_rgba(22,24,26,0.06)]"
          />
        </div>
      </section>

      {/* Writing / Blog */}
      <section className="mt-14 pt-9 border-t border-[var(--hair)]">
        <div className="flex items-baseline justify-between mb-5">
          <h2 className="font-editorial text-[24px] font-medium tracking-[-0.015em] text-[var(--ink)]">
            Writing
          </h2>
          <Link
            href="/blog"
            className="text-[13.5px] text-[var(--mute)] hover:text-[var(--ink)] transition-colors no-underline"
          >
            All posts →
          </Link>
        </div>

        <div className="space-y-6">
          {BLOG_POSTS.map((post) => (
            <article key={post.slug} className="group">
              <Link
                href={`/blog/${post.slug}`}
                className="block no-underline -mx-3 px-3 py-3 rounded-lg hover:bg-[var(--surface)] transition-colors"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[var(--mute)] mb-1">
                  <time className="tabular-nums">{post.date}</time>
                  <span>·</span>
                  <span>{post.readingTime}</span>
                  {post.bilingual && (
                    <span className="inline-flex items-center px-1.5 py-0.5 text-[11px] font-medium rounded bg-[var(--paper)] border border-[var(--hair)] text-[var(--mute)]">
                      EN / 中文
                    </span>
                  )}
                </div>
                <h3 className="font-editorial text-[21px] sm:text-[22px] font-medium leading-[1.3] text-[var(--ink)] group-hover:text-[var(--accent-text)] transition-colors mb-1.5">
                  {post.title}
                </h3>
                <p className="text-[14.5px] leading-[1.68] text-[var(--mute)] m-0">
                  {post.summary}
                </p>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Selected Research */}
      <section className="mt-12 pt-9 border-t border-[var(--hair)]">
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="font-editorial text-[24px] font-medium tracking-[-0.015em] text-[var(--ink)]">
            Selected Research
          </h2>
          <Link
            href="/research"
            className="text-[13.5px] text-[var(--mute)] hover:text-[var(--ink)] transition-colors no-underline"
          >
            Full list →
          </Link>
        </div>

        <ul className="space-y-6 list-none p-0 m-0">
          {SELECTED_PAPERS.map((paper) => (
            <li key={paper.title} className="leading-[1.6]">
              <div className="text-[15.5px] font-semibold text-[var(--ink)] leading-[1.45]">
                {paper.title}
              </div>
              <div className="text-[14px] text-[var(--ink2)] mt-0.5">
                {paper.meta}
              </div>
              <div className="text-[13.5px] italic text-[var(--mute)] mt-0.5">
                {paper.venue}
              </div>
              <div className="flex flex-wrap items-center gap-1.5 mt-2">
                {paper.links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 px-2.5 py-[2px] rounded-full bg-[var(--surface)] border border-[var(--hair)] text-[12px] font-medium text-[var(--ink2)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] transition-colors no-underline"
                  >
                    {l.label}
                    <ArrowUpRight className="w-3 h-3 opacity-60" />
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </SiteShell>
  );
}
