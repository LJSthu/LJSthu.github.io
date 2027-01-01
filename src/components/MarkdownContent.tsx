"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Components } from "react-markdown";

interface MarkdownContentProps {
  content: string;
  variant?: "bibliography" | "default";
}

const PILL_KEYWORDS = [
  "abstract",
  "arxiv",
  "code",
  "slides",
  "poster",
  "paper",
  "data",
  "website",
];

export default function MarkdownContent({
  content,
  variant = "default",
}: MarkdownContentProps) {
  const isBib = variant === "bibliography";

  const components: Components = {
    h2: ({ children }) => (
      <h2 className="font-editorial text-[24px] sm:text-[26px] font-medium tracking-[-0.015em] text-[var(--ink)] mt-12 mb-5 pb-2 border-b border-[var(--hair)] first:mt-2">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-editorial text-[20px] font-medium text-[var(--ink)] mt-7 mb-3">
        {children}
      </h3>
    ),
    blockquote: ({ children }) =>
      isBib ? (
        <aside className="mt-3 border-l-2 border-[var(--hair)] pl-3.5 [&>p]:text-[14px] [&>p]:leading-relaxed">
          {children}
        </aside>
      ) : (
        <blockquote>{children}</blockquote>
      ),
    p: ({ children }) => (
      <p className="mb-3 leading-[1.68] text-[15px] text-[var(--ink2)] last:mb-0">
        {children}
      </p>
    ),
    a: ({ href, children }) => {
      const text = String(children).trim();
      const lower = text.toLowerCase();
      const isExternal = href?.startsWith("http");
      const isPill = PILL_KEYWORDS.some((kw) => lower === kw || lower.includes(kw));

      if (isPill) {
        return (
          <a
            href={href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className="inline-flex items-center px-2.5 py-[2px] rounded-full bg-[var(--surface)] border border-[var(--hair)] text-[12px] font-medium text-[var(--ink2)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] transition-colors mr-1.5 mt-1.5 no-underline align-middle"
          >
            {children}
          </a>
        );
      }

      return (
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="editorial-link"
        >
          {children}
        </a>
      );
    },
    ul: ({ children }) => (
      <ul
        className={
          isBib
            ? "list-none pl-0 space-y-5 mb-6"
            : "list-disc pl-5 space-y-2.5 mb-6 marker:text-[var(--mute)]"
        }
      >
        {children}
      </ul>
    ),
    li: ({ children }) => (
      <li
        className={
          isBib
            ? "text-[14.5px] leading-[1.66] text-[var(--ink2)] pb-5 border-b border-[var(--hair)]/70 last:border-b-0 last:pb-0"
            : "text-[15px] leading-[1.7] text-[var(--ink2)] pl-1"
        }
      >
        {children}
      </li>
    ),
    hr: () => null,
    strong: ({ children }) => (
      <strong className="font-semibold text-[var(--ink)]">{children}</strong>
    ),
    em: ({ children }) => (
      <em className="italic text-[var(--mute)]">{children}</em>
    ),
  };

  return (
    <div className="max-w-none">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
