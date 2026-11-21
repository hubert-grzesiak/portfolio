import { useId } from "react";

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
 * A small nod to One Piece: a heart-shaped, swirl-patterned devil fruit (Ope Ope no Mi),
 * drawn in the same glass language as GlassOrb. Original drawing, not traced artwork.
 */
export const DevilFruit = ({ className }: DecorProps) => {
  const id = useId();
  const heart =
    "M100 182C58 152 16 120 16 74C16 45 38 26 64 26C80 26 93 34 100 47C107 34 120 26 136 26C162 26 184 45 184 74C184 120 142 152 100 182Z";

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={`${id}-body`} cx="36%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#ff9db1" />
          <stop offset="42%" stopColor="#e2365e" />
          <stop offset="100%" stopColor="#5e0b25" />
        </radialGradient>
        <radialGradient id={`${id}-glow`} cx="50%" cy="55%" r="50%">
          <stop offset="55%" stopColor="#ff3d6e" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ff3d6e" stopOpacity="0" />
        </radialGradient>
        {/* the fruit's signature swirls, tiled across the heart */}
        <pattern
          id={`${id}-swirl`}
          width="25"
          height="25"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-14)"
        >
          <path
            d="M12.5 12.5m-1.5 0a1.5 1.5 0 1 1 3 0a3.5 3.5 0 1 1-7 0a5.5 5.5 0 1 1 11 0a7.5 7.5 0 1 1-15 0a9.5 9.5 0 0 1 8-9.4"
            fill="none"
            stroke="#860f36"
            strokeOpacity="0.6"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </pattern>
        <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0.35" />
        </linearGradient>
        <filter id={`${id}-soft`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <circle cx="100" cy="104" r="94" fill={`url(#${id}-glow)`} />
      <path d={heart} fill={`url(#${id}-body)`} />
      <path d={heart} fill={`url(#${id}-swirl)`} />
      <path
        d={heart}
        fill="none"
        stroke={`url(#${id}-rim)`}
        strokeWidth="1.5"
      />
      <ellipse
        cx="62"
        cy="62"
        rx="26"
        ry="13"
        fill="#fff"
        opacity="0.5"
        transform="rotate(-32 62 62)"
        filter={`url(#${id}-soft)`}
      />
      {/* stem with the curled tendril */}
      <path
        d="M100 47C97 33 101 21 112 15C123 9 136 14 135 24C134 32 124 34 120 28C117 23 121 18 126 19"
        fill="none"
        stroke="#3f9d5c"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M100 47C97 33 101 21 112 15"
        fill="none"
        stroke="#9be3ae"
        strokeOpacity="0.6"
        strokeWidth="1.5"
        strokeLinecap="round"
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
