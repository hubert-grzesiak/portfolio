import CaseStudySection, {
  eyebrow,
} from "@components/case-studies/CaseStudySection";
import ProjectCard from "@components/case-studies/ProjectCard";
import ScreensGallery, {
  type Screen,
} from "@components/case-studies/ScreensGallery";
import Accent from "@components/v3/shared/Accent";
import CallToAction from "@components/v3/shared/CallToAction";
import { GlassOrb, OrbitRings } from "@components/v3/shared/Decor";
import { projects } from "@config/projects";
import type { Metadata } from "next";
import palletsDesktop from "../../../public/images/projects/pallets-new-desktop.png";
import palletsInner from "../../../public/images/projects/pallets-new-inner.png";
import parafiaDesktop from "../../../public/images/projects/parafia-desktop.png";
import parafiaInner from "../../../public/images/projects/parafia-inner.png";
import restly from "../../../public/images/projects/restly-bg-project.png";

export const metadata: Metadata = {
  title: "Frontend Case Studies & Projects | Hubert Grzesiak",
  description:
    "Explore in-depth case studies and web development projects by Hubert Grzesiak, demonstrating expertise in React, Next.js, database integration, and UI/UX engineering.",
  alternates: {
    canonical: "/case-studies",
  },
  openGraph: {
    title: "Frontend Case Studies & Projects | Hubert Grzesiak",
    description:
      "Explore in-depth case studies and web development projects by Hubert Grzesiak, demonstrating expertise in React, Next.js, database integration, and UI/UX engineering.",
    type: "website",
    url: "https://hubertgrzesiak.com/case-studies",
    images: "/opengraph-image.png",
  },
};

const screens: Screen[] = [
  {
    src: parafiaDesktop,
    title: "Parafia Latowice",
    alt: "The Parafia Latowice home page: the parish name over a photo of the church altar with a crucifix, with buttons for announcements and mass times",
  },
  {
    src: parafiaInner,
    title: "Parafia Latowice · announcements",
    alt: "The parish announcements page: the heading Ogłoszenia parafialne and a card with the latest weekly announcement next to an icon of the Virgin Mary",
  },
  {
    src: palletsDesktop,
    title: "Pallets Service",
    alt: "The Pallets Service home page: a dark green hero with the headline Palety drewniane dla przemysłu and a photo of pallets stacked in a warehouse",
  },
  {
    src: palletsInner,
    title: "Pallets Service · product page",
    alt: "The DHP half-pallet product page: a large heading, an image of the pallet and a row of specifications such as dimensions, load capacity and weight",
  },
  {
    src: restly,
    title: "Restly",
    alt: "Restly search results: a search bar with address and dates, a grid of stay listings with prices and a map with a selected listing",
  },
];

const Page = () => (
  <main>
    <header className="relative isolate overflow-x-clip px-5 pt-32 pb-12 sm:px-6 sm:pt-40 lg:pb-16">
      <OrbitRings className="pointer-events-none absolute top-16 -right-32 -z-10 h-[420px] w-[420px] opacity-70 sm:right-0 lg:hidden" />
      {/* Pre-rendered AeroShards frame. Keep the text side clear. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 -z-10 hidden h-[680px] w-3/5 bg-size-[100%_100%] motion-safe:animate-in motion-safe:fade-in motion-safe:duration-1000 lg:block lg:bg-[url('/images/case-shards.webp')]"
        style={{
          maskImage:
            "radial-gradient(ellipse 77% 50% at 70% 50%, #000 30%, transparent 100%), linear-gradient(transparent 80px, #000 200px), linear-gradient(to right, transparent, #000 15%)",
          maskComposite: "intersect",
        }}
      />
      <div className="mx-auto max-w-[1120px]">
        <p className={eyebrow}>Selected work</p>
        <h1 className="mt-5 max-w-[820px] font-display text-[52px] leading-[0.95] text-white sm:text-[76px] lg:text-[96px]">
          Recent <Accent>case studies</Accent>
        </h1>
        <p className="mt-6 max-w-[620px] text-[17px] leading-8 text-white/70">
          Dive into my recent success stories and discover how I&apos;ve helped
          clients overcome challenges, innovate, and achieve their goals
        </p>
      </div>
    </header>

    <section
      aria-labelledby="case-studies-title"
      className="relative isolate overflow-x-clip px-5 pb-16 sm:px-6 lg:pb-24"
    >
      {/* behind the screenshot side of the first card (desktop only), never behind body text */}
      <GlassOrb
        hue="blue"
        className="pointer-events-none absolute top-80 right-[2%] -z-10 hidden h-80 w-80 lg:block"
      />
      <div className="mx-auto max-w-[1120px]">
        <h2
          className="max-w-[760px] text-[28px] leading-[1.1] font-semibold tracking-[-0.03em] text-white sm:text-[34px]"
          id="case-studies-title"
        >
          Engineering Practical, High-Performance Web Applications
        </h2>
        <p className="mt-4 max-w-[760px] text-[17px] leading-8 text-white/70">
          Each case study showcases real-world architectural decisions, from
          choosing optimal rendering strategies (Static Generation, Server-side
          Rendering, or Client components) to implementing secure
          authentication, database modeling, payment gateways, and fluid
          micro-animations. Explore the detailed breakdowns below to understand
          how challenges were tackled and delivered.
        </p>
        <div className="mt-10 grid gap-6 lg:mt-12">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>

    <CaseStudySection
      className="pt-0 lg:pt-0"
      label="Gallery"
      title="Screens from recent work"
    >
      <ScreensGallery screens={screens} />
      <p className="mt-4 text-[14px] leading-6 text-white/60">
        Drag, swipe or use the arrow keys to browse.
      </p>
    </CaseStudySection>

    <CallToAction />
  </main>
);

export default Page;
