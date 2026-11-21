import type { Post } from "#site/content";
import SpotlightCard from "@components/reactbits/SpotlightCard";
import Link from "next/link";
import type { CSSProperties } from "react";
import { calculateReadingTime, cn, formatDate } from "@/lib/utils";
import { PostCover } from "./PostCover";
import { Tag } from "./Tag";

interface PostItemProps {
  post: Post;
  /** large two-column card for the newest post */
  featured?: boolean;
}

const SPOTLIGHT_LAYER = {
  position: "absolute",
  inset: 0,
  padding: 0,
  borderRadius: "inherit",
  "--spotlight-card-surface": "transparent",
  "--spotlight-card-border": "transparent",
  "--spotlight-card-shadow": "none",
} as CSSProperties;

export function PostItem({ post, featured = false }: PostItemProps) {
  const { slug, title, description, date, tags } = post;

  return (
    <article
      className={cn(
        "liquid-glass group flex h-full flex-col rounded-[28px] p-2 transition-transform duration-300 hover:[--glass-fill:rgb(255_255_255/0.08)] motion-safe:hover:-translate-y-1",
        featured && "md:grid md:grid-cols-[1.1fr_1fr] md:items-stretch",
      )}
    >
      {/* React Bits spotlight as a light layer under the content: tinted, reaches neighbouring
          cards (proximity), no surface/border of its own so the glass rim stays single. Fine pointers only. */}
      <SpotlightCard
        aria-hidden="true"
        className="pointer-events-none -z-10 hidden pointer-fine:block"
        style={SPOTLIGHT_LAYER}
        spotlightColor="#8f9dff"
        intensity={0.22}
        spotlightSize={340}
        softness={0.85}
        proximity={160}
        borderGlow={0.7}
        smoothing={0.25}
      />
      <PostCover
        slug={slug}
        tags={tags}
        className={cn(
          "aspect-[16/10] w-full rounded-[22px]",
          featured && "md:aspect-auto md:min-h-[340px]",
        )}
      />
      <div
        className={cn(
          "flex flex-1 flex-col px-3 pt-5 pb-3 sm:px-4",
          featured && "md:justify-center md:px-8 md:py-8 lg:px-10",
        )}
      >
        <p className="flex flex-wrap items-center gap-x-2 text-[13px] leading-5 text-white/60">
          <time dateTime={date}>{formatDate(date)}</time>
          <span aria-hidden="true">·</span>
          <span>{calculateReadingTime(post.body)} min read</span>
        </p>
        <h3
          className={cn(
            "mt-2 text-white",
            featured
              ? "font-display text-[34px] leading-[1.05] sm:text-[44px]"
              : "text-[20px] leading-[1.25] font-semibold tracking-[-0.02em]",
          )}
        >
          {/* the ::after stretches the link over the whole card; tag chips sit above it */}
          <Link
            href={"/" + slug}
            className="after:absolute after:inset-0 after:z-[1] after:rounded-[28px] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-white/70"
          >
            {title}
          </Link>
        </h3>
        {description ? (
          <p
            className={cn(
              "mt-3 text-[15px] leading-6 text-white/70",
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
