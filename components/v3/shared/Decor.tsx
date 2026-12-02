import { type CSSProperties, useId } from "react";
import { HEART, STEM, SWIRLS } from "./devilFruitPaths";

// Decorative inline SVGs for the liquid-glass design. All are aria-hidden and size via className.

type DecorProps = { className?: string };

/** A glossy glass marble: tinted body, inner shadow, specular highlight and a bright rim. */
export const GlassOrb = ({
  className,
  hue = "blue",
}: DecorProps & { hue?: "blue" | "violet" | "cyan" | "amber" }) => {
  const id = useId();
  const tones = {
    blue: ["#8fb2ff", "#3b5bff", "#0b1240"],
    violet: ["#d2b8ff", "#7d4dff", "#1a0b40"],
    cyan: ["#a8f3ff", "#1fb6e0", "#05263a"],
    amber: ["#ffe0b3", "#ff8a4c", "#3a1205"],
  }[hue];

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={`${id}-body`} cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor={tones[0]} stopOpacity="0.95" />
          <stop offset="45%" stopColor={tones[1]} stopOpacity="0.75" />
          <stop offset="100%" stopColor={tones[2]} stopOpacity="0.9" />
        </radialGradient>
        <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="60%" stopColor={tones[1]} stopOpacity="0.35" />
          <stop offset="100%" stopColor={tones[1]} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0.45" />
        </linearGradient>
        <filter id={`${id}-soft`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <circle cx="100" cy="100" r="98" fill={`url(#${id}-glow)`} />
      <circle cx="100" cy="100" r="70" fill={`url(#${id}-body)`} />
      <circle
        cx="100"
        cy="100"
        r="69.5"
        fill="none"
        stroke={`url(#${id}-rim)`}
        strokeWidth="1.5"
      />
      <ellipse
        cx="78"
        cy="66"
        rx="30"
        ry="16"
        fill="#fff"
        opacity="0.55"
        transform="rotate(-28 78 66)"
        filter={`url(#${id}-soft)`}
      />
      <ellipse
        cx="128"
        cy="140"
        rx="22"
        ry="8"
        fill="#fff"
        opacity="0.18"
        transform="rotate(-28 128 140)"
        filter={`url(#${id}-soft)`}
      />
    </svg>
  );
};

/**
 * A small nod to One Piece: the Ope Ope no Mi, drawn like the anime design (inked outline, swirl
 * curls, T-shaped stem) on a 200x200 grid. `detail={false}` drops the swirls for tiny icons;
 * `intro` renders only the light "sketch" lines with the hooks FruitIntro's CSS uses to draw them
 * (no fills, masks or gradients, so every frame of the draw is a cheap repaint).
 */
export const DevilFruit = ({
  className,
  detail = true,
  intro = false,
}: DecorProps & { detail?: boolean; intro?: boolean }) => {
  const id = useId();
  // pathLength=1 lets CSS draw any path with stroke-dashoffset 1 -> 0; --t / --d are delay / duration
  const draw = (t: number, d: number) =>
    intro
      ? ({
          "data-draw": "",
          pathLength: 1,
          style: { "--t": `${t}s`, "--d": `${d}s` } as CSSProperties,
        } as const)
      : {};
  const ink = intro ? "#f4d3db" : "#1d060c";

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={`${id}-clip`}>
          <path d={HEART} />
        </clipPath>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d23a57" />
          <stop offset="1" stopColor="#b42a45" />
        </linearGradient>
        {/* the heart minus a copy shifted up-left leaves the shadow crescent at the lower right */}
        <mask id={`${id}-shade`}>
          <path d={HEART} fill="#fff" />
          <path d={HEART} fill="#000" transform="translate(-13 -15)" />
        </mask>
      </defs>

      {!intro && (
      <g clipPath={`url(#${id}-clip)`}>
        <path d={HEART} fill={`url(#${id}-body)`} />
        <path d={HEART} fill="#7d1a2e" mask={`url(#${id}-shade)`} />
        <ellipse
          cx="66"
          cy="66"
          rx="20"
          ry="13"
          fill="#f06a82"
          opacity="0.55"
          transform="rotate(-35 66 66)"
        />
      </g>
      )}

      {detail && (
        <g
          clipPath={`url(#${id}-clip)`}
          fill="none"
          stroke={ink}
          strokeWidth="1.7"
          strokeLinecap="round"
        >
          {SWIRLS.map((d, i) => (
            <path key={i} d={d} {...draw(0.7 + i * 0.012, 0.5)} />
          ))}
        </g>
      )}

      <path
        d={HEART}
        fill="none"
        stroke={ink}
        strokeWidth="2.4"
        strokeLinejoin="round"
        {...draw(0.55, 0.7)}
      />
      {!intro && (
        <path
          d={STEM}
          fill="none"
          stroke={ink}
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      <path
        d={STEM}
        fill="none"
        stroke="#5f9f62"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...draw(0.95, 0.55)}
      />
    </svg>
  );
};

/** Concentric orbit rings with a few glowing nodes, fading towards the edges. */
export const OrbitRings = ({ className }: DecorProps) => {
  const id = useId();

  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
    >
      <defs>
        <radialGradient id={`${id}-fade`} cx="50%" cy="50%" r="50%">
          <stop offset="55%" stopColor="#fff" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id={`${id}-mask`}>
          <rect width="400" height="400" fill={`url(#${id}-fade)`} />
        </mask>
        <linearGradient id={`${id}-stroke`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9db8ff" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#b48cff" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <g mask={`url(#${id}-mask)`} stroke={`url(#${id}-stroke)`}>
        <circle cx="200" cy="200" r="70" strokeWidth="1" />
        <circle cx="200" cy="200" r="120" strokeWidth="1" strokeDasharray="2 6" />
        <circle cx="200" cy="200" r="170" strokeWidth="1" />
        <ellipse cx="200" cy="200" rx="190" ry="70" strokeWidth="0.8" transform="rotate(-18 200 200)" />
      </g>
      <g fill="#cfe0ff">
        <circle cx="270" cy="200" r="3.5" />
        <circle cx="115" cy="118" r="2.5" opacity="0.8" />
        <circle cx="318" cy="292" r="2" opacity="0.6" />
      </g>
      <circle cx="270" cy="200" r="10" fill="#7ea2ff" opacity="0.25" />
    </svg>
  );
};

/** A perspective grid floor that fades into the distance. */
export const GlowGrid = ({ className }: DecorProps) => {
  const id = useId();
  const verticals = Array.from({ length: 13 }, (_, i) => i);
  const horizontals = [0, 14, 32, 54, 80, 110, 145];

  return (
    <svg
      viewBox="0 0 600 160"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
    >
      <defs>
        <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0" />
          <stop offset="100%" stopColor="#fff" />
        </linearGradient>
        <mask id={`${id}-mask`}>
          <rect width="600" height="160" fill={`url(#${id}-fade)`} />
        </mask>
      </defs>
      <g mask={`url(#${id}-mask)`} stroke="#9fb6ff" strokeOpacity="0.35" strokeWidth="0.8">
        {verticals.map((i) => (
          <line key={i} x1={300 + (i - 6) * 12} y1="0" x2={300 + (i - 6) * 110} y2="160" />
        ))}
        {horizontals.map((y) => (
          <line key={y} x1="0" y1={y + 15} x2="600" y2={y + 15} />
        ))}
      </g>
    </svg>
  );
};
