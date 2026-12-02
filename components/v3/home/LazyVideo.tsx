"use client";

import type { VideoHTMLAttributes } from "react";
import { useEffect, useRef, useState } from "react";

type LazyVideoProps = Omit<
  VideoHTMLAttributes<HTMLVideoElement>,
  "autoPlay" | "children" | "preload" | "src"
> & {
  eager?: boolean;
  preload?: "auto" | "metadata" | "none";
  rootMargin?: string;
  sources?: Array<{
    src: string;
    media?: string;
    type?: string;
  }>;
  src: string;
};

const LazyVideo = ({
  className,
  eager = false,
  onError,
  poster,
  preload,
  rootMargin = "420px 0px",
  sources,
  src,
  ...props
}: LazyVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isVisible, setIsVisible] = useState(eager);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;

    if (!video || !("IntersectionObserver" in window)) {
      setShouldLoad(true);
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const nextVisible = entry.isIntersecting;

        setIsVisible(nextVisible);

        if (nextVisible && !eager) {
          setShouldLoad(true);
        }
      },
      {
        rootMargin,
        threshold: 0.01,
      },
    );

    observer.observe(video);

    if (!eager) {
      return () => observer.disconnect();
    }

    // Attach sources after window load so the video stream does not compete
    // with the poster (LCP), fonts and JS.
    const load = () => setShouldLoad(true);

    if (document.readyState === "complete") {
      load();
    } else {
      window.addEventListener("load", load, { once: true });
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("load", load);
    };
  }, [eager, rootMargin]);

  useEffect(() => {
    const video = videoRef.current;

    if (!video || !shouldLoad) {
      return;
    }

    // Reduced motion: stay paused on the poster / first frame.
    if (
      isVisible &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      void video.play().catch(() => undefined);
      return;
    }

    video.pause();
  }, [isVisible, shouldLoad]);

  if (hasError && poster) {
    return <img aria-hidden="true" alt="" className={className} src={poster} />;
  }

  return (
    <video
      className={className}
      onError={(event) => {
        // React also routes <source> errors here; a <source> whose media query
        // doesn't match "fails" too, so only fall back once no source is left.
        if (
          event.target !== event.currentTarget &&
          event.currentTarget.networkState !==
            HTMLMediaElement.NETWORK_NO_SOURCE
        ) {
          return;
        }

        setHasError(true);
        onError?.(event);
      }}
      // below-the-fold posters wait until the video is near the viewport
      poster={eager || shouldLoad ? poster : undefined}
      ref={videoRef}
      aria-hidden="true"
      muted
      loop
      playsInline
      preload={preload ?? (eager ? "metadata" : "none")}
      {...props}
    >
      {shouldLoad && sources
        ? sources.map((source) => (
            <source
              key={`${source.src}-${source.media ?? "default"}`}
              {...source}
            />
          ))
        : null}
      {shouldLoad && !sources ? <source src={src} /> : null}
    </video>
  );
};

export default LazyVideo;
