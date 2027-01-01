"use client";

import { LazyMotion, MotionConfig, domAnimation, m } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  delay?: number;
}

// Same props on server and client; MotionConfig skips the y transform for
// reduced-motion users while still fading opacity to 1.
// No filter animation: a filter on an ancestor breaks descendants' backdrop-filter.
const Reveal = ({ children, className, delay = 0, ...props }: RevealProps) => (
  <LazyMotion features={domAnimation}>
    <MotionConfig reducedMotion="user">
      <m.div
        className={className}
        initial={{ opacity: 0, y: 28 }}
        transition={{
          delay,
          duration: 0.72,
          ease: [0.16, 1, 0.3, 1],
        }}
        viewport={{
          amount: 0.18,
          margin: "0px 0px -90px 0px",
          once: true,
        }}
        whileInView={{ opacity: 1, y: 0 }}
        {...props}
      >
        {children}
      </m.div>
    </MotionConfig>
  </LazyMotion>
);

export default Reveal;
