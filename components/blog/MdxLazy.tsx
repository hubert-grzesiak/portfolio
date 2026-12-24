"use client";
import dynamic from "next/dynamic";

export const FileTree = dynamic(() =>
  import("./mdx/FileTree").then((m) => m.FileTree),
);
export const GlassDemo = dynamic(() =>
  import("./mdx/GlassDemo").then((m) => m.GlassDemo),
);
