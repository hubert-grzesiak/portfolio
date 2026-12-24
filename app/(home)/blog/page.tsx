import { posts } from "#site/content";
import { BlogHero } from "@components/blog/BlogHero";
import { PostItem } from "@components/blog/post-item";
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

export default async function BlogPage() {
  const sortedPosts = sortPosts(posts.filter((post) => post.published));
  const [featured, ...rest] = sortedPosts;
  const tags = getAllTags(posts);

  return (
    <main className="text-ink overflow-x-clip">
      <BlogHero
        eyebrow="Blog"
        title="Field notes"
        intro="I write about the websites I build, what slows them down and how I fix them."
      >
        <p className="text-ink/80 text-[14px]">
          {sortedPosts.length} articles · {Object.keys(tags).length} topics
        </p>
        <Link
          href="/news"
          prefetch={false}
          className="text-rust hover:text-ink inline-flex items-center gap-1 text-[14px] font-semibold"
        >
          Read the news <ArrowRight size={14} aria-hidden />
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
                      className="text-ink/70 hover:text-ink focus-visible:outline-ink/70 mt-6 inline-flex items-center gap-1.5 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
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
          <p className="text-ink/70">Nothing to see here yet</p>
        )}
      </div>
    </main>
  );
}
