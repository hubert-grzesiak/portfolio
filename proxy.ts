import { NextRequest, NextResponse } from "next/server";

const HOMEPAGE_MARKDOWN = `# Hubert Grzesiak — Software Engineer & Web Optimization

> Software Engineer specializing in React 19, Next.js 16, TypeScript, Core Web Vitals optimization, and practical AI integrations.

## Core Navigation & Resources
- [Homepage](https://hubertgrzesiak.com): Main interactive portfolio.
- [About](https://hubertgrzesiak.com/about): Background, experience, and development principles.
- [Case Studies](https://hubertgrzesiak.com/case-studies): Real-world project deep dives.
  - [Parafia Latowice](https://hubertgrzesiak.com/case-studies/parafia-latowice): Parish website with a self-service publishing panel (Next.js, Supabase, Cloudinary), built pro bono.
  - [Pallets Service](https://hubertgrzesiak.com/case-studies/pallets-service): Trilingual Astro rebuild of a pallet manufacturer website (before/after).
  - [Restly](https://hubertgrzesiak.com/case-studies/restly): Fullstack vacation rental platform.
- [Technical Blog](https://hubertgrzesiak.com/blog): In-depth technical guides.
- [News](https://hubertgrzesiak.com/news) and [RSS](https://hubertgrzesiak.com/news/feed.xml) for AI, GTA 6 and tech updates.
- [Developer Portal & API Docs](https://hubertgrzesiak.com/developers): Machine-readable endpoints, quickstart, and sandbox.
- [Free SEO and developer tools](https://hubertgrzesiak.com/tools)
  - [AGENTS.md generator](https://hubertgrzesiak.com/tools/agents-md-generator)
  - [AI token counter](https://hubertgrzesiak.com/tools/ai-token-counter)
  - [Coding prompt builder](https://hubertgrzesiak.com/tools/ai-prompt-builder)
  - [SEO audit checker](https://hubertgrzesiak.com/tools/seo-audit)
  - [Open Graph image generator](https://hubertgrzesiak.com/tools/open-graph-image-generator)
  - [CSS gradient generator](https://hubertgrzesiak.com/tools/css-gradient-generator)
  - [JSON to TypeScript](https://hubertgrzesiak.com/tools/json-to-typescript)
  - [GitHub README generator](https://hubertgrzesiak.com/tools/github-readme-generator)
  - [Meta tag generator](https://hubertgrzesiak.com/tools/meta-tag-generator) with search and social previews.
  - [URL slug generator](https://hubertgrzesiak.com/tools/slug-generator) for batches of titles.
  - [UTM link builder](https://hubertgrzesiak.com/tools/utm-builder) for campaign URLs.
  - [Glassmorphism generator](https://hubertgrzesiak.com/tools/glassmorphism-generator) with a live CSS preview.
  - [Free code beautifier](https://hubertgrzesiak.com/tools/code-beautifier) formats HTML, CSS, JavaScript, TypeScript and JSON in the browser.
- [OpenAPI Specification](https://hubertgrzesiak.com/openapi.json): OpenAPI 3.1.0 specification for agents and tool calling.
- [Resume](https://hubertgrzesiak.com/resume): Professional history and technical proficiencies.
- [Contact](https://hubertgrzesiak.com/contact): Inquiries for engineering contracts and audits.
- [Privacy Policy](https://hubertgrzesiak.com/privacy): Data protection and policies.
- [llms.txt](https://hubertgrzesiak.com/llms.txt): Machine-readable summary for language models.
- [llms-full.txt](https://hubertgrzesiak.com/llms-full.txt): Comprehensive background documentation.
- [Sitemap](https://hubertgrzesiak.com/sitemap.xml): Machine-readable URL index.

## Technical Stack
- Frontend Core: React 19, Next.js 16 (App Router, Server Components), TypeScript, Tailwind CSS.
- Performance & Auditing: Core Web Vitals (LCP, INP, CLS), JSON-LD, Lighthouse, DevTools profiling.
- Backend & Data: PostgreSQL, Prisma ORM, MongoDB, Stripe, NextAuth, Resend.
- Developer Tooling: Claude Code, Cursor, v0, Bun, Git.

## Contact Information
- Email: hubertgrzesiak.dev@gmail.com
- GitHub: https://github.com/hubert-grzesiak
- LinkedIn: https://www.linkedin.com/in/hubertgrzesiakjs/
`;

const ABOUT_MARKDOWN = `# About Hubert Grzesiak

Software Engineer specializing in React 19, Next.js 16 (App Router), TypeScript, and Web Performance.

## Professional Experience
- **Certifier (Software Engineer)**: August 2025 - Present. Scalable frontend architecture, UI performance, design systems.
- **Freelance Software Engineer**: January 2025 - July 2025. Custom web solutions, SEO-optimized frontends with Next.js and Tailwind CSS.
- **Helpfind (Software Engineer & Intern)**: 2023 - January 2025. Responsive customer-facing interfaces, checkout conversion funnels, reusable component libraries.
- **University of Kalisz**: 2021 - 2025. Engineer’s degree in Computer Science (inż.).

## Engineering Philosophy
- Performance is a core feature: Proactive Core Web Vitals optimization (LCP, INP, CLS).
- Accessibility: Semantic HTML5, WCAG 2.1 compliance, keyboard navigation.
- Modern Developer Tooling: Agentic workflows (Claude Code, Cursor, v0).

Contact: hubertgrzesiak.dev@gmail.com
Website: https://hubertgrzesiak.com
`;

const PRIVACY_MARKDOWN = `# Privacy Policy | Hubert Grzesiak

Last updated: September 17, 2026

## Overview
This Privacy Policy outlines the privacy practices of hubertgrzesiak.com.

## Information Collected
- Direct Inquiries: Name, email address, and message submitted through contact forms, email, or Developer API (/api/v1/contact).
- Technical Performance Telemetry: Anonymous load speed metrics to ensure high performance and optimize Core Web Vitals.

## Third-Party Providers
- Vercel Inc.: Hosting and edge infrastructure.
- Resend: Transactional email delivery.

## Your Rights
Under GDPR, you have the right to access, rectify, or request deletion of your personal data.
Contact: hubertgrzesiak.dev@gmail.com
`;

const DEVELOPERS_MARKDOWN = `# Hubert Grzesiak Developer Portal & Public API

Machine-readable endpoints, OpenAPI 3.1 specifications, and tool-calling compatibility for web applications and autonomous AI agents.

## Public Endpoints
- GET https://hubertgrzesiak.com/api/v1/profile (Developer profile and technical competencies)
- GET https://hubertgrzesiak.com/api/v1/projects (Featured case studies and architecture breakdowns)
- GET https://hubertgrzesiak.com/api/v1/posts (Published technical articles and guides)
- POST https://hubertgrzesiak.com/api/v1/contact (Submit project and consultation inquiries)
- GET https://hubertgrzesiak.com/openapi.json (OpenAPI 3.1.0 specification)

Documentation: https://hubertgrzesiak.com/developers
OpenAPI Spec: https://hubertgrzesiak.com/openapi.json
`;

const BLOG_INDEX_MARKDOWN = `# Technical Blog | Hubert Grzesiak

In-depth technical guides on React, Next.js rendering strategies, web performance, CSS, practical AI workflows, and developer lessons from games like GTA VI.

- [Inside the GTA VI Website: Lessons for Frontend Developers](https://hubertgrzesiak.com/blog/gta-vi-website-frontend-teardown)
- [Slack, Vendors and Leaked Builds: A Security Checklist from GTA VI's Leaks](https://hubertgrzesiak.com/blog/gta-vi-leaks-security-checklist-for-dev-teams)
- [GTA VI Slipped Twice and Still Broke Records: What It Teaches About Software Estimates](https://hubertgrzesiak.com/blog/gta-vi-delays-software-estimates)
- [Recreating Apple's Liquid Glass in CSS on a Dark Site](https://hubertgrzesiak.com/blog/liquid-glass-css-dark-ui)
- [Static, Dynamic and Partial Prerendering in Next.js 16](https://hubertgrzesiak.com/blog/pre-rendering)
- [Styling Code Blocks with Rehype Pretty Code in Next.js](https://hubertgrzesiak.com/blog/hello-world)
- [When I Turn AI Off: The Tasks Where LLMs Waste Developer Time](https://hubertgrzesiak.com/blog/when-not-to-use-ai-in-web-development)
- [Using LLMs to Debug React Hydration and Performance Bottlenecks](https://hubertgrzesiak.com/blog/debugging-react-performance-hydration-with-ai)
- [The AI Tools I Actually Use Daily as a Software Engineer](https://hubertgrzesiak.com/blog/my-daily-ai-developer-stack)
- [Scaffolding Next.js Components with v0 Without the Typical Mess](https://hubertgrzesiak.com/blog/scaffolding-nextjs-components-with-v0)
- [Moving AI into the Terminal: A Practical Claude Code Workflow](https://hubertgrzesiak.com/blog/terminal-ai-claude-code-workflow)
- [5 Essential VSCode Extensions for Web Developers](https://hubertgrzesiak.com/blog/essential-vscode-extensions)
`;

const KNOWN_EXACT_ROUTES = new Set([
  "",
  "/",
  "/about",
  "/contact",
  "/privacy",
  "/resume",
  "/resume/pl",
  "/case-studies",
  "/case-studies/restly",
  "/case-studies/parafia-latowice",
  "/case-studies/pallets-service",
  "/blog",
  "/tags",
  "/developers",
  "/docs",
  "/api",
  "/swagger",
  "/openapi.json",
  "/api/openapi.json",
  "/api/v1/profile",
  "/api/v1/projects",
  "/api/v1/posts",
  "/api/v1/contact",
]);

function isKnownRoute(pathname: string): boolean {
  if (KNOWN_EXACT_ROUTES.has(pathname)) return true;
  if (pathname.startsWith("/api/og")) return true;
  return false;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accept = request.headers.get("accept") || "";
  const wantsMarkdown = accept.includes("text/markdown");

  // Handle Markdown content negotiation
  if (wantsMarkdown) {
    let markdownBody: string | null = null;

    if (pathname === "/" || pathname === "") {
      markdownBody = HOMEPAGE_MARKDOWN;
    } else if (pathname === "/about") {
      markdownBody = ABOUT_MARKDOWN;
    } else if (pathname === "/privacy") {
      markdownBody = PRIVACY_MARKDOWN;
    } else if (pathname === "/developers" || pathname === "/docs" || pathname === "/api") {
      markdownBody = DEVELOPERS_MARKDOWN;
    } else if (pathname === "/blog") {
      markdownBody = BLOG_INDEX_MARKDOWN;
    }

    if (markdownBody) {
      return new Response(markdownBody, {
        status: 200,
        headers: {
          "Content-Type": "text/markdown; charset=utf-8",
          "Vary": "Accept",
          "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
        },
      });
    }
  }

  // Handle unknown API endpoints with structured JSON 404
  if (pathname.startsWith("/api/") && !isKnownRoute(pathname)) {
    return Response.json(
      {
        error: {
          code: "ENDPOINT_NOT_FOUND",
          message: "The requested API endpoint does not exist.",
          resolution: "Visit https://hubertgrzesiak.com/openapi.json or https://hubertgrzesiak.com/developers for documentation on all available endpoints.",
        },
      },
      {
        status: 404,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Vary": "Accept",
        },
      }
    );
  }

  // Normal request pass-through with Vary: Accept header
  const response = NextResponse.next();
  const currentVary = response.headers.get("Vary");
  if (!currentVary) {
    response.headers.set("Vary", "Accept");
  } else if (!currentVary.toLowerCase().includes("accept")) {
    response.headers.set("Vary", `${currentVary}, Accept`);
  }

  return response;
}

export const config = {
  matcher: [
    {
      source: "/:path*",
      has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }],
    },
    "/api/:path*",
  ],
};
