"use client";

import Navigation from "@/app/big-sur/Navigation";
import { useSelectedLayoutSegment } from "next/navigation";
import type { ReactNode } from "react";
import styles from "./SiteFrame.module.css";

export default function SiteFrame({
  children,
  footer,
}: {
  children: ReactNode;
  footer: ReactNode;
}) {
  const section = useSelectedLayoutSegment();
  if (!section) return children;

  return (
    <div className={styles.site} id="top" data-section={section}>
      <Navigation interior />
      <div className={styles.scene} aria-hidden="true" />
      {children}
      {footer}
    </div>
  );
}
