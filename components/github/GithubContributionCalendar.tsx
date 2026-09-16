"use client";

import React, { useEffect, useState } from "react";
import { GitHubCalendar } from "react-github-calendar";
import { Github, ArrowUpRight } from "lucide-react";

type Year = number | "last";

interface GithubContributionCalendarProps {
  className?: string;
  showHeader?: boolean;
}

export default function GithubContributionCalendar({
  className = "",
  showHeader = true,
}: GithubContributionCalendarProps) {
  const [mounted, setMounted] = useState(false);
  const [selectedYear, setSelectedYear] = useState<Year>("last");

  useEffect(() => {
    setMounted(true);
  }, []);

  const years: { label: string; value: Year }[] = [
    { label: "Last year", value: "last" },
    { label: "2026", value: 2026 },
    { label: "2025", value: 2025 },
  ];

  return (
    <div
      className={`rounded-[28px] border border-white/12 bg-white/[0.03] p-6 sm:p-8 backdrop-blur-md ${className}`}
    >
      {showHeader && (
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/[0.06] text-white">
              <Github className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-[17px] font-semibold text-white">
                  hubert-grzesiak
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Active
                </span>
              </div>
              <p className="text-[13px] text-white/50">
                Public contributions and open source activity
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.04] p-1">
              {years.map((y) => (
                <button
                  key={y.label}
                  onClick={() => setSelectedYear(y.value)}
                  className={`rounded-full px-3 py-1 text-[12px] font-medium transition-colors ${
                    selectedYear === y.value
                      ? "bg-white/15 text-white shadow-sm"
                      : "text-white/50 hover:text-white/80"
                  }`}
                >
                  {y.label}
                </button>
              ))}
            </div>

            <a
              href="https://github.com/hubert-grzesiak"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white/70 hover:text-white transition-colors"
            >
              Visit GitHub
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      <div className="overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-white/10">
        <div className="min-w-[700px] flex justify-center py-2">
          {mounted ? (
            <GitHubCalendar
              username="hubert-grzesiak"
              year={selectedYear}
              colorScheme="dark"
              blockSize={13}
              blockMargin={4}
              blockRadius={3}
              fontSize={13}
              theme={{
                dark: [
                  "rgba(255, 255, 255, 0.05)",
                  "#0e4429",
                  "#006d32",
                  "#26a641",
                  "#39d353",
                ],
              }}
              labels={{
                totalCount:
                  selectedYear === "last"
                    ? "{{count}} contributions in the last year"
                    : "{{count}} contributions in {{year}}",
              }}
            />
          ) : (
            <div className="h-[140px] w-full animate-pulse rounded-xl bg-white/[0.04]" />
          )}
        </div>
      </div>
    </div>
  );
}
