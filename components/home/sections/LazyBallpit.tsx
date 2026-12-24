"use client";
import { useEffect, useState, type ComponentType } from "react";

type BallpitProps = Record<string, unknown>;

const load = typeof window === "undefined" ? null : import("./Ballpit");

const LazyBallpit = (props: BallpitProps) => {
  const [Ballpit, setBallpit] = useState<ComponentType<BallpitProps> | null>(null);

  useEffect(() => {
    load?.then((m) => setBallpit(() => m.default));
  }, []);

  return Ballpit ? <Ballpit {...props} /> : null;
};

export default LazyBallpit;
