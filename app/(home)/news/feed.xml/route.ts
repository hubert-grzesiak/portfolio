import { siteConfig } from "@/config/site";
import { stories, topics } from "@/lib/news";

export const dynamic = "force-static";

function escapeXml(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function GET() {
  const url = siteConfig.url + "/news";
  const items = stories.slice(0, 40).map((story) => {
    const link = url + "/" + story.slug;
    return `<item>
      <title>${escapeXml(story.title)}</title>
      <link>${link}</link><guid>${link}</guid>
      <category>${topics[story.topic].label}</category>
      <pubDate>${new Date(story.date).toUTCString()}</pubDate>
      <description>${story.automated ? "AI-generated · " : ""}${escapeXml(story.summary)}</description>
    </item>`;
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
    <rss version="2.0"><channel>
      <title>Hubert Grzesiak | News</title><link>${url}</link>
      <description>AI, GTA 6 and tech news</description><language>en</language>
      ${items.join("\n")}
    </channel></rss>`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
  );
}
