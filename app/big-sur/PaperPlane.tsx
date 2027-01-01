"use client";

import ContactForm from "@components/contact/ContactForm";
import Magnet from "@components/reactbits/Magnet";
import { siteConfig } from "@config/site";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import Image from "next/image";
import { type CSSProperties, useRef, useState } from "react";
import coast from "./coast.module.css";
import styles from "./paper.module.css";

// Both wings open into a 320 × 200 sheet. Start the real form at that
// exact size, independent of the screen and the height of the fields.
const sheetWidth = 320;
const sheetHeight = 200;

function measurePostcard(node: HTMLDivElement | null) {
  if (!node) return;
  node.style.setProperty("--sheet-x", String(sheetWidth / node.offsetWidth));
  node.style.setProperty("--sheet-y", String(sheetHeight / node.offsetHeight));
}

function Postage() {
  return (
    <div aria-hidden="true" className={styles.postage}>
      <div className={styles.stamp}>
        <span>California</span>
      </div>
      <svg viewBox="0 0 174 82" className={styles.postmark}>
        <defs>
          <path id="postmark-city" d="M 9,41 A 32,32 0 0,1 73,41" />
          <path id="postmark-state" d="M 4,41 A 37,37 0 0,0 78,41" />
        </defs>
        <circle cx="41" cy="41" r="40" />
        <circle cx="41" cy="41" r="29" />
        <text>
          <textPath href="#postmark-city" startOffset="50%">
            SAN FRANCISCO
          </textPath>
        </text>
        <text>
          <textPath href="#postmark-state" startOffset="50%">
            CALIFORNIA
          </textPath>
        </text>
        <path d="M24 39l34-12-14 25-7-8-4 5v-8l16-10-12 13m-4-3-9-2" />
        {[23, 30, 37, 44, 51, 58].map((y) => (
          <path key={y} d={`M83 ${y}q11-5 22 0t22 0t22 0t22 0`} />
        ))}
      </svg>
    </div>
  );
}

export default function PaperPlane({
  bay,
  running,
}: {
  bay: boolean;
  running: boolean;
}) {
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [launch, setLaunch] = useState<CSSProperties>();

  function changeOpen(next: boolean) {
    if (next && button.current) {
      // Launch from the visible paper, including its magnetic offset.
      const bounds = (
        button.current.querySelector("img") ?? button.current
      ).getBoundingClientRect();
      setLaunch(
        running
          ? ({
              "--x": `${bounds.left + bounds.width / 2 - window.innerWidth / 2}px`,
              "--y": `${bounds.top + bounds.height / 2 - window.innerHeight / 2}px`,
              "--size": bounds.width / sheetWidth,
              "--sheet-width": `${sheetWidth}px`,
              "--sheet-height": `${sheetHeight}px`,
            } as CSSProperties)
          : undefined,
      );
    }
    setOpen(next);
  }

  return (
    <Dialog.Root open={open} onOpenChange={changeOpen}>
      <Dialog.Trigger
        ref={button}
        type="button"
        className={coast.plane}
        data-bay={bay}
        data-playing={running}
        aria-label="Send a note to Hubert"
        title="Send a note"
      >
        <Magnet
          disabled={!bay || !running || open}
          padding={100}
          magnetStrength={2.2}
          maxOffset={32}
          spring={{ stiffness: 190, damping: 22 }}
          style={{ display: "block" }}
        >
          <Image
            src="/big-sur/plane.webp"
            width={256}
            height={164}
            unoptimized
            alt=""
            draggable={false}
          />
        </Magnet>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.shade} data-flight={!!launch} />
        <Dialog.Content
          className={styles.stage}
          style={launch}
          data-flight={!!launch}
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            // Keep the keyboard closed on phones until a field is selected.
            (event.target as HTMLElement).focus({ preventScroll: true });
          }}
        >
          {launch && (
            <div className={styles.flight} aria-hidden="true">
              <div className={styles.airframe}>
                <div className={styles.wings}>
                  <span className={styles.keel} />
                  <span className={styles.far} />
                  <span className={styles.near} />
                </div>
              </div>
            </div>
          )}
          <div
            ref={launch ? measurePostcard : undefined}
            className={styles.paper}
          >
            <div className={styles.frame}>
              <Dialog.Close
                className={styles.close}
                aria-label="Close postcard"
              >
                <X size={21} strokeWidth={1.6} />
              </Dialog.Close>
              <div className={styles.scroll}>
                <header className={styles.header}>
                  <span className={styles.airmail} aria-hidden="true">
                    Air mail
                  </span>
                  <Dialog.Title className={styles.title}>
                    Send a note
                  </Dialog.Title>
                  <Dialog.Description className="sr-only">
                    Write to Hubert Grzesiak. I’ll reply to your email address.
                  </Dialog.Description>
                  <Postage />
                </header>
                <div className={styles.letter}>
                  <ContactForm
                    postcard
                    className={styles.form}
                    fieldClassName={styles.field}
                    labelClassName={styles.label}
                    submitClassName={styles.send}
                    onSuccess={() => changeOpen(false)}
                  />
                  <a
                    className={styles.address}
                    href={`mailto:${siteConfig.email}`}
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
