import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ljsthu.github.io"),
  title: {
    default: "Jiashuo Liu · 刘家硕",
    template: "%s — Jiashuo Liu",
  },
  description:
    "Personal website of Jiashuo Liu. Research on LLM evaluation, synthetic data, and out-of-distribution generalization.",
  openGraph: {
    title: "Jiashuo Liu · 刘家硕",
    description:
      "Research on LLM evaluation, synthetic data, and out-of-distribution generalization.",
    url: "https://ljsthu.github.io",
    siteName: "Jiashuo Liu",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400;1,6..72,500&family=Noto+Sans+SC:wght@400;500;600&family=Noto+Serif+SC:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased min-h-screen">{children}</body>
    </html>
  );
}
