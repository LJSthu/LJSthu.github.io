"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PageViews from "@/components/PageViews";

type Lang = "en" | "zh";

export default function OodBlogClient() {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    let initial: Lang = "en";
    if (hash === "zh" || hash === "en") {
      initial = hash;
    } else {
      try {
        const saved = window.localStorage.getItem("blog_lang");
        if (saved === "zh" || saved === "en") {
          initial = saved;
        }
      } catch {
        // ignore storage errors
      }
    }
    setLang(initial);
  }, []);

  useEffect(() => {
    const isZh = lang === "zh";
    document.documentElement.lang = isZh ? "zh-CN" : "en";
    document.title = isZh
      ? "OOD 泛化并没有死，它活在大模型数据里 — 刘家硕"
      : "OOD Generalization Didn't Die. It Lives On in LLM Data. — Jiashuo Liu";
    try {
      window.localStorage.setItem("blog_lang", lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const switchLang = (next: Lang) => {
    setLang(next);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${next}`);
    }
  };

  return (
    <div>
      {/* Subtle utility bar: back link + bilingual toggle */}
      <div className="flex items-center justify-between gap-4 mb-8 no-print">
        <Link
          href="/blog"
          className="text-[13.5px] text-[var(--mute)] hover:text-[var(--ink)] transition-colors no-underline"
        >
          ← {lang === "zh" ? "全部文章" : "All writing"}
        </Link>

        <div
          className="inline-flex items-center rounded-md border border-[var(--hair)] bg-[var(--surface)] p-[2px]"
          role="group"
          aria-label="Language switcher"
        >
          <button
            type="button"
            onClick={() => switchLang("en")}
            className={`px-2.5 py-1 text-[12.5px] font-medium rounded-[4px] transition-colors ${
              lang === "en"
                ? "bg-[var(--ink)] text-white"
                : "text-[var(--mute)] hover:text-[var(--ink)]"
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => switchLang("zh")}
            className={`px-2.5 py-1 text-[12.5px] font-medium rounded-[4px] transition-colors ${
              lang === "zh"
                ? "bg-[var(--ink)] text-white"
                : "text-[var(--mute)] hover:text-[var(--ink)]"
            }`}
          >
            中文
          </button>
        </div>
      </div>

      {lang === "en" ? (
        <article className="editorial-prose text-[16.5px] leading-[1.78]">
          <header className="mb-10">
            <h1 className="font-editorial font-medium text-[34px] sm:text-[46px] leading-[1.12] tracking-[-0.02em] text-[var(--ink)] m-0 mb-4 [text-wrap:pretty]">
              OOD Generalization Didn&apos;t Die. It Lives On in LLM Data.
            </h1>
            <p className="text-[14.5px] text-[var(--mute)] !mb-6">
              Jiashuo Liu · December 20, 2026
            </p>
            <p className="border-l-[3px] border-[var(--accent)] pl-4 py-0.5 !mb-0 text-[16.5px] leading-[1.72] text-[var(--ink)]">
              <strong>tl;dr:</strong> OOD research faded because we kept trying to fix a data
              problem with algorithms. Looking back, a lot of what people do with LLM data and
              evals today lines up closely with <var className="math">X</var>-shift vs.{" "}
              <var className="math">Y</var>|<var className="math">X</var>-shift.
            </p>
          </header>

          <section>
            <p>
              Between 2019 and 2023, Out-of-Distribution (OOD) generalization was everywhere.
              Every major conference had dozens of papers on IRM, DRO, causal regularizers, and
              invariant representations. The goal was appealing: train a model on one environment,
              add the right penalty, and generalize to unseen distributions.
            </p>
            <p>Today, almost nobody talks about OOD algorithms.</p>
            <p>
              If you think about it, that&apos;s a bit strange. Distribution shift didn&apos;t go
              away. Now that models are actually deployed in messy real-world workflows, shifts
              are more common than ever. So why did the subfield go quiet?
            </p>
            <p>
              My honest take is pretty simple: <strong>we mostly ignored the data.</strong>
            </p>
          </section>

          <section className="mt-12">
            <h2 className="font-editorial font-medium text-[24px] sm:text-[30px] leading-[1.24] tracking-[-0.015em] text-[var(--ink)] m-0 mb-4 [text-wrap:pretty]">
              We treated the dataset as fixed
            </h2>
            <p>
              In classic OOD research, there was an unspoken rule that the training dataset was
              fixed. You were handed a dataset with spurious correlations or domain gaps, and the
              game was to invent a clever loss function or regularizer to squeeze out +1% or +2%
              on a test split without touching the data.
            </p>
            <p>
              It made for clean papers, but it was far removed from how people actually fix models
              in practice.
            </p>
            <p>
              A couple of years ago, we built{" "}
              <a
                href="https://github.com/namkoong-lab/whyshift"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhyShift
              </a>{" "}
              and tested 22 shift-mitigation methods across over 86,000 model configurations on
              real-world tabular shifts. One result stood out pretty clearly: complex OOD
              algorithms rarely beat a strong baseline consistently, and rankings flipped
              depending on the shift. On the other hand, making a small data intervention, like
              collecting a bit of targeted data where the model failed or adding one missing
              feature, gave much bigger gains than any algorithm.
            </p>

            <figure className="my-9 p-0">
              <p className="text-[15.5px] font-semibold leading-[1.45] text-[var(--ink)] !mb-3">
                In the LLM era, the old OOD priority pyramid flipped completely: data is now the
                base, not the afterthought.
              </p>
              <div className="overflow-hidden border-y border-[var(--hair)] py-2">
                <img
                  src="/images/blog/ood-lives-on-in-data/fig1_priority_inversion.jpg"
                  alt="The Priority Inversion in OOD Generalization: Old OOD Era vs LLM Era"
                  className="block w-full h-auto mix-blend-multiply"
                />
              </div>
              <figcaption className="mt-2.5 text-[13.5px] leading-[1.6] text-[var(--mute)]">
                Figure 1. Classic OOD papers fixed the dataset and focused on algorithms. Modern
                AI reversed that priority.
              </figcaption>
            </figure>

            <p>
              LLMs made this even more obvious. Large pre-training priors and broad data coverage
              swept through most classic vision and text shift benchmarks. Today, when a model
              fails on some task, nobody sits down to derive a new DRO bound. The recipe is much
              blunter: <strong>find what the model can&apos;t do, and add data for it.</strong>
            </p>
            <p>
              This feels a lot like what Shunyu Yao wrote about RL in{" "}
              <a
                href="https://ysymyth.github.io/The-Second-Half/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <em>The Second Half</em>
              </a>
              . RL spent decades focusing on algorithms before realizing priors and environments
              mattered way more. OOD went through a similar detour before data took over.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="font-editorial font-medium text-[24px] sm:text-[30px] leading-[1.24] tracking-[-0.015em] text-[var(--ink)] m-0 mb-4 [text-wrap:pretty]">
              Looking back: <var className="math">X</var>-shift vs. <var className="math">Y</var>
              |<var className="math">X</var>-shift
            </h2>
            <p>If &ldquo;just add data&rdquo; works so well, does OOD theory still have anything to say?</p>
            <p>
              I don&apos;t think LLM teams need to go back and read OOD papers. People working on
              LLM data and evals already figured out what works through trial and error.
              What&apos;s interesting to me, looking back from the OOD side, is how closely
              today&apos;s practices match a simple distinction we studied in <em>WhyShift</em>:
            </p>

            <ul className="plain-list">
              <li>
                <strong>
                  <var className="math">X</var>-shift (covariate shift):
                </strong>{" "}
                the input distribution <var className="math">P</var>(<var className="math">X</var>
                ) changes, while the mapping <var className="math">P</var>(
                <var className="math">Y</var>|<var className="math">X</var>) stays the same. The
                model mostly just lacks coverage in that region of inputs.
              </li>
              <li>
                <strong>
                  <var className="math">Y</var>|<var className="math">X</var>-shift (conditional
                  shift):
                </strong>{" "}
                for the same input <var className="math">X</var>, the right answer changes between
                training and deployment, so <var className="math">P</var>(
                <var className="math">Y</var>|<var className="math">X</var>) ≠{" "}
                <var className="math">Q</var>(<var className="math">Y</var>|
                <var className="math">X</var>). In practice, this usually happens because some
                key context is missing from <var className="math">X</var>.
              </li>
            </ul>

            <p>
              Classic image shift benchmarks (like photos vs. sketches of dogs) were mostly{" "}
              <var className="math">X</var>-shifts, because a dog is still a dog regardless of
              style. Under pure <var className="math">X</var>-shift,{" "}
              <strong>Accuracy on the Line</strong> holds: fitting <var className="math">P</var>(
              <var className="math">Y</var>|<var className="math">X</var>) better in-distribution
              reliably improves out-of-distribution accuracy.
            </p>
            <p>
              Under <var className="math">Y</var>|<var className="math">X</var>-shift, that linear
              trend breaks down. We saw this constantly in real-world tabular data: transferring
              an income model across regions fails when a key local variable (like language or
              regional cost structure) isn&apos;t in the feature table. Two identical inputs{" "}
              <var className="math">X</var> end up with different labels{" "}
              <var className="math">Y</var>, so fitting the source distribution tighter
              doesn&apos;t automatically help on the target.
            </p>

            <figure className="my-9 p-0">
              <p className="text-[15.5px] font-semibold leading-[1.45] text-[var(--ink)] !mb-3">
                X-shift explains why synthetic data and RL scale cleanly; Y|X-shift explains why
                context matters just as much.
              </p>
              <div className="overflow-hidden border-y border-[var(--hair)] py-2">
                <img
                  src="/images/blog/ood-lives-on-in-data/fig2_x_vs_yx_shift.jpg"
                  alt="Comparing Distribution Shifts in LLMs: X-Shift (Coverage Gap) vs Y|X-Shift (Context Gap)"
                  className="block w-full h-auto mix-blend-multiply"
                />
              </div>
              <figcaption className="mt-2.5 text-[13.5px] leading-[1.6] text-[var(--mute)]">
                Figure 2. X-shift vs. Y|X-shift maps neatly onto two very different kinds of
                failure modes in LLMs.
              </figcaption>
            </figure>
          </section>

          <section className="mt-12">
            <h2 className="font-editorial font-medium text-[24px] sm:text-[30px] leading-[1.24] tracking-[-0.015em] text-[var(--ink)] m-0 mb-4 [text-wrap:pretty]">
              How this lines up with LLM data and evals
            </h2>
            <p>
              Looking at modern LLM work through this lens explains a lot of patterns people
              already see every day.
            </p>
            <p>
              Tasks like competition math, coding, or verifiable reasoning are mostly{" "}
              <strong>
                <var className="math">X</var>-shift
              </strong>
              . Whether a proof is valid or a unit test passes doesn&apos;t change from user to
              user, so <var className="math">P</var>(<var className="math">Y</var>|
              <var className="math">X</var>) stays stable. That&apos;s why synthesizing harder,
              more diverse problems to expand data coverage and scaling RL generalizes so cleanly
              here—it is basically Accuracy on the Line at LLM scale. (Even here, reward hacking
              shows up when a proxy verifier drifts from true correctness, which is really a small{" "}
              <var className="math">Y</var>|<var className="math">X</var> mismatch creeping back
              in.)
            </p>
            <p>
              Real-world workflows, enterprise tasks, and personal preferences are different. Ask
              an agent to &ldquo;refactor this module&rdquo; or &ldquo;draft a reply to this
              customer,&rdquo; and two teams can expect completely different answers because their
              codebase conventions, tone, or internal rules aren&apos;t in the prompt. That&apos;s
              a classic{" "}
              <strong>
                <var className="math">Y</var>|<var className="math">X</var>-shift
              </strong>
              , which helps explain why higher scores on static general benchmarks don&apos;t
              always carry over to real-world usefulness.
            </p>
            <p>
              Even the fixes line up. In <em>WhyShift</em>, the two simplest ways to handle a{" "}
              <var className="math">Y</var>|<var className="math">X</var>-shift were (1) finding
              the specific risk regions where <var className="math">P</var> and{" "}
              <var className="math">Q</var> diverged most and collecting targeted data there, or
              (2) adding the missing feature to <var className="math">X</var>.
            </p>
            <p>
              In LLM post-training today, mining concrete failure slices from evals and
              synthesizing targeted data for them is basically the first one. It works well when
              there is a single clear target <var className="math">Q</var>(
              <var className="math">Y</var>|<var className="math">X</var>) you want the model to
              match. Once one general model has to serve many users or teams with conflicting
              conventions, though, more training data alone can&apos;t resolve two contradictory
              answers for the same prompt. That&apos;s where <strong>context engineering</strong>{" "}
              comes in—letting an agent inspect the live codebase and call tools, putting team
              conventions into <code>AGENTS.md</code> or skill files, or simply asking a
              clarifying question when a request is ambiguous. It does the exact job of adding the
              missing feature to <var className="math">X</var>: once the hidden context is
              explicit, a messy <var className="math">Y</var>|<var className="math">X</var>-shift
              turns back into something the model can already handle.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="font-editorial font-medium text-[24px] sm:text-[30px] leading-[1.24] tracking-[-0.015em] text-[var(--ink)] m-0 mb-4 [text-wrap:pretty]">
              Closing thoughts
            </h2>
            <p>
              OOD generalization didn&apos;t fade because distribution shift stopped mattering. It
              faded because we spent years trying to solve it without touching the data.
            </p>
            <p>
              Now that we have synthetic data, eval loops, and context engineering, we are still
              dealing with the same underlying shift problems, just with much better levers. Old
              OOD theory doesn&apos;t need to dictate how people train LLMs, but it does give a
              clean way to explain why today&apos;s data-driven practices actually work.
            </p>
          </section>

          <section className="mt-14 pt-6 border-t border-[var(--hair)] text-[14.5px] text-[var(--mute)]">
            <h2 className="font-editorial font-medium text-[20px] text-[var(--ink)] m-0 mb-3">
              References
            </h2>
            <ol className="m-0 pl-5 space-y-2 leading-[1.7] list-decimal">
              <li>
                <strong className="text-[var(--ink)]">WhyShift:</strong> Jiashuo Liu, Tianyu Wang,
                Peng Cui, Hongseok Namkoong.{" "}
                <a
                  href="https://arxiv.org/abs/2307.05284"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  On the Need of a Modeling Language for Distribution Shifts: Illustrations on
                  Tabular Datasets
                </a>{" "}
                (NeurIPS 2023; <em>Management Science</em>, 2026) ·{" "}
                <a
                  href="https://openreview.net/forum?id=PF0lxayYST"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  OpenReview
                </a>{" "}
                ·{" "}
                <a
                  href="https://github.com/namkoong-lab/whyshift"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
                .
              </li>
              <li>
                <strong className="text-[var(--ink)]">Accuracy on the Line:</strong> John P.
                Miller et al.{" "}
                <a
                  href="https://arxiv.org/abs/2107.04649"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <em>
                    Accuracy on the Line: On the Strong Correlation Between Out-of-Distribution
                    and In-Distribution Generalization
                  </em>
                </a>{" "}
                (ICML 2021).
              </li>
              <li>
                <strong className="text-[var(--ink)]">The Second Half:</strong> Shunyu Yao.{" "}
                <a
                  href="https://ysymyth.github.io/The-Second-Half/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <em>The Second Half</em>
                </a>{" "}
                (2025).
              </li>
            </ol>
          </section>
        </article>
      ) : (
        <article className="editorial-prose lang-zh">
          <header className="mb-10">
            <h1 className="font-editorial-zh font-semibold text-[30px] sm:text-[42px] leading-[1.24] tracking-[-0.01em] text-[var(--ink)] m-0 mb-4 [text-wrap:pretty]">
              OOD 泛化并没有死，它活在大模型数据里
            </h1>
            <p className="text-[14.5px] text-[var(--mute)] !mb-6">
              刘家硕 · 2026 年 12 月 20 日
            </p>
            <p className="border-l-[3px] border-[var(--accent)] pl-4 py-0.5 !mb-0 text-[16px] leading-[1.82] text-[var(--ink)]">
              <strong>tl;dr：</strong>以前很火的 OOD 泛化现在不火了，主要是因为大家一直想用复杂算法去解决一个数据问题。不过回头看，今天大模型评测和数据里的很多做法，其实跟 OOD 里那套{" "}
              <var className="math">X</var>-shift vs. <var className="math">Y</var>|
              <var className="math">X</var>-shift 的分析非常一致。
            </p>
          </header>

          <section>
            <p>
              2019 到 2023 年那几年，OOD 泛化（Out-of-Distribution
              Generalization）是机器学习里最火的方向之一。那会儿每年顶会都有一大堆 IRM、DRO、因果正则、不变表征的论文，大家都在想办法让模型在一个环境里训完，就能直接泛化到没见过的测试分布。
            </p>
            <p>但这两年，几乎没人再提 OOD 算法了。</p>
            <p>
              仔细想想其实挺有意思的。分布偏移的问题并没有消失，相反，现在大模型真的开始进各种真实业务和工作流了，遇到的偏移只会比以前更复杂。那为什么专门研究分布偏移的这个方向，反而安静下来了？
            </p>
            <p>
              我觉得核心原因很简单：<strong>以前大家基本都忽略了数据。</strong>
            </p>
          </section>

          <section className="mt-12">
            <h2 className="font-editorial-zh font-semibold text-[22px] sm:text-[26px] leading-[1.35] text-[var(--ink)] m-0 mb-4 [text-wrap:pretty]">
              大家把数据集当成了不能动的
            </h2>
            <p>
              以前学术界做 OOD 有一条默认前提：训练集是给死的、不能碰的。给你一个带虚假相关性或者域间差异的数据集，大家比的是谁能设计出更巧妙的损失函数或正则项，在不改数据的前提下，在测试集上多刷一两个点。
            </p>
            <p>这个设定很适合发论文，但跟实际做系统的方式差得太远了。</p>
            <p>
              前两年我们做{" "}
              <a
                href="https://github.com/namkoong-lab/whyshift"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhyShift
              </a>
              ，在真实表格数据的自然分布偏移上系统测了 22 种方法和超过 86,000
              组模型配置。跑完之后印象很深的一点是，那些复杂的 OOD
              算法在真实偏移下很难稳定超过调得好的基线，而且换一种偏移，算法排名就会大变。反过来，如果你愿意动一下数据，哪怕只是在模型容易出错的区域补一小批目标数据，或者多加一个缺失的特征，效果提升往往比换任何算法都大得多。
            </p>

            <figure className="my-9 p-0">
              <p className="text-[15.5px] font-semibold leading-[1.5] text-[var(--ink)] !mb-3">
                大模型时代把 OOD 以前的优先级完全反过来了：数据成了底座，算法退到了后面。
              </p>
              <div className="overflow-hidden border-y border-[var(--hair)] py-2">
                <img
                  src="/images/blog/ood-lives-on-in-data/fig1_priority_inversion.jpg"
                  alt="OOD 泛化在旧时代与大模型时代的优先级反转"
                  className="block w-full h-auto mix-blend-multiply"
                />
              </div>
              <figcaption className="mt-2.5 text-[13.5px] leading-[1.65] text-[var(--mute)]">
                图 1. 以前 OOD 论文大多把数据固定死、去卷复杂算法；现在正好反过来。
              </figcaption>
            </figure>

            <p>
              到了大模型时代，这件事就更明显了。海量预训练先验加上大规模数据覆盖，直接把很多经典的视觉和文本 OOD 榜单推平了。今天如果一个模型在某类任务上表现不行，基本没人会去推一个新的 DRO 上界。大家现在的做法很直白：
              <strong>啥不会，就加啥数据。</strong>
            </p>
            <p>
              这点其实和姚顺雨在{" "}
              <a
                href="https://ysymyth.github.io/The-Second-Half/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <em>The Second Half</em>
              </a>{" "}
              里聊 RL 挺像的。RL 界花了很多年卷算法，后来发现最重要的是预训练先验和环境；OOD
              也差不多，大家卷了很多年不变学习和鲁棒优化，回头看，最起作用的还是数据本身。
            </p>
          </section>

          <section className="mt-12">
            <h2 className="font-editorial-zh font-semibold text-[22px] sm:text-[26px] leading-[1.35] text-[var(--ink)] m-0 mb-4 [text-wrap:pretty]">
              回头看：<var className="math">X</var>-shift 和 <var className="math">Y</var>|
              <var className="math">X</var>-shift
            </h2>
            <p>那既然“啥不会加啥数据”这么管用，以前的 OOD 理论是不是就完全没用了？</p>
            <p>
              倒也不是。我并不是说现在做大模型的团队得回去翻 OOD 论文，一线做数据和 eval
              的同学，早就靠大量实验摸索出了管用的套路。只是作为以前做过 OOD
              的人，回头看现在这些做法，会发现它们跟我们在 <em>WhyShift</em>{" "}
              里讨论的一组基础区分对得挺齐的：
            </p>

            <ul className="plain-list">
              <li>
                <strong>
                  <var className="math">X</var>-shift（输入分布偏移）：
                </strong>
                输入的分布 <var className="math">P</var>(<var className="math">X</var>
                ) 变了，但输入到输出的映射规则 <var className="math">P</var>(
                <var className="math">Y</var>|<var className="math">X</var>
                ) 没变。模型主要是没见过这一块输入。
              </li>
              <li>
                <strong>
                  <var className="math">Y</var>|<var className="math">X</var>
                  -shift（条件分布偏移）：
                </strong>
                同样的输入 <var className="math">X</var>，在训练和部署时对应的正确答案变了，也就是{" "}
                <var className="math">P</var>(<var className="math">Y</var>|
                <var className="math">X</var>) ≠ <var className="math">Q</var>(
                <var className="math">Y</var>|<var className="math">X</var>
                )。现实里这通常是因为有些决定答案的关键信息没有包含在{" "}
                <var className="math">X</var> 里（缺失变量 / 隐变量）。
              </li>
            </ul>

            <p>
              在以前的图像 OOD 榜单里（比如照片和简笔画），绝大多数都是{" "}
              <var className="math">X</var>-shift，因为不管画风怎么变，狗还是狗。这种情况下，
              <strong>Accuracy on the Line</strong> 成立：你在源分布上把{" "}
              <var className="math">P</var>(<var className="math">Y</var>|
              <var className="math">X</var>) 拟合得越好，在目标分布上自然也就越好。
            </p>
            <p>
              但一旦出现 <var className="math">Y</var>|<var className="math">X</var>
              -shift，这条线性规律就不成立了。以前我们在表格数据里经常看到这种情况：比如跨地区预测收入，如果当地语言或者区域经济特征没放进表格，模型看到两条一模一样的{" "}
              <var className="math">X</var>，真实标签 <var className="math">Y</var>{" "}
              却可能完全不同。这时候你在源数据上拟合得再好，也猜不出目标分布的变化。
            </p>

            <figure className="my-9 p-0">
              <p className="text-[15.5px] font-semibold leading-[1.5] text-[var(--ink)] !mb-3">
                X-shift 对应的是覆盖不够，堆合成数据和 RL 很顺；Y|X-shift 对应的是上下文缺失，光靠通用数据很难解决。
              </p>
              <div className="overflow-hidden border-y border-[var(--hair)] py-2">
                <img
                  src="/images/blog/ood-lives-on-in-data/fig2_x_vs_yx_shift.jpg"
                  alt="大模型里的两类分布偏移对比：X-Shift 与 Y|X-Shift"
                  className="block w-full h-auto mix-blend-multiply"
                />
              </div>
              <figcaption className="mt-2.5 text-[13.5px] leading-[1.65] text-[var(--mute)]">
                图 2. X-shift 和 Y|X-shift，正好对应了现在大模型里的两种常见短板。
              </figcaption>
            </figure>
          </section>

          <section className="mt-12">
            <h2 className="font-editorial-zh font-semibold text-[22px] sm:text-[26px] leading-[1.35] text-[var(--ink)] m-0 mb-4 [text-wrap:pretty]">
              跟现在的 LLM 数据和评测刚好能对上
            </h2>
            <p>
              用这个视角去看现在大模型的数据和评测，很多大家平时凭经验总结出来的现象，其实都能解释得通。
            </p>
            <p>
              比如数学、编程或者各种可验证的推理任务，更接近{" "}
              <strong>
                <var className="math">X</var>-shift
              </strong>
              。证明对不对、代码能不能过单测，背后的 <var className="math">P</var>(
              <var className="math">Y</var>|<var className="math">X</var>
              ) 是客观且稳定的。所以在这些方向上，不断合成更难、更多样的题目去扩充数据覆盖，再配合 RL 往上训，泛化效果就特别好，某种程度上就是大模型版的 Accuracy on the Line。（不过即使在这里，一旦代理验证器和真实意图对不上，出现 reward hacking，其实也是悄悄冒出了一点{" "}
              <var className="math">Y</var>|<var className="math">X</var> 的错配。）
            </p>
            <p>
              但一到真实工作流、企业私域任务、或者带个人偏好的对话场景，情况就变了。同样一句“帮我重构这个模块”或者“帮我回复一下这位客户”，不同团队、不同用户期待的写法和标准可能完全不同，因为真正决定答案的代码规范、业务背景或个人偏好并没有写在 Prompt 里。这就是典型的{" "}
              <strong>
                <var className="math">Y</var>|<var className="math">X</var>-shift
              </strong>
              ，也能解释为什么有时候模型在通用静态榜单上分数越来越高，但在具体业务里还是不好用。
            </p>
            <p>
              更有意思的是两边解法的对应关系。之前我们在 <em>WhyShift</em> 里发现，面对{" "}
              <var className="math">Y</var>|<var className="math">X</var>
              -shift，最有效的两种数据侧做法，一是定位出分歧最大的风险区域（risk region）去定向补数据，二是把缺失的关键特征补进输入{" "}
              <var className="math">X</var>。
            </p>
            <p>
              看回今天大模型一线的日常：大家每天从 eval 里捞出具体出错的 case，针对性合成或标注数据喂回训练，干的就是第一种。目标分布{" "}
              <var className="math">Q</var>(<var className="math">Y</var>|
              <var className="math">X</var>)
              唯一明确的时候，这招很管用；但如果同一个通用模型要同时服务无数规范彼此冲突的团队和用户，同一个 Prompt 背后有好几种互相打架的“正确答案”，光靠继续喂训练数据是解不开的。这时候就轮到这两年常聊的{" "}
              <strong>Context Engineering</strong>{" "}
              上场了——比如让 agent 自己去查代码库和调工具拿实时信息、把团队隐性规范写成规则文件（像{" "}
              <code>AGENTS.md</code>{" "}
              或 skill）、或者在需求模糊时多问用户一句确认——做的其实就是当年“补上缺失特征”的事。一旦把隐含条件显式补进上下文里，原本靠猜的{" "}
              <var className="math">Y</var>|<var className="math">X</var>
              -shift，就变回了模型靠已有能力就能处理的问题。
            </p>
          </section>

          <section className="mt-12">
            <h2 className="font-editorial-zh font-semibold text-[22px] sm:text-[26px] leading-[1.35] text-[var(--ink)] m-0 mb-4 [text-wrap:pretty]">
              一点小结
            </h2>
            <p>
              回头看，OOD 泛化不是因为分布偏移不存在了才凉的，而是因为以前大家总想在不碰数据的前提下，单靠算法去硬解。
            </p>
            <p>
              现在做大模型，大家手里有了合成数据、评测闭环和上下文工程，其实还是在面对同一批分布偏移的问题，只是换了一套更直接的打法。以前的 OOD 理论没必要拿来指导工程，但它确实挺好地解释了，为什么今天管用的这些做法真的管用。
            </p>
          </section>

          <section className="mt-14 pt-6 border-t border-[var(--hair)] text-[14.5px] text-[var(--mute)]">
            <h2 className="font-editorial-zh font-semibold text-[19px] text-[var(--ink)] m-0 mb-3">
              参考
            </h2>
            <ol className="m-0 pl-5 space-y-2 leading-[1.75] list-decimal">
              <li>
                <strong className="text-[var(--ink)]">WhyShift：</strong>Jiashuo Liu, Tianyu Wang,
                Peng Cui, Hongseok Namkoong.{" "}
                <a
                  href="https://arxiv.org/abs/2307.05284"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  On the Need of a Modeling Language for Distribution Shifts: Illustrations on
                  Tabular Datasets
                </a>{" "}
                (NeurIPS 2023; <em>Management Science</em>, 2026) ·{" "}
                <a
                  href="https://openreview.net/forum?id=PF0lxayYST"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  OpenReview
                </a>{" "}
                ·{" "}
                <a
                  href="https://github.com/namkoong-lab/whyshift"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
                .
              </li>
              <li>
                <strong className="text-[var(--ink)]">Accuracy on the Line：</strong>John P. Miller
                et al.{" "}
                <a
                  href="https://arxiv.org/abs/2107.04649"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <em>
                    Accuracy on the Line: On the Strong Correlation Between Out-of-Distribution
                    and In-Distribution Generalization
                  </em>
                </a>{" "}
                (ICML 2021).
              </li>
              <li>
                <strong className="text-[var(--ink)]">The Second Half：</strong>Shunyu Yao.{" "}
                <a
                  href="https://ysymyth.github.io/The-Second-Half/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <em>The Second Half</em>
                </a>{" "}
                (2025).
              </li>
            </ol>
          </section>
        </article>
      )}

      <footer className="mt-12 pt-6 border-t border-[var(--hair)] flex flex-wrap items-center justify-between gap-4 text-[14px] no-print">
        <div className="flex items-center gap-3">
          <Link
            href="/blog"
            className="text-[var(--mute)] hover:text-[var(--ink)] transition-colors no-underline"
          >
            ← {lang === "zh" ? "全部文章" : "All writing"}
          </Link>
          <PageViews
            canonicalUrl="https://ljsthu.github.io/blog/ood-lives-on-in-data/"
            lang={lang}
            className="before:content-['·'] before:mr-3 before:text-[#C5C0B6]"
          />
        </div>

        <a
          href="https://x.com/liujiashuo77/status/2134673348743532868"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors no-underline"
        >
          <span>{lang === "zh" ? "在 X 上参与讨论" : "Discuss on X"}</span>
          <span aria-hidden="true">→</span>
        </a>
      </footer>
    </div>
  );
}
