"use client";

import { useEffect, useState } from "react";

interface PageViewsProps {
  canonicalUrl: string;
  lang?: "en" | "zh";
  className?: string;
}

const VERCOUNT_ENDPOINT = "https://events.vercount.one/api/v2/log";
const UV_COOKIE = "vercount_uv_ljsthu_github_io";

// Deduplicate requests per canonical URL within a single page session (e.g., StrictMode).
const pendingByUrl = new Map<string, Promise<number | null>>();
const cachedByUrl = new Map<string, number>();

function hasUvCookie(): boolean {
  try {
    return document.cookie
      .split("; ")
      .some((entry) => entry === `${UV_COOKIE}=1`);
  } catch {
    return false;
  }
}

function setUvCookie(): void {
  try {
    document.cookie = `${UV_COOKIE}=1; path=/; max-age=31536000; samesite=lax`;
  } catch {
    // ignore cookie errors
  }
}

async function logAndFetchPageViews(canonicalUrl: string): Promise<number | null> {
  if (cachedByUrl.has(canonicalUrl)) {
    return cachedByUrl.get(canonicalUrl) ?? null;
  }

  const existing = pendingByUrl.get(canonicalUrl);
  if (existing) {
    return existing;
  }

  const req = (async () => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 5000);
    const isNewUv = !hasUvCookie();
    if (isNewUv) {
      setUvCookie();
    }

    try {
      const res = await fetch(VERCOUNT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: canonicalUrl, isNewUv }),
        signal: controller.signal,
      });
      if (!res.ok) return null;

      const json = await res.json();
      const raw =
        json?.status === "success" && json?.data
          ? json.data.page_pv
          : json?.page_pv ?? json?.data?.page_pv;
      const count = Number(raw);
      if (!Number.isFinite(count) || count <= 0) return null;

      cachedByUrl.set(canonicalUrl, count);
      return count;
    } catch {
      return null;
    } finally {
      window.clearTimeout(timeoutId);
      pendingByUrl.delete(canonicalUrl);
    }
  })();

  pendingByUrl.set(canonicalUrl, req);
  return req;
}

export default function PageViews({
  canonicalUrl,
  lang = "en",
  className = "",
}: PageViewsProps) {
  const [views, setViews] = useState<number | null>(
    () => cachedByUrl.get(canonicalUrl) ?? null
  );

  useEffect(() => {
    // Avoid inflating production counts during local development previews.
    if (
      typeof window === "undefined" ||
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1"
    ) {
      return;
    }

    let cancelled = false;
    logAndFetchPageViews(canonicalUrl).then((count) => {
      if (!cancelled && count !== null) {
        setViews(count);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [canonicalUrl]);

  if (views === null) return null;

  const formatted = views.toLocaleString("en-US");
  const label =
    lang === "zh"
      ? `${formatted} 次阅读`
      : `${formatted} ${views === 1 ? "view" : "views"}`;

  return (
    <span className={`tabular-nums text-[var(--mute)] ${className}`}>
      {label}
    </span>
  );
}
