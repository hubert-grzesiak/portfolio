"use client";

import { IconChevronDown, IconMenu2, IconX } from "@tabler/icons-react";
import NextLink from "next/link";
import { type ComponentProps, useEffect, useRef } from "react";
import styles from "./coast.module.css";
import { TripTools } from "./Journey";

const primary = [
  { label: "Services", href: "#services" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
];

const additional = [
  { label: "Experience", href: "#experience" },
  { label: "GitHub", href: "#github" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Resume", href: "/resume" },
  { label: "News", href: "/news" },
  { label: "Tools", href: "/tools" },
  { label: "Developers", href: "/developers" },
  { label: "Versions", href: "/versions" },
];

// The map also uses native fragments. Keep repeated stops in sync with it.
export function Link({
  href,
  prefetch,
  ...props
}: ComponentProps<typeof NextLink>) {
  if (typeof href === "string" && href.startsWith("#")) {
    return <a {...props} href={href} />;
  }
  return <NextLink {...props} href={href} prefetch={prefetch} />;
}

export default function Navigation({
  bay = true,
  interior = false,
}: {
  bay?: boolean;
  interior?: boolean;
}) {
  const target = (href: string) =>
    interior && href.startsWith("#") ? "/" + href : href;
  const nav = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const header = nav.current!;
    const dropdown = menu.current!;
    const update = () =>
      header.toggleAttribute("data-scrolled", window.scrollY > 24);
    const dismiss = (event: Event) => {
      if (!dropdown.contains(event.target as Node)) dropdown.open = false;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      window.removeEventListener("scroll", update);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);

  return (
    <nav
      ref={nav}
      className={styles.nav}
      data-interior={interior || undefined}
      aria-label="Primary"
    >
      <Link
        href={interior ? "/" : "#top"}
        className={styles.brand}
        aria-label="Hubert Grzesiak"
      >
        <span aria-hidden="true">HG</span>
        <span>Hubert Grzesiak</span>
      </Link>
      <Link href={target("#work")}>Work</Link>
      {primary.map(({ label, href }) => (
        <Link
          key={href}
          className={styles.desktopLink}
          href={target(href)}
          prefetch={false}
        >
          {label}
        </Link>
      ))}
      <details
        ref={menu}
        className={styles.more}
        onKeyDown={(event) => {
          if (event.key === "Escape" && event.currentTarget.open) {
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary")?.focus();
          }
        }}
      >
        <summary aria-label="More links">
          <span>
            More <IconChevronDown aria-hidden="true" />
          </span>
          <IconMenu2 aria-hidden="true" />
          <IconX aria-hidden="true" />
        </summary>
        <div className={styles.dropdown}>
          {bay && !interior && (
            <Link
              className={styles.narrowWork}
              href="#work"
              onClick={() => {
                menu.current!.open = false;
              }}
            >
              Work
            </Link>
          )}
          {[...primary, ...additional].map(({ label, href }) => (
            <Link
              key={href}
              className={
                primary.some((item) => item.href === href)
                  ? styles.mobileLink
                  : undefined
              }
              href={target(href)}
              prefetch={false}
              onClick={() => {
                menu.current!.open = false;
              }}
            >
              {label}
            </Link>
          ))}
          {!interior && (
            <NextLink href={bay ? "/big-sur" : "/"} prefetch={false}>
              {bay ? "Big Sur" : "San Francisco"}
            </NextLink>
          )}
        </div>
      </details>
      {bay && !interior && <TripTools />}
      <Link
        className={styles.contactLink}
        href={interior ? "/contact" : "#contact"}
      >
        Contact
      </Link>
    </nav>
  );
}
