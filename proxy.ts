import { NextRequest, NextResponse } from "next/server";

const HOMEPAGE_MARKDOWN = `# Hubert Grzesiak — Frontend Developer & Web Optimization

> Frontend Developer specializing in React 19, Next.js 16, TypeScript, Core Web Vitals optimization, and practical AI integrations.

## Core Navigation & Resources
- [Homepage](https://hubertgrzesiak.com): Main interactive portfolio.
- [About](https://hubertgrzesiak.com/about): Background, experience, and development principles.
- [Case Studies](https://hubertgrzesiak.com/case-studies): Real-world project deep dives.
  - [Restly](https://hubertgrzesiak.com/case-studies/restly): Fullstack vacation rental platform.
- [Technical Blog](https://hubertgrzesiak.com/blog): In-depth technical guides.
- [Developer Portal & API Docs](https://hubertgrzesiak.com/developers): Machine-readable endpoints, quickstart, and sandbox.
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

Frontend Developer specializing in React 19, Next.js 16 (App Router), TypeScript, and Web Performance.

## Professional Experience
- **Certifier (Frontend Developer)**: August 2025 - Present. Scalable frontend architecture, UI performance, design systems.
- **Freelance Web Developer**: January 2025 - July 2025. Custom web solutions, SEO-optimized frontends with Next.js and Tailwind CSS.
- **Helpfind (Frontend Developer & Intern)**: 2023 - January 2025. Responsive customer-facing interfaces, checkout conversion funnels, reusable component libraries.
- **Computer Science Education**: 2021 - 2025. University degree covering algorithms, database management, and software engineering.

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

In-depth technical guides on React, Next.js rendering strategies, DX, practical AI workflows, and web performance.

- [The AI Tools I Actually Use Daily as a Frontend Developer](https://hubertgrzesiak.com/blog/my-daily-ai-developer-stack)
- [Moving AI into the Terminal: A Practical Claude Code Workflow](https://hubertgrzesiak.com/blog/terminal-ai-claude-code-workflow)
- [Scaffolding Next.js Components with v0 Without the Typical Mess](https://hubertgrzesiak.com/blog/scaffolding-nextjs-components-with-v0)
- [Using LLMs to Debug React Hydration and Performance Bottlenecks](https://hubertgrzesiak.com/blog/debugging-react-performance-hydration-with-ai)
- [When I Turn AI Off: The Tasks Where LLMs Waste Developer Time](https://hubertgrzesiak.com/blog/when-not-to-use-ai-in-web-development)
- [Two Forms of Pre-rendering in Next.js](https://hubertgrzesiak.com/blog/pre-rendering)
- [Styling Code Blocks with Rehype Pretty Code](https://hubertgrzesiak.com/blog/hello-world)
- [5 Essential VSCode Extensions](https://hubertgrzesiak.com/blog/essential-vscode-extensions)
`;

const NOT_FOUND_MARKDOWN = `# 404 Not Found

The requested resource was not found on this server.

Please refer to the following documentation, sitemap, or machine-readable resources:
- [Homepage](https://hubertgrzesiak.com/)
- [About](https://hubertgrzesiak.com/about)
- [Developer Portal & API Docs](https://hubertgrzesiak.com/developers)
- [OpenAPI 3.1 Specification](https://hubertgrzesiak.com/openapi.json)
- [llms.txt (Agent Context)](https://hubertgrzesiak.com/llms.txt)
- [llms-full.txt (Full Context)](https://hubertgrzesiak.com/llms-full.txt)
- [Sitemap](https://hubertgrzesiak.com/sitemap.xml)
- [Technical Blog](https://hubertgrzesiak.com/blog)
`;

const KNOWN_EXACT_ROUTES = new Set([
  "",
  "/",
  "/about",
  "/contact",
  "/privacy",
  "/resume",
  "/case-studies",
  "/case-studies/restly",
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

const KNOWN_BLOG_SLUGS = new Set([
  "my-daily-ai-developer-stack",
  "terminal-ai-claude-code-workflow",
  "scaffolding-nextjs-components-with-v0",
  "debugging-react-performance-hydration-with-ai",
  "when-not-to-use-ai-in-web-development",
  "pre-rendering",
  "essential-vscode-extensions",
  "hello-world",
]);

function isKnownRoute(pathname: string): boolean {
  if (KNOWN_EXACT_ROUTES.has(pathname)) return true;
  if (pathname.startsWith("/blog/")) {
    const slug = pathname.replace("/blog/", "").replace(/\/$/, "");
    return KNOWN_BLOG_SLUGS.has(slug);
  }
  if (pathname.startsWith("/tags/")) return true;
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

    if (!isKnownRoute(pathname)) {
      return new Response(NOT_FOUND_MARKDOWN, {
        status: 404,
        headers: {
          "Content-Type": "text/markdown; charset=utf-8",
          "Vary": "Accept",
          "Cache-Control": "no-store",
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

export const middleware = proxy;

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - images, fonts, static files (.png, .jpg, .svg, .webp, .ico, etc.)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff|woff2|ttf|eot)).*)",
  ],
};
