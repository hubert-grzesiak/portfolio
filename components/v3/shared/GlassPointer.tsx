"use client";

import { useEffect } from "react";

// One document listener moves the specular sheen of whichever glass surface is under the pointer.
const GlassPointer = () => {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;

    let frame = 0;
    let last: PointerEvent | null = null;

    const update = () => {
      frame = 0;
      const target = last?.target;
      if (!last || !(target instanceof Element)) return;

      const glass = target.closest<HTMLElement>(
        ".liquid-glass, .liquid-glass-strong",
      );
      if (!glass) return;

      const rect = glass.getBoundingClientRect();
      glass.style.setProperty("--glass-x", `${last.clientX - rect.left}px`);
      glass.style.setProperty("--glass-y", `${last.clientY - rect.top}px`);
    };

    const onMove = (event: PointerEvent) => {
      last = event;
      if (!frame) frame = requestAnimationFrame(update);
    };

    document.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
};

export default GlassPointer;
