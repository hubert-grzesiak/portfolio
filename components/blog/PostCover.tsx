import { cn } from "@/lib/utils";
import {
  Atom,
  BookOpen,
  Bug,
  CodeXml,
  Gamepad2,
  Gauge,
  Globe,
  Layers,
  type LucideIcon,
  Palette,
  PenTool,
  ShieldCheck,
  Sparkles,
  SquareTerminal,
  Wind,
  Workflow,
  Wrench,
  Zap,
} from "lucide-react";
import { useId } from "react";

const icons: Record<string, LucideIcon> = {
  gta6: Gamepad2,
  gaming: Gamepad2,
  security: ShieldCheck,
  css: Palette,
  tailwind: Wind,
  design: PenTool,
  ui: PenTool,
  nextjs: Layers,
  react: Atom,
  performance: Gauge,
  "web-performance": Gauge,
  ai: Sparkles,
  debugging: Bug,
  cli: SquareTerminal,
  workflow: Workflow,
  productivity: Zap,
  "developer-tools": Wrench,
  vscode: Wrench,
  mdx: CodeXml,
  "rehype-pretty": CodeXml,
  "web-development": Globe,
};

// Tuned to sit next to the blue/violet/cyan ambient light; one warm pair for variety.
const palettes = [
  ["#4f7cff", "#9b6bff", "#2fd0f0"],
  ["#7d4dff", "#ff6fb1", "#4f7cff"],
  ["#1fb6e0", "#3b6bff", "#b18cff"],
  ["#ff8a4c", "#ff4f8b", "#7d4dff"],
  ["#2ad4a8", "#1fb6e0", "#4f62ff"],
  ["#ffb547", "#ff6a5c", "#9b6bff"],
];

// FNV-1a: the same slug always yields the same artwork, on server and client.
function hash(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  }
  return h >>> 0;
}

/** Returns a seeded integer generator in [min, max] (LCG; plenty for artwork). */
function seededRange(seed: number) {
  return (min: number, max: number) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.round(min + (seed / 4294967296) * (max - min));
  };
}

interface PostCoverProps {
  slug: string;
  tags?: string[];
  className?: string;
}

/** Decorative per-post artwork: soft liquid gradient plus a glass disc with an icon for the post's topic. */
export function PostCover({ slug, tags, className }: PostCoverProps) {
  const id = useId();
  const seed = hash(slug);
  const range = seededRange(seed);
  const colors = palettes[seed % palettes.length];
  // hasOwn, not `in`: a tag like "constructor" must not hit Object.prototype
  const topic = tags
    ?.map((tag) => tag.toLowerCase())
    .find((tag) => Object.hasOwn(icons, tag));
  const Icon = topic ? icons[topic] : BookOpen;
  const blobs = colors.map((color, i) => ({
    color,
    cx: range(i * 130, i * 130 + 140),
    cy: range(10, 240),
    r: range(150, 230),
  }));
  const wave = (top: number) =>
    `M0 ${range(top, top + 40)} C${range(80, 160)} ${range(top - 50, top + 30)} ${range(240, 320)} ${range(top, top + 80)} 400 ${range(top - 20, top + 40)} V250 H0Z`;
  const bubbles = Array.from({ length: 5 }, () => ({
    cx: range(20, 380),
    cy: range(20, 230),
    r: range(3, 11),
  }));

  return (
    <div
      aria-hidden="true"
      className={cn("relative overflow-hidden bg-[#070912]", className)}
    >
      <svg
        viewBox="0 0 400 250"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
        focusable="false"
      >
        <defs>
          {blobs.map((blob, i) => (
            <radialGradient key={i} id={`${id}-b${i}`}>
              <stop offset="0%" stopColor={blob.color} stopOpacity="0.9" />
              <stop offset="100%" stopColor={blob.color} stopOpacity="0" />
            </radialGradient>
          ))}
        </defs>
        {blobs.map((blob, i) => (
          <circle
            key={i}
            cx={blob.cx}
            cy={blob.cy}
            r={blob.r}
            fill={`url(#${id}-b${i})`}
          />
        ))}
        <path
          d={wave(120)}
          fill="#fff"
          fillOpacity="0.05"
          stroke="#fff"
          strokeOpacity="0.16"
        />
        <path
          d={wave(170)}
          fill="#fff"
          fillOpacity="0.06"
          stroke="#fff"
          strokeOpacity="0.12"
        />
        {bubbles.map((bubble, i) => (
          <circle
            key={i}
            {...bubble}
            fill="#fff"
            fillOpacity="0.06"
            stroke="#fff"
            strokeOpacity="0.28"
          />
        ))}
      </svg>
      {/* separate SVG sized by the cover's height, so the disc stays modest on wide banners */}
      <svg
        viewBox="0 0 80 80"
        className="absolute top-1/2 left-1/2 aspect-square h-[38%] -translate-x-1/2 -translate-y-1/2"
        focusable="false"
      >
        <defs>
          <radialGradient id={`${id}-disc`} cx="35%" cy="25%" r="80%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0.06" />
          </radialGradient>
          <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#fff" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        <circle cx="40" cy="40" r="40" fill={`url(#${id}-disc)`} />
        <circle
          cx="40"
          cy="40"
          r="39.5"
          fill="none"
          stroke={`url(#${id}-rim)`}
        />
        <Icon x={22} y={22} size={36} color="#fff" strokeWidth={1.5} />
      </svg>
    </div>
  );
}
