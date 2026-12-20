import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { posts } from "#site/content";
import { siteConfig } from "@/config/site";
import { stories, bySlug, topics, newsDate, archiveUrl } from "@/lib/news";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return stories.map(({ slug }) => ({ slug }));
}

async function getStory({ params }: Props) {
  return bySlug.get((await params).slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug, title, summary, date, modified } = await getStory(props);
  const url = "/news/" + slug;
  return {
    title: title + " | Hubert Grzesiak",
    description: summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      url,
      description: summary,
      publishedTime: date,
      modifiedTime: modified,
      images: ["/api/og?title=" + encodeURIComponent(title)],
    },
  };
}

export default async function NewsArticle(props: Props) {
  const story = await getStory(props);
  const topic = topics[story.topic];
  const related = posts.find(
    (post) => post.published && post.slugAsParams === story.related,
  );
  const next = stories
    .filter((s) => s.topic === story.topic && s !== story)
    .slice(0, 2);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: story.title,
    description: story.summary,
    mainEntityOfPage: siteConfig.url + "/news/" + story.slug,
    datePublished: story.date,
    dateModified: story.modified,
    inLanguage: "en",
    publisher: {
      "@type": "Person",
      name: siteConfig.author,
      url: siteConfig.url,
    },
    articleSection: topic.label,
    image: siteConfig.url + "/api/og?title=" + encodeURIComponent(story.title),
    author: story.automated
      ? undefined
      : { "@type": "Person", name: siteConfig.author, url: siteConfig.url },
    citation: story.sources,
  };
  return (
    <main className="mx-auto max-w-[800px] px-5 pt-32 pb-20 text-ink sm:px-8 sm:pt-40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <article className="rounded-[28px] bg-paper/90 px-5 py-7 sm:px-10 sm:py-12">
        <div className="flex flex-wrap items-center gap-4 text-sm text-ink/75">
          <Link href="/news" className="hover:text-ink">
            ← News
          </Link>
          <Link href={archiveUrl(story.topic)} className={topic.color}>
            {topic.label}
          </Link>
          <time dateTime={story.date}>{newsDate(story.date)}</time>
          {story.modified &&
            newsDate(story.modified) !== newsDate(story.date) && (
              <time dateTime={story.modified}>
                Updated {newsDate(story.modified)}
              </time>
            )}
        </div>
        <h1 className="font-display mt-7 text-[46px] leading-[1.03] text-balance sm:text-[70px]">
          {story.title}
        </h1>
        <p className="mt-6 text-xl leading-8 text-ink/80">{story.summary}</p>
        <p className="mt-6 mb-8 border-b border-ink/15 pb-7 text-sm text-ink/75">
          {story.automated
            ? "AI-generated article · Original source linked below"
            : "By " + siteConfig.author}
        </p>
        {story.paragraphs.map((text, i) => (
          <p key={i} className="mb-6 text-lg leading-8 text-ink/85">
            {text}
          </p>
        ))}
        {story.sections?.map(({ heading, paragraphs }) => (
          <section key={heading}>
            <h2 className="mt-10 mb-4 text-2xl leading-tight font-semibold text-balance sm:text-3xl">
              {heading}
            </h2>
            {paragraphs.map((text, i) => (
              <p key={i} className="mb-6 text-lg leading-8 text-ink/85">
                {text}
              </p>
            ))}
          </section>
        ))}
        <div className="mt-8 flex flex-wrap items-baseline gap-3 text-sm text-ink/70">
          {story.sources.length > 1 ? "Sources" : "Source"}
          {story.sources.map((url, index) => (
            <a
              key={url}
              className="text-rust underline underline-offset-4 hover:text-ink"
              href={url}
            >
              {story.sources.length > 1 && `${index + 1}. `}
              {new URL(url).hostname.replace(/^www\./, "")} ↗
            </a>
          ))}
        </div>
      </article>
      <aside className="mt-14 border-t border-ink/15 pt-8">
        <h2 className="text-2xl font-semibold">Keep reading</h2>
        {story.slug === "claude-code-agents-md-import" && (
          <Link prefetch={false} href="/tools/agents-md-generator" className="mt-5 block text-rust hover:underline">
            Generate AGENTS.md and CLAUDE.md for your project →
          </Link>
        )}
        {story.slug === "beautify-extension-vscode-html" && (
          <Link prefetch={false} href="/tools/code-beautifier" className="mt-5 block text-rust hover:underline">
            Try the free HTML beautifier and download your Prettier settings →
          </Link>
        )}
        {related && (
          <Link
            prefetch={false}
            href={"/" + related.slug}
            className="mt-5 block text-rust hover:underline"
          >
            From the blog · {related.title}
          </Link>
        )}
        {next.map((item) => (
          <Link
            prefetch={false}
            key={item.slug}
            className="mt-5 block hover:underline"
            href={"/news/" + item.slug}
          >
            {item.title} →
          </Link>
        ))}
      </aside>
    </main>
  );
}
