"use client";

/*
 * Heading accent: outlined letters draw themselves on, then flood with fill. Adapted from React Bits
 * StrokeText (https://reactbits.dev/text-animations/stroke-text): same draw/wipe idea, rebuilt as a
 * temporary overlay on the real heading text (so the words stay in the SSR HTML, wrap with the heading
 * and scale with its font size) and animated with the Web Animations API instead of GSAP.
 * Copyright (c) 2026 David Haz. MIT + Commons Clause License Condition v1.0:
 * https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md
 */

import { useEffect, useId, useRef, useState } from "react";

const DRAW = 1100; // ms per letter outline
const STAGGER = 70; // ms between letters
const WIPE = 650; // ms for the fill to flood in
const INTRO_WAIT = 1700; // the first-visit FruitIntro overlay covers the page this long

// The resting look (server HTML, reduced motion, and after the draw): tinted fill + thin outline.
// The SVG overlay below draws exactly this, then is removed so the heading text is not duplicated.
const STATIC =
  "text-[#e3e8ff] [-webkit-text-stroke:0.018em_#9fb0ff] forced-colors:text-[CanvasText] forced-colors:[-webkit-text-stroke:0]";

// Same look for words that animate their own opacity (the About sentence), without the draw.
export const accentWords =
  "[&>span]:text-[#e3e8ff] [&>span]:[-webkit-text-stroke:0.018em_#9fb0ff]";

type Box = { w: number; h: number; base: number; size: number; font: React.CSSProperties; wait: number };

const Accent = ({ children }: { children: string }) => {
  const id = useId();
  const root = useRef<HTMLSpanElement>(null);
  const baseline = useRef<HTMLSpanElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [box, setBox] = useState<Box | null>(null);

  // Once, when the heading first comes on screen: measure the real text and mount the drawing overlay.
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      const cs = getComputedStyle(el);
      const size = parseFloat(cs.fontSize);
      const intro = document.querySelector(".fruit-intro");
      const introShowing = intro !== null && getComputedStyle(intro).display !== "none";
      setBox({
        w: el.offsetWidth,
        h: el.offsetHeight,
        base: baseline.current?.offsetTop ?? size,
        size,
        font: {
          fontFamily: cs.fontFamily,
          fontWeight: cs.fontWeight,
          fontSize: cs.fontSize,
          letterSpacing: cs.letterSpacing,
          whiteSpace: "pre",
        },
        wait: introShowing ? Math.max(0, INTRO_WAIT - performance.now()) : 0,
      });
    });
    seen.observe(el);
    return () => seen.disconnect();
  }, [children]);

  // Draw the outlines letter by letter, flood the fill, then drop the overlay.
  useEffect(() => {
    const art = svg.current;
    if (!box || !art) return;

    const dash = box.size * 7;
    const letters = [...art.querySelectorAll<SVGTSpanElement>("[data-letter]")];
    const wipe = art.querySelector<SVGRectElement>("[data-wipe]");
    const running = letters.map((letter, i) =>
      letter.animate([{ strokeDashoffset: dash }, { strokeDashoffset: 0 }], {
        duration: DRAW,
        delay: box.wait + i * STAGGER,
        easing: "cubic-bezier(0.33, 1, 0.68, 1)",
        fill: "both",
      }),
    );
    if (wipe) {
      running.push(
        wipe.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], {
          duration: WIPE,
          delay: box.wait + DRAW + letters.length * STAGGER * 0.6,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          fill: "both",
        }),
      );
    }

    let alive = true;
    Promise.all(running.map((a) => a.finished))
      .then(() => alive && setBox(null))
      .catch(() => {});

    return () => {
      alive = false;
      running.forEach((a) => a.cancel());
    };
  }, [box]);

  return (
    <span
      ref={root}
      className={`relative inline-block whitespace-nowrap ${STATIC}`}
      // while the overlay draws, the real words keep their place (copy, search, screen readers) but go invisible
      style={box ? { color: "transparent", WebkitTextStroke: "0" } : undefined}
    >
      {children}
      <span ref={baseline} className="inline-block h-0 w-0 align-baseline" />
      {box && (
        <svg
          ref={svg}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 overflow-visible"
          width={box.w}
          height={box.h}
          viewBox={`0 0 ${box.w} ${box.h}`}
        >
          <defs>
            <clipPath id={`${id}-wipe`}>
              <rect
                data-wipe=""
                x="0"
                y={-box.h}
                width={box.w + box.size}
                height={box.h * 3}
                style={{ transformBox: "fill-box", transformOrigin: "left", transform: "scaleX(0)" }}
              />
            </clipPath>
          </defs>
          <text x="0" y={box.base} fill="#e3e8ff" clipPath={`url(#${id}-wipe)`} style={box.font}>
            {children}
          </text>
          <text
            x="0"
            y={box.base}
            fill="none"
            stroke="#9fb0ff"
            strokeWidth={box.size * 0.018}
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeDasharray={box.size * 7}
            style={box.font}
          >
            {Array.from(children).map((letter, i) => (
              <tspan data-letter="" key={i} style={{ strokeDashoffset: box.size * 7 }}>
                {letter}
              </tspan>
            ))}
          </text>
        </svg>
      )}
    </span>
  );
};

export default Accent;
