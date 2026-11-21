import GetInTouch from "@components/shared/sections/GetInTouch";
import Hero from "@components/case-studies/sections/Hero";
import ProjectsGrid from "@components/case-studies/sections/ProjectsGrid";
import Typography from "@components/shared/Typography";
import type { Metadata } from "next";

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

const Page = () => {
  return (
    <main className="w-full">
      <Hero />
      <section className="w-full bg-white-800 px-6 py-8 dark:bg-black-300 md:py-12">
        <div className="mx-auto max-w-[880px] space-y-4">
          <Typography
            as="h2"
            className="text-[24px] font-semibold text-black-200 dark:text-white-900 md:text-[30px]"
          >
            Engineering Practical, High-Performance Web Applications
          </Typography>
          <Typography
            variant="p-regular"
            className="text-white-500 dark:text-white-800 leading-relaxed"
          >
            Each case study showcases real-world architectural decisions, from choosing
            optimal rendering strategies (Static Generation, Server-side Rendering, or Client components)
            to implementing secure authentication, database modeling, payment gateways, and fluid micro-animations.
            Explore the detailed breakdowns below to understand how challenges were tackled and delivered.
          </Typography>
        </div>
      </section>
      <ProjectsGrid />
      <GetInTouch />
    </main>
  );
};

export default Page;
