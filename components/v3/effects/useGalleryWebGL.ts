"use client";

import { hasWebGL2 } from "@lib/webgl";
import { useEffect, useState, type RefObject } from "react";
import { useMedia } from "./useMedia";

// Even probing WebGL can stall a cold page.
export function useGalleryWebGL(ref: RefObject<HTMLDivElement | null>) {
  const enabled = useMedia("(prefers-reduced-motion: no-preference)");
  const [supported, setSupported] = useState<boolean>();

  useEffect(() => {
    if (!enabled || supported !== undefined || !ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setSupported(hasWebGL2());
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [enabled, supported, ref]);

  // While pending, avoid downloading both native and WebGL images.
  return enabled ? supported : false;
}
