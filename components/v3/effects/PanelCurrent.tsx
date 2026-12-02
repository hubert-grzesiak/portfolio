"use client";

import dynamic from "next/dynamic";
import { useMedia } from "./useMedia";

const ElectricBorder = dynamic(
  () => import("@components/reactbits/ElectricBorder"),
  { ssr: false },
);

// Electric current along a glass panel's rim. Drop it as the last child of the panel's `relative` wrapper:
// it is a pointer-transparent overlay, so the form underneath keeps every click, tap and focus.
// The thin static glow is the server render, the reduced-motion result and the no-WebGL fallback.
const PanelCurrent = ({ radius = 32 }: { radius?: number }) => {
  // phones keep the static glow: the panel never scrolls fully off screen here, so the loop would never pause
  const live = useMedia(
    "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 shadow-[0_0_0_1px_rgb(165_180_252/0.22),0_0_28px_-6px_rgb(129_140_248/0.35)]"
      style={{ borderRadius: radius }}
    >
      {live && (
        <ElectricBorder
          arcs={0.35}
          borderRadius={radius}
          chaos={0.3}
          className="h-full w-full"
          color="#9db4ff"
          cursorRadius={120}
          flicker={0.25}
          glow={0.7}
          glowColor="#8b5cf6"
          intensity={0.55}
          speed={0.55}
          spread={0.35}
          strands={2}
          thickness={1.1}
        />
      )}
    </div>
  );
};

export default PanelCurrent;
