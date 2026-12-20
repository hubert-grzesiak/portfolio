import { posts } from "#site/content";
import { MDXContent } from "@components/blog/MdxComponent";
import { notFound } from "next/navigation";

import "@/styles/mdx.css";
import { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { BackToBlog } from "@components/blog/BlogHero";
import { PostCover } from "@components/blog/PostCover";
import { PostItem } from "@components/blog/post-item";
import { Tag } from "@components/blog/Tag";
import { GlassOrb } from "@components/v3/shared/Decor";
import { calculateReadingTime, formatDate, sortPosts } from "@/lib/utils";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { ClientSideTableOfContents } from "./ClientSideTableOfContents";

interface PostPageProps {
  params: Promise<{
    slug: string[];
  }>;
}

async function getPostFromParams(params: PostPageProps["params"]) {
  const { slug: slugArray } = await params;
  const slug = slugArray?.join("/");
  const post = posts.find((post) => post.slugAsParams === slug);
  return post;
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const post = await getPostFromParams(params);

  if (!post) {
    return {};
  }

  const ogSearchParams = new URLSearchParams();
  ogSearchParams.set("title", post.title);
  const canonicalUrl = `/${post.slug}`;
  const title = `${post.title} | Hubert Grzesiak`;
  const description =
    post.description ||
    `Read ${post.title} by Hubert Grzesiak, a Software Engineer exploring React, Next.js, and web performance.`;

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
      type: "article",
      publishedTime: post.date,
      url: `https://hubertgrzesiak.com${canonicalUrl}`,
      images: [
        {
          url: `/api/og?${ogSearchParams.toString()}`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`/api/og?${ogSearchParams.toString()}`],
    },
  };
}

export async function generateStaticParams(): Promise<{ slug: string[] }[]> {
  return posts.map((post) => ({ slug: post.slugAsParams.split("/") }));
}

export default async function PostPage({ params }: PostPageProps) {
  const post = await getPostFromParams(params);
  if (!post || !post.published) {
    notFound();
  }
  const readingTime = calculateReadingTime(post.body);
  // Posts sharing the most tags first; the stable sort keeps newest-first among ties.
  const morePosts = sortPosts(
    posts.filter((p) => p.published && p.slug !== post.slug),
  )
    .map((p) => ({
      p,
      shared: p.tags?.filter((tag) => post.tags?.includes(tag)).length ?? 0,
    }))
    .sort((a, b) => b.shared - a.shared)
    .slice(0, 3)
    .map(({ p }) => p);

  const postUrl = `https://hubertgrzesiak.com/${post.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${postUrl}#article`,
        url: postUrl,
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        author: {
          "@type": "Person",
          name: siteConfig.author,
          url: siteConfig.url,
        },
        publisher: {
          "@type": "Person",
          name: siteConfig.author,
          url: siteConfig.url,
        },
        keywords: post.tags?.join(", "),
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${postUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://hubertgrzesiak.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: "https://hubertgrzesiak.com/blog",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: postUrl,
          },
        ],
      },
    ],
  };

  return (
    <main className="relative isolate mx-auto w-full max-w-[1120px] flex-1 overflow-x-clip px-5 pt-28 pb-16 text-white sm:px-6 sm:pt-32 lg:pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GlassOrb
        hue="violet"
        className="pointer-events-none absolute top-20 -right-8 -z-10 h-44 w-44 sm:top-24 sm:right-0 sm:h-72 sm:w-72"
      />
      <GlassOrb
        hue="cyan"
        className="pointer-events-none absolute top-[420px] -left-10 -z-10 h-32 w-32 sm:h-48 sm:w-48"
      />

      <BackToBlog />

      <header className="liquid-glass mt-6 rounded-[32px] p-2 sm:p-3">
        <PostCover
          slug={post.slug}
          tags={post.tags}
          className="aspect-[16/9] w-full rounded-[24px] sm:aspect-[3/1]"
        />
        <div className="px-3 pt-6 pb-4 sm:px-7 sm:pt-8 sm:pb-6 lg:px-9">
          {post.tags?.length ? (
            <ul className="flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <li key={tag}>
                  <Tag tag={tag} />
                </li>
              ))}
            </ul>
          ) : null}
          <h1 className="font-display mt-5 max-w-[900px] text-[40px] leading-[1.02] text-balance sm:text-[56px] lg:text-[68px]">
            {post.title}
          </h1>
          {post.description ? (
            <p className="mt-5 max-w-[720px] text-[17px] leading-7 text-white/70 sm:text-[19px] sm:leading-8">
              {post.description}
            </p>
          ) : null}
          <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-white/60">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {readingTime} min read
            </span>
          </p>
        </div>
      </header>

      <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-14">
        <article className="blog-prose prose sm:prose-lg min-w-0">
          <MDXContent code={post.body} />
        </article>
        {/* hidden until the client TOC has rendered items, so posts without headings get no empty panel */}
        <aside className="hidden lg:has-[li]:block">
          <div className="liquid-glass sticky top-28 flex max-h-[calc(100dvh-8rem)] flex-col rounded-[24px] p-5">
            <p className="text-[12px] leading-none font-semibold tracking-[0.2em] text-white/60 uppercase">
              On this page
            </p>
            <div className="mt-4 min-h-0 overflow-y-auto">
              <ClientSideTableOfContents />
            </div>
          </div>
        </aside>
      </div>

      {morePosts.length > 0 ? (
        <section
          aria-labelledby="more-posts-heading"
          className="mt-16 border-t border-white/10 pt-12 lg:mt-24 lg:pt-16"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              id="more-posts-heading"
              className="text-[34px] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-[48px]"
            >
              More articles
            </h2>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
            >
              All articles
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {morePosts.map((p) => (
              <li key={p.slug}>
                <PostItem post={p} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </main>
  );
}
