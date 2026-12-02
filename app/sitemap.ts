import { posts } from "#site/content";
import { slug } from "github-slugger";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://hubertgrzesiak.com";

  // Only canonical indexable main routes
  const routes = [
    "",
    "/about",
    "/case-studies",
    "/case-studies/restly",
    "/case-studies/parafia-latowice",
    "/case-studies/pallets-service",
    "/blog",
    "/developers",
    "/privacy",
    "/tags",
    "/contact",
    "/resume",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1.0 : 0.8,
  }));

  const blogs = posts
    .filter((post) => post.published)
    .map((post) => ({
      url: `${baseUrl}/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  const uniqueTags = Array.from(
    new Set(
      posts
        .filter((post) => post.published)
        .flatMap((post) => post.tags ?? []),
    ),
  );

  const tags = uniqueTags.map((tag) => ({
    url: `${baseUrl}/tags/${slug(tag)}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...routes, ...blogs, ...tags];
}
