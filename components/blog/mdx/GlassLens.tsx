"use client";

import GlassSurface from "@/components/reactbits/GlassSurface";
import { useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent, type RefObject } from "react";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const KEYS: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

// Draggable React Bits GlassSurface over the stage image. Position is kept as a share of the free
// space, so the lens stays put relative to the backdrop when the stage resizes.
export default function GlassLens({ backdrop }: { backdrop: RefObject<HTMLImageElement | null> }) {
  const [pos, setPos] = useState({ x: 0.08, y: 0.4 });
  const [dragging, setDragging] = useState(false);
  const lensRef = useRef<HTMLDivElement>(null);
  const grab = useRef({ dx: 0, dy: 0 });

  // free space in px: [width, height] the lens can travel inside the stage
  const room = () => {
    const lens = lensRef.current;
    const stage = lens?.parentElement;
    return lens && stage
      ? [stage.clientWidth - lens.offsetWidth, stage.clientHeight - lens.offsetHeight]
      : null;
  };
  const moveTo = (left: number, top: number) => {
    const r = room();
    if (r) setPos({ x: clamp(left / r[0]), y: clamp(top / r[1]) });
  };
  const stageBox = () => lensRef.current!.parentElement!.getBoundingClientRect();

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return; // right/middle click must not start a drag
    e.currentTarget.setPointerCapture(e.pointerId);
    const box = e.currentTarget.getBoundingClientRect();
    grab.current = { dx: e.clientX - box.left, dy: e.clientY - box.top };
    setDragging(true);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const stage = stageBox();
    moveTo(e.clientX - stage.left - grab.current.dx, e.clientY - stage.top - grab.current.dy);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const dir = KEYS[e.key];
    const r = room();
    if (!dir || !r) return;
    e.preventDefault();
    const step = e.shiftKey ? 64 : 16;
    // from state, not offsetLeft: mid-glide the DOM still reports the old position
    setPos((p) => ({ x: clamp(p.x + (dir[0] * step) / r[0]), y: clamp(p.y + (dir[1] * step) / r[1]) }));
  };
  // tap or click anywhere on the stage glides the lens there (the touch path, since dragging the lens needs aim)
  const onStageClick = (e: MouseEvent<HTMLDivElement>) => {
    const lens = lensRef.current;
    if (!lens) return;
    const stage = stageBox();
    moveTo(
      e.clientX - stage.left - lens.offsetWidth / 2,
      e.clientY - stage.top - lens.offsetHeight / 2,
    );
  };

  return (
    <>
      <div aria-hidden="true" className="absolute inset-0 cursor-crosshair" onClick={onStageClick} />
      <div
        ref={lensRef}
        role="slider"
        tabIndex={0}
        aria-label="Glass lens position"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos.x * 100)}
        aria-valuetext={`${Math.round(pos.x * 100)}% across, ${Math.round(pos.y * 100)}% down`}
        className={`absolute h-[var(--lens-h)] w-[var(--lens-w)] touch-none rounded-[26px] select-none [--lens-h:112px] [--lens-w:176px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70 sm:[--lens-h:150px] sm:[--lens-w:250px] ${
          dragging
            ? "cursor-grabbing"
            : "cursor-grab transition-[left,top] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none"
        }`}
        style={{
          left: `calc((100% - var(--lens-w)) * ${pos.x})`,
          top: `calc((100% - var(--lens-h)) * ${pos.y})`,
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        onLostPointerCapture={() => setDragging(false)}
        onKeyDown={onKeyDown}
      >
        <GlassSurface
          width="100%"
          height="100%"
          borderRadius={26}
          borderWidth={0.08}
          blur={10}
          displace={0.4}
          backgroundOpacity={0.04}
          saturation={1.4}
          distortionScale={-120}
          redOffset={0}
          greenOffset={6}
          blueOffset={12}
          backdrop={backdrop}
        />
      </div>
    </>
  );
}
