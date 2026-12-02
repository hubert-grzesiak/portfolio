"use client";

import { cn } from "@lib/utils";
import { ChevronsLeftRight, Monitor, Smartphone } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { useState } from "react";

type Shot = { src: StaticImageData; alt: string };
type Pair = { before: Shot; after: Shot };

const views = [
  { id: "desktop", label: "Desktop", icon: Monitor },
  { id: "mobile", label: "Mobile", icon: Smartphone },
] as const;

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70";
const chip =
  "liquid-glass-strong pointer-events-none absolute bottom-2 z-10 [--glass-fill:rgb(14_15_20/0.82)] rounded-full px-2.5 py-1 text-[12px] font-medium text-white sm:bottom-4 sm:px-3 sm:py-1.5";

// Two screenshots stacked in one glass frame; a native range input clips the "after" shot,
// so dragging, clicking, arrow keys and screen readers all work without extra code.
const BeforeAfter = ({
  desktop,
  mobile,
  beforeLabel,
  afterLabel,
  preload = false,
}: {
  desktop: Pair;
  mobile: Pair;
  beforeLabel: string;
  afterLabel: string;
  /** Preload the desktop pair (set when the comparison is above the fold). */
  preload?: boolean;
}) => {
  const [view, setView] = useState<(typeof views)[number]["id"]>("desktop");
  const [position, setPosition] = useState(50);
  const isDesktop = view === "desktop";
  const { before, after } = isDesktop ? desktop : mobile;
  const sizes = isDesktop ? "(min-width: 1160px) 1104px, 100vw" : "340px";

  return (
    <figure>
      <div className="mb-4 flex justify-end">
        <div
          aria-label="Screenshot size"
          className="liquid-glass flex rounded-full p-1"
          role="group"
        >
          {views.map(({ id, label, icon: Icon }) => (
            <button
              aria-pressed={view === id}
              className={cn(
                "inline-flex h-9 items-center gap-2 rounded-full px-4 text-[13px] font-semibold motion-safe:transition-colors",
                focusRing,
                view === id
                  ? "bg-white text-black"
                  : "text-white/80 hover:text-white",
              )}
              key={id}
              onClick={() => setView(id)}
              type="button"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* keyed by view so the frame and both images swap together */}
      <div
        className={cn(
          "liquid-glass mx-auto",
          isDesktop
            ? "rounded-[24px] p-1.5 sm:p-2"
            : "max-w-[340px] rounded-[40px] p-2",
        )}
        key={view}
      >
        <div
          className={cn(
            "relative overflow-hidden",
            isDesktop ? "rounded-[16px] sm:rounded-[18px]" : "rounded-[32px]",
          )}
        >
          <Image
            alt={before.alt}
            className="h-auto w-full"
            preload={preload && isDesktop}
            sizes={sizes}
            src={before.src}
          />
          {/* the box takes the "before" ratio; cover + top keeps the "after" header aligned if ratios differ */}
          <Image
            alt={after.alt}
            className="absolute inset-0 h-full w-full object-cover object-top"
            preload={preload && isDesktop}
            sizes={sizes}
            src={after.src}
            style={{ clipPath: `inset(0 0 0 ${position}%)` }}
          />
          {/* invisible; covers the whole shot for mouse, but only a 44px strip at the knob on touch,
              because Chromium moves the thumb on touchstart even when the gesture becomes a scroll */}
          <input
            aria-label="Before and after comparison"
            aria-valuetext={`${position}% before, ${100 - position}% after`}
            className="peer absolute inset-x-0 top-1/2 z-20 h-11 w-full -translate-y-1/2 cursor-ew-resize touch-pan-y opacity-0 pointer-fine:inset-y-0 pointer-fine:h-full pointer-fine:translate-y-0"
            max={100}
            min={0}
            onChange={(event) => setPosition(Number(event.target.value))}
            type="range"
            value={position}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_14px_rgb(0_0_0/0.45)]"
            style={{ left: `${position}%` }}
          />
          <span
            aria-hidden="true"
            className="liquid-glass-strong pointer-events-none absolute top-1/2 z-10 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-white sm:h-11 sm:w-11 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white"
            style={{ left: `${position}%` }}
          >
            <ChevronsLeftRight className="h-5 w-5" />
          </span>
          <span aria-hidden="true" className={cn(chip, "left-2 sm:left-4")}>
            {beforeLabel}
          </span>
          <span aria-hidden="true" className={cn(chip, "right-2 sm:right-4")}>
            {afterLabel}
          </span>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-[14px] leading-6 text-white/60">
        Drag the handle to compare, or focus it and use the arrow keys.
      </figcaption>
    </figure>
  );
};

export default BeforeAfter;
