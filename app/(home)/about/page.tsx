import React from "react";
import type { Metadata } from "next";
import Typography from "@components/shared/Typography";
import Link from "next/link";
import GithubContributionCalendar from "@components/github/GithubContributionCalendar";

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

export default function AboutPage() {
  return (
    <main className="container relative mx-auto mt-[100px] w-full max-w-4xl px-6 py-12 md:mt-[140px]">
      <header className="mb-10">
        <Typography
          variant="h1"
          className="text-3xl font-bold tracking-tight text-foreground md:text-5xl"
        >
          About Hubert Grzesiak
        </Typography>
        <p className="mt-3 text-lg text-muted-foreground">
          Frontend Developer specializing in React, Next.js, Core Web Vitals optimization, and modern product engineering.
        </p>
      </header>

      <article className="prose prose-neutral max-w-none dark:prose-invert space-y-8 text-foreground/90 leading-relaxed">
        <section>
          <h2 className="text-2xl font-semibold text-foreground">Background and Journey</h2>
          <p>
            I am a software engineer based in Poland, working with clients and teams worldwide. My focus is centered on the modern JavaScript and TypeScript ecosystem, specifically crafting responsive, highly accessible web applications using <strong>React 19</strong>, <strong>Next.js 16</strong> (App Router), and <strong>Tailwind CSS</strong>.
          </p>
          <p>
            Over the course of my career, I have contributed to production platforms across various business domains:
          </p>
          <ul>
            <li>
              <strong>Certifier (August 2025 - Present):</strong> Frontend Developer focusing on scalable application architecture, design system implementation, and user experience performance.
            </li>
            <li>
              <strong>Freelance Engineering (January 2025 - July 2025):</strong> Designing, building, and deploying custom fullstack websites and SaaS applications with automated deployment pipelines and tailored SEO strategies.
            </li>
            <li>
              <strong>Helpfind (2023 - January 2025):</strong> Developing customer-facing web interfaces, optimizing checkout conversion funnels, and building reusable UI component libraries.
            </li>
            <li>
              <strong>Computer Science Education (2021 - 2025):</strong> Formal university degree covering algorithms, data structures, relational database systems, and software engineering methodologies.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground">Engineering Philosophy</h2>
          <p>
            I believe that great web applications sit at the intersection of technical performance and intuitive visual design:
          </p>
          <ul>
            <li>
              <strong>Performance is a core feature:</strong> A slow website ruins user trust. I optimize for Core Web Vitals (LCP, INP, CLS) from day one, leveraging server components, lazy evaluation, modern asset compression, and clean DOM hierarchies.
            </li>
            <li>
              <strong>Accessibility and semantics:</strong> Real users navigate with keyboards, screen readers, and diverse input devices. Using native HTML elements, proper ARIA labeling, and sensible focus management is non-negotiable.
            </li>
            <li>
              <strong>Pragmatic AI tooling:</strong> I incorporate modern AI workflows (such as Claude Code, Cursor, and v0) to accelerate mechanical coding, while keeping strict human control over architecture, security boundaries, and code quality.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground">Core Competencies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose my-6">
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-semibold text-foreground text-lg mb-2">Frontend & Styling</h3>
              <p className="text-sm text-muted-foreground">
                React 19, Next.js (App Router, Server Actions), TypeScript, Tailwind CSS, Radix UI primitives, Framer Motion.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-semibold text-foreground text-lg mb-2">Web Performance & SEO</h3>
              <p className="text-sm text-muted-foreground">
                Core Web Vitals remediation, Lighthouse audits, Schema.org JSON-LD, semantic markup, sitemap generation, OpenGraph optimization.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-semibold text-foreground text-lg mb-2">Backend & Data</h3>
              <p className="text-sm text-muted-foreground">
                PostgreSQL, Prisma ORM, MongoDB, RESTful APIs, Stripe payments, NextAuth, Resend email automation.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-semibold text-foreground text-lg mb-2">Developer Tooling & Testing</h3>
              <p className="text-sm text-muted-foreground">
                Git, Bun, Vitest, Chrome DevTools profiling, Claude Code terminal workflows, OpenAPI 3.1 specifications.
              </p>
            </div>
          </div>
        </section>

        <section className="not-prose my-8">
          <h2 className="text-2xl font-semibold text-foreground mb-4">Code in the Open & GitHub Activity</h2>
          <GithubContributionCalendar />
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground">Collaboration and Inquiries</h2>
          <p>
            Whether you are looking to build a new web product, refactor an existing frontend codebase for speed and accessibility, or consult on Next.js architectures, I would love to hear from you.
          </p>
          <p>
            Explore my work in the <Link href="/case-studies" className="text-primary underline">Case Studies</Link> section, read technical guides on my <Link href="/blog" className="text-primary underline">Technical Blog</Link>, inspect the machine-readable <Link href="/developers" className="text-primary underline">Developer Portal</Link>, or reach out directly on the <Link href="/contact" className="text-primary underline">Contact page</Link>.
          </p>
        </section>
      </article>
    </main>
  );
}
