"use client";
import dynamic from "next/dynamic";

// Only load the interactive slider in posts that use it.
export const CompareDemo = dynamic(() =>
  import("./CompareDemo").then((m) => m.CompareDemo),
);
