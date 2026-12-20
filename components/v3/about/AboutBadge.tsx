"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { PORTRAIT_SRC } from "@lib/portrait";

// The strap and badge swing together. Only the card turns over.
export default function AboutBadge({
  className,
  year,
}: {
  className: string;
  year: number;
}) {
  const [flipped, setFlipped] = useState(false);
  const hanger = useRef<HTMLDivElement>(null);
  const drag = useRef({ start: 0, moved: false });

  return (
    <div className={className}>
      <div
        ref={hanger}
        className="flex h-full origin-top flex-col items-center motion-safe:rotate-[var(--swing,0deg)] motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(.3,1.7,.5,1)]"
      >
        <span
          aria-hidden="true"
          className="flex h-[25%] w-8 items-center justify-center overflow-hidden bg-linear-to-r from-[#5f3d2c] via-[#a15e39] to-[#5f3d2c] text-[10px] font-semibold tracking-[.2em] whitespace-nowrap text-white/75 [writing-mode:vertical-rl] max-lg:[mask-image:linear-gradient(to_bottom,transparent,#000_70%)]"
        >
          HUBERT GRZESIAK
        </span>
        <span className="z-10 h-4 w-10 rounded-sm bg-linear-to-b from-slate-300 to-slate-600 shadow-md" />
        <button
          type="button"
          aria-label="Flip Hubert Grzesiak's badge"
          aria-pressed={flipped}
          className="relative -mt-1 text-white h-[280px] w-[200px] cursor-grab touch-pan-y rounded-2xl select-none [transform-style:preserve-3d] focus-visible:outline-2 focus-visible:outline-offset-4 active:cursor-grabbing aria-pressed:rotate-y-180 motion-safe:transition-transform motion-safe:duration-500"
          onPointerDown={(event) => {
            if (!event.isPrimary || event.button !== 0) return;
            drag.current = { start: event.clientX, moved: false };
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
            const dx = event.clientX - drag.current.start;
            if (Math.abs(dx) > 5) drag.current.moved = true;
            const angle = Math.max(-22, Math.min(22, -dx / 5));
            hanger.current?.style.setProperty("--swing", `${angle}deg`);
          }}
          onLostPointerCapture={() =>
            hanger.current?.style.removeProperty("--swing")
          }
          onClick={(event) => {
            if (event.detail === 0 || !drag.current.moved) setFlipped(!flipped);
          }}
        >
          <span className="absolute inset-0 flex flex-col items-center rounded-2xl bg-linear-to-br from-[#886447] via-[#302c2b] to-[#855b2f] px-7 pt-7 shadow-xl ring-1 ring-white/15 backface-hidden">
            <span className="mb-2 flex w-full justify-between text-[7px] tracking-widest text-white/70">
              <span>PORTFOLIO</span>
              <span>{year}</span>
            </span>
            <Image
              src={PORTRAIT_SRC}
              alt=""
              width={144}
              height={164}
              sizes="144px"
              draggable={false}
              className="h-[164px] rounded-lg object-cover object-[50%_30%]"
            />
            <span className="font-display mt-2 text-[24px] leading-none whitespace-nowrap">
              Hubert Grzesiak
            </span>
            <span className="mt-1 text-[10px] text-white/80">
              Software Engineer
            </span>
          </span>
          <span className="absolute inset-0 flex rotate-y-180 flex-col items-center justify-center rounded-2xl bg-linear-to-bl from-[#886447] via-[#302c2b] to-[#855b2f] shadow-xl ring-1 ring-white/15 backface-hidden">
            <span className="font-display text-8xl text-amber-100">HG</span>
            <span className="mt-6 text-xs text-white/70">
              hubertgrzesiak.com
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}
