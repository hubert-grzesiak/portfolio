import type { CSSProperties } from "react";

// One calm pass through the topics, then it rests on the last one; static for reduced motion.
// Server HTML shows the first topic; screen readers get the whole list once, never the rotation.
export function RotatingTopics({ topics }: { topics: string[] }) {
  return (
    <>
      <span className="sr-only">{topics.join(", ")}.</span>
      {/* Every topic sits invisibly in one grid cell, so the widest one reserves the space: no layout shift. */}
      <span aria-hidden="true" className="inline-grid whitespace-nowrap">
        {topics.map((topic, index) => (
          <span
            key={topic}
            className="blog-topic col-start-1 row-start-1"
            style={{ "--start": `${index * 1.8}s` } as CSSProperties}
          >
            {topic}
          </span>
        ))}
      </span>
    </>
  );
}
