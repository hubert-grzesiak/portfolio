import { getAllTags } from "@/lib/utils";
import { Metadata } from "next";
import { posts } from "#site/content";
import { BackToBlog, BlogHero } from "@components/blog/BlogHero";
import { TagCloud } from "@components/blog/Tag";
import Accent from "@components/v3/shared/Accent";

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

  return (
    <main className="overflow-x-clip text-white">
      <BlogHero
        eyebrow="Topics"
        title={
          <>
            All categories <Accent>&amp; topics</Accent>
          </>
        }
        intro="Browse all technical topics and find articles by category."
      >
        <BackToBlog label="Back to all articles" />
      </BlogHero>
      <div className="mx-auto max-w-[1120px] px-5 pb-16 sm:px-6 lg:pb-24">
        <section
          aria-labelledby="tags-heading"
          className="liquid-glass rounded-[32px] p-6 sm:p-10"
        >
          <h2
            id="tags-heading"
            className="text-[22px] font-semibold tracking-[-0.02em]"
          >
            {Object.keys(tags).length} categories
          </h2>
          {/* larger pills here: the cloud is the page's main content */}
          <div className="mt-6 [&_a]:px-4 [&_a]:py-2.5 [&_a]:text-[14px]">
            <TagCloud tags={tags} />
          </div>
        </section>
      </div>
    </main>
  );
}
