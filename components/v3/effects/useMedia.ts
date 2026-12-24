"use client";

import { useCallback, useSyncExternalStore } from "react";

// Server HTML and hydration always read `false`, so client-only effects mount after hydration without a mismatch.
export const useMedia = (query: string) => {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
};
