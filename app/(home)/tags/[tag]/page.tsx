import { posts } from "#site/content";
import { BackToBlog, BlogHero } from "@components/blog/BlogHero";
import { PostItem } from "@components/blog/post-item";
import { TagCloud } from "@components/blog/Tag";
import { getAllTags, getPostsByTagSlug, sortPosts } from "@/lib/utils";
import { siteConfig } from "@config/site";
import { slug } from "github-slugger";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface TagPageProps {
  params: Promise<{
    tag: string;
  }>;
}

export async function generateMetadata({
  params,
}: TagPageProps): Promise<Metadata> {
  const { tag } = await params;
  const readableTag = tag
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const title = `${readableTag} Articles & Tutorials | Hubert Grzesiak`;
  const description = `Read in-depth articles, tutorials, and development guides related to ${readableTag} written by Hubert Grzesiak, a Software Engineer.`;
  const canonicalUrl = `/tags/${tag}`;
  const ogImageUrl = `/api/og?title=${encodeURIComponent(`${readableTag} Articles`)}`;

  return {
    title,
    description,
    authors: [{ name: siteConfig.author, url: siteConfig.url }],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: `https://hubertgrzesiak.com${canonicalUrl}`,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${readableTag} Articles - Hubert Grzesiak`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export const generateStaticParams = () => {
  const tags = getAllTags(posts);
  const paths = Object.keys(tags).map((tag) => ({ tag: slug(tag) }));
  return paths;
};

export default async function TagPage({ params }: TagPageProps) {
  const { tag } = await params;
  const readableTitle = tag
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  const displayPosts = sortPosts(
    getPostsByTagSlug(posts, tag).filter((post) => post.published),
  );
  const tags = getAllTags(posts);
  const totalPostsCount = posts.filter((p) => p.published).length;

  return (
    <main className="overflow-x-clip text-white">
      <BlogHero
        eyebrow="Category"
        title={readableTitle}
        intro={`Viewing ${displayPosts.length} article${displayPosts.length === 1 ? "" : "s"} under ${readableTitle}`}
      >
        <BackToBlog label="Back to all articles" />
      </BlogHero>
      <div className="mx-auto grid max-w-[1120px] gap-10 px-5 pb-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:pb-24">
        <section aria-labelledby="tag-posts-heading">
          <h2 id="tag-posts-heading" className="sr-only">
            Articles in {readableTitle}
          </h2>
          {displayPosts.length > 0 ? (
            <ul className="grid gap-5 sm:grid-cols-2">
              {displayPosts.map((post) => (
                <li key={post.slug}>
                  <PostItem post={post} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="liquid-glass rounded-[28px] px-6 py-12 text-center text-white/70">
              No articles found in this category yet.
            </p>
          )}
        </section>
        <aside
          aria-labelledby="categories-heading"
          className="h-fit lg:sticky lg:top-28"
        >
          <div className="liquid-glass rounded-[28px] p-6">
            <h2
              id="categories-heading"
              className="text-[22px] font-semibold tracking-[-0.02em]"
            >
              Categories
            </h2>
            <div className="mt-5">
              <TagCloud tags={tags} current={tag} total={totalPostsCount} />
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
    </main>
  );
}
