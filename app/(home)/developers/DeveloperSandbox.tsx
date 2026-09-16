"use client";

import React, { useState } from "react";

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

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <h3 className="text-xl font-semibold text-foreground mb-4">Interactive API Sandbox</h3>
      <p className="text-sm text-muted-foreground mb-6">
        Test public endpoints directly in your browser. All GET endpoints are open and CORS-enabled for web applications and autonomous agents.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center mb-6">
        <select
          value={selectedEndpoint}
          onChange={(e) => setSelectedEndpoint(e.target.value)}
          className="flex-1 rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        >
          {ENDPOINTS.map((ep) => (
            <option key={ep.path} value={ep.path}>
              {ep.method} {ep.path} — ({ep.name})
            </option>
          ))}
        </select>

        <button
          onClick={handleTest}
          disabled={isLoading}
          className="rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50"
        >
          {isLoading ? "Executing..." : "Send Request"}
        </button>
      </div>

      {status !== null && (
        <div className="mb-2 flex items-center gap-2 text-xs font-mono">
          <span className="text-muted-foreground">HTTP Status:</span>
          <span
            className={`font-bold px-2 py-0.5 rounded ${
              status >= 200 && status < 300
                ? "bg-emerald-500/20 text-emerald-400"
                : "bg-rose-500/20 text-rose-400"
            }`}
          >
            {status}
          </span>
        </div>
      )}

      {responseOutput && (
        <pre className="max-h-[350px] overflow-auto rounded-lg bg-black-300 p-4 text-xs font-mono text-white-900 dark:bg-black-400 border border-white/10">
          <code>{responseOutput}</code>
        </pre>
      )}
    </div>
  );
}
