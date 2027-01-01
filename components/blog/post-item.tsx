import type { Post } from "#site/content";
import Link from "next/link";
import { calculateReadingTime, cn, formatDate } from "@/lib/utils";
import { PostCover } from "./PostCover";
import { Tag } from "./Tag";

interface PostItemProps {
  post: Post;
  /** large two-column card for the newest post */
  featured?: boolean;
}

export function PostItem({ post, featured = false }: PostItemProps) {
  const { slug, title, description, date, tags } = post;

  return (
    <article
      className={cn(
        "liquid-glass group flex h-full flex-col rounded-[28px] p-2 transition-transform duration-300 motion-safe:hover:-translate-y-1",
        featured && "md:grid md:grid-cols-[1.1fr_1fr] md:items-stretch",
      )}
    >
      {featured && (
        <PostCover
          slug={slug}
          tags={tags}
          className="aspect-[2/1] w-full rounded-[22px] md:aspect-auto md:min-h-[340px]"
        />
      )}
      <div
        className={cn(
          "flex flex-1 flex-col px-3 pt-5 pb-3 sm:px-4",
          featured && "md:justify-center md:px-8 md:py-8 lg:px-10",
        )}
      >
        <p className="text-ink/70 flex flex-wrap items-center gap-x-2 text-[13px] leading-5">
          <time dateTime={date}>{formatDate(date)}</time>
          <span aria-hidden="true">·</span>
          <span>{calculateReadingTime(post.body)} min read</span>
        </p>
        <h3
          className={cn(
            "text-ink group-hover:text-rust mt-2 text-pretty",
            featured
              ? "font-display text-[34px] leading-[1.11] sm:text-[42px]"
              : "text-[22px] leading-[1.26] font-semibold tracking-[-0.02em]",
          )}
        >
          {/* the ::after stretches the link over the whole card; tag chips sit above it */}
          <Link
            href={"/" + slug}
            className="focus-visible:after:outline-ink/70 after:absolute after:inset-0 after:z-[1] after:rounded-[28px] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2"
          >
            {title}
          </Link>
        </h3>
        {description ? (
          <p
            className={cn(
              "text-ink/80 mt-3 text-[16px] leading-[1.6]",
              featured ? "sm:text-[17px] sm:leading-7" : "line-clamp-3",
            )}
          >
            {description}
          </p>
        ) : null}
        {tags?.length ? (
          <ul
            className={cn(
              "relative z-[3] flex flex-wrap gap-1.5",
              featured ? "mt-7" : "mt-auto pt-5",
            )}
          >
            {tags.slice(0, 3).map((tag) => (
              <li key={tag}>
                <Tag tag={tag} />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
