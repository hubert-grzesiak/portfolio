import { posts } from "#site/content";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const tagFilter = searchParams.get("tag")?.toLowerCase();
  const limit = parseInt(searchParams.get("limit") || "50", 10);

  let filtered = posts
    .filter((post) => post.published)
    .map((post) => ({
      slug: post.slugAsParams,
      title: post.title,
      description: post.description || "",
      url: `https://hubertgrzesiak.com/${post.slug}`,
      date: post.date,
      tags: post.tags || [],
    }));

  if (tagFilter) {
    filtered = filtered.filter((post) =>
      post.tags.some((t) => t.toLowerCase() === tagFilter)
    );
  }

  const result = filtered.slice(0, isNaN(limit) ? 50 : limit);

  return Response.json(
    { posts: result, total: result.length },
    {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Vary": "Accept",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Cache-Control": "public, max-age=1800, s-maxage=3600, stale-while-revalidate=86400",
      },
    }
  );
}
