"use client";

import { m, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Fragment, useRef, type ReactNode } from "react";

type Part = string | { em: string };

// how many words are mid-fade at any moment; higher = softer wave
const WAVE = 4;

const Word = ({
  progress,
  range,
  children,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  children: ReactNode;
}) => {
  const opacity = useTransform(progress, range, [0.55, 1]);

  // plain inline spans keep the heading one continuous text for screen readers and copy/paste
  return (
    <m.span
      className="motion-reduce:opacity-100! contrast-more:opacity-100!"
      style={{ opacity }}
    >
      {children}
    </m.span>
  );
};

// Apple-style scroll reveal: words go from dim to white as the block nears the viewport centre.
// Must render inside a LazyMotion provider (Reveal supplies one).
const ScrollWords = ({
  parts,
  emClassName,
}: {
  parts: Part[];
  emClassName?: string;
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "center 0.6"],
  });

  const tokens = parts.map((part) =>
    (typeof part === "string" ? part : part.em).split(/(\s+)/),
  );
  const total = tokens.flat().filter((token) => token.trim()).length + WAVE;
  let index = 0;

  const words = (list: string[]) =>
    list.map((token, key) => {
      if (!token.trim()) return token;
      const start = index++ / total;

      return (
        <Word
          key={key}
          progress={scrollYProgress}
          range={[start, start + WAVE / total]}
        >
          {token}
        </Word>
      );
    });

  return (
    <span className="block" ref={ref}>
      {parts.map((part, key) =>
        typeof part === "string" ? (
          <Fragment key={key}>{words(tokens[key])}</Fragment>
        ) : (
          <span className={emClassName} key={key}>
            {words(tokens[key])}
          </span>
        ),
      )}
    </span>
  );
};

export default ScrollWords;
