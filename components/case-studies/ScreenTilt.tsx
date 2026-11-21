"use client";

import TiltedCard from "@components/reactbits/TiltedCard";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

const TILT_QUERY =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

// Same DOM on server and client; tilt and glare only switch on for a mouse/trackpad without
// reduced motion, so touch and reduced-motion users get the same picture, static.
// children fill the tilting screen; overlay floats in front of it (translateZ) and may overflow it.
const ScreenTilt = ({
  children,
  overlay,
  className,
  style,
}: {
  children: ReactNode;
  overlay?: ReactNode;
  className?: string;
  style?: CSSProperties;
}) => {
  const box = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(TILT_QUERY);
    const sync = () => setOn(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const node = box.current;
    const img = node?.querySelector<HTMLImageElement>(
      ".tilted-card__front img",
    );
    if (!on || !node || !img) return;
    // mask the glare with the already loaded screen image, so transparent mockup edges are not lit
    const mask = () =>
      node.style.setProperty("--screen-mask", `url("${img.currentSrc}")`);
    if (img.complete) mask();
    else img.addEventListener("load", mask, { once: true });
    return () => img.removeEventListener("load", mask);
  }, [on]);

  return (
    <div className={className} ref={box} style={style}>
      <TiltedCard
        // the face clips its children, so the drop-shadow sits on the face; rim and edge highlight would outline transparent mockups
        className="[&_.tilted-card\_\_front]:drop-shadow-[0_24px_40px_rgb(0_0_0/0.55)] [&_.tilted-card\_\_rim]:hidden [&_.tilted-card\_\_rim+span]:hidden [&_span:has(+.tilted-card\_\_rim)]:[mask:var(--screen-mask)_center/100%_100%_no-repeat]"
        containerHeight="100%"
        containerWidth="100%"
        displayOverlayContent={Boolean(overlay)}
        glare={on ? 0.22 : 0}
        gyroscope={false}
        imageHeight="100%"
        imageWidth="100%"
        intro={false}
        overlayContent={overlay}
        overlayDepth={24}
        perspective={1200}
        radius={12}
        rotateAmplitude={on ? 6 : 0}
        scaleOnHover={on ? 1.02 : 1}
        shadow={0}
        showTooltip={false}
      >
        {children}
      </TiltedCard>
    </div>
  );
};

export default ScreenTilt;
