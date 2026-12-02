import type { Metadata } from "next";
import Accent from "@components/v3/shared/Accent";
import { GlassOrb } from "@components/v3/shared/Decor";
import VersionCard from "@components/v3/versions/VersionCard";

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
    image: "/images/versions/v3.jpg",
    preset: "stars",
    foil: "#a9bcff",
  },
  {
    label: "Archive",
    version: "v2",
    href: "/v2",
    title: "Brutalist gradient version",
    description:
      "The previous experimental layout with brutalist cards and gradient backgrounds.",
    image: "/images/versions/v2.jpg",
    preset: "bursts",
    foil: "#c8b4ff",
  },
  {
    label: "Archive",
    version: "v1",
    href: "/v1",
    title: "Original portfolio",
    description:
      "The preserved version of the earlier homepage with the original section structure.",
    image: "/images/versions/v1.jpg",
    preset: "rainbow",
    foil: "#9fe6ff",
  },
] as const;

const VersionsPage = () => {
  return (
    <main className="relative isolate overflow-x-clip px-5 pt-32 pb-16 sm:px-6 sm:pt-40 lg:pb-24">
      {/* Decor stays off the text: one orb beside the heading. */}
      <GlassOrb
        hue="violet"
        className="pointer-events-none absolute top-[150px] right-[4%] -z-10 hidden h-64 w-64 xl:block"
      />

      <section className="mx-auto max-w-[1120px]">
        <p className="mb-5 text-[12px] leading-none font-semibold tracking-[0.2em] text-white/60 uppercase">
          Portfolio archive
        </p>
        <h1 className="max-w-[900px] font-display text-[52px] leading-[0.95] text-white sm:text-[76px] lg:text-[96px]">
          {/* one text node incl. the space: a separate " " node before an inline-flex drops it from the accessible name */}
          {"Previous versions, kept as a visible "}
          <Accent>design history.</Accent>
        </h1>
        <p className="mt-6 max-w-[620px] text-[17px] leading-8 text-white/70">
          The current homepage is v3. Older directions stay available here for
          comparison and reference.
        </p>
      </section>

      <section
        className="mx-auto mt-12 grid max-w-[1120px] gap-x-4 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3"
        aria-label="Versions"
      >
        {versions.map((item) => (
          <VersionCard key={item.version} {...item} />
        ))}
      </section>
    </main>
  );
};

export default VersionsPage;
