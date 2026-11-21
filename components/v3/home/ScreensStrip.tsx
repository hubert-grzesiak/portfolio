"use client";

import type { FlexCarouselItem } from "@components/reactbits/FlexCarousel";
import { hasWebGL2 } from "@lib/webgl";
import { Pause, Play } from "lucide-react";
import dynamic from "next/dynamic";
import Image, { getImageProps, type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import palletsHome from "../../../public/images/projects/pallets-new-desktop.png";
import palletsProduct from "../../../public/images/projects/pallets-new-inner.png";
import parafiaHome from "../../../public/images/projects/parafia-desktop.png";
import parafiaNews from "../../../public/images/projects/parafia-inner.png";
import restlySearch from "../../../public/images/projects/restly-bg-project.png";

// ogl and the shaders load only on this page, and only once the strip is close to the viewport.
const FlexCarousel = dynamic(
  () => import("@components/reactbits/FlexCarousel"),
  { ssr: false },
);

const screens: Array<{
  image: StaticImageData;
  title: string;
  subtitle: string;
}> = [
  { image: parafiaHome, title: "Parafia Latowice", subtitle: "Home page" },
  { image: palletsHome, title: "Pallets Service", subtitle: "Home page" },
  {
    image: restlySearch,
    title: "Restly",
    subtitle: "Map search with listings",
  },
  {
    image: parafiaNews,
    title: "Parafia Latowice",
    subtitle: "Parish announcements",
  },
  { image: palletsProduct, title: "Pallets Service", subtitle: "Product page" },
];

// Cards are at most ~600 CSS px wide; width 600 makes getImageProps return the 1200w (2x) optimized URL.
const items: FlexCarouselItem[] = screens.map(({ image, title, subtitle }) => ({
  src: getImageProps({ src: image, alt: "", width: 600 }).props.src,
  alt: `${title}: ${subtitle}`,
  title,
  subtitle,
}));

// SSR, reduced motion and no-WebGL2 get a static, natively scrollable row; everyone else gets the
// WebGL carousel, which pauses itself off screen and in hidden tabs.
const ScreensStrip = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [webgl, setWebgl] = useState(false);
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const small = window.matchMedia("(max-width: 639px)");
    const sync = () => {
      setWebgl(!motion.matches && hasWebGL2());
      setNarrow(small.matches);
    };
    sync();
    motion.addEventListener("change", sync);
    small.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      small.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!webgl || !el) return;
    // mount ahead of time; autoplay (which keeps the render loop running) only while the strip is mid-viewport,
    // so it is idle by the time the CTA waves further down come into view
    const mount = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setNear(true),
      {
        rootMargin: "600px 0px",
      },
    );
    const play = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      {
        rootMargin: "-40% 0px",
      },
    );
    mount.observe(el);
    play.observe(el);
    return () => {
      mount.disconnect();
      play.disconnect();
    };
  }, [webgl]);

  // ARIA carousel pattern: no live announcements while it rotates on its own
  useEffect(() => {
    ref.current
      ?.querySelector("[aria-live]")
      ?.setAttribute("aria-live", playing && inView ? "off" : "polite");
  }, [playing, inView, near]);

  return (
    <>
      <div
        className="relative isolate h-[320px] text-white sm:h-[400px] lg:h-[470px]"
        ref={ref}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[12%] bottom-[12%] -z-10 bg-[radial-gradient(45%_55%_at_50%_50%,rgb(86_120_255/0.2),transparent_70%),radial-gradient(30%_40%_at_78%_60%,rgb(150_110_255/0.14),transparent_70%),radial-gradient(28%_40%_at_20%_40%,rgb(70_200_255/0.1),transparent_70%)]"
        />
        {webgl && near && (
          <FlexCarousel
            items={items}
            preset="arch"
            bend={0.2}
            // the lens scales with width; on phones a wider lens keeps the centred card flat and bends only the neighbours
            lensWidth={narrow ? 1 : undefined}
            lensHeight={narrow ? 1 : undefined}
            intro="bloom"
            cardHeight={narrow ? 0.46 : 0.54}
            gap={16}
            radius={16}
            dispersion={0.3}
            autoplay={playing && inView}
            interval={4}
            captureWheel={false}
            style={{ overscrollBehaviorY: "auto" }}
            className="focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white/70 focus-visible:outline-solid [&_canvas]:[mask-image:linear-gradient(to_right,transparent,#000_7%,#000_93%,transparent),linear-gradient(transparent,#000_16%,#000_84%,transparent)] [&_canvas]:[mask-composite:intersect]"
          />
        )}
        <ul
          aria-label="Selected screens"
          className={
            webgl
              ? "sr-only"
              : `flex h-full snap-x snap-mandatory [scrollbar-width:none] items-center gap-4 overflow-x-auto [mask-image:linear-gradient(to_right,transparent,#000_7%,#000_93%,transparent)] px-[7vw] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white/70`
          }
          tabIndex={webgl ? undefined : 0}
        >
          {screens.map(({ image, title, subtitle }) => (
            <li
              className="flex h-1/2 shrink-0 snap-center flex-col items-center"
              key={image.src}
            >
              {!webgl && (
                <Image
                  src={image}
                  alt=""
                  sizes="(min-width: 1024px) 480px, (min-width: 640px) 390px, 280px"
                  className="h-full w-auto rounded-[16px] ring-1 ring-white/10"
                />
              )}
              <p className="mt-3 text-center text-[13px] leading-5">
                <span className="block font-medium text-white">{title}</span>{" "}
                <span className="block text-white/70">{subtitle}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>

      {webgl && (
        <div className="mx-auto mt-2 flex max-w-[1120px] items-center justify-between gap-4 px-5 sm:px-6">
          <p className="text-[13px] leading-5 text-white/60">
            Drag, swipe or use the arrow keys.
          </p>
          <button
            className="liquid-glass inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-[13px] font-semibold text-white transition-colors hover:[--glass-fill:rgb(255_255_255/0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
            type="button"
            aria-label={`${playing ? "Pause" : "Play"} automatic scrolling`}
            onClick={() => setPlaying(!playing)}
          >
            {playing ? (
              <Pause className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4" aria-hidden="true" />
            )}
            {playing ? "Pause" : "Play"}
          </button>
        </div>
      )}
    </>
  );
};

export default ScreensStrip;
