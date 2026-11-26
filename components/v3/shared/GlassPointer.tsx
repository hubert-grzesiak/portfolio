"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";

const GLASS = ".liquid-glass, .liquid-glass-strong";
const targeted = new WeakSet<Element>();

const syncNested = (root: ParentNode) => {
  for (const el of root.querySelectorAll<HTMLElement>(GLASS)) {
    if (targeted.has(el)) continue;
    const parent = el.parentElement?.closest<HTMLElement>(GLASS);
    const x = parent?.style.getPropertyValue("--glass-x");
    if (!parent || !x) continue;
    el.style.setProperty("--glass-x", x);
    el.style.setProperty(
      "--glass-y",
      parent.style.getPropertyValue("--glass-y"),
    );
  }
};

// One document listener moves the specular sheen of whichever glass surface is under the pointer.
const GlassPointer = () => {
  const pathname = usePathname();

  useLayoutEffect(() => syncNested(document), [pathname]);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;

    let frame = 0;
    let last: PointerEvent | null = null;

    const update = () => {
      frame = 0;
      const target = last?.target;
      if (!last || !(target instanceof Element)) return;

      const glass = target.closest<HTMLElement>(GLASS);
      if (!glass) return;

      targeted.add(glass);
      const rect = glass.getBoundingClientRect();
      glass.style.setProperty("--glass-x", `${last.clientX - rect.left}px`);
      glass.style.setProperty("--glass-y", `${last.clientY - rect.top}px`);
      syncNested(glass);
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
