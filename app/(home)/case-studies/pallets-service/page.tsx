import BeforeAfter from "@components/case-studies/BeforeAfter";
import BrowserFrame from "@components/case-studies/BrowserFrame";
import CaseStudySection, {
  eyebrow,
} from "@components/case-studies/CaseStudySection";
import ProjectChallengesLearnings from "@components/case-studies/sections/ProjectChallengesLearnings";
import ProjectHero from "@components/case-studies/sections/ProjectHero";
import ProjectOtherCaseStudies from "@components/case-studies/sections/ProjectOtherCaseStudies";
import ProjectProblemStatement from "@components/case-studies/sections/ProjectProblemStatement";
import ProjectProcess from "@components/case-studies/sections/ProjectProcess";
import ProjectTechStack from "@components/case-studies/sections/ProjectTechStack";
import StatCount from "@components/case-studies/StatCount";
import CallToAction from "@components/v3/shared/CallToAction";
import { ArrowUpRight, FlaskConical, Layers } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import newDesktop from "../../../../public/images/projects/pallets-new-desktop.png";
import newInner from "../../../../public/images/projects/pallets-new-inner.png";
import newMobile from "../../../../public/images/projects/pallets-new-mobile.png";
import oldDesktop from "../../../../public/images/projects/pallets-old-desktop.png";
import oldMobile from "../../../../public/images/projects/pallets-old-mobile.png";
import {
  challenges,
  goals,
  labResults,
  learnings,
  problemStatement,
  processSteps,
  siteResults,
  technologies,
} from "./data";

const title =
  "Pallets Service Case Study - Pallet Manufacturer Website | Hubert Grzesiak";
const description =
  "Pallets Service case study: a 2016 pallet manufacturer's website rebuilt with Astro and React islands, with a quote form, product specs and PL/EN/DE pages.";
const ogImage = "/images/projects/pallets-new-desktop.png";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/case-studies/pallets-service",
  },
  openGraph: {
    title,
    description,
    type: "article",
    url: "https://hubertgrzesiak.com/case-studies/pallets-service",
    images: [
      {
        url: ogImage,
        width: 1440,
        height: 796,
        alt: "The new Pallets Service home page",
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

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70";

// value is the text crawlers, screen readers and reduced motion get; count only drives the visual count-up
const stats = [
  {
    value: "−86%",
    count: { to: 86, prefix: "−", suffix: "%" },
    label: "Homepage transfer on desktop",
    detail: "3022 KB → 419 KB (−88% on mobile)",
  },
  {
    value: "2.7×",
    count: { from: 1, to: 2.7, suffix: "×" },
    label: "Faster LCP, throttled mobile",
    detail: "about 3.9 s → about 1.4 s",
  },
  {
    value: "0",
    count: { from: 5, to: 0 },
    label: "Console errors and third-party hosts",
    detail: "down from 5 and 5",
  },
];

const resultGroups = [
  { name: "Performance and health (lab)", rows: labResults },
  { name: "Site and SEO (observed)", rows: siteResults },
];

function Page() {
  return (
    <main>
      <ProjectHero
        title="Pallets Service"
        titleDescription="Rebuilding a Pallet Manufacturer's Website"
        details={[
          { label: "Client", value: "PALLETS SERVICE, Doruchów (PL)" },
          { label: "Type", value: "Redesign and rebuild" },
          { label: "Languages", value: "PL · EN · DE" },
        ]}
      >
        <div className="-mt-4 flex flex-wrap gap-3 lg:-mt-10">
          <a
            className={`inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-semibold text-black transition-colors hover:bg-white/90 ${focusRing}`}
            href="https://pallets-service.vercel.app/"
            rel="noreferrer"
            target="_blank"
          >
            Visit the new site
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            className={`liquid-glass-strong inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-semibold text-white ${focusRing}`}
            // shortcut: pallets-service.pl will serve the new site after the domain move, switch to an archive link then
            href="https://pallets-service.pl/"
            rel="noreferrer"
            target="_blank"
          >
            See the old site
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <div className="mt-10 lg:mt-12">
          <BeforeAfter
            beforeLabel="2016 site"
            afterLabel="After"
            preload
            desktop={{
              before: {
                src: oldDesktop,
                alt: "The 2016 PALLETS SERVICE home page on desktop: a red navigation bar, flag icons for the languages and a video of a pallet being assembled, shown inside a computer mockup",
              },
              after: {
                src: newDesktop,
                alt: "The new home page on desktop: a dark green hero with the headline Palety drewniane dla przemysłu, a quote request button and a photo of pallets stacked in a warehouse",
              },
            }}
            mobile={{
              before: {
                src: oldMobile,
                alt: "The 2016 home page on a phone: the logo, flag icons, a menu button and the pallet animation above red and black text tiles",
              },
              after: {
                src: newMobile,
                alt: "The new home page on a phone: a menu button, the headline, full-width buttons to request a quote and see the products, and cards with the pallet formats",
              },
            }}
          />
        </div>
      </ProjectHero>

      <CaseStudySection label="Overview" title="About the project">
        <div className="max-w-[720px] space-y-6 text-[17px] leading-8 text-white/70">
          <p className="text-[20px] leading-8 text-white/90">
            PALLETS SERVICE is a Polish producer and supplier of wooden pallets
            from Przytocznica in Wielkopolska. It sells DHP/Düsseldorfer
            half-pallets, EURO/EPAL pallets, one-way export pallets and DHP
            components, mainly to customers in the EU.
          </p>
          <p>
            The company&apos;s previous website dated from 2016. It listed the
            products, but it had no inquiry form and no usable search metadata,
            and its mobile menu did not work. I rebuilt it as a fast, trilingual
            site built around one action: requesting a quote.
          </p>
          <p>
            The new site has a home page with the full offer and an FAQ, a
            dedicated page for each product family with technical
            specifications, a contact page with a structured quote form, and a
            blog with practical articles on pallet formats, export rules (ISPM
            15/IPPC) and transport. Everything is available in Polish, English
            and German, with localized URLs.
          </p>
          <p>
            It is built with Astro and ships as static HTML. Three interactive
            parts (the product carousel, the quote form and the FAQ) are React
            islands that load only when they scroll into view.
          </p>
        </div>
        <figure className="mt-12 lg:mt-16 lg:ml-auto lg:w-[86%]">
          <BrowserFrame url="pallets-service.vercel.app/palety-dhp-dusseldorfer">
            <Image
              src={newInner}
              alt="The new DHP half-pallet product page: a large heading, an image of the pallet with a technical figure caption, and a row of specifications such as dimensions, load capacity and weight"
              sizes="(min-width: 1160px) 950px, (min-width: 1024px) 86vw, 100vw"
              className="h-auto w-full"
            />
          </BrowserFrame>
          <figcaption className="mt-4 text-[14px] leading-6 text-white/60">
            The DHP product page on the new site, with a quote button and a row
            of specifications.
          </figcaption>
        </figure>
      </CaseStudySection>

      <ProjectProblemStatement
        description={problemStatement}
        image={oldDesktop}
        alt="The previous PALLETS SERVICE home page: a red navigation bar and a video of a pallet being assembled, shown inside a computer mockup"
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

      <CaseStudySection label="Results" title="What improved">
        <p className="liquid-glass inline-flex rounded-[20px] px-4 py-2 text-[13px] leading-5 font-medium text-white/80">
          Lab measurements, 21 Nov 2026 · cold cache · same harness for both
          sites · not Lighthouse, not field data
        </p>

        <ul className="mt-6 grid gap-4 sm:grid-cols-3 lg:gap-5">
          {stats.map(({ value, count, label, detail }) => (
            <li className="liquid-glass rounded-[24px] p-6" key={label}>
              <p className="font-display text-[56px] leading-none text-white">
                <StatCount value={value} {...count} />
              </p>
              <p className="mt-4 text-[15px] font-semibold text-white">
                {label}
              </p>
              <p className="mt-1 text-[14px] leading-6 text-white/70">
                {detail}
              </p>
            </li>
          ))}
        </ul>

        <div className="liquid-glass mt-5 rounded-[28px] px-5 pb-3 sm:px-8 sm:pb-5">
          <table className="w-full text-left text-[14px] leading-6 sm:text-[15px]">
            <caption className="sr-only">
              The old pallets-service.pl home page compared with the new site
            </caption>
            <thead>
              <tr>
                <th className={`${eyebrow} w-[40%] py-6 pr-3`} scope="col">
                  Measure
                </th>
                <th className={`${eyebrow} py-6 pr-3`} scope="col">
                  Before
                </th>
                <th className={`${eyebrow} py-6`} scope="col">
                  After
                </th>
              </tr>
            </thead>
            {resultGroups.map(({ name, rows }) => (
              <tbody key={name}>
                <tr className="border-t border-white/15">
                  <th
                    className="pt-6 pb-2 text-[13px] font-semibold text-white"
                    colSpan={3}
                    scope="rowgroup"
                  >
                    {name}
                  </th>
                </tr>
                {rows.map(({ measure, before, after }) => (
                  <tr className="border-t border-white/10" key={measure}>
                    <th
                      className="py-3.5 pr-3 align-top font-normal text-white/70"
                      scope="row"
                    >
                      {measure}
                    </th>
                    <td className="py-3.5 pr-3 align-top text-white/70">
                      {before}
                    </td>
                    <td className="py-3.5 align-top font-semibold text-emerald-300">
                      {after}
                    </td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="liquid-glass rounded-[28px] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="liquid-glass grid h-10 w-10 place-items-center rounded-full text-white">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-white">
                Static HTML, three islands
              </h3>
            </div>
            <p className="mt-5 text-[15px] leading-7 text-white/70">
              Astro renders every page to static HTML. Only three parts are
              interactive: the product carousel, the quote form and the FAQ.
              Each is a React island hydrated when it scrolls into view, so the
              first load transfers about 71 KB of JavaScript. The mobile menu is
              a native details/summary element and needs none. Fonts are
              self-hosted and the map loads lazily, so every request on load
              goes to the site&apos;s own origin.
            </p>
          </div>
          <div className="liquid-glass rounded-[28px] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="liquid-glass grid h-10 w-10 place-items-center rounded-full text-white">
                <FlaskConical className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-white">
                How this was measured
              </h3>
            </div>
            <p className="mt-5 text-[15px] leading-7 text-white/70">
              Lab measurements taken on 21 Nov 2026 with headless Chrome driven
              over the DevTools protocol: a fresh profile for every run (cold
              cache), the same harness and settings for both sites, two runs per
              profile. Desktop 1440×900; mobile 390×844; the throttled mobile
              profile adds 150 ms latency, about 1.44 Mb/s download and a 4× CPU
              slowdown. These are not Lighthouse scores and not field data. The
              old homepage&apos;s Google Maps iframe is not counted, so its
              totals are lower bounds. The new site was measured on its
              vercel.app preview (CDN edge cache), the old one on its own host.
            </p>
          </div>
        </div>
      </CaseStudySection>

      <ProjectChallengesLearnings challenges={challenges} learnings={learnings} />
      <ProjectOtherCaseStudies currentSlug="pallets-service" />
      <CallToAction />
    </main>
  );
}

export default Page;
