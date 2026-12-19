import { GlassOrb, OrbitRings } from "@components/v3/shared/Decor";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

interface BlogHeroProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  /** Show the crystal ball on wide blog headers. */
  crystalBall?: boolean;
}

// Shared hero for /blog, /tags and /tags/[tag]. Transparent: the ambient backdrop shows through.
export function BlogHero({
  eyebrow,
  title,
  intro,
  children,
  crystalBall = false,
}: BlogHeroProps) {
  return (
    <section className="relative isolate mx-auto max-w-[1120px] px-5 pt-32 pb-12 sm:px-6 sm:pt-40 lg:pb-16">
      <OrbitRings className="pointer-events-none absolute top-10 -right-24 -z-10 hidden h-[460px] w-[460px] opacity-80 md:block" />
      <GlassOrb
        hue="violet"
        className={`pointer-events-none absolute top-14 right-4 -z-10 h-20 w-20 sm:top-40 sm:right-[14%] sm:h-40 sm:w-40 ${crystalBall ? "lg:hidden" : ""}`}
      />
      {/* A frame of React Bits' CrystalizedBall keeps shader compilation out of navigation. */}
      {crystalBall && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[90px] -right-[46px] -z-10 hidden size-[360px] bg-contain motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-90 motion-safe:duration-700 lg:block lg:bg-[url('/images/blog-orb.webp')] xl:top-[50px] xl:-right-[86px] xl:size-[440px]"
        />
      )}
      <p className="text-[12px] leading-none font-semibold tracking-[0.2em] text-white/60 uppercase">
        {eyebrow}
      </p>
      <h1 className="font-display mt-5 max-w-[880px] text-[52px] leading-[0.95] text-white sm:text-[76px] lg:text-[96px]">
        {title}
      </h1>
      {intro ? (
        <p className="mt-6 max-w-[580px] text-[17px] leading-8 text-white/70">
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
      className="liquid-glass inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-medium text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      {label}
    </Link>
  );
}
