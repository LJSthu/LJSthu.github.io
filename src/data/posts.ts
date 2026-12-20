export interface BlogPostMeta {
  slug: string;
  date: string;
  dateShort: string;
  dateZh: string;
  title: string;
  titleZh: string;
  summary: string;
  summaryZh: string;
  readingTime: string;
  bilingual: boolean;
}

export const BLOG_POSTS: BlogPostMeta[] = [
  {
    slug: "ood-lives-on-in-data",
    date: "December 20, 2026",
    dateShort: "Dec 2026",
    dateZh: "2026 年 12 月 20 日",
    title: "OOD Generalization Didn't Die. It Lives On in LLM Data.",
    titleZh: "OOD 泛化并没有死，它活在大模型数据里",
    summary:
      "OOD research faded because we kept trying to fix a data problem with algorithms. Looking back, today's LLM data and eval practices line up closely with X-shift vs. Y|X-shift.",
    summaryZh:
      "以前很火的 OOD 泛化现在不火了，主要是因为大家一直想用复杂算法去解决一个数据问题。回头看，今天大模型评测和数据里的很多做法，跟 X-shift vs. Y|X-shift 的分析非常一致。",
    readingTime: "4 min read",
    bilingual: true,
  },
];
