import CaseStudySection, {
  eyebrow,
} from "@components/case-studies/CaseStudySection";
import ProjectCard from "@components/case-studies/ProjectCard";
import ScreensGallery, {
  type Screen,
} from "@components/case-studies/ScreensGallery";
import ContactBanner from "@/app/big-sur/ContactBanner";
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
      <div className="mx-auto max-w-[1120px]">
        <p className={eyebrow}>Selected work</p>
        <h1 className="font-display mt-5 max-w-[820px] text-[52px] leading-[0.95] text-ink sm:text-[76px] lg:text-[96px]">
          Recent case studies
        </h1>
        <p className="mt-6 max-w-[620px] text-[17px] leading-8 text-ink/70">
          How I helped a parish publish its own news, sped up a manufacturer’s
          website and built a booking app.
        </p>
      </div>
    </header>

    <section
      aria-labelledby="case-studies-title"
      className="relative isolate overflow-x-clip px-5 pb-16 sm:px-6 lg:pb-24"
    >
      <div className="mx-auto max-w-[1120px]">
        <h2 className="sr-only" id="case-studies-title">
          Projects
        </h2>
        <div className="grid gap-6">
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
      <p className="mt-4 text-[14px] leading-6 text-ink/70">
        Drag, swipe or use the arrow keys to browse.
      </p>
    </CaseStudySection>

    <ContactBanner />
  </main>
);

export default Page;
