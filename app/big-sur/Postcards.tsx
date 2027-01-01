"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { IconArrowLeft, IconArrowRight, IconX } from "@tabler/icons-react";
import Image from "next/image";
import { useState } from "react";
import styles from "./roadtrip.module.css";

const cards = [
  {
    place: "Route 66, Arizona",
    image: "route-66",
    alt: "A red coupe driving towards Monument Valley at sunset",
  },
  {
    place: "Grand Canyon, Arizona",
    image: "grand-canyon",
    alt: "A condor soaring over the Colorado River",
  },
  {
    place: "Zion, Utah",
    image: "zion",
    alt: "A mule deer by the Virgin River between red cliffs",
  },
];

export default function Postcards() {
  const [index, setIndex] = useState(0);
  const card = cards[index];
  const step = (direction: number) =>
    setIndex((current) => (current + cards.length + direction) % cards.length);
  return (
    <Dialog.Root>
      <Dialog.Trigger className={styles.postcards}>
        <Image
          src="/big-sur/route-66.webp"
          width={32}
          height={40}
          unoptimized
          alt=""
        />
        Postcards
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.shade} />
        <Dialog.Content
          className={styles.gallery}
          aria-describedby={undefined}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") step(1);
            if (event.key === "ArrowLeft") step(-1);
          }}
        >
          <div>
            <Dialog.Title>Postcards</Dialog.Title>
            <Dialog.Close aria-label="Close postcards">
              <IconX />
            </Dialog.Close>
          </div>
          <Image
            src={`/big-sur/${card.image}.webp`}
            width={880}
            height={1100}
            unoptimized
            alt={card.alt}
          />
          <div>
            <button
              type="button"
              aria-label="Previous postcard"
              onClick={() => step(-1)}
            >
              <IconArrowLeft />
            </button>
            <span aria-live="polite">{card.place}</span>
            <button
              type="button"
              aria-label="Next postcard"
              onClick={() => step(1)}
            >
              <IconArrowRight />
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
