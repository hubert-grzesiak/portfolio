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

// Sky, horizon, distant hills, sea and foreground ink.
const palettes = [
  ["#f79768", "#ffda8c", "#d06a46", "#678697", "#293f55"],
  ["#85b9d1", "#ffe4b2", "#ac7465", "#55939b", "#29495a"],
  ["#d9b1b8", "#ffc589", "#bc6763", "#8d8398", "#493e5b"],
  ["#ed8961", "#ffd9af", "#ca7051", "#5a8597", "#234562"],
  ["#93b7c8", "#ffdfa6", "#bc805d", "#689893", "#334552"],
  ["#fcbd76", "#ffe5aa", "#cf7349", "#ad6761", "#5e3842"],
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

// Give each topic its own sun stamp and each story a stable coastline.
export function PostCover({ slug, tags, className }: PostCoverProps) {
  const id = useId();
  const seed = hash(slug);
  const range = seededRange(seed);
  const [sky, horizon, hills, sea, ink] = palettes[seed % palettes.length];
  // hasOwn, not `in`: a tag like "constructor" must not hit Object.prototype
  const topic = tags
    ?.map((tag) => tag.toLowerCase())
    .find((tag) => Object.hasOwn(icons, tag));
  const Icon = topic ? icons[topic] : BookOpen;
  const headland = range(40, 145);
  const shore = range(70, 180);

  return (
    <div
      aria-hidden="true"
      className={cn("relative overflow-hidden", className)}
    >
      <svg
        viewBox="0 0 400 250"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
        focusable="false"
      >
        <defs>
          <linearGradient id={id} x2="0" y2="1">
            <stop stopColor={sky} />
            <stop offset="63%" stopColor={horizon} />
          </linearGradient>
        </defs>
        <rect width="400" height="250" fill={`url(#${id})`} />
        <path
          d="M0 74q74 -12 130 0H0 M246 51q60 -8 136 0Z M25 94q23 -5 76 0Z"
          fill="#fff3cd"
          opacity=".55"
        />
        <circle cx="200" cy="111" r="44" fill="#fff5ce" />
        <Icon x={178} y={89} size={44} color={ink} strokeWidth={1.35} />
        <path
          d={`M0 126 Q${headland} 137 162 163 H400 V111 Q337 108 291 141 L237 163 H0Z`}
          fill={hills}
        />
        <path d="M0 163H400V250H0Z" fill={sea} />
        <path
          d="M158 163h88l-42 4 25 3-44 3 39 3-28 2 23 3-53 2 33-4-30-4 35-5Z M178 191l55-4-8 4Z M32 195l100-5-23 4Z M237 175l58-4-15 4Z M139 204l113-3-66 6Z"
          fill={horizon}
          opacity=".82"
        />
        <path
          d={`M0 149l${headland} 19 36 11L0 182z M400 135l-${shore / 2} 31 -21 19 51 9 6 13 -${shore} 19 -29 24H400Z M0 206L32 215L${shore} 239L178 250H0Z`}
          fill={ink}
        />
        <path
          d="M278 85q6-2 12 4 2-6 10-7 M303 69q5 0 9 4 3-5 8-5"
          fill="none"
          stroke={ink}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
