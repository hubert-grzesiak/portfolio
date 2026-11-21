import { useId } from "react";

// Decorative 16:10 illustrations for the "What I do" cards. aria-hidden, sized via className.

type ArtProps = { className?: string };

// Shared gradients: a glass fill, a lens-like rim, a blue to violet accent and a soft drop shadow.
const GlassDefs = ({ id }: { id: string }) => (
  <>
    <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0%" stopColor="#fff" stopOpacity="0.14" />
      <stop offset="100%" stopColor="#fff" stopOpacity="0.03" />
    </linearGradient>
    <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#fff" stopOpacity="0.6" />
      <stop offset="45%" stopColor="#fff" stopOpacity="0.08" />
      <stop offset="100%" stopColor="#fff" stopOpacity="0.3" />
    </linearGradient>
    <linearGradient id={`${id}-accent`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#5b8cff" />
      <stop offset="55%" stopColor="#8b6cff" />
      <stop offset="100%" stopColor="#4fd6f0" />
    </linearGradient>
    <radialGradient id={`${id}-glowA`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#4f6dff" stopOpacity="0.55" />
      <stop offset="100%" stopColor="#4f6dff" stopOpacity="0" />
    </radialGradient>
    <radialGradient id={`${id}-glowB`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#8b5cff" stopOpacity="0.45" />
      <stop offset="100%" stopColor="#8b5cff" stopOpacity="0" />
    </radialGradient>
    <filter id={`${id}-shadow`} x="-30%" y="-30%" width="160%" height="170%">
      <feGaussianBlur stdDeviation="7" />
    </filter>
  </>
);

/** A glass panel with a blurred shadow under it. */
const Panel = ({
  id,
  x,
  y,
  width,
  height,
  rx = 12,
}: {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rx?: number;
}) => (
  <>
    <rect
      x={x + 4}
      y={y + 10}
      width={width - 8}
      height={height}
      rx={rx}
      fill="#000"
      opacity="0.45"
      filter={`url(#${id}-shadow)`}
    />
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx={rx}
      fill={`url(#${id}-glass)`}
      stroke={`url(#${id}-rim)`}
    />
  </>
);

const svgProps = {
  viewBox: "0 0 320 200",
  preserveAspectRatio: "xMidYMid slice",
  "aria-hidden": true,
  focusable: false,
} as const;

/** Frontend and fullstack: a browser window with layered UI blocks and a floating code panel. */
export const FrontendArt = ({ className }: ArtProps) => {
  const id = useId();

  return (
    <svg {...svgProps} className={className}>
      <defs>
        <GlassDefs id={id} />
      </defs>
      <ellipse cx="250" cy="170" rx="150" ry="95" fill={`url(#${id}-glowA)`} />
      <ellipse cx="60" cy="30" rx="120" ry="80" fill={`url(#${id}-glowB)`} />

      <Panel id={id} x={36} y={26} width={236} height={150} rx={14} />
      <g fill="#fff">
        <circle cx="52" cy="41" r="3" opacity="0.4" />
        <circle cx="62" cy="41" r="3" opacity="0.28" />
        <circle cx="72" cy="41" r="3" opacity="0.2" />
        <rect x="104" y="35" width="104" height="12" rx="6" opacity="0.08" />
        <rect x="112" y="40" width="40" height="2.5" rx="1.25" opacity="0.3" />
      </g>
      <line
        x1="36"
        y1="55"
        x2="272"
        y2="55"
        stroke="#fff"
        strokeOpacity="0.1"
      />

      {/* sidebar */}
      <rect
        x="48"
        y="66"
        width="52"
        height="98"
        rx="8"
        fill="#fff"
        fillOpacity="0.05"
      />
      <g fill="#fff">
        <rect x="56" y="76" width="30" height="3" rx="1.5" opacity="0.45" />
        <rect x="56" y="88" width="36" height="3" rx="1.5" opacity="0.2" />
        <rect x="56" y="100" width="24" height="3" rx="1.5" opacity="0.2" />
        <rect x="56" y="112" width="32" height="3" rx="1.5" opacity="0.2" />
      </g>

      {/* hero block and cards */}
      <rect
        x="110"
        y="66"
        width="150"
        height="44"
        rx="9"
        fill={`url(#${id}-accent)`}
        opacity="0.55"
      />
      <rect
        x="110"
        y="66"
        width="150"
        height="44"
        rx="9"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.25"
      />
      <rect
        x="120"
        y="78"
        width="62"
        height="5"
        rx="2.5"
        fill="#fff"
        opacity="0.85"
      />
      <rect
        x="120"
        y="89"
        width="40"
        height="3"
        rx="1.5"
        fill="#fff"
        opacity="0.5"
      />
      <rect
        x="110"
        y="118"
        width="70"
        height="46"
        rx="9"
        fill="#fff"
        fillOpacity="0.06"
      />
      <rect
        x="118"
        y="128"
        width="22"
        height="3"
        rx="1.5"
        fill="#fff"
        opacity="0.35"
      />
      <rect
        x="118"
        y="137"
        width="44"
        height="3"
        rx="1.5"
        fill="#fff"
        opacity="0.18"
      />

      {/* floating code panel, overlapping the window edge for depth */}
      <Panel id={id} x={194} y={108} width={98} height={72} rx={12} />
      <g strokeLinecap="round" strokeWidth="3.5">
        <line x1="206" y1="124" x2="220" y2="124" stroke="#a78bff" />
        <line
          x1="226"
          y1="124"
          x2="256"
          y2="124"
          stroke="#fff"
          strokeOpacity="0.55"
        />
        <line x1="214" y1="137" x2="236" y2="137" stroke="#5fd8f2" />
        <line
          x1="242"
          y1="137"
          x2="266"
          y2="137"
          stroke="#fff"
          strokeOpacity="0.35"
        />
        <line
          x1="214"
          y1="150"
          x2="252"
          y2="150"
          stroke="#fff"
          strokeOpacity="0.55"
        />
        <line x1="206" y1="163" x2="218" y2="163" stroke="#a78bff" />
        <line x1="224" y1="163" x2="238" y2="163" stroke="#7aa2ff" />
      </g>
    </svg>
  );
};

/** SEO and optimisation: a rising trend chart next to Core Web Vitals gauges (no scores). */
export const SeoArt = ({ className }: ArtProps) => {
  const id = useId();
  const points = "44,150 70,140 96,144 122,122 148,116 174,92 196,70";
  const vitals = ["LCP", "INP", "CLS"];

  return (
    <svg {...svgProps} className={className}>
      <defs>
        <GlassDefs id={id} />
        <linearGradient id={`${id}-area`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4fd6f0" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#4fd6f0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-line`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7aa2ff" />
          <stop offset="100%" stopColor="#5fe0f5" />
        </linearGradient>
      </defs>
      <ellipse cx="90" cy="180" rx="150" ry="90" fill={`url(#${id}-glowA)`} />
      <ellipse cx="290" cy="30" rx="110" ry="80" fill={`url(#${id}-glowB)`} />

      <Panel id={id} x={26} y={24} width={186} height={152} rx={14} />
      <g fill="#fff">
        <rect x="40" y="38" width="44" height="4" rx="2" opacity="0.6" />
        <rect x="40" y="48" width="28" height="3" rx="1.5" opacity="0.25" />
      </g>
      <g stroke="#fff" strokeOpacity="0.08">
        <line x1="40" y1="80" x2="198" y2="80" />
        <line x1="40" y1="110" x2="198" y2="110" />
        <line x1="40" y1="140" x2="198" y2="140" />
      </g>
      <polygon points={`44,162 ${points} 196,162`} fill={`url(#${id}-area)`} />
      <polyline
        points={points}
        fill="none"
        stroke={`url(#${id}-line)`}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g fill="#cfe9ff">
        <circle cx="70" cy="140" r="2.5" opacity="0.7" />
        <circle cx="122" cy="122" r="2.5" opacity="0.7" />
        <circle cx="174" cy="92" r="2.5" opacity="0.7" />
      </g>
      <circle cx="196" cy="70" r="9" fill="#5fe0f5" opacity="0.25" />
      <circle cx="196" cy="70" r="4" fill="#fff" />

      {vitals.map((label, index) => {
        const y = 24 + index * 54;

        return (
          <g key={label}>
            <Panel id={id} x={222} y={y} width={78} height={44} rx={12} />
            <circle
              cx="243"
              cy={y + 22}
              r="10"
              fill="none"
              stroke="#fff"
              strokeOpacity="0.12"
              strokeWidth="3.5"
            />
            {/* a decorative arc, deliberately not a measured value */}
            <circle
              cx="243"
              cy={y + 22}
              r="10"
              fill="none"
              stroke={`url(#${id}-accent)`}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="46 63"
              transform={`rotate(-90 243 ${y + 22})`}
            />
            <text
              x="261"
              y={y + 26}
              fill="#fff"
              fillOpacity="0.85"
              fontSize="11"
              fontWeight="600"
              letterSpacing="0.08em"
            >
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/** AI automations: an input flowing through a sparkle hub into chat, search and content nodes. */
export const AiArt = ({ className }: ArtProps) => {
  const id = useId();
  const outputs = [47, 100, 153];

  return (
    <svg {...svgProps} className={className}>
      <defs>
        <GlassDefs id={id} />
        <radialGradient id={`${id}-hub`} cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#c9b6ff" stopOpacity="0.8" />
          <stop offset="55%" stopColor="#6d5cff" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#1a1450" stopOpacity="0.6" />
        </radialGradient>
        {/* userSpaceOnUse: straight wires have a zero-height bbox, which hides an objectBoundingBox gradient */}
        <linearGradient
          id={`${id}-wire`}
          gradientUnits="userSpaceOnUse"
          x1="92"
          y1="0"
          x2="236"
          y2="0"
        >
          <stop offset="0%" stopColor="#5fd8f2" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#a78bff" stopOpacity="0.8" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="100" rx="130" ry="90" fill={`url(#${id}-glowB)`} />
      <ellipse cx="300" cy="190" rx="110" ry="70" fill={`url(#${id}-glowA)`} />

      <g fill="none" stroke={`url(#${id}-wire)`} strokeWidth="1.5">
        <path d="M92 100 H128" />
        {outputs.map((y) => (
          <path d={`M192 100 C 214 100, 212 ${y}, 236 ${y}`} key={y} />
        ))}
      </g>
      <g fill="#fff">
        <circle cx="110" cy="100" r="2.5" opacity="0.8" />
        <circle cx="216" cy="66" r="2" opacity="0.6" />
        <circle cx="216" cy="134" r="2" opacity="0.6" />
      </g>

      {/* input document */}
      <Panel id={id} x={28} y={74} width={64} height={52} rx={12} />
      <g fill="#fff">
        <rect x="40" y="88" width="30" height="3.5" rx="1.75" opacity="0.6" />
        <rect x="40" y="98" width="40" height="3" rx="1.5" opacity="0.25" />
        <rect x="40" y="107" width="34" height="3" rx="1.5" opacity="0.25" />
      </g>

      {/* hub */}
      <circle cx="160" cy="100" r="44" fill={`url(#${id}-glowB)`} />
      <circle cx="160" cy="100" r="31" fill={`url(#${id}-hub)`} />
      <circle
        cx="160"
        cy="100"
        r="30.5"
        fill="none"
        stroke={`url(#${id}-rim)`}
        strokeWidth="1.2"
      />
      <path
        d="M160 85 C161.6 95 165 98.4 175 100 C165 101.6 161.6 105 160 115 C158.4 105 155 101.6 145 100 C155 98.4 158.4 95 160 85 Z"
        fill="#fff"
      />
      <path
        d="M175 80 C175.5 83.4 176.6 84.5 180 85 C176.6 85.5 175.5 86.6 175 90 C174.5 86.6 173.4 85.5 170 85 C173.4 84.5 174.5 83.4 175 80 Z"
        fill="#fff"
        opacity="0.75"
      />

      {/* outputs: chat, search, content */}
      {outputs.map((y) => (
        <Panel
          id={id}
          x={236}
          y={y - 17}
          width={58}
          height={34}
          rx={10}
          key={y}
        />
      ))}
      <g
        fill="none"
        stroke="#fff"
        strokeOpacity="0.75"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M246 41 h14 a3 3 0 0 1 3 3 v6 a3 3 0 0 1 -3 3 h-8 l-4 3 v-3 h-2 a3 3 0 0 1 -3 -3 v-6 a3 3 0 0 1 3 -3 z" />
        <circle cx="252" cy="98" r="5" />
        <path d="M255.5 101.5 L259 105" />
        <path d="M246 148 h12 M246 153 h18 M246 158 h9" />
      </g>
      <g fill="#fff" opacity="0.25">
        <rect x="268" y="45" width="16" height="3" rx="1.5" />
        <rect x="268" y="98" width="16" height="3" rx="1.5" />
        <rect x="270" y="151" width="14" height="3" rx="1.5" />
      </g>
    </svg>
  );
};
