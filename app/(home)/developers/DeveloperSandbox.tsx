"use client";

import React, { useState } from "react";
import { ChevronDown, Play } from "lucide-react";

const ENDPOINTS = [
  { name: "Developer Profile", path: "/api/v1/profile", method: "GET" },
  { name: "Featured Projects", path: "/api/v1/projects", method: "GET" },
  { name: "Technical Blog Posts", path: "/api/v1/posts?limit=3", method: "GET" },
  { name: "OpenAPI Specification", path: "/openapi.json", method: "GET" },
];

export function DeveloperSandbox() {
  const [selectedEndpoint, setSelectedEndpoint] = useState(ENDPOINTS[0].path);
  const [responseOutput, setResponseOutput] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<number | null>(null);

  const handleTest = async () => {
    setIsLoading(true);
    setResponseOutput(null);
    setStatus(null);

    try {
      const res = await fetch(selectedEndpoint, {
        headers: { Accept: "application/json" },
      });
      setStatus(res.status);
      const data = await res.json();
      setResponseOutput(JSON.stringify(data, null, 2));
    } catch (err: any) {
      setStatus(500);
      setResponseOutput(JSON.stringify({ error: err?.message || "Failed to execute request" }, null, 2));
    } finally {
      setIsLoading(false);
    }
  };

  const ok = status !== null && status >= 200 && status < 300;

  return (
    <section
      className="liquid-glass rounded-[28px] p-6 sm:p-8"
      aria-labelledby="sandbox-title"
    >
      <h2
        id="sandbox-title"
        className="mb-3 text-[22px] font-semibold tracking-[-0.02em] text-white sm:text-[26px]"
      >
        Interactive API Sandbox
      </h2>
      <p className="mb-6 text-[15px] leading-7 text-white/70">
        Test public endpoints directly in your browser. All GET endpoints are open and CORS-enabled for web applications and autonomous agents.
      </p>

      <div className="mb-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
        <label htmlFor="sandbox-endpoint" className="sr-only">
          Endpoint
        </label>
        <div className="relative flex-1">
          <select
            id="sandbox-endpoint"
            value={selectedEndpoint}
            onChange={(e) => setSelectedEndpoint(e.target.value)}
            className="h-12 w-full appearance-none rounded-full border border-white/12 bg-white/[0.045] pr-11 pl-5 font-mono text-[13px] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.1),inset_0_-1px_0_rgb(0_0_0/0.25)] outline-none transition-[border-color,background-color,box-shadow] duration-200 hover:border-white/20 focus:border-white/40 focus:bg-white/[0.07] focus:shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_0_0_4px_rgb(125_155_255/0.22)] [&_option]:bg-neutral-900 [&_option]:text-white"
          >
            {ENDPOINTS.map((ep) => (
              <option key={ep.path} value={ep.path}>
                {ep.method} {ep.path} — ({ep.name})
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-white/60"
            aria-hidden="true"
          />
        </div>

        <button
          onClick={handleTest}
          disabled={isLoading}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-[15px] font-semibold text-black transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Play className="h-4 w-4" aria-hidden="true" />
          {isLoading ? "Executing..." : "Send Request"}
        </button>
      </div>

      <div aria-live="polite">
        {status !== null && (
          <div className="mb-3 flex items-center gap-2 font-mono text-[13px]">
            <span className="text-white/60">HTTP Status:</span>
            <span
              className={`rounded-full px-2.5 py-0.5 font-bold ring-1 ring-inset ${
                ok
                  ? "bg-emerald-400/15 text-emerald-300 ring-emerald-300/25"
                  : "bg-rose-400/15 text-rose-300 ring-rose-300/25"
              }`}
            >
              {status}
            </span>
          </div>
        )}
      </div>

      {responseOutput && (
        <pre className="max-h-[350px] overflow-auto rounded-[18px] bg-black/50 p-4 font-mono text-[13px] leading-6 text-white/90 shadow-[inset_0_1px_3px_rgb(0_0_0/0.6),inset_0_0_0_1px_rgb(255_255_255/0.08)]">
          <code>{responseOutput}</code>
        </pre>
      )}
    </section>
  );
}
