"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useInView } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";

const skeleton = (
  <div className="h-[140px] w-full rounded-xl bg-ink/[0.05] motion-safe:animate-pulse" />
);

const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((mod) => mod.GitHubCalendar),
  { ssr: false, loading: () => skeleton },
);

type Year = number | "last";

interface GithubContributionCalendarProps {
  className?: string;
  showHeader?: boolean;
  colorScheme?: "dark" | "light";
}

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink/70";

export default function GithubContributionCalendar({
  className = "",
  showHeader = true,
  colorScheme = "dark",
}: GithubContributionCalendarProps) {
  const region = useRef<HTMLDivElement>(null);
  const near = useInView(region, { once: true, margin: "600px 0px" });
  const [selectedYear, setSelectedYear] = useState<Year>("last");

  const years: { label: string; value: Year }[] = [
    { label: "Last year", value: "last" },
    { label: "2026", value: 2026 },
    { label: "2025", value: 2025 },
  ];

  return (
    <div className={`liquid-glass rounded-[32px] p-6 sm:p-8 ${className}`}>
      {showHeader && (
        <div className="mb-6 flex flex-col gap-4 border-b border-ink/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-paper">
              <Github className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-ink">
                  hubert-grzesiak
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-medium text-[var(--activity-color,#6ee7b7)] ring-1 ring-emerald-400/30 ring-inset">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 motion-safe:animate-pulse" />
                  Active
                </span>
              </div>
              <p className="mt-0.5 text-[13px] text-ink/70">
                Public contributions and open source activity
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className="liquid-glass inline-flex items-center gap-0.5 rounded-full p-1"
              role="group"
              aria-label="Contribution year"
            >
              {years.map((y) => {
                const active = selectedYear === y.value;

                return (
                  <button
                    key={y.label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedYear(y.value)}
                    className={`h-8 rounded-full px-3.5 text-[12px] font-semibold transition-colors ${focusRing} ${
                      active
                        ? "bg-ink text-paper shadow-[0_1px_3px_rgb(0_0_0/0.35)]"
                        : "text-ink/70 hover:bg-ink/[0.07] hover:text-ink"
                    }`}
                  >
                    {y.label}
                  </button>
                );
              })}
            </div>

            <a
              href="https://github.com/hubert-grzesiak"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-full text-[13px] font-medium text-ink/70 transition-colors hover:text-ink ${focusRing}`}
            >
              Visit GitHub
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      {/* focusable so keyboard users can scroll the calendar on narrow screens */}
      <div
        ref={region}
        className={`overflow-x-auto rounded-[16px] pb-2 ${focusRing}`}
        tabIndex={0}
        role="region"
        aria-label="GitHub contribution calendar"
      >
        <div className="flex min-h-[182px] min-w-[700px] justify-center py-2 text-ink/70">
          {near ? (
            <GitHubCalendar
              username="hubert-grzesiak"
              year={selectedYear}
              colorScheme={colorScheme}
              blockSize={13}
              blockMargin={4}
              blockRadius={3}
              fontSize={13}
              theme={{
                light: ["#eee6d9", "#ffd494", "#f79a54", "#d05b28", "#883716"],
                dark: [
                  "rgba(255, 255, 255, 0.07)",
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
            skeleton
          )}
        </div>
      </div>
    </div>
  );
}
