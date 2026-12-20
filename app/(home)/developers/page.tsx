import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DeveloperSandbox } from "./DeveloperSandbox";
import ElectricMonogram from "@components/v3/effects/ElectricMonogram";
import Accent from "@components/v3/shared/Accent";
import { GlassOrb, GlowGrid } from "@components/v3/shared/Decor";

export const metadata: Metadata = {
  title: "Developer Portal & Public API | Hubert Grzesiak",
  description:
    "Official developer documentation, OpenAPI 3.1 specification, REST endpoints, and sandbox for interacting with Hubert Grzesiak's portfolio and project data.",
  alternates: {
    canonical: "/developers",
  },
  openGraph: {
    title: "Developer Portal & Public API | Hubert Grzesiak",
    description:
      "Explore the machine-readable developer API, OpenAPI 3.1 schema, and quickstart guides for hubertgrzesiak.com.",
    url: "https://hubertgrzesiak.com/developers",
    type: "website",
    images: "/opengraph-image.png",
  },
};

// Recessed code well inside a glass panel: dark fill, inner shadow, hairline rim.
const codeBlock =
  "overflow-x-auto rounded-[18px] bg-black/50 p-4 font-mono text-[13px] leading-6 text-white/90 shadow-[inset_0_1px_3px_rgb(0_0_0/0.6),inset_0_0_0_1px_rgb(255_255_255/0.08)]";
const panel = "liquid-glass rounded-[28px] p-6 sm:p-8";
const panelTitle =
  "text-[22px] font-semibold tracking-[-0.02em] text-white sm:text-[26px]";
const panelText = "max-w-[680px] text-[15px] leading-7 text-white/70";

const quickstart = [
  {
    comment: "# Fetch developer profile",
    command: "curl -sS https://hubertgrzesiak.com/api/v1/profile",
  },
  {
    comment: "# Fetch featured case studies",
    command: "curl -sS https://hubertgrzesiak.com/api/v1/projects",
  },
  {
    comment: "# Request markdown version of any page",
    command: 'curl -sS -H "Accept: text/markdown" https://hubertgrzesiak.com/',
  },
];

const endpoints = [
  {
    method: "GET",
    path: "/api/v1/profile",
    operationId: "getProfile",
    description: "Developer bio, skills, and background.",
  },
  {
    method: "GET",
    path: "/api/v1/projects",
    operationId: "listProjects",
    description: "Case studies with technical highlights.",
  },
  {
    method: "GET",
    path: "/api/v1/posts",
    operationId: "listPosts",
    description: "Published technical blog articles.",
  },
  {
    method: "POST",
    path: "/api/v1/contact",
    operationId: "submitContact",
    description: "Submit a project or consultation inquiry.",
  },
  {
    method: "GET",
    path: "/openapi.json",
    operationId: "getOpenApiSpec",
    description: "OpenAPI 3.1 specification.",
  },
];

export default function DevelopersPage() {
  return (
    <main className="overflow-x-clip pb-16 lg:pb-24">
      <header className="relative isolate px-5 pt-32 pb-12 sm:px-6 sm:pt-40 lg:pb-16">
        <GlowGrid className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 w-full opacity-70" />
        <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-10">
          <div>
            <p className="mb-5 text-[12px] leading-none font-semibold tracking-[0.2em] text-white/60 uppercase">
              Developers
            </p>
            <h1 className="max-w-[900px] font-display text-[52px] leading-[0.95] text-white sm:text-[76px] lg:text-[96px]">
              Developer Portal &amp; <Accent>Public API</Accent>
            </h1>
            <p className="mt-6 max-w-[640px] text-[17px] leading-8 text-white/70">
              Machine-readable endpoints, OpenAPI 3.1 specifications, and
              interactive testing for developers and autonomous AI agents.
            </p>
          </div>
          <ElectricMonogram />
        </div>
      </header>

      <div className="relative isolate mx-auto max-w-[1120px] space-y-6 px-5 sm:px-6">
        {/* Orbs peek out behind the panel edges (off the text) so the glass refracts them. */}
        <GlassOrb
          hue="cyan"
          className="pointer-events-none absolute -top-20 -right-10 -z-10 h-40 w-40 lg:-top-16 lg:-right-8 lg:h-80 lg:w-80"
        />
        <GlassOrb
          hue="blue"
          className="pointer-events-none absolute top-[440px] -left-52 -z-10 h-56 w-56 sm:h-72 sm:w-72"
        />

        <Link
          href="/tools"
          prefetch={false}
          className="liquid-glass flex items-center justify-between gap-5 rounded-[24px] px-6 py-5 text-white hover:bg-white/10 sm:px-8"
        >
          <span>
            <span className="block font-semibold text-blue-200">Free AI, SEO and developer tools</span>
            <span className="mt-1 block text-sm text-white/75">Count tokens, generate project instructions, check page SEO and build social images.</span>
          </span>
          <ArrowUpRight aria-hidden="true" className="shrink-0" />
        </Link>
        <section className={panel} aria-labelledby="quickstart-title">
          <h2 id="quickstart-title" className={`mb-3 ${panelTitle}`}>
            Quickstart
          </h2>
          <p className={`mb-6 ${panelText}`}>
            All read operations are publicly available with zero authentication
            hurdles. Responses default to JSON, with CORS enabled for all
            origins.
          </p>

          <div className="grid gap-3">
            {quickstart.map((item) => (
              <pre key={item.command} className={codeBlock}>
                <code>
                  <span className="text-white/60">{item.comment}</span>
                  {"\n"}
                  {item.command}
                </code>
              </pre>
            ))}
          </div>
        </section>

        <DeveloperSandbox />

        <section className={panel} aria-labelledby="openapi-title">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-[640px]">
              <h2 id="openapi-title" className={panelTitle}>
                OpenAPI 3.1 Specification
              </h2>
              <p className={`mt-2 ${panelText}`}>
                Full schema with typed parameters, request bodies, and operation
                IDs compatible with LLM function calling and SDK generators.
              </p>
            </div>
            <a
              href="/openapi.json"
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-full px-6 text-[15px] font-semibold text-white hover:[--glass-fill:rgb(255_255_255/0.1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70 sm:self-auto"
            >
              View openapi.json
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="pt-10" aria-labelledby="endpoints-title">
          <h2
            id="endpoints-title"
            className="mb-8 text-[34px] leading-[1.05] font-semibold tracking-[-0.03em] text-white sm:text-[48px]"
          >
            Available Endpoints
          </h2>

          <div className="liquid-glass rounded-[28px]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-[14px]">
                <thead className="border-b border-white/10 bg-white/[0.06] text-[12px] font-semibold tracking-[0.12em] text-white/60 uppercase">
                  <tr>
                    <th scope="col" className="px-5 py-4">Method</th>
                    <th scope="col" className="px-5 py-4">Path</th>
                    <th scope="col" className="px-5 py-4">Operation ID</th>
                    <th scope="col" className="px-5 py-4">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.08]">
                  {endpoints.map((endpoint) => (
                    <tr
                      key={endpoint.path}
                      className="transition-colors hover:bg-white/[0.03]"
                    >
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 font-mono text-[12px] font-bold ring-1 ring-inset ${
                            endpoint.method === "POST"
                              ? "bg-sky-400/15 text-sky-300 ring-sky-300/25"
                              : "bg-emerald-400/15 text-emerald-300 ring-emerald-300/25"
                          }`}
                        >
                          {endpoint.method}
                        </span>
                      </td>
                      <td className="px-5 py-4 font-mono text-white">
                        {endpoint.path}
                      </td>
                      <td className="px-5 py-4 font-mono text-white/70">
                        {endpoint.operationId}
                      </td>
                      <td className="px-5 py-4 text-white/70">
                        {endpoint.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className={panel} aria-labelledby="errors-title">
          <h2 id="errors-title" className={`mb-3 ${panelTitle}`}>
            Structured Error Responses
          </h2>
          <p className={`mb-6 ${panelText}`}>
            All API errors return RFC-compliant JSON with typed error codes,
            human-readable explanations, and actionable resolution hints for
            autonomous agents.
          </p>

          <pre className={codeBlock}>
            <code>{`{
  "error": {
    "code": "INVALID_INPUT",
    "message": "The 'name' field is required and must have at least 2 characters.",
    "resolution": "Provide a valid 'name' in the request payload and resubmit."
  }
}`}</code>
          </pre>
        </section>
      </div>
    </main>
  );
}
