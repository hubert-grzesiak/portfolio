import BrowserFrame from "@components/case-studies/BrowserFrame";
import CaseStudySection from "@components/case-studies/CaseStudySection";
import ProjectChallengesLearnings from "@components/case-studies/sections/ProjectChallengesLearnings";
import ProjectHero from "@components/case-studies/sections/ProjectHero";
import ProjectOtherCaseStudies from "@components/case-studies/sections/ProjectOtherCaseStudies";
import ProjectProblemStatement from "@components/case-studies/sections/ProjectProblemStatement";
import ProjectProcess from "@components/case-studies/sections/ProjectProcess";
import ProjectTechStack from "@components/case-studies/sections/ProjectTechStack";
import CallToAction from "@components/v3/shared/CallToAction";
import type { Metadata } from "next";
import Image from "next/image";
import restlyDesktop from "../../../../public/images/projects/restly-bg-project.png";
import restlyMobile from "../../../../public/images/projects/restly-mobile.png";
import restlyProblem from "../../../../public/images/projects/restly-problem.png";
import { challenges, learnings, technologies } from "./data";

export const metadata: Metadata = {
  title: "Restly Case Study - Vacation Rental Platform | Hubert Grzesiak",
  description:
    "Explore the Restly case study: an end-to-end booking and vacation rental platform built with React, Next.js, Prisma, Tailwind CSS, Stripe, and Mapbox.",
  alternates: {
    canonical: "/case-studies/restly",
  },
  openGraph: {
    title: "Restly Case Study - Vacation Rental Platform | Hubert Grzesiak",
    description:
      "Explore the Restly case study: an end-to-end booking and vacation rental platform built with React, Next.js, Prisma, Tailwind CSS, Stripe, and Mapbox.",
    type: "article",
    url: "https://hubertgrzesiak.com/case-studies/restly",
    images: [
      {
        url: "/images/projects/restly.png",
        width: 1200,
        height: 630,
        alt: "Restly Case Study",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Restly Case Study - Vacation Rental Platform | Hubert Grzesiak",
    description:
      "Explore the Restly case study: an end-to-end booking and vacation rental platform built with React, Next.js, Prisma, Tailwind CSS, Stripe, and Mapbox.",
    images: ["/images/projects/restly.png"],
  },
};

const problemStatement =
  "While traveling is a dream for many, it remains out of reach for some. Is this really the case, though? There is a widespread belief that traveling requires substantial financial outlay, often exceeding what people can afford, largely because of the high costs associated with planning, especially accommodation. Hotels in popular tourist centers tend to have inflated prices, leaving visitors with less money to enjoy local experiences and attractions. A potential solution to this challenge could be the development of an app where property owners, either as businesses or independent individuals, can rent out their extra space. This approach would allow people with unused space in their homes to offer affordable lodging. Such a service could eliminate the need for expensive hotel stays, thus lowering the overall costs of travel. Consequently, more people could afford to travel, experiencing new cultures, stunning scenery, and indulging in local cuisine.";

function Page() {
  return (
    <main>
      <ProjectHero
        title="Restly"
        titleDescription="A Stay Booking App"
        details={[
          { label: "My role", value: "Software Engineer" },
          { label: "Start date", value: "24/05/2024" },
          { label: "End date", value: "02/08/2024" },
        ]}
      >
        <div className="relative mx-auto max-w-[900px] pb-10 sm:pb-14">
          <BrowserFrame className="w-full sm:w-[86%]">
            <Image
              src={restlyDesktop}
              alt="Restly search results: listing cards with photos and prices next to an interactive map"
              sizes="(min-width: 960px) 760px, (min-width: 640px) 86vw, 100vw"
              className="h-auto w-full"
              preload
            />
          </BrowserFrame>
          <Image
            src={restlyMobile}
            alt="Restly search results on a phone"
            sizes="(min-width: 960px) 200px, 28vw"
            className="absolute right-0 bottom-0 h-auto w-[28%] max-w-[200px] drop-shadow-[0_30px_50px_rgb(0_0_0/0.6)]"
          />
        </div>
      </ProjectHero>

      <CaseStudySection label="Overview" title="About the project">
        <div className="max-w-[720px] space-y-6 text-[17px] leading-8 text-white/70">
          <p className="text-[20px] leading-8 text-white/90">
            The Restly platform is built around the goal of providing travelers
            with exceptional, budget-friendly accommodation options across the
            globe. It connects hosts and guests, offering more than just a place
            to stay—it&apos;s about creating memorable travel experiences.
            Whether travelers are looking for urban apartments or remote cabins
            in the mountains, Restly offers something to suit every journey.
          </p>
          <p>
            Through the app, both registered members and guests can explore a
            global selection of available accommodations. The homepage displays
            properties ready for rent, and users can refine their search through
            filters and an interactive map highlighting the listings. If a user
            finds a property of interest but isn&apos;t ready to book, they can
            &quot;like&quot; it to save for future consideration.
          </p>
          <p>
            Property owners can showcase their vacation homes using a dedicated
            listing tool. They must include a title, photos, and a description
            of the amenities. Each listing provides a detailed overview with
            images to help guests visualize the property. An integral part of
            the listing is a booking calendar with customizable pricing,
            allowing guests to book stays for up to two weeks. Payments are
            processed securely through an external provider (Stripe), ensuring
            seamless transactions.
          </p>
          <p>
            Hosts communicate with guests through a text-based messaging system,
            ensuring that all necessary details are provided. After their stay,
            guests are encouraged to leave reviews and ratings. If a review
            contains problematic content, it can be flagged, prompting an
            administrator to assess whether it violates the platform&apos;s
            guidelines.
          </p>
        </div>
      </CaseStudySection>

      <ProjectProblemStatement
        description={problemStatement}
        image={restlyProblem}
        alt="Illustration of an expensive hotel lobby, with worried travellers looking at their bills"
      />
      <ProjectProcess />
      <ProjectTechStack technologies={technologies} />
      <ProjectChallengesLearnings
        challenges={challenges}
        learnings={learnings}
      />
      <ProjectOtherCaseStudies currentSlug="restly" />
      <CallToAction />
    </main>
  );
}

export default Page;
