import editorial from "@/content/news/stories.json";
import generated from "@/content/news/generated.json";
import headlines from "@/content/news/links.json";

export const topics = {
  "gta-6": { label: "GTA 6", color: "text-pink-300", icon: "gta6" },
  ai: { label: "AI", color: "text-violet-300", icon: "ai" },
  tech: { label: "Tech", color: "text-cyan-300", icon: "developer-tools" },
};

export interface Story {
  slug: string;
  title: string;
  date: string;
  modified?: string;
  topic: keyof typeof topics;
  summary: string;
  paragraphs: string[];
  sections?: { heading: string; paragraphs: string[] }[];
  sources: string[];
  related?: string;
  automated?: boolean;
}

export const links: { title: string; url: string; date: string }[] = headlines;
export const stories: Story[] = [
  ...(generated as Story[]).map((story) => ({ ...story, automated: true })),
  ...(editorial as Story[]),
];
// Date-only stories start at midnight UTC. Keep generated posts first on ties.
stories.sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

export const bySlug = new Map(stories.map((story) => [story.slug, story]));

export function newsDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function archiveUrl(topic: string, page = 1) {
  if (topic === "all" && page === 1) return "/news";
  return "/news/archive/" + topic + (page > 1 ? "/" + page : "");
}

// Keep the index small even after months of daily updates.
export const archives = new Map<
  string,
  {
    topic: string;
    label: string;
    page: number;
    pages: number;
    items: Story[];
  }
>();
const pageSize = 9;
for (const [topic, { label }] of Object.entries({
  all: { label: "All" },
  ...topics,
})) {
  const items =
    topic === "all" ? stories : stories.filter((s) => s.topic === topic);
  const pages = Math.ceil(items.length / pageSize);
  for (let page = 1; page <= pages; page++) {
    archives.set(archiveUrl(topic, page), {
      topic,
      label,
      page,
      pages,
      items: items.slice((page - 1) * pageSize, page * pageSize),
    });
  }
}
