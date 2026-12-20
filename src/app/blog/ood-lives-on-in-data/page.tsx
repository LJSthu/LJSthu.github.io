import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import OodBlogClient from "./OodBlogClient";

export const metadata: Metadata = {
  title: "OOD Generalization Didn't Die. It Lives On in LLM Data.",
  description:
    "OOD research faded because we kept trying to fix a data problem with algorithms. Looking back, a lot of what people do with LLM data and evals today lines up closely with X-shift vs. Y|X-shift.",
  openGraph: {
    title: "OOD Generalization Didn't Die. It Lives On in LLM Data.",
    description:
      "OOD research faded because we kept trying to fix a data problem with algorithms. Looking back, today's LLM data and eval practices line up closely with X-shift vs. Y|X-shift.",
    type: "article",
    publishedTime: "2026-12-20",
    authors: ["Jiashuo Liu"],
    images: [
      {
        url: "/images/blog/ood-lives-on-in-data/cover_llm_data.jpg",
        width: 2000,
        height: 800,
        alt: "OOD Generalization Didn't Die. It Lives On in LLM Data.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OOD Generalization Didn't Die. It Lives On in LLM Data.",
    description:
      "OOD research faded because we kept trying to fix a data problem with algorithms. Today's LLM data and eval practices line up closely with X-shift vs. Y|X-shift.",
    images: ["/images/blog/ood-lives-on-in-data/cover_llm_data.jpg"],
  },
};

export default function OodBlogPage() {
  return (
    <SiteShell currentPage="Blog" maxWidth="reading">
      <OodBlogClient />
    </SiteShell>
  );
}
