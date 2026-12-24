import styles from "./sky.module.css";

function Gull({ small = false }: { small?: boolean }) {
  return (
    <svg
      className={small ? styles.distant : styles.gull}
      viewBox="0 0 56 24"
      fill="currentColor"
    >
      <path d="M1 4Q15 1 27 13Q39 5 55 11Q39 9 29 17L26 18Q17 5 1 4Z" />
      <path
        fill="#fff3cd"
        d="M1 4Q15 0 27 12Q39 5 55 11Q39 7 27 15Q15 2 1 4Z"
      />
    </svg>
  );
}

export default function BaySky() {
  return (
    <>
      <div className={styles.glare} />
      <div className={styles.night}>
        <svg className={styles.stars} width="100%" height="100%">
          <defs>
            <pattern
              id="starfield"
              width="359"
              height="197"
              patternUnits="userSpaceOnUse"
            >
              <path
                stroke="#fff9ed"
                strokeLinecap="round"
                strokeWidth="1.3"
                d="M7 52h0m120 27h0m55 36h0m62-61h0m98 89h0M88 122h0m187 45h0M157 22h0m19 22h0M105 183h0M30 168h0m304-138h0"
              />
              <path
                stroke="#ffe0bd"
                strokeLinecap="round"
                strokeWidth="2"
                d="M80 52h0M235 141h0"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#starfield)" />
        </svg>
        <div className={styles.moon} />
        <svg
          className={styles.windows}
          viewBox="0 0 340 48"
          preserveAspectRatio="none"
          fill="#ffdb8d"
        >
          {Array.from({ length: 110 }, (_, i) => {
            const x = (i * 71) % 340;
            const h = 7 + Math.sin((x / 340) * Math.PI) * 11;
            return (
              <circle
                key={i}
                cx={x}
                cy={(43 - ((i * 37) % h)).toFixed(2)}
                r={i % 4 === 0 ? 1.1 : 0.7}
                opacity={i % 3 === 0 ? 0.97 : 0.66}
              />
            );
          })}
          <path
            stroke="#fff7c0"
            strokeDasharray="1 2.5 2 4"
            d="M108 25h23m-13-4h5m8-3h4m20-1h5m-4-4h3m-3-4h4m-4 12h6m22 2h30m18 4h13M19 41h57m15-1h113m15 2h110"
          />
        </svg>
        <svg
          className={styles.bridge}
          viewBox="0 0 360 110"
          preserveAspectRatio="none"
          overflow="visible"
        >
          <g
            fill="none"
            stroke="#ffd99d"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeDasharray=".6 4.2"
          >
            <path d="M0 104Q75 58 128 2M21 105Q81 69 148 2Q263 135 318 24" />
            <path
              d="M138 102 322 65 360 63"
              stroke="#fff3c0"
              strokeDasharray=".6 3.4"
              strokeWidth="2"
            />
            <path
              d="M128 3v88m20-88v88m170-66v37m10-37v37"
              stroke="#ffa66b"
              strokeWidth="1.8"
            />
          </g>
          <path
            stroke="#ff6c48"
            strokeWidth="3"
            strokeLinecap="round"
            d="M128 2h0m20 0h0m170 22h0m10 0h0"
          />
        </svg>
      </div>
      <Gull />
      <Gull small />
    </>
  );
}
