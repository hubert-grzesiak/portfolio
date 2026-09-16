import { getAllTags, sortTagsByCount } from "@/lib/utils";
import { Metadata } from "next";
import { posts } from "#site/content";
import { Tag } from "@components/blog/Tag";
import { AuroraBackgroundDemo } from "@components/blog/sections/AuroraHero";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog Tags & Topics | Hubert Grzesiak",
  description:
    "Explore all technical topics, guides, and articles written by Hubert Grzesiak on React, Next.js, Web Performance, and Frontend Engineering.",
  alternates: {
    canonical: "/tags",
  },
};

export default async function TagsPage() {
  const tags = getAllTags(posts);
  const sortedTags = sortTagsByCount(tags);

  return (
    <>
      <AuroraBackgroundDemo
        title={
          <>
            All <span className="highlighted-text">Categories & Topics</span>
          </>
        }
        subtitle="Browse all technical topics and find articles by category"
      />
      <div className="container max-w-4xl py-6 lg:pb-10 mx-auto px-4 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-white/60 transition-colors hover:text-white"
          >
            ← Back to all articles
          </Link>
          <span className="text-xs text-white/40 uppercase tracking-wider">
            {sortedTags.length} categories
          </span>
        </div>
        <hr className="my-4 border-white/10" />
        <div className="flex flex-wrap gap-2.5 pt-2">
          {sortedTags?.map((tag) => (
            <Tag tag={tag} count={tags[tag]} key={tag} />
          ))}
        </div>
      </div>
    </>
  );
}
