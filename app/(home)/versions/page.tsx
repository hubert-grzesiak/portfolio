import type { Metadata } from "next";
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
    version: "v4",
    href: "/",
    title: "San Francisco",
    description:
      "Golden Gate at sunset, drifting fog and illustrated postcards from the American West.",
    image: "/images/versions/v4.jpg",
    foil: "#ffce95",
  },
  {
    label: "Archive",
    version: "v3",
    href: "/v3",
    title: "Cinematic portfolio",
    description:
      "A full-screen film, floating glass panels and an animated introduction.",
    image: "/images/versions/v3.jpg",
    foil: "#a9bcff",
  },
  {
    label: "Archive",
    version: "v2",
    href: "/v2",
    title: "Brutalist gradients",
    description:
      "Bold cards, bright gradients and an experiment with brutalist design.",
    image: "/images/versions/v2.jpg",
    foil: "#c8b4ff",
  },
  {
    label: "Archive",
    version: "v1",
    href: "/v1",
    title: "Original portfolio",
    description:
      "The first homepage, with my early projects and the original layout.",
    image: "/images/versions/v1.jpg",
    foil: "#9fe6ff",
  },
] as const;

const VersionsPage = () => {
  return (
    <main className="relative isolate overflow-x-clip px-5 pt-32 pb-16 sm:px-6 sm:pt-40 lg:pb-24">
      <section className="mx-auto max-w-[1120px]">
        <p className="mb-5 text-[12px] leading-none font-semibold tracking-[0.2em] text-ink/70 uppercase">
          Design archive
        </p>
        <h1 className="font-display max-w-[900px] text-[52px] leading-[0.95] text-ink sm:text-[76px] lg:text-[96px]">
          Portfolio versions
        </h1>
        <p className="mt-6 max-w-[620px] text-[17px] leading-8 text-ink/70">
          Explore all four designs, from my first homepage to San Francisco.
        </p>
      </section>

      <section
        className="mx-auto mt-12 grid max-w-[1120px] gap-x-4 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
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
