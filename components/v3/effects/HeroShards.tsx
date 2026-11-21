"use client";

import dynamic from "next/dynamic";
import { useState, type ReactNode } from "react";
import { useMedia } from "./useMedia";

// Own chunk: vgpu (~64 KB gzip with AeroShards) loads only when this renders, so other routes never pay for it.
const AeroShards = dynamic(() => import("@components/reactbits/AeroShards"), {
  ssr: false,
});

// WebGPU glass shards drifting down the right side of a hero, faded out before they reach the text on the left.
// Server HTML, phones/tablets, reduced motion, browsers without WebGPU and GPU errors all keep `fallback`.
const HeroShards = ({
  className,
  fallback,
}: {
  className: string;
  fallback: ReactNode;
}) => {
  const wide = useMedia(
    "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  );
  const mouse = useMedia("(hover: hover) and (pointer: fine)");
  const [failed, setFailed] = useState(false);

  // `wide` is false on the server, so `navigator` is only read in the browser
  if (!wide || failed || !("gpu" in navigator)) return fallback;

  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        maskImage:
          "radial-gradient(ellipse 46% 50% at 82% 50%, #000 30%, transparent 100%), linear-gradient(transparent 80px, #000 200px)",
        maskComposite: "intersect",
      }}
    >
      <AeroShards
        accentColor="#8b5cf6"
        count={700}
        dpr={1.5}
        glow={0.3}
        grain={0}
        markers="none"
        mouseInteraction={mouse}
        mouseStrength={0.4}
        onError={() => setFailed(true)}
        parallax={0.4}
        placement="right"
        shardColor="#7d8cff"
        speed={0.6}
        vignette={0}
      />
    </div>
  );
};

export default HeroShards;
