"use client";

import {
  IconPlayerPauseFilled,
  IconPlayerPlayFilled,
} from "@tabler/icons-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./coast.module.css";
import PaperPlane from "./PaperPlane";

export default function Landscape({ bay }: { bay: boolean }) {
  const scene = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(true);
  const [visible, setVisible] = useState(true);
  const running = visible && !paused;

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const followPreference = () => setPaused(motion.matches);
    followPreference();
    motion.addEventListener("change", followPreference);
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(scene.current!);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", followPreference);
    };
  }, []);

  const animation =
    useRef<ReturnType<typeof import("./wind").createWind>>(null);
  useEffect(() => {
    if (!running) return;
    let active = true;
    import("./wind").then(({ createWind }) => {
      if (!active) return;
      animation.current ??= createWind(canvas.current!, bay);
      animation.current?.play();
    });
    return () => {
      active = false;
      animation.current?.pause();
    };
  }, [running, bay]);

  useEffect(() => () => animation.current?.dispose(), []);

  return (
    <>
      <div
        ref={scene}
        className={styles.scene}
        data-bay={bay}
        aria-hidden="true"
        data-playing={running}
      >
        <div className={styles.plate}>
          <picture>
            <source
              media={
                bay ? "(max-aspect-ratio: 4/5)" : "(max-aspect-ratio: 2/3)"
              }
              srcSet={
                bay ? "/big-sur/bay-tall.webp" : "/big-sur/coast-tall.webp"
              }
            />
            <source
              media={
                bay ? "(max-aspect-ratio: 3/2)" : "(max-aspect-ratio: 11/10)"
              }
              srcSet={
                bay
                  ? "/big-sur/bay-tablet.webp"
                  : "/big-sur/coast-portrait.webp"
              }
            />
            <Image
              src={bay ? "/big-sur/bay.webp" : "/big-sur/coast.webp"}
              alt=""
              fill
              unoptimized
              loading="eager"
              fetchPriority="high"
            />
          </picture>
          <div className={styles.highCloud} />
          <div className={styles.mist} />
          <div className={styles.wisps} />
          <canvas ref={canvas} />
        </div>
      </div>
      <PaperPlane bay={bay} running={running} />
      <div className={styles.bank} aria-hidden="true" data-playing={running} />
      <button
        type="button"
        className={styles.toggle}
        aria-label={paused ? "Play animation" : "Pause animation"}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? <IconPlayerPlayFilled /> : <IconPlayerPauseFilled />}
      </button>
    </>
  );
}
