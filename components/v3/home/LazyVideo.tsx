"use client";

import { useMedia } from "@components/v3/effects/useMedia";
import { useInView } from "framer-motion";
import type { VideoHTMLAttributes } from "react";
import { useEffect, useRef, useState } from "react";

type LazyVideoProps = Omit<
  VideoHTMLAttributes<HTMLVideoElement>,
  "autoPlay" | "children" | "preload" | "src"
> & {
  eager?: boolean;
  preload?: "auto" | "metadata" | "none";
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
  sources,
  src,
  ...props
}: LazyVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isVisible = useInView(videoRef);
  const motion = useMedia("(prefers-reduced-motion: no-preference)");
  const [shouldLoad, setShouldLoad] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (shouldLoad || !isVisible || !motion) return;
    // Let the poster, fonts and JS finish before attaching video sources.
    const load = () => setShouldLoad(true);
    if (document.readyState === "complete") {
      load();
      return;
    }
    window.addEventListener("load", load, { once: true });
    return () => window.removeEventListener("load", load);
  }, [isVisible, motion, shouldLoad]);

  useEffect(() => {
    const video = videoRef.current;

    if (!video || !shouldLoad) {
      return;
    }

    const sync = () => {
      if (motion && isVisible && !document.hidden) {
        void video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, [motion, isVisible, shouldLoad]);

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
      poster={eager || isVisible || shouldLoad ? poster : undefined}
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
