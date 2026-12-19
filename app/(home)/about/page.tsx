import React from "react";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Code2, Database, Gauge, Wrench } from "lucide-react";
import GithubContributionCalendar from "@components/github/GithubContributionCalendar";
import Accent from "@components/v3/shared/Accent";
import { GlassOrb, OrbitRings } from "@components/v3/shared/Decor";
import Reveal from "@components/v3/home/Reveal";
import AboutBadge from "@components/v3/about/AboutBadge";
import MagicBento from "@components/reactbits/MagicBento";

export const metadata: Metadata = {
  title: "About Hubert Grzesiak - Frontend Developer & Web Optimization",
  description:
    "Learn about Hubert Grzesiak's background as a Frontend Developer, core engineering principles, performance focus, and approach to building modern React and Next.js applications.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Hubert Grzesiak - Frontend Developer & Web Optimization",
    description:
      "Learn about Hubert Grzesiak's background as a Frontend Developer, core engineering principles, performance focus, and approach to building modern React and Next.js applications.",
    url: "https://hubertgrzesiak.com/about",
    type: "profile",
    images: "/opengraph-image.png",
  },
};

// Reading column inside glass: white headings, 70% body, quiet markers, underlined links.
const prose =
  "prose prose-invert max-w-none prose-headings:font-semibold prose-headings:tracking-[-0.03em] prose-headings:text-white prose-h2:mt-0 prose-h2:mb-5 prose-h2:text-[28px] prose-h2:leading-[1.1] sm:prose-h2:text-[34px] prose-p:text-white/70 prose-li:text-white/70 prose-li:marker:text-white/40 prose-strong:font-semibold prose-strong:text-white prose-a:text-white prose-a:decoration-white/30 prose-a:underline-offset-4 hover:prose-a:decoration-white";

const sectionTitle =
  "text-[34px] leading-[1.05] font-semibold tracking-[-0.03em] text-white sm:text-[48px]";

const competencies = [
  {
    title: "Frontend & Styling",
    icon: Code2,
    text: "React 19, Next.js (App Router, Server Actions), TypeScript, Tailwind CSS, Radix UI primitives, Framer Motion.",
  },
  {
    title: "Web Performance & SEO",
    icon: Gauge,
    text: "Core Web Vitals remediation, Lighthouse audits, Schema.org JSON-LD, semantic markup, sitemap generation, OpenGraph optimization.",
  },
  {
    title: "Backend & Data",
    icon: Database,
    text: "PostgreSQL, Prisma ORM, MongoDB, RESTful APIs, Stripe payments, NextAuth, Resend email automation.",
  },
  {
    title: "Developer Tooling & Testing",
    icon: Wrench,
    text: "Git, Bun, Vitest, Chrome DevTools profiling, Claude Code terminal workflows, OpenAPI 3.1 specifications.",
  },
];

// MagicBento keeps its edge light + click wave; its own surface/rim give way to liquid glass inside each card.
const bentoGlass = {
  "--mb-surface": "transparent",
  "--mb-edge": "transparent",
  "--mb-highlight": "transparent",
  // the glass's outer depth shadow, moved to the card (its overflow:hidden would clip it)
  "--mb-shadow":
    "0 1px 2px rgb(0 0 0 / 0.35), 0 18px 48px -18px rgb(0 0 0 / 0.7)",
  "--mb-pad": "0px",
  "--mb-glow-alpha": 1,
  "--mb-spot-alpha": 0.16,
  gridAutoRows: "auto",
} as CSSProperties;

export default function AboutPage() {
  return (
    <main className="overflow-x-clip pb-16 lg:pb-24">
      <header className="relative isolate px-5 pt-32 pb-12 sm:px-6 sm:pt-40 lg:pb-16">
        <OrbitRings className="pointer-events-none absolute top-16 -right-32 -z-10 h-[420px] w-[420px] opacity-70 sm:right-0 lg:h-[520px] lg:w-[520px]" />
        <div className="mx-auto grid max-w-[1120px] gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div>
            <p className="mb-5 text-[12px] leading-none font-semibold tracking-[0.2em] text-white/60 uppercase">
              About
            </p>
            <h1 className="max-w-[820px] font-display text-[52px] leading-[0.95] text-white sm:text-[76px] lg:text-[96px]">
              About <Accent>Hubert Grzesiak</Accent>
            </h1>
            <p className="mt-6 max-w-[620px] text-[17px] leading-8 text-white/70">
              Frontend Developer specializing in React, Next.js, Core Web Vitals
              optimization, and modern product engineering.
            </p>
          </div>
          {/* lg: the strap hangs from the top of the page (behind the navbar); -mb keeps the empty bottom of the box out of the row height */}
          <AboutBadge year={new Date().getFullYear()} className="h-[440px] sm:h-[480px] lg:-mt-40 lg:-mb-16 lg:h-[540px]" />
        </div>
      </header>

      <article className="mx-auto max-w-[1120px] space-y-16 px-5 sm:px-6 lg:space-y-24">
        <div className="relative isolate">
          <GlassOrb
            hue="violet"
            className="pointer-events-none absolute -top-24 -right-16 -z-10 hidden h-72 w-72 xl:block"
          />
          <div className="liquid-glass rounded-[32px] px-6 py-10 sm:px-12 sm:py-14">
            <div className={`mx-auto max-w-[720px] space-y-14 ${prose}`}>
              <section>
                <h2>Background and Journey</h2>
                <p>
                  I am a software engineer based in Poland, working with clients
                  and teams worldwide. My focus is centered on the modern
                  JavaScript and TypeScript ecosystem, specifically crafting
                  responsive, highly accessible web applications using{" "}
                  <strong>React 19</strong>, <strong>Next.js 16</strong> (App
                  Router), and <strong>Tailwind CSS</strong>.
                </p>
                <p>
                  Over the course of my career, I have contributed to production
                  platforms across various business domains:
                </p>
                <ul>
                  <li>
                    <strong>Certifier (August 2025 - Present):</strong> Frontend
                    Developer focusing on scalable application architecture,
                    design system implementation, and user experience
                    performance.
                  </li>
                  <li>
                    <strong>Freelance Engineering (January 2025 - July 2025):</strong>{" "}
                    Designing, building, and deploying custom fullstack websites
                    and SaaS applications with automated deployment pipelines and
                    tailored SEO strategies.
                  </li>
                  <li>
                    <strong>Helpfind (2023 - January 2025):</strong> Developing
                    customer-facing web interfaces, optimizing checkout
                    conversion funnels, and building reusable UI component
                    libraries.
                  </li>
                  <li>
                    <strong>Computer Science Education (2021 - 2025):</strong>{" "}
                    Formal university degree covering algorithms, data
                    structures, relational database systems, and software
                    engineering methodologies.
                  </li>
                </ul>
              </section>

              <section>
                <h2>Engineering Philosophy</h2>
                <p>
                  I believe that great web applications sit at the intersection
                  of technical performance and intuitive visual design:
                </p>
                <ul>
                  <li>
                    <strong>Performance is a core feature:</strong> A slow
                    website ruins user trust. I optimize for Core Web Vitals
                    (LCP, INP, CLS) from day one, leveraging server components,
                    lazy evaluation, modern asset compression, and clean DOM
                    hierarchies.
                  </li>
                  <li>
                    <strong>Accessibility and semantics:</strong> Real users
                    navigate with keyboards, screen readers, and diverse input
                    devices. Using native HTML elements, proper ARIA labeling,
                    and sensible focus management is non-negotiable.
                  </li>
                  <li>
                    <strong>Pragmatic AI tooling:</strong> I incorporate modern
                    AI workflows (such as Claude Code, Cursor, and v0) to
                    accelerate mechanical coding, while keeping strict human
                    control over architecture, security boundaries, and code
                    quality.
                  </li>
                </ul>
              </section>
            </div>
          </div>
        </div>

        <Reveal>
          <section aria-labelledby="competencies-title">
            <p className="mb-4 text-[12px] leading-none font-semibold tracking-[0.2em] text-white/60 uppercase">
              Toolkit
            </p>
            <h2 id="competencies-title" className={sectionTitle}>
              Core Competencies
            </h2>
            <MagicBento
              className="mt-10 max-md:grid-cols-1!"
              columns={2}
              gap={16}
              radius={28}
              glowColor="#aab8ff"
              spotlightRadius={320}
              style={bentoGlass}
              items={competencies.map(({ title, icon: Icon, text }) => ({
                id: title,
                content: (
                  <div className="liquid-glass flex-1 rounded-[28px] p-6 select-text sm:p-8">
                    <span className="mb-6 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.18)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-white">
                      {title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-7 text-white/70">
                      {text}
                    </p>
                  </div>
                ),
              }))}
            />
          </section>
        </Reveal>

        <Reveal>
          <section aria-labelledby="github-title">
            <p className="mb-4 text-[12px] leading-none font-semibold tracking-[0.2em] text-white/60 uppercase">
              Open source
            </p>
            <h2 id="github-title" className={`mb-10 ${sectionTitle}`}>
              Code in the Open & GitHub Activity
            </h2>
            <GithubContributionCalendar />
          </section>
        </Reveal>

        <Reveal>
          <section className="liquid-glass rounded-[32px] px-6 py-10 sm:px-12 sm:py-14">
            <div className={`max-w-[720px] ${prose}`}>
              <h2>Collaboration and Inquiries</h2>
              <p>
                Whether you are looking to build a new web product, refactor an
                existing frontend codebase for speed and accessibility, or
                consult on Next.js architectures, I would love to hear from you.
              </p>
              <p>
                Explore my work in the{" "}
                <Link href="/case-studies">Case Studies</Link> section, read
                technical guides on my <Link href="/blog">Technical Blog</Link>,
                inspect the machine-readable{" "}
                <Link href="/developers">Developer Portal</Link>, or reach out
                directly on the <Link href="/contact">Contact page</Link>.
              </p>
            </div>
          </section>
        </Reveal>
      </article>
    </main>
  );
}
