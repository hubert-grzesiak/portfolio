import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DevilFruit, GlassOrb } from "@components/v3/shared/Decor";
import { DecryptOnLoad } from "@components/v3/shared/DecryptOnLoad";

// Replaces the root "index, follow" robots so the 404 carries only noindex.
export const metadata: Metadata = {
  robots: { index: false },
};

// Rendered in the root layout (no (home) navbar/backdrop), so it brings its own ambient light.
const NotFound = () => {
  return (
    <>
      {/* Outside <main>: main is isolated, so the orb at -z-10 still paints above this backdrop. */}
      <div aria-hidden="true" className="ambient-backdrop" />
      <main className="relative isolate grid min-h-svh place-items-center overflow-hidden px-5 py-16 text-white sm:px-6">
        <DevilFruit className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[300px] w-[300px] -translate-x-[115%] -translate-y-[85%] opacity-80 sm:h-[400px] sm:w-[400px]" />
        <GlassOrb
          hue="cyan"
          className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-48 w-48 translate-x-[30%] translate-y-[40%] sm:h-60 sm:w-60"
        />

        <div className="liquid-glass w-full max-w-[520px] rounded-[32px] px-6 py-12 text-center sm:px-12 sm:py-16">
          <p className="text-[12px] leading-none font-semibold tracking-[0.2em] text-white/60 uppercase">
            Error
          </p>
          <h1 className="mt-4 font-display text-[120px] leading-[0.85] text-white sm:text-[168px]">
            <DecryptOnLoad text="404" />
          </h1>
          <p className="mt-6 text-[22px] font-semibold tracking-[-0.02em] text-white">
            Page not found
          </p>
          <p className="mx-auto mt-3 max-w-[340px] text-[15px] leading-7 text-white/70">
            Room. Shambles. This page got swapped out: it has moved or no
            longer exists.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-semibold text-black transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back home
          </Link>
        </div>
      </main>
    </>
  );
};

export default NotFound;
