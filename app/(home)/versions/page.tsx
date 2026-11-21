import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { GlassOrb } from "@components/v3/shared/Decor";

export const metadata: Metadata = {
  metadataBase: new URL("https://hubertgrzesiak.com/"),
  title: "Hubert Grzesiak - Portfolio Versions",
  description: "Browse archived versions of Hubert Grzesiak's portfolio.",
  robots: {
    index: false,
    follow: true,
  },
};

const versions = [
  {
    label: "Current",
    version: "v3",
    href: "/",
    title: "Cinematic portfolio",
    description:
      "The current dark, video-led version with a contact modal and updated services.",
  },
  {
    label: "Archive",
    version: "v2",
    href: "/v2",
    title: "Brutalist gradient version",
    description:
      "The previous experimental layout with brutalist cards and gradient backgrounds.",
  },
  {
    label: "Archive",
    version: "v1",
    href: "/v1",
    title: "Original portfolio",
    description:
      "The preserved version of the earlier homepage with the original section structure.",
  },
];

const VersionsPage = () => {
  return (
    <main className="relative isolate overflow-x-clip px-5 pt-32 pb-16 sm:px-6 sm:pt-40 lg:pb-24">
      {/* Decor stays off the text: one orb beside the heading, one behind the last card's empty corner. */}
      <GlassOrb
        hue="violet"
        className="pointer-events-none absolute top-[150px] right-[4%] -z-10 hidden h-64 w-64 xl:block"
      />

      <section className="mx-auto max-w-[1120px]">
        <p className="mb-5 text-[12px] leading-none font-semibold tracking-[0.2em] text-white/60 uppercase">
          Portfolio archive
        </p>
        <h1 className="max-w-[900px] font-display text-[52px] leading-[0.95] text-white sm:text-[76px] lg:text-[96px]">
          Previous versions, kept as a visible{" "}
          <em className="text-white/70">design history.</em>
        </h1>
        <p className="mt-6 max-w-[620px] text-[17px] leading-8 text-white/70">
          The current homepage is v3. Older directions stay available here for
          comparison and reference.
        </p>
      </section>

      <section
        className="relative isolate mx-auto mt-12 grid max-w-[1120px] gap-4 lg:mt-16 lg:grid-cols-3"
        aria-label="Versions"
      >
        <GlassOrb
          hue="amber"
          className="pointer-events-none absolute -right-16 -bottom-28 -z-10 h-48 w-48"
        />
        {versions.map((item) => (
          <Link
            className="group liquid-glass flex min-h-[280px] flex-col justify-between rounded-[28px] p-6 transition-transform duration-300 hover:-translate-y-1 hover:[--glass-fill:rgb(255_255_255/0.09)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8"
            href={item.href}
            key={item.version}
          >
            <div>
              <div className="mb-8 flex items-center justify-between gap-4">
                <span
                  className={
                    item.label === "Current"
                      ? "rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold tracking-[0.12em] text-black uppercase"
                      : "rounded-full bg-white/10 px-3 py-1.5 text-[12px] font-semibold tracking-[0.12em] text-white/80 uppercase shadow-[inset_0_1px_0_rgb(255_255_255/0.15)]"
                  }
                >
                  {item.label}
                </span>
                <span className="font-display text-[40px] leading-none text-white/70">
                  {item.version}
                </span>
              </div>
              <h2 className="text-[24px] leading-tight font-semibold tracking-[-0.02em] text-white">
                {item.title}
              </h2>
              <p className="mt-3 text-[15px] leading-7 text-white/70">
                {item.description}
              </p>
            </div>
            <span className="mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-white">
              Open version
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </Link>
        ))}
      </section>
    </main>
  );
};

export default VersionsPage;
