"use client";

import dynamic from "next/dynamic";
import { useId } from "react";
import { hasWebGL2 } from "@lib/webgl";
import { useMedia } from "./useMedia";

const ElectricLogo = dynamic(
  () => import("@components/reactbits/ElectricLogo"),
  { ssr: false },
);

// The "{HG}" monogram as round-capped strokes. The PNG logos are filled badges (circle, toast), whose alpha
// outline would trace the badge, not the letters, so ElectricLogo traces this SVG instead.
const VIEW_BOX = "3 15 234 90";
const STROKES =
  "M30 22C20 22 20 28 20 38V50C20 56 16 60 10 60C16 60 20 64 20 70V82C20 92 20 98 30 98" + // {
  "M56 26V94M100 26V94M56 60H100" + // H
  "M180 36A34 34 0 1 0 190 60H160" + // G
  "M210 22C220 22 220 28 220 38V50C220 56 224 60 230 60C224 60 220 64 220 70V82C220 92 220 98 210 98"; // }
const strokeProps = {
  d: STROKES,
  fill: "none",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: 14,
} as const;
const SRC = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="468" height="180" viewBox="${VIEW_BOX}"><path d="${STROKES}" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
)}`;
const SCALE = 0.7; // ElectricLogo fits the traced shape into 70% of its box; the static SVG uses the same inset.

// Decorative: a faint glass "wire" letterform (server HTML, reduced motion, no WebGL) with the electric current
// running along its edges on large screens. Hidden below lg, where it would push the heading down.
const ElectricMonogram = () => {
  const id = useId();
  const live = useMedia(
    "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  );

  return (
    <div
      aria-hidden="true"
      className="relative hidden h-[220px] w-[360px] shrink-0 lg:block"
    >
      <svg
        viewBox={VIEW_BOX}
        className="absolute drop-shadow-[0_0_14px_rgb(129_140_248/0.45)]"
        style={{
          inset: `${((1 - SCALE) / 2) * 100}%`,
          width: `${SCALE * 100}%`,
          height: `${SCALE * 100}%`,
        }}
        focusable="false"
      >
        <defs>
          <linearGradient id={`${id}-ink`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#c7d2fe" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
          {/* keeps only a thin rim of the thick stroke: an outline of the letters */}
          <mask
            id={`${id}-rim`}
            maskUnits="userSpaceOnUse"
            x="3"
            y="15"
            width="234"
            height="90"
          >
            <path {...strokeProps} stroke="#fff" />
            <path {...strokeProps} stroke="#000" strokeWidth={11} />
          </mask>
        </defs>
        <path {...strokeProps} stroke={`url(#${id}-ink)`} opacity={0.14} />
        <path
          {...strokeProps}
          stroke={`url(#${id}-ink)`}
          mask={`url(#${id}-rim)`}
          opacity={0.85}
        />
      </svg>
      {live && hasWebGL2() && (
        <ElectricLogo
          arcs={0.6}
          bend={0.5}
          color="#dbe4ff"
          crackle={1}
          cursorIntensity={0.6}
          cursorRadius={90}
          flicker={0.4}
          glow={0.8}
          glowColor="#7c83ff"
          intensity={0.8}
          scale={SCALE}
          speed={1.6}
          src={SRC}
          strands={3}
          thickness={1.2}
        />
      )}
    </div>
  );
};

export default ElectricMonogram;
