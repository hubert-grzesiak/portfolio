import { posts } from "#site/content";
import { PostItem } from "@components/blog/post-item";
import { Tag } from "@components/blog/Tag";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@components/blog/card";
import {
  calculateReadingTime,
  getAllTags,
  getPostsByTagSlug,
  sortTagsByCount,
} from "@/lib/utils";
import { siteConfig } from "@config/site";
import { slug } from "github-slugger";
import { Metadata } from "next";
import { AuroraBackgroundDemo } from "@components/blog/sections/AuroraHero";
import { badgeVariants } from "@components/blog/Badge";
import Link from "next/link";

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
  const description = `Read in-depth articles, tutorials, and development guides related to ${readableTag} written by frontend developer Hubert Grzesiak.`;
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

  const allPosts = getPostsByTagSlug(posts, tag);
  const displayPosts = allPosts.filter((post) => post.published);
  const tags = getAllTags(posts);
  const sortedTags = sortTagsByCount(tags);
  const totalPostsCount = posts.filter((p) => p.published).length;

  return (
    <>
      <AuroraBackgroundDemo
        title={
          <>
            Category:{" "}
            <span className="highlighted-text">{readableTitle}</span>
          </>
        }
        subtitle={`Viewing ${displayPosts.length} article${displayPosts.length === 1 ? "" : "s"} under ${readableTitle}`}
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
            Filter: {readableTitle}
          </span>
        </div>
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 col-start-1 sm:col-span-8">
            <hr className="mb-4 border-white/10" />
            {displayPosts?.length > 0 ? (
              <ul className="flex flex-col">
                {displayPosts.map((post) => {
                  const { slug, date, title, description, tags, body } = post;
                  const readingTime = calculateReadingTime(body);
                  return (
                    <li key={slug}>
                      <PostItem
                        slug={slug}
                        date={date}
                        title={title}
                        description={description}
                        tags={tags}
                        readingTime={readingTime}
                      />
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="py-12 text-center text-white/60">
                No articles found in this category yet.
              </p>
            )}
          </div>
          <Card className="col-span-12 row-start-3 h-fit sm:col-span-4 sm:col-start-9 sm:row-start-1">
            <CardHeader>
              <CardTitle>Categories</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <Link
                href="/blog"
                className={badgeVariants({
                  variant: "secondary",
                  className:
                    "rounded-md no-underline transition-colors hover:bg-white/10",
                })}
              >
                All ({totalPostsCount})
              </Link>
              {sortedTags?.map((t) => (
                <Tag
                  tag={t}
                  key={t}
                  count={tags[t]}
                  current={slug(t) === tag}
                />
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
