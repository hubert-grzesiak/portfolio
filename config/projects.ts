import type { StaticImageData } from "next/image";
import parafiaDesktop from "../public/images/projects/parafia-desktop.png";
import parafiaMobile from "../public/images/projects/parafia-mobile.png";
import palletsDesktop from "../public/images/projects/pallets-new-desktop.png";
import palletsMobile from "../public/images/projects/pallets-new-mobile.png";
import restlyDesktop from "../public/images/projects/restly.png";
import restlyMobile from "../public/images/projects/restly-mobile.png";

// Case studies shown on the homepage, /case-studies and in "other case studies" links.
export type Project = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  tech: string[];
  image: StaticImageData;
  mobileImage: StaticImageData;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "parafia-latowice",
    name: "Parafia Latowice",
    tagline: "A parish website with its own publishing panel.",
    summary:
      "The official website of the parish in Latowice, built pro bono with Szymon Grzesiak: weekly announcements, mass times, galleries and an admin panel for publishing.",
    tech: ["Next.js", "Tailwind CSS", "Supabase", "Cloudinary"],
    image: parafiaDesktop,
    mobileImage: parafiaMobile,
    liveUrl: "https://www.parafialatowice.pl/",
  },
  {
    slug: "pallets-service",
    name: "Pallets Service",
    tagline: "A trilingual website for a Polish wooden-pallet manufacturer.",
    summary:
      "A rebuild of a 2016 company website: product pages with technical specs, a structured quote form, a logistics blog and Polish, English and German versions, at about an eighth of the old page weight.",
    tech: ["Astro", "React", "Tailwind CSS", "Vercel"],
    image: palletsDesktop,
    mobileImage: palletsMobile,
    // shortcut: preview URL until the client moves pallets-service.pl to the new site
    liveUrl: "https://pallets-service.vercel.app/",
  },
  {
    slug: "restly",
    name: "Restly",
    tagline: "A stay booking app with maps, listings, and secure payments.",
    summary:
      "A vacation rental platform connecting hosts and guests, with map search, booking calendars, messaging and Stripe payments.",
    tech: ["Next.js", "Tailwind CSS", "Prisma", "MongoDB"],
    image: restlyDesktop,
    mobileImage: restlyMobile,
  },
];
