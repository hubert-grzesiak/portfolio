import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

interface BlogHeroProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}

export function BlogHero({ eyebrow, title, intro, children }: BlogHeroProps) {
  return (
    <section className="relative isolate mx-auto max-w-[1120px] px-5 pt-32 pb-12 sm:px-6 sm:pt-36 lg:pb-16">
      <p className="text-ink/70 text-[12px] leading-none font-semibold tracking-[0.2em] uppercase">
        {eyebrow}
      </p>
      <h1 className="font-display text-ink mt-5 max-w-[880px] text-[60px] leading-[0.95] sm:text-[76px] lg:text-[96px]">
        {title}
      </h1>
      {intro ? (
        <p className="text-ink/85 mt-6 max-w-[480px] text-[18px] leading-[1.55] text-balance">
          {intro}
        </p>
      ) : null}
      {children ? (
        <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div>
      ) : null}
    </section>
  );
}

export function BackToBlog({ label = "Back to blog" }: { label?: string }) {
  return (
    <Link
      href="/blog"
      className="liquid-glass text-ink/80 hover:text-ink focus-visible:outline-ink/70 inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      {label}
    </Link>
  );
}
