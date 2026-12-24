import { useId } from "react";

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

const ElectricMonogram = () => {
  const id = useId();

  return (
    <div
      aria-hidden="true"
      className="relative hidden h-[220px] w-[360px] shrink-0 lg:block"
    >
      <svg
        viewBox={VIEW_BOX}
        className="absolute inset-[15%] size-[70%] [filter:drop-shadow(0_0_4px_#a5b4fc)_drop-shadow(0_0_14px_#818cf8)] motion-safe:animate-in motion-safe:fade-in motion-safe:duration-700"
        focusable="false"
      >
        <defs>
          <linearGradient id={`${id}-ink`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#c7d2fe" />
            <stop offset="100%" stopColor="#e0e7ff" />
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
            <path {...strokeProps} stroke="#000" strokeWidth={10} />
          </mask>
        </defs>
        <path {...strokeProps} stroke={`url(#${id}-ink)`} opacity={0.14} />
        <path
          {...strokeProps}
          stroke={`url(#${id}-ink)`}
          mask={`url(#${id}-rim)`}
        />
      </svg>
    </div>
  );
};

export default ElectricMonogram;
