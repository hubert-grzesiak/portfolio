"use client";

import CountUp from "@components/reactbits/CountUp";
import { useEffect, useRef, useState, type ComponentProps } from "react";

const MOTION_OK = "(prefers-reduced-motion: no-preference)";

// Server HTML, hydration, reduced motion and tiles already on screen show the final value as plain text.
// Only a tile still below the fold swaps in the count (visual only); the real value stays in an sr-only span.
const StatCount = ({
  value,
  ...count
}: { value: string } & ComponentProps<typeof CountUp>) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const below =
      (ref.current?.getBoundingClientRect().top ?? 0) > window.innerHeight;
    setAnimate(below && window.matchMedia(MOTION_OK).matches);
  }, []);

  return (
    <span ref={ref}>
      {animate ? (
        <>
          <span className="sr-only">{value}</span>
          <span aria-hidden="true">
            <CountUp delay={0.2} duration={1.6} {...count} />
          </span>
        </>
      ) : (
        value
      )}
    </span>
  );
};

export default StatCount;
