"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import TiltStage from "@components/v3/home/TiltStage";

type VersionCardProps = {
  href: string;
  label: string;
  version: string;
  title: string;
  description: string;
  image: string;
  foil: string;
};

const VersionCard = ({
  href,
  label,
  version,
  title,
  description,
  image,
  foil,
}: VersionCardProps) => {
  const [intent, setIntent] = useState(false);
  return (
    <Link
      href={href}
      prefetch={intent ? null : false}
      onPointerEnter={() => setIntent(true)}
      onFocus={() => setIntent(true)}
      className="group flex flex-col items-center rounded-[28px] p-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70 sm:last:col-span-2 lg:last:col-span-1"
    >
      <div
        aria-hidden="true"
        className="relative aspect-[458/640] w-full max-w-[320px]"
      >
        <TiltStage>
          <Image
            src={image}
            alt=""
            width={458}
            height={640}
            sizes="320px"
            className="h-full w-full object-cover"
          />
          <span
            className="pointer-events-none absolute inset-0 opacity-20 mix-blend-screen transition-opacity group-hover:opacity-60 group-focus-visible:opacity-60"
            style={{
              background: `linear-gradient(125deg, ${foil}, transparent 40%, ${foil} 55%, transparent 75%)`,
            }}
          />
        </TiltStage>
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
