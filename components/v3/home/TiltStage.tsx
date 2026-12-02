"use client";

import TiltedCard from "@components/reactbits/TiltedCard";
import { useEffect, useState, type ReactNode } from "react";

const TILT_QUERY =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

// Same DOM on server and client; the tilt only switches on for a mouse/trackpad
// without reduced motion, so touch and reduced-motion users get a static stage.
const TiltStage = ({ children }: { children: ReactNode }) => {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(TILT_QUERY);
    const sync = () => setOn(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return (
    <TiltedCard
      containerHeight="100%"
      containerWidth="100%"
      glare={on ? 0.3 : 0}
      gyroscope={false}
      imageHeight="100%"
      imageWidth="100%"
      intro={false}
      parallax={0}
      perspective={2000}
      radius={24}
      rotateAmplitude={on ? 5 : 0}
      scaleOnHover={1}
      shadow={on ? 0.3 : 0}
      showTooltip={false}
    >
      {children}
    </TiltedCard>
  );
};

export default TiltStage;
