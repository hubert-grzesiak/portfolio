"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import HoloCard, { type HoloCardProps } from "@components/reactbits/HoloCard";
import { useMedia } from "@components/v3/effects/useMedia";

type VersionCardProps = {
  href: string;
  label: string;
  version: string;
  title: string;
  description: string;
  image: string;
  preset: HoloCardProps["preset"];
  foil: string;
};

// SSR renders the card art as a plain <img> (HoloCard's own); WebGL starts in an effect.
// idle={false}: no drift loop, so each card draws once and only animates while hovered or focused.
const VersionCard = ({
  href,
  label,
  version,
  title,
  description,
  image,
  preset,
  foil,
}: VersionCardProps) => {
  const art = useRef<HTMLDivElement>(null);
  const [intent, setIntent] = useState(false);
  const noHover = useMedia("(hover: none)");

  // HoloCard only listens to pointer events: replay a hover for keyboard focus.
  const hover = (type: "pointermove" | "pointercancel") => {
    const card = art.current?.firstElementChild;
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.dispatchEvent(
      new PointerEvent(type, {
        bubbles: true,
        clientX: r.left + r.width * 0.72,
        clientY: r.top + r.height * 0.3,
      }),
    );
  };

  return (
    <Link
      href={href}
      prefetch={intent || noHover ? null : false}
      onPointerEnter={() => setIntent(true)}
      onFocus={(e) => {
        setIntent(true);
        if (e.currentTarget.matches(":focus-visible")) hover("pointermove");
      }}
      onBlur={() => hover("pointercancel")}
      className="group flex flex-col items-center rounded-[28px] p-2 sm:last:col-span-2 lg:last:col-span-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70"
    >
      <div ref={art} aria-hidden="true" className="flex w-full justify-center">
        <HoloCard
          image={image}
          preset={preset}
          foilColor={foil}
          width={320}
          radius={18}
          intensity={0.35}
          edgeSparkle={0.25}
          glare={0.45}
          tiltMax={12}
          idle={false}
        />
      </div>

      <div className="mt-8 w-full max-w-[320px]">
        <div className="flex items-center justify-between gap-4">
          <span
            className={
              label === "Current"
                ? "rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold tracking-[0.12em] text-black uppercase"
                : "rounded-full bg-white/10 px-3 py-1.5 text-[12px] font-semibold tracking-[0.12em] text-white/80 uppercase shadow-[inset_0_1px_0_rgb(255_255_255/0.15)]"
            }
          >
            {label}
          </span>
          <span className="font-display text-[40px] leading-none text-white/70">
            {version}
          </span>
        </div>
        <h2 className="mt-5 text-[24px] leading-tight font-semibold tracking-[-0.02em] text-white">
          {title}
        </h2>
        <p className="mt-3 text-[15px] leading-7 text-white/70">
          {description}
        </p>
        <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-white">
          Open version
          <ArrowUpRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
};

export default VersionCard;
