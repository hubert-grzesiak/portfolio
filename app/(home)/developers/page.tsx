import React from "react";
import type { Metadata } from "next";
import Typography from "@components/shared/Typography";
import { DeveloperSandbox } from "./DeveloperSandbox";
import Link from "next/link";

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

export default function DevelopersPage() {
  return (
    <main className="container relative mx-auto mt-[100px] w-full max-w-5xl px-6 py-12 md:mt-[140px]">
      <header className="mb-12">
        <Typography
          variant="h1"
          className="text-3xl font-bold tracking-tight text-foreground md:text-5xl"
        >
          Developer Portal & Public API
        </Typography>
        <p className="mt-3 text-lg text-muted-foreground">
          Machine-readable endpoints, OpenAPI 3.1 specifications, and interactive testing for developers and autonomous AI agents.
        </p>
      </header>

      <div className="space-y-12">
        {/* Quickstart section */}
        <section className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-2xl font-semibold text-foreground mb-4">Quickstart</h2>
          <p className="text-sm text-muted-foreground mb-4">
            All read operations are publicly available with zero authentication hurdles. Responses default to JSON, with CORS enabled for all origins.
          </p>

          <div className="space-y-3 font-mono text-xs">
            <div className="rounded-lg bg-black-300 p-3 text-white-900 dark:bg-black-400 border border-white/10">
              <span className="text-muted-foreground"># Fetch developer profile</span>
              <br />
              curl -sS https://hubertgrzesiak.com/api/v1/profile
            </div>
            <div className="rounded-lg bg-black-300 p-3 text-white-900 dark:bg-black-400 border border-white/10">
              <span className="text-muted-foreground"># Fetch featured case studies</span>
              <br />
              curl -sS https://hubertgrzesiak.com/api/v1/projects
            </div>
            <div className="rounded-lg bg-black-300 p-3 text-white-900 dark:bg-black-400 border border-white/10">
              <span className="text-muted-foreground"># Request markdown version of any page</span>
              <br />
              curl -sS -H "Accept: text/markdown" https://hubertgrzesiak.com/
            </div>
          </div>
        </section>

        {/* Live Sandbox */}
        <DeveloperSandbox />

        {/* OpenAPI Spec Reference */}
        <section className="rounded-xl border border-border bg-card p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-foreground">OpenAPI 3.1 Specification</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Full schema with typed parameters, request bodies, and operation IDs compatible with LLM function calling and SDK generators.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="/openapi.json"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-accent transition-colors"
              >
                View openapi.json
              </a>
            </div>
          </div>
        </section>

        {/* Endpoints Table */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-foreground">Available Endpoints</h2>

          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/50 border-b border-border text-xs uppercase text-muted-foreground font-semibold">
                <tr>
                  <th className="px-4 py-3">Method</th>
                  <th className="px-4 py-3">Path</th>
                  <th className="px-4 py-3">Operation ID</th>
                  <th className="px-4 py-3">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="px-4 py-3 font-mono font-bold text-emerald-500">GET</td>
                  <td className="px-4 py-3 font-mono text-foreground">/api/v1/profile</td>
                  <td className="px-4 py-3 font-mono text-muted-foreground">getProfile</td>
                  <td className="px-4 py-3 text-muted-foreground">Developer bio, skills, and background.</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono font-bold text-emerald-500">GET</td>
                  <td className="px-4 py-3 font-mono text-foreground">/api/v1/projects</td>
                  <td className="px-4 py-3 font-mono text-muted-foreground">listProjects</td>
                  <td className="px-4 py-3 text-muted-foreground">Case studies with technical highlights.</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono font-bold text-emerald-500">GET</td>
                  <td className="px-4 py-3 font-mono text-foreground">/api/v1/posts</td>
                  <td className="px-4 py-3 font-mono text-muted-foreground">listPosts</td>
                  <td className="px-4 py-3 text-muted-foreground">Published technical blog articles.</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono font-bold text-sky-500">POST</td>
                  <td className="px-4 py-3 font-mono text-foreground">/api/v1/contact</td>
                  <td className="px-4 py-3 font-mono text-muted-foreground">submitContact</td>
                  <td className="px-4 py-3 text-muted-foreground">Submit a project or consultation inquiry.</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono font-bold text-emerald-500">GET</td>
                  <td className="px-4 py-3 font-mono text-foreground">/openapi.json</td>
                  <td className="px-4 py-3 font-mono text-muted-foreground">getOpenApiSpec</td>
                  <td className="px-4 py-3 text-muted-foreground">OpenAPI 3.1 specification.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Structured Errors Section */}
        <section className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold text-foreground mb-3">Structured Error Responses</h2>
          <p className="text-sm text-muted-foreground mb-4">
            All API errors return RFC-compliant JSON with typed error codes, human-readable explanations, and actionable resolution hints for autonomous agents.
          </p>

          <pre className="rounded-lg bg-black-300 p-4 text-xs font-mono text-white-900 dark:bg-black-400 border border-white/10">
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
