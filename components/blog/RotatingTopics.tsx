"use client";

import RotatingText from "@components/reactbits/RotatingText";
import { useReducedMotion } from "framer-motion";

// One calm pass through the topics, then it rests on the last one; static for reduced motion.
// Server HTML shows the first topic; screen readers get the whole list once, never the rotation.
export function RotatingTopics({ topics }: { topics: string[] }) {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <span className="sr-only">{topics.join(", ")}.</span>
      {/* Every topic sits invisibly in one grid cell, so the widest one reserves the space: no layout shift. */}
      <span aria-hidden="true" className="inline-grid whitespace-nowrap">
        {topics.map((topic) => (
          <span key={topic} className="invisible col-start-1 row-start-1">
            {topic}
          </span>
        ))}
        <RotatingText
          texts={topics}
          auto={!reduceMotion}
          loop={false}
          effect="blur"
          blur={6}
          rotationInterval={1800}
          staggerDuration={0.02}
          transition={{ type: "tween", duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          mainClassName="col-start-1 row-start-1"
        />
      </span>
    </>
  );
}
