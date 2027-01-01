"use client";

import DecryptedText from "@components/reactbits/DecryptedText";
import { useSyncExternalStore } from "react";

const MOTION_OK = "(prefers-reduced-motion: no-preference)";

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(MOTION_OK);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

// Server HTML, hydration and reduced motion keep the plain text; the one-off scramble mounts only after that.
// DecryptedText keeps the real text in an sr-only span, so the accessible name never changes.
export function DecryptOnLoad({ text }: { text: string }) {
  const animate = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(MOTION_OK).matches,
    () => false,
  );

  if (!animate) return text;

  return (
    <DecryptedText
      text={text}
      animateOn="view"
      characters="0123456789"
      speed={60}
      maxIterations={12}
      scrambleColor="rgb(255 255 255 / 0.5)"
    />
  );
}
