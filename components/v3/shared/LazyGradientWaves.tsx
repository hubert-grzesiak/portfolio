"use client";

import { useInView } from "framer-motion";
import dynamic from "next/dynamic";
import { useRef, type ComponentProps } from "react";

const GradientWaves = dynamic(
  () => import("@components/reactbits/GradientWaves"),
  { ssr: false },
);

const LazyGradientWaves = (props: ComponentProps<typeof GradientWaves>) => {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "600px 0px" });

  return (
    <div className="h-full w-full" ref={ref}>
      {near && <GradientWaves {...props} />}
    </div>
  );
};

export default LazyGradientWaves;
