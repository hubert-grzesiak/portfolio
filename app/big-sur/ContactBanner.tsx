import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import Contact from "./Contact";
import styles from "./coast.module.css";
import trip from "./roadtrip.module.css";

// Keep the coupe's original ink and texture. The coordinates reference a
// 1.5x crop of the highway print beginning at (1330, 520).
function Coupe() {
  return (
    <svg
      className={trip.driveScene}
      viewBox="0 0 2974.5 1189.5"
      preserveAspectRatio="none"
    >
      <defs>
        <clipPath id="coupe">
          <path d="M365 151 368 115Q370 105 382 105L386 83Q387 69 430 70T476 83L481 105Q495 105 495 116L497 151 489 155 488 169 465 169 462 159 398 160 395 170 374 170 372 154Z" />
        </clipPath>
        <linearGradient id="tarmac" x2="0" y2="1">
          <stop stopColor="#42503a" />
          <stop offset="1" stopColor="#303d2d" />
        </linearGradient>
        <radialGradient id="brake">
          <stop stopColor="#fffdd5" />
          <stop offset=".26" stopColor="#ffae49" />
          <stop offset=".5" stopColor="#ff3514" />
          <stop offset="1" stopColor="#f00" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform="translate(1995 780)">
        <path
          fill="url(#tarmac)"
          d="M352 87Q382 67 440 69L486 69 496 99 530 155 514 184 346 179Z"
        />
        <path
          fill="#d29546"
          d="M396 173l15-10h8l-14 10Zm27-20 9-9h6l-9 9Zm17-22 1-7h4v7Zm0-17-2-6h3l3 6Z"
        />
      </g>
      <g className={trip.coupe}>
        <g transform="translate(1995 780)">
          <ellipse
            cx="437"
            cy="164"
            rx="72"
            ry="11"
            fill="#121c17"
            opacity=".8"
          />
          <image
            clipPath="url(#coupe)"
            href="/big-sur/highway-1.webp"
            x="-1995"
            y="-780"
            width="2974.5"
            height="1189.5"
          />
          <g className={trip.brakes} fill="url(#brake)">
            <circle cx="376" cy="121" r="15" />
            <circle cx="483" cy="121" r="15" />
          </g>
        </g>
      </g>
    </svg>
  );
}

export default function ContactBanner() {
  const highway = (
    <Image
      src="/big-sur/highway-1.webp"
      width={1983}
      height={793}
      alt=""
      unoptimized
    />
  );

  return (
    <div className={styles.page}>
      <section
        id="contact"
        aria-labelledby="contact-title"
        className={trip.contact}
      >
        <div className={trip.coastline} aria-hidden="true">
          <div className={trip.highway}>
            {highway}
            <div className={trip.road}>
              {highway}
              <Coupe />
            </div>
          </div>
        </div>
        <div className={trip.message}>
          <p className={styles.label}>Contact</p>
          <h2 id="contact-title">Let’s talk.</h2>
          <Suspense fallback={<Link href="/contact">Start a project</Link>}>
            <Contact />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
