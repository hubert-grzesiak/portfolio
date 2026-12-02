"use client";

import { hasWebGL2 } from "@lib/webgl";
import { useInView } from "framer-motion";
import dynamic from "next/dynamic";
import Image, { getImageProps, type StaticImageData } from "next/image";
import { useEffect, useRef, useSyncExternalStore } from "react";

const CircularGallery = dynamic(
  () => import("@components/reactbits/CircularGallery"),
  { ssr: false },
);

export type Screen = { src: StaticImageData; title: string; alt: string };

const MOTION_OK = "(prefers-reduced-motion: no-preference)";
const LABEL = "Project screenshots";

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(MOTION_OK);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

const motionOk = () => window.matchMedia(MOTION_OK).matches;

// Server HTML, no-WebGL and reduced-motion visitors keep a native scroll-snap row of real images;
// the WebGL gallery replaces it after hydration inside the same fixed-height box, so nothing shifts.
const ScreensGallery = ({ screens }: { screens: Screen[] }) => {
  const box = useRef<HTMLDivElement>(null);
  const motion = useSyncExternalStore(subscribe, motionOk, () => false);
  const near = useInView(box, { once: true, margin: "1000px 0px" });
  const gallery = motion && near && hasWebGL2();

  useEffect(() => {
    const node = box.current;
    if (!gallery || !node) return;
    // CircularGallery turns the vertical wheel into sideways scrolling (a scroll trap mid-page);
    // stop it before it gets there so the page scrolls; horizontal trackpad swipes still browse.
    const passVertical = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) >= Math.abs(event.deltaX))
        event.stopPropagation();
    };
    node.addEventListener("wheel", passVertical, {
      capture: true,
      passive: true,
    });
    return () =>
      node.removeEventListener("wheel", passVertical, { capture: true });
  }, [gallery]);

  return (
    <div ref={box} className="h-[300px] sm:h-[520px]">
      {motion && !near ? null : gallery ? (
        <CircularGallery
          aria-label={LABEL}
          bend={1.4}
          borderRadius={0.05}
          font="500 26px var(--font-inter), system-ui, sans-serif"
          itemAspect={1.6}
          items={screens.map(({ src, title, alt }) => ({
            // the optimized ~1080w WebP/AVIF from next/image, not the full-size PNG
            image: getImageProps({ src, alt, width: 540 }).props.src,
            text: title,
          }))}
          textColor="rgba(255, 255, 255, 0.8)"
          wave={0.4}
        />
      ) : (
        <ul
          aria-label={LABEL}
          className="flex h-full snap-x snap-mandatory items-center gap-5 overflow-x-auto rounded-[24px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
          // keyboard users can scroll the row with the arrow keys
          tabIndex={0}
        >
          {screens.map(({ src, title, alt }) => (
            <li className="w-[min(80%,560px)] shrink-0 snap-center" key={title}>
              <figure>
                <Image
                  src={src}
                  alt={alt}
                  sizes="(min-width: 640px) 560px, 80vw"
                  className="h-auto w-full rounded-[16px]"
                />
                <figcaption className="mt-3 text-[14px] leading-6 font-medium text-white/80">
                  {title}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ScreensGallery;
