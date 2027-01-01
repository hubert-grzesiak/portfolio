"use client";

import {
  IconPlayerPauseFilled,
  IconPlayerPlayFilled,
} from "@tabler/icons-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./coast.module.css";
import PaperPlane from "./PaperPlane";
import BaySky from "./BaySky";
import sky from "./sky.module.css";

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

  useEffect(() => {
    if (!bay || !running) return;
    const hero = scene.current!.parentElement!;
    const plane = hero.querySelector<HTMLButtonElement>(`.${styles.plane}`);
    const follow = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const { left, top, width, height } = hero.getBoundingClientRect();
      const x = (2 * (event.clientX - left)) / width - 1;
      const y = (2 * (event.clientY - top)) / height - 1;
      if (plane) {
        const bounds = plane.getBoundingClientRect();
        const dx = event.clientX - (bounds.left + bounds.width / 2);
        const dy = event.clientY - (bounds.top + bounds.height / 2);
        // Project across the plane's -26° heading. Soften the turn near its nose.
        const turn = (0.44 * dx + 0.9 * dy) / Math.hypot(dx, dy, 140);
        plane.style.setProperty("--turn", turn.toFixed(3));
      }
      hero.style.setProperty("--look-x", x.toFixed(3));
      hero.style.setProperty("--look-y", y.toFixed(3));
    };
    const reset = () => {
      plane?.style.removeProperty("--turn");
      hero.style.removeProperty("--look-x");
      hero.style.removeProperty("--look-y");
    };
    hero.addEventListener("pointermove", follow);
    hero.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    return () => {
      hero.removeEventListener("pointermove", follow);
      hero.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      reset();
    };
  }, [bay, running]);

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

  const photo = (
    <picture>
      <source
        media={bay ? "(max-aspect-ratio: 4/5)" : "(max-aspect-ratio: 2/3)"}
        srcSet={bay ? "/big-sur/bay-tall.webp" : "/big-sur/coast-tall.webp"}
      />
      <source
        media={bay ? "(max-aspect-ratio: 3/2)" : "(max-aspect-ratio: 11/10)"}
        srcSet={
          bay ? "/big-sur/bay-tablet.webp" : "/big-sur/coast-portrait.webp"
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
  );

  return (
    <>
      <div
        ref={scene}
        className={styles.scene}
        data-bay={bay}
        data-parallax={bay ? !paused : undefined}
        aria-hidden="true"
        data-playing={running}
      >
        <div className={styles.plate}>
          <div className={styles.horizon}>
            {photo}
            {bay && <BaySky />}
            <div className={styles.highCloud} />
            <div className={styles.mist} />
            <div className={styles.wisps} />
          </div>
          {bay && <div className={styles.slope}>{photo}</div>}
          <canvas ref={canvas} />
          {bay && <div className={sky.dust} />}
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
