import { posts } from "#site/content";
import { BlogHero } from "@components/blog/BlogHero";
import Accent from "@components/v3/shared/Accent";
import { PostItem } from "@components/blog/post-item";
import { RotatingTopics } from "@components/blog/RotatingTopics";
import { TagCloud } from "@components/blog/Tag";
import { getAllTags, sortPosts } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Technical Blog & Frontend Guides | Hubert Grzesiak",
  description:
    "Explore in-depth technical articles, tutorials, and practical insights on modern web development, React, Next.js, and web performance by Hubert Grzesiak.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Technical Blog & Frontend Guides | Hubert Grzesiak",
    description:
      "Explore in-depth technical articles, tutorials, and practical insights on modern web development, React, Next.js, and web performance by Hubert Grzesiak.",
    type: "website",
    url: "https://hubertgrzesiak.com/blog",
    images: "/opengraph-image.png",
  },
};

// Real topics from the posts' tags.
// Kept to three so the one-pass rotation ends within 5 s (WCAG 2.2.2).
const TOPICS = ["React", "GTA VI", "web performance"];

export default async function BlogPage() {
  const sortedPosts = sortPosts(posts.filter((post) => post.published));
  const [featured, ...rest] = sortedPosts;
  const tags = getAllTags(posts);

  return (
    <main className="overflow-x-clip text-white">
      <BlogHero
        crystalBall
        eyebrow="Blog"
        title={
          <>
            Welcome to my <Accent>blog</Accent>
          </>
        }
        intro={
          <>
            <span className="mb-2 block text-[22px] leading-8 font-semibold tracking-[-0.02em] text-white">
              <span className="text-white/60">Notes on </span>
              <RotatingTopics topics={TOPICS} />
            </span>
            Technical articles, tutorials and practical notes on React,
            Next.js, web performance and AI in everyday frontend work.
          </>
        }
      >
        <p className="text-[13px] text-white/60">
          {sortedPosts.length} articles · {Object.keys(tags).length} topics
        </p>
        <Link href="/news" prefetch={false} className="inline-flex items-center gap-1 text-[13px] font-medium text-violet-200 hover:text-white">
          AI, GTA 6 &amp; tech news <ArrowRight size={14} aria-hidden />
        </Link>
      </BlogHero>

      <div className="mx-auto max-w-[1120px] px-5 pb-16 sm:px-6 lg:pb-24">
        {featured ? (
          <>
            <section aria-labelledby="latest-heading">
              <h2 id="latest-heading" className="sr-only">
                Latest article
              </h2>
              <PostItem post={featured} featured />
            </section>

            <div className="mt-14 lg:mt-20">
              {rest.length > 0 ? (
                <h2 className="text-[34px] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-[48px]">
                  More articles
                </h2>
              ) : null}
              <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
                {rest.length > 0 ? (
                  <ul className="grid gap-5 sm:grid-cols-2">
                    {rest.map((post) => (
                      <li key={post.slug}>
                        <PostItem post={post} />
                      </li>
                    ))}
                  </ul>
                ) : null}

                <aside
                  aria-labelledby="categories-heading"
                  className="h-fit lg:sticky lg:top-28 lg:col-start-2"
                >
                  <div className="liquid-glass rounded-[28px] p-6">
                    <h2
                      id="categories-heading"
                      className="text-[22px] font-semibold tracking-[-0.02em]"
                    >
                      Categories
                    </h2>
                    <div className="mt-5">
                      <TagCloud tags={tags} total={sortedPosts.length} />
                    </div>
                    <Link
                      href="/tags"
                      className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
                    >
                      Browse all topics
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </aside>
              </div>
            </div>
          </>
        ) : (
          <p className="text-white/70">Nothing to see here yet</p>
        )}
      </div>
    </main>
  );
}
