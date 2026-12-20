import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDownRight, ArrowUpRight, Rss } from "lucide-react";
import { PostCover } from "@/components/blog/PostCover";
import {
  archives,
  archiveUrl,
  links,
  newsDate,
  topics,
  type Story,
} from "@/lib/news";

function StoryMeta({ story }: { story: Story }) {
  const topic = topics[story.topic];
  return (
    <div className="flex items-center gap-3 text-xs font-medium text-white/60">
      <span className={topic.color}>{topic.label}</span>
      <time dateTime={story.date}>{newsDate(story.date)}</time>
      {story.automated && <span>AI-generated</span>}
    </div>
  );
}

export function NewsList({ url }: { url: string }) {
  const archive = archives.get(url);
  if (!archive) notFound();
  const { topic, page, pages, items } = archive;
  const [lead, ...rest] = items;
  const showLinks = topic === "all" && page === 1 && links.length > 0;
  return (
    <main className="mx-auto max-w-[1120px] px-5 pt-32 pb-16 text-white sm:px-6 sm:pt-36">
      <div className="flex items-end justify-between gap-4">
        <h1
          className={`font-display leading-none sm:text-[96px] ${topic === "all" ? "text-[68px]" : "text-[clamp(2.5rem,11vw,4.25rem)]"}`}
        >
          {topic === "all" ? "News" : archive.label + " news"}
        </h1>
        <a
          href="/news/feed.xml"
          className="mb-2 flex items-center gap-2 text-sm text-white/70 hover:text-white"
        >
          <Rss size={15} aria-hidden /> RSS
        </a>
      </div>
      <nav
        aria-label="News topics"
        className="mt-7 mb-8 flex gap-2 text-sm font-medium"
      >
        {Object.entries({ all: { label: "All" }, ...topics }).map(
          ([id, { label }]) => (
            <Link
              key={id}
              href={archiveUrl(id)}
              prefetch={false}
              aria-current={topic === id ? "page" : undefined}
              className="rounded-full bg-white/5 px-4 py-2.5 hover:bg-white/10 aria-[current=page]:bg-white aria-[current=page]:text-black sm:px-6"
            >
              {label}
            </Link>
          ),
        )}
      </nav>
      <Link
        href={"/news/" + lead.slug}
        prefetch={false}
        className="group grid overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] transition-colors hover:bg-white/[0.07] md:grid-cols-[40%_1fr]"
      >
        <PostCover
          slug={lead.slug}
          tags={[topics[lead.topic].icon]}
          className="aspect-[2.4] md:aspect-auto md:min-h-72"
        />
        <div className="my-auto p-6 sm:p-9">
          <StoryMeta story={lead} />
          <h2 className="mt-4 text-[28px] leading-[1.1] font-semibold tracking-tight text-balance lg:text-[40px]">
            {lead.title}
          </h2>
          <p className="mt-4 leading-7 text-white/70">{lead.summary}</p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
            Read story <ArrowDownRight size={16} aria-hidden />
          </span>
        </div>
      </Link>
      <div
        className={
          showLinks
            ? "mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]"
            : "mt-12"
        }
      >
        <div>
          {rest.length > 0 && (
            <h2 className="mb-2 text-2xl font-semibold tracking-tight">
              More stories
            </h2>
          )}
          {rest.map((story) => (
            <Link
              key={story.slug}
              href={"/news/" + story.slug}
              prefetch={false}
              className="group block border-b border-white/10 py-6"
            >
              <StoryMeta story={story} />
              <h3 className="mt-2 text-[23px] leading-tight font-semibold tracking-tight group-hover:text-violet-200">
                {story.title}
              </h3>
              <p className="mt-2 leading-7 text-white/65">{story.summary}</p>
            </Link>
          ))}
          {pages > 1 && (
            <nav
              aria-label="Pagination"
              className="mt-8 flex justify-between text-sm"
            >
              {page > 1 && (
                <Link prefetch={false} href={archiveUrl(topic, page - 1)}>
                  ← Newer
                </Link>
              )}
              <span className="mx-auto text-white/65">
                Page {page} of {pages}
              </span>
              {page < pages && (
                <Link prefetch={false} href={archiveUrl(topic, page + 1)}>
                  Older →
                </Link>
              )}
            </nav>
          )}
        </div>
        {showLinks && (
          <aside className="h-fit rounded-[26px] border border-white/10 bg-white/[0.04] p-6">
            <h2 className="text-xl font-semibold tracking-tight">
              Around the web
            </h2>
            {links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                className="group mt-5 block border-t border-white/10 pt-5"
              >
                <span className="flex items-center justify-between gap-2 text-xs text-white/65">
                  {new URL(link.url).hostname.replace(/^www\./, "")} ·{" "}
                  {newsDate(link.date)}
                  <ArrowUpRight size={14} aria-hidden />
                </span>
                <span className="mt-2 block text-sm leading-6 font-medium group-hover:text-violet-200">
                  {link.title}
                </span>
              </a>
            ))}
          </aside>
        )}
      </div>
    </main>
  );
}
