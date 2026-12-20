import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import Contact from "./Contact";
import styles from "./coast.module.css";
import trip from "./roadtrip.module.css";

export default function ContactBanner() {
  return (
    <div className={styles.page}>
      <section
        id="contact"
        aria-labelledby="contact-title"
        className={trip.contact}
      >
        <Image
          src="/big-sur/highway-1.webp"
          width={1983}
          height={793}
          alt=""
          unoptimized
        />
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
