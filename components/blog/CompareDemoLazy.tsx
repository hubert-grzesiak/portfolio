"use client";
import dynamic from "next/dynamic";

// Client boundary so the tsparticles/framer chunk is a real dynamic import, loaded only by posts that render <CompareDemo />.
export const CompareDemo = dynamic(() =>
  import("./CompareDemo").then((m) => m.CompareDemo),
);
