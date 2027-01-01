"use client";

import * as Dialog from "@radix-ui/react-dialog";
import {
  IconMap,
  IconMoonStars,
  IconRubberStamp,
  IconSunset2,
  IconX,
  IconBuildingBridge,
  IconFlower,
  IconMountain,
  IconTrees,
  IconCampfire,
  IconCar,
} from "@tabler/icons-react";
import Image from "next/image";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import toast from "../apple-icon.png";
import Radio from "./Radio";
import coast from "./coast.module.css";
import styles from "./journey.module.css";

const stops = [
  {
    id: "bay",
    name: "San Francisco",
    section: "Home",
    icon: IconBuildingBridge,
    color: "#b84429",
    x: 27,
    y: 22,
  },
  {
    id: "work",
    name: "East Bay",
    section: "Projects",
    icon: IconFlower,
    color: "#8a5018",
    x: 47,
    y: 32,
  },
  {
    id: "services",
    name: "Yosemite",
    section: "Services",
    icon: IconMountain,
    color: "#25586b",
    x: 76,
    y: 42,
  },
  {
    id: "experience",
    name: "Sequoia",
    section: "Experience",
    icon: IconTrees,
    color: "#206150",
    x: 74,
    y: 59,
  },
  {
    id: "github",
    name: "Pinnacles",
    section: "GitHub",
    icon: IconCampfire,
    color: "#943651",
    x: 48,
    y: 69,
  },
  {
    id: "contact",
    name: "Big Sur",
    section: "Contact",
    icon: IconCar,
    color: "#994326",
    x: 39,
    y: 84,
  },
];
const passportKey = "hg:california-passport:v1";
const Trip = createContext({
  visited: [] as string[],
  night: false,
  toggle: () => {},
});

export function Journey({
  bay,
  children,
}: {
  bay: boolean;
  children: ReactNode;
}) {
  const [night, setNight] = useState(false);
  const [visited, setVisited] = useState<string[]>([]);

  useEffect(() => {
    if (!bay) return;
    let saved: string[] = [];
    try {
      saved = (localStorage.getItem(passportKey) ?? "").split(",");
    } catch {
      /* The passport also works in memory. */
    }
    const seen = new Set(
      stops.filter((s) => saved.includes(s.id)).map((s) => s.id),
    );
    // Sample one stop after scrolling settles. GitHub sits inside Experience.
    const sections = stops
      .map(({ id }) => document.getElementById(id))
      .reverse();
    const stamp = () => {
      const line = Math.max(100, Math.min(320, window.innerHeight * 0.35));
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const current = sections.find(
        (section) => section && section.getBoundingClientRect().top <= line,
      );
      const id = atEnd && location.hash !== "#github" ? "contact" : current?.id;
      if (!id || seen.has(id)) return;
      seen.add(id);
      const ids = [...seen];
      setVisited(ids);
      try {
        localStorage.setItem(passportKey, ids.join(","));
      } catch {
        /* Storage disabled. */
      }
    };
    const restore = window.requestAnimationFrame(() => setVisited([...seen]));
    let timer: number;
    const schedule = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(stamp, 250);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("hashchange", schedule);
    return () => {
      window.cancelAnimationFrame(restore);
      window.clearTimeout(timer);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, [bay]);

  return (
    <Trip.Provider
      value={{ visited, night, toggle: () => setNight((n) => !n) }}
    >
      <main id="top" className={coast.page} data-night={night || undefined}>
        {children}
      </main>
    </Trip.Provider>
  );
}

export function TripTools() {
  const { night, toggle } = useContext(Trip);
  const label = night ? "Switch to golden hour" : "Switch to blue hour";
  return (
    <div className={styles.tools}>
      <button type="button" onClick={toggle} title={label} aria-label={label}>
        {night ? <IconSunset2 /> : <IconMoonStars />}
      </button>
      <Guide />
      <Radio />
    </div>
  );
}

function MapArt() {
  return (
    <svg viewBox="0 0 360 420" className={styles.art} aria-hidden="true">
      <defs>
        <pattern
          id="breakers"
          width="32"
          height="19"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 5q8 -5 16 0t16 0"
            fill="none"
            stroke="#f8efd6"
            opacity=".34"
          />
        </pattern>
        <g id="range">
          <path d="M0 18 12 0l6 9 4-5 11 14Z" fill="#a16b3f" />
          <path d="M2 17 12 0l-2 10 5 7m4-5 3-8-1 6 6 7" fill="#e6af6b" />
          <path d="M8 6 12 0l5 8-5-3-1 2Z" fill="#fff5db" />
        </g>
        <path
          id="pine"
          d="M6 0 1 11h2L0 17h5v4h2v-4h5l-3-6h2Z"
          fill="#42785b"
        />
      </defs>
      <path fill="#85c7c7" d="M0 0h360v420H0z" />
      <path fill="url(#breakers)" d="M0 0h360v420H0z" />
      <path
        d="M57 -5 70 40 95 76 90 91 103 85 113 112 94 102 101 144 99 154 113 186 132 207 124 237 147 250 155 268 148 291 Q175 310 141 324L142 353 161 386 185 430H375V-5Z"
        fill="#efe0b3"
        stroke="#fff1cd"
        strokeWidth="6"
      />
      <path
        fill="#aec48a"
        d="m75 0 25 61 53 24 73 70 24 57 42 100 68 64V0ZM115 164l34 81 30 55-4 23-19 24 44 73h22l-1-76-26-96Z"
      />
      <g stroke="#c89d68" strokeWidth="1.3" fill="none" opacity=".75">
        <path d="M113 0Q180 98 197 167T275 421M145 0 179 89 265 169 360 263M89 53 208 87 296 148 359 218M118 180 189 200 245 297 301 345 307 420M146 255 360 329M185 420 187 347 278 288 360 300" />
      </g>
      {[
        [210, 84],
        [232, 106],
        [253, 86],
        [275, 109],
        [310, 140],
        [304, 196],
        [319, 214],
        [298, 277],
        [313, 304],
        [270, 342],
      ].map(([x, y]) => (
        <use key={x + "-" + y} href="#range" x={x} y={y} />
      ))}
      {[
        [131, 57],
        [156, 68],
        [176, 88],
        [185, 66],
        [216, 114],
        [249, 130],
        [327, 112],
        [287, 80],
        [253, 200],
        [234, 213],
        [268, 211],
        [286, 266],
        [234, 306],
        [209, 320],
        [246, 325],
        [188, 380],
        [205, 391],
        [327, 367],
      ].map(([x, y]) => (
        <use key={x + "-" + y} href="#pine" x={x} y={y} />
      ))}
      <g fill="#255365" fontFamily="Georgia, serif" textAnchor="middle">
        <text
          transform="translate(49 211) rotate(63)"
          letterSpacing="3"
          fontSize="12"
        >
          PACIFIC OCEAN
        </text>
        <text x="327" y="46" fontSize="12">
          N
        </text>
        <path d="M327 49 319 75 327 68 335 75Z" />
        <path d="M327 49v19l8 7Z" fill="#bd522f" />
      </g>
      <g transform="translate(53 330)">
        <path
          fill="#245742"
          stroke="#fff4cc"
          strokeWidth="2"
          d="m0 0 17 4 17-4v21q-1 9-17 16Q1 30 0 21Z"
        />
        <text
          x="17"
          y="27"
          textAnchor="middle"
          fill="#fff6d8"
          fontSize="23"
          fontWeight="bold"
        >
          1
        </text>
      </g>
      <path
        d="M97 92Q160 81 169 134C176 173 198 139 223 160S243 192 274 176Q319 209 266 248C231 274 221 247 173 290Q148 312 140 353"
        fill="none"
        stroke="#be432d"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="5 6"
      />
    </svg>
  );
}

export function Guide({ passport = false }: { passport?: boolean }) {
  const { visited } = useContext(Trip);
  const [stamps, setStamps] = useState(passport);
  const count = visited.length + " / " + stops.length;
  return (
    <Dialog.Root
      onOpenChange={(open) => {
        if (open) setStamps(passport);
      }}
    >
      <Dialog.Trigger
        className={passport ? styles.passport : undefined}
        title={passport ? "Open passport" : "Open road trip map"}
        aria-label={passport ? "Open passport" : "Open road trip map"}
      >
        {passport ? (
          <>
            <IconRubberStamp /> Passport <small>{count}</small>
          </>
        ) : (
          <IconMap />
        )}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.shade} />
        <Dialog.Content
          className={styles.guide}
          data-stamps={stamps}
          aria-describedby={undefined}
        >
          <div className={styles.binding}>
            <Dialog.Title>California road trip</Dialog.Title>
            <div className={styles.tabs}>
              <button onClick={() => setStamps(false)} aria-pressed={!stamps}>
                Map
              </button>
              <button onClick={() => setStamps(true)} aria-pressed={stamps}>
                Passport · {count}
              </button>
            </div>
            <Dialog.Close aria-label="Close travel guide">
              <IconX />
            </Dialog.Close>
          </div>
          <div className={styles.pages}>
            <div className={styles.map}>
              <MapArt />
              <strong>California</strong>
              {stops.map(({ id, x, y, section }) => (
                <Dialog.Close key={id} asChild>
                  <a href={"#" + id} style={{ left: x + "%", top: y + "%" }}>
                    {section}
                  </a>
                </Dialog.Close>
              ))}
            </div>
            <div className={styles.book}>
              <div>
                <h3>Trip passport</h3>
                <b>{count}</b>
              </div>
              <p>
                {visited.length === stops.length
                  ? "Coast to mountains and back. Every stop stamped!"
                  : "Visit each section to collect its stamp."}
              </p>
              <div className={styles.seals}>
                {stops.map(({ id, name, section, color, icon: Icon }, i) => (
                  <Dialog.Close key={id} asChild>
                    <a
                      href={"#" + id}
                      data-stamped={visited.includes(id)}
                      style={{
                        color,
                        rotate: [-7, 4, 2, -5, -4, 6][i] + "deg",
                      }}
                      aria-label={
                        section +
                        (visited.includes(id) ? ", collected" : ", not visited")
                      }
                    >
                      <small>{name}</small>
                      <Icon stroke={1.6} />
                      <b>{section}</b>
                    </a>
                  </Dialog.Close>
                ))}
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function Tourist() {
  const [found, setFound] = useState(false);
  return (
    <button
      className={styles.tourist}
      aria-label="Toast in sunglasses"
      aria-expanded={found}
      onClick={() => setFound((v) => !v)}
      onBlur={() => setFound(false)}
    >
      {found && (
        <span>
          Greetings from
          <br />
          Toastifornia!
        </span>
      )}
      <Image src={toast} width={66} height={66} alt="" unoptimized />
      <svg viewBox="0 0 64 24" aria-hidden="true">
        <path
          fill="#251e22"
          d="M1 2Q17 0 28 3h8Q47 0 63 2v4l-3 1q-2 16-14 14-9-1-11-13h-6q-2 12-11 13Q6 23 4 7L1 6Z"
        />
        <path
          d="m10 11 5-6m-2 9 7-9m21 6 5-6m-2 9 7-9"
          stroke="#f9db96"
          strokeWidth="2"
          opacity=".75"
        />
      </svg>
    </button>
  );
}
