import type { Metadata } from "next";
import { NewsList } from "./NewsList";

export const metadata: Metadata = {
  title: "AI, GTA 6 & Tech News | Hubert Grzesiak",
  description:
    "Short reads on AI tools, GTA 6 updates and the web, with original sources and practical tips for developers.",
  alternates: {
    canonical: "/news",
    types: { "application/rss+xml": "/news/feed.xml" },
  },
};

export default function NewsPage() {
  return <NewsList url="/news" />;
}
