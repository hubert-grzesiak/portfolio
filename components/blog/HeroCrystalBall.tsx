"use client";

import dynamic from "next/dynamic";
import { type ReactNode, useSyncExternalStore } from "react";
import { hasWebGL2 } from "@lib/webgl";

// Real dynamic import: ogl and the shaders are fetched only when the ball mounts, never by other routes.
const CrystalizedBall = dynamic(
  () => import("@components/reactbits/CrystalizedBall"),
  { ssr: false },
);

// Only from lg up is there room beside the title (a bright rim behind text would hurt contrast).
const QUERY = "(min-width: 1024px)";
const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};
const canRender = () =>
  window.matchMedia(QUERY).matches && hasWebGL2();

/** /blog hero decor: the React Bits crystal ball on wide screens, `fallback` (SSR, narrow screens, no WebGL2). */
export function HeroCrystalBall({ fallback }: { fallback: ReactNode }) {
  const show = useSyncExternalStore(subscribe, canRender, () => false);
  if (!show) return fallback;

  return (
    // Centred on the orbit rings (their centre sits 270px down, 134px in from the section edge), clear of
    // the h1 text. pointer-events-none is fine: the ball reads the pointer from window events against its
    // own rect, so hovering it (even where the h1 box overlaps) swirls the dust and a click kicks it.
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-[90px] -right-[46px] -z-10 h-[360px] w-[360px] xl:top-[50px] xl:-right-[86px] xl:h-[440px] xl:w-[440px]"
    >
      <CrystalizedBall
        preset="nebula"
        color="#8b84ff"
        size={0.66}
        strands={6}
        crackle={0.8}
        flares={0.6}
        glow={0.9}
        sparks={0.6}
        particleCount={16000}
        haze={0.7}
        dustSpeed={1.2}
        speed={1}
        hoverStrength={1}
      />
    </div>
  );
}
