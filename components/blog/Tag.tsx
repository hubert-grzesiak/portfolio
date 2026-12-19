import Link from "next/link";
import { slug } from "github-slugger";
import { cn, sortTagsByCount } from "@/lib/utils";

interface TagProps {
  tag: string;
  current?: boolean;
  count?: number;
  href?: string;
}

export function Tag({ tag, current, count, href }: TagProps) {
  return (
    <Link
      href={href ?? `/tags/${slug(tag)}`}
      prefetch={false}
      aria-current={current ? "page" : undefined}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] leading-4 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70",
        current
          ? "bg-white text-black hover:bg-white/90"
          : "liquid-glass text-white/80 hover:text-white hover:[--glass-fill:rgb(255_255_255/0.11)]",
      )}
    >
      {tag}
      {count ? (
        <span className={current ? "text-black/60" : "text-white/80"}>
          {count}
        </span>
      ) : null}
    </Link>
  );
}

interface TagCloudProps {
  tags: Record<string, number>;
  /** slug of the selected tag; with `total` set and no `current`, "All" is selected */
  current?: string;
  /** renders an "All" chip linking to /blog */
  total?: number;
}

export function TagCloud({ tags, current, total }: TagCloudProps) {
  return (
    <ul className="flex flex-wrap gap-2">
      {total !== undefined ? (
        <li>
          <Tag tag="All" href="/blog" count={total} current={!current} />
        </li>
      ) : null}
      {sortTagsByCount(tags).map((tag) => (
        <li key={tag}>
          <Tag tag={tag} count={tags[tag]} current={slug(tag) === current} />
        </li>
      ))}
    </ul>
  );
}
