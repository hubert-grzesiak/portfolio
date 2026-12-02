"use client";

import dynamic from "next/dynamic";
import Image, { getImageProps } from "next/image";
import { useEffect, useState } from "react";

import { PORTRAIT_SRC } from "@lib/portrait";

// three.js is ~600 kB: client-only chunk, requested only from /about and only when it will run.
const Lanyard = dynamic(() => import("@components/reactbits/Lanyard"), {
  ssr: false,
});

type Badge = { front: string; back: string; strap: string; breeze: number };

// Lanyard paints each card face at 1024 x 1440 (portrait 1.6 : 2.25).
const W = 1024;
const H = 1440;

const glow = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string,
) => {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
};

// Deep navy card stock lit like the site's ambient backdrop (blue / violet / cyan).
const surface = (mirror: boolean) => {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  const base = ctx.createLinearGradient(0, 0, W, H);
  base.addColorStop(0, "#141c40");
  base.addColorStop(0.5, "#0b0e20");
  base.addColorStop(1, "#1c1442");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, W, H);
  glow(ctx, mirror ? W - 160 : 160, 240, 640, "rgba(86,122,255,0.32)");
  glow(ctx, mirror ? 140 : W - 140, H - 160, 720, "rgba(148,92,255,0.3)");
  glow(ctx, mirror ? 100 : W - 100, 560, 420, "rgba(64,200,255,0.12)");
  return { canvas, ctx };
};

const write = (
  ctx: CanvasRenderingContext2D,
  value: string,
  x: number,
  y: number,
  font: string,
  color: string,
  align: CanvasTextAlign = "center",
  spacing = "0px",
) => {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.letterSpacing = spacing;
  ctx.fillText(value, x, y);
};

const paintBadge = async (): Promise<Omit<Badge, "breeze">> => {
  const css = getComputedStyle(document.documentElement);
  const serif = css.getPropertyValue("--font-instrument-serif").trim() || "serif";
  const sans = css.getPropertyValue("--font-inter").trim() || "sans-serif";
  const photo = document.createElement("img");
  photo.src = getImageProps({ src: PORTRAIT_SRC, alt: "", width: 720, height: 820 }).props.src;
  await Promise.all([
    photo.decode(),
    document.fonts.load(`132px ${serif}`),
    document.fonts.load(`600 64px ${sans}`),
  ]);

  // Front: photo, name, role. The top ~110px is cut by the strap slot.
  const front = surface(false);
  let ctx = front.ctx;
  write(ctx, "PORTFOLIO", 112, 196, `600 26px ${sans}`, "rgba(255,255,255,0.6)", "left", "8px");
  write(ctx, String(new Date().getFullYear()), W - 112, 196, `600 26px ${sans}`, "rgba(255,255,255,0.6)", "right", "8px");
  const [px, py, pw, ph] = [152, 236, 720, 820];
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 44);
  ctx.clip();
  ctx.imageSmoothingQuality = "high";
  const scale = Math.max(pw / photo.naturalWidth, ph / photo.naturalHeight);
  const [dw, dh] = [photo.naturalWidth * scale, photo.naturalHeight * scale];
  // crop biased to the top, where the face usually is
  ctx.drawImage(photo, px + (pw - dw) / 2, py + (ph - dh) * 0.3, dw, dh);
  ctx.restore();
  ctx.strokeStyle = "rgba(255,255,255,0.2)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 44);
  ctx.stroke();
  write(ctx, "Hubert Grzesiak", W / 2, 1176, `132px ${serif}`, "#ffffff");
  write(ctx, "Frontend Developer", W / 2, 1246, `500 40px ${sans}`, "rgba(255,255,255,0.72)", "center", "1px");
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  ctx.fillRect(112, 1294, W - 224, 2);
  write(ctx, "hubertgrzesiak.com", W / 2, 1358, `500 28px ${sans}`, "rgba(255,255,255,0.55)", "center", "3px");

  // Back (tap / click flips the card): monogram.
  const back = surface(true);
  ctx = back.ctx;
  const ink = ctx.createLinearGradient(0, 420, 0, 940);
  ink.addColorStop(0, "#ffffff");
  ink.addColorStop(1, "#a9b6ff");
  ctx.font = `560px ${serif}`;
  ctx.fillStyle = ink;
  ctx.textAlign = "center";
  ctx.fillText("HG", W / 2, 900);
  write(ctx, "hubertgrzesiak.com", W / 2, 1230, `500 34px ${sans}`, "rgba(255,255,255,0.6)", "center", "3px");

  // Strap: one seamless tile of woven text, laid along the band by Lanyard.
  const phrase = "HUBERT GRZESIAK  •  FRONTEND DEVELOPER  •  ";
  const strap = document.createElement("canvas");
  ctx = strap.getContext("2d")!;
  const font = `600 64px ${sans}`;
  ctx.font = font;
  ctx.letterSpacing = "14px";
  strap.width = Math.ceil(ctx.measureText(phrase).width);
  strap.height = 192;
  const band = ctx.createLinearGradient(0, 0, 0, 192);
  band.addColorStop(0, "#1a2052");
  band.addColorStop(0.5, "#272b72");
  band.addColorStop(1, "#1a2052");
  ctx.fillStyle = band;
  ctx.fillRect(0, 0, strap.width, 192);
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  for (let x = 0; x < strap.width; x += 22) {
    ctx.fillRect(x, 16, 12, 3);
    ctx.fillRect(x, 173, 12, 3);
  }
  ctx.textBaseline = "middle";
  write(ctx, phrase, 0, 100, font, "rgba(255,255,255,0.82)", "left", "14px");

  return {
    front: front.canvas.toDataURL("image/jpeg", 0.92),
    back: back.canvas.toDataURL("image/jpeg", 0.92),
    strap: strap.toDataURL("image/jpeg", 0.92),
  };
};

// Reduced motion / no WebGL: the same badge as a still glass card on a strap.
const StaticBadge = ({ className = "" }: { className?: string }) => (
  <div className={`flex h-full flex-col items-center ${className}`}>
    <span className="h-[24%] w-8 bg-[linear-gradient(90deg,#1a2052,#272b72_50%,#1a2052)] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)] max-lg:[mask-image:linear-gradient(to_bottom,transparent,#000_70%)]" />
    <span className="h-4 w-12 rounded-[6px] bg-[linear-gradient(180deg,#e4e6ec,#9ea3ae)] shadow-[0_2px_6px_rgb(0_0_0/0.5)]" />
    <div className="liquid-glass -mt-1 w-[184px] rounded-[22px] p-3 pb-4">
      <span className="mx-auto mb-3 block h-2 w-12 rounded-full bg-black/50 shadow-[inset_0_1px_2px_rgb(0_0_0/0.6)]" />
      <div className="relative aspect-square overflow-hidden rounded-[14px]">
        <Image
          src={PORTRAIT_SRC}
          alt=""
          fill
          sizes="160px"
          className="object-cover object-[50%_30%]"
        />
      </div>
      <p className="mt-3 px-1 font-display text-[24px] leading-none text-white">
        Hubert Grzesiak
      </p>
      <p className="mt-1.5 px-1 text-[12px] font-medium text-white/70">
        Frontend Developer
      </p>
    </div>
  </div>
);

const AboutBadge = ({ className = "" }: { className?: string }) => {
  const [badge, setBadge] = useState<Badge | null>(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    let alive = true;
    const canAnimate =
      !matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !!document.createElement("canvas").getContext("webgl2");
    (canAnimate ? paintBadge() : Promise.reject()).then(
      (faces) =>
        alive &&
        setBadge({
          ...faces,
          // touch devices: no idle breeze, so the scene settles and stops rendering
          breeze: matchMedia("(pointer: coarse)").matches ? 0 : 0.3,
        }),
      () => alive && setStill(true),
    );
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div
      role="img"
      aria-label="Hubert Grzesiak's portrait on a lanyard badge"
      className={`relative ${className}`}
    >
      {badge ? (
        <Lanyard
          frontImage={badge.front}
          backImage={badge.back}
          strapImage={badge.strap}
          cardColor="#10142c"
          finish="glossy"
          metal="silver"
          size={0.55}
          strapWidth={0.7}
          breeze={badge.breeze}
          intro={false}
          className="animate-in fade-in duration-700 max-lg:[mask-image:linear-gradient(to_bottom,transparent,#000_22%)]"
        />
      ) : (
        // Server HTML: shown at once for reduced motion (no JS needed), hidden while three loads for everyone else.
        <StaticBadge className={still ? "" : "motion-safe:invisible"} />
      )}
    </div>
  );
};

export default AboutBadge;
