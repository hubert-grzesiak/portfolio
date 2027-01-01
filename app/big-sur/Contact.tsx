"use client";

import ContactModal from "@components/contact/ContactModal";
import { siteConfig } from "@config/site";
import { IconArrowUpRight } from "@tabler/icons-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import styles from "./roadtrip.module.css";

export default function Contact() {
  const search = useSearchParams();
  const [open, setOpen] = useState(search.get("contact") === "open");

  return (
    <div className={styles.actions}>
      <ContactModal
        className={styles.inquiry}
        open={open}
        onOpenChange={setOpen}
      >
        <button type="button">
          Start a project <IconArrowUpRight aria-hidden="true" />
        </button>
      </ContactModal>
      <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
    </div>
  );
}
