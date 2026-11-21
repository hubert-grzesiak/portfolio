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
import parafiaDesktop from "../../../../public/images/projects/parafia-desktop.png";
import parafiaInner from "../../../../public/images/projects/parafia-inner.png";
import parafiaMobile from "../../../../public/images/projects/parafia-mobile.png";
import {
  challenges,
  goals,
  problemStatement,
  processSteps,
  technologies,
} from "./data";

const title = "Parafia Latowice Case Study - Parish Website | Hubert Grzesiak";
const description =
  "Parafia Latowice case study: a parish website built pro bono with Next.js, Supabase and Cloudinary, with weekly announcements, mass times and an admin panel.";
const ogImage = "/images/projects/parafia-desktop.png";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/case-studies/parafia-latowice",
  },
  openGraph: {
    title,
    description,
    type: "article",
    url: "https://hubertgrzesiak.com/case-studies/parafia-latowice",
    images: [
      {
        url: ogImage,
        width: 1440,
        height: 764,
        alt: "Parafia Latowice home page",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
};

function Page() {
  return (
    <main>
      <ProjectHero
        title="Parafia Latowice"
        titleDescription="A Parish Website with a Self-Service CMS"
        liveUrl="https://www.parafialatowice.pl/"
        details={[
          { label: "My role", value: "Co-author, full-stack developer" },
          { label: "Co-author", value: "Szymon Grzesiak" },
          { label: "Engagement", value: "Pro bono" },
        ]}
      >
        <div className="relative pb-10 sm:pb-16">
          <BrowserFrame url="parafialatowice.pl" className="w-full lg:w-[88%]">
            <Image
              src={parafiaDesktop}
              alt="Parafia Latowice home page on desktop: the parish name over a photo of the church interior, with buttons for parish announcements and the mass schedule"
              sizes="(min-width: 1160px) 980px, (min-width: 1024px) 88vw, 100vw"
              className="h-auto w-full"
              preload
            />
          </BrowserFrame>
          {/* the phone overlaps the browser window, so its glass blurs the screenshot behind it */}
          <div className="liquid-glass absolute right-2 bottom-0 w-[27%] max-w-[240px] rounded-[30px] p-1.5 sm:right-6 sm:rounded-[40px] sm:p-2 lg:right-0">
            <Image
              src={parafiaMobile}
              alt="The same home page on a phone, with the navigation collapsed into a menu button and the buttons stacked"
              sizes="(min-width: 1024px) 230px, 27vw"
              className="h-auto w-full rounded-[24px] sm:rounded-[32px]"
            />
          </div>
        </div>
      </ProjectHero>

      <CaseStudySection label="Overview" title="About the project">
        <div className="max-w-[720px] space-y-6 text-[17px] leading-8 text-white/70">
          <p className="text-[20px] leading-8 text-white/90">
            Parafia Latowice is the official website of the Roman Catholic
            parish of Our Lady of Częstochowa in Latowice, a village in
            Wielkopolska, Poland. Szymon Grzesiak and I designed and built it
            pro bono, as a contribution to our local community.
          </p>
          <p>
            The site brings the parish&apos;s practical information together in
            one place. Each Sunday&apos;s announcements and mass intentions get
            their own page. There are also the mass and confession schedule, the
            requirements for each sacrament, downloadable documents, photo
            galleries and a contact form.
          </p>
          <p>
            It also covers the parish&apos;s longer story: a history of the
            village and church going back to 1401, biographies of priests from
            the parish, and pages for its Caritas team, hippotherapy centre and
            mission projects.
          </p>
          <p>
            Content is managed through a password-protected admin panel built on
            Supabase Auth, so new content can be published without touching
            code. Pages are statically prerendered and revalidated, and served
            from Vercel&apos;s edge network.
          </p>
        </div>
      </CaseStudySection>

      <ProjectProblemStatement
        description={problemStatement}
        image={parafiaInner}
        alt="The parish announcements page (Ogłoszenia parafialne), with the latest weekly announcement featured as a card"
      />

      <CaseStudySection label="Goals" title="What the site had to do">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {goals.map(({ icon: Icon, text }) => (
            <li className="liquid-glass rounded-[24px] p-6" key={text}>
              <span className="liquid-glass grid h-10 w-10 place-items-center rounded-full text-white">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-5 text-[15px] leading-7 text-white/75">{text}</p>
            </li>
          ))}
        </ul>
      </CaseStudySection>

      <ProjectProcess descriptions={processSteps} />
      <ProjectTechStack technologies={technologies} />
      <ProjectChallengesLearnings challenges={challenges} />
      <ProjectOtherCaseStudies currentSlug="parafia-latowice" />
      <CallToAction />
    </main>
  );
}

export default Page;
