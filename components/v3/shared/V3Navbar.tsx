"use client";

import { cn } from "@lib/utils";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import LogoBlack from "../../../public/images/logo-black.png";

interface V3NavbarProps {
  className?: string;
  inHero?: boolean;
}

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "News", href: "/news" },
  { label: "Tools", href: "/tools" },
  { label: "Versions", href: "/versions" },
  { label: "Contact", href: "/contact" },
];

// Anchors are never "current": they all live on the same page and would light up together.
const isCurrent = (href: string, pathname: string) =>
  !href.includes("#") &&
  (pathname === href ||
    pathname.startsWith(`${href}/`) ||
    (href === "/blog" && pathname.startsWith("/tags")));

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70";

const V3Navbar = ({ className, inHero = false }: V3NavbarProps) => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-40 px-4 pt-4 sm:px-6 sm:pt-6",
        inHero && "pointer-events-none",
        className,
      )}
    >
      <nav aria-label="Primary navigation">
      <div className="liquid-glass-strong pointer-events-auto mx-auto flex max-w-[1120px] items-center justify-between gap-4 rounded-full p-2 sm:pr-2 sm:pl-2.5">
        <Link
          href="/"
          prefetch={inHero ? false : null}
          className={cn(
            "flex min-w-max items-center gap-3 rounded-full text-[15px] leading-none font-semibold tracking-[-0.01em] text-white sm:text-[16px]",
            focusRing,
          )}
        >
          <Image
            src={LogoBlack}
            alt=""
            className="h-10 w-10 shrink-0 rounded-full object-contain"
            sizes="40px"
            preload
          />
          <span className="sr-only sm:not-sr-only sm:pr-2">Hubert Grzesiak</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = isCurrent(link.href, pathname);

            return (
              <li key={link.href}>
                <Link
                  className={cn(
                    "block rounded-full px-2 py-2 xl:px-3 whitespace-nowrap text-[14px] font-medium transition-colors",
                    active
                      ? "liquid-glass text-white [--glass-fill:rgb(255_255_255/0.12)]"
                      : "text-white/70 hover:bg-white/[0.07] hover:text-white",
                    focusRing,
                  )}
                  href={link.href}
                  prefetch={link.href === "/news" || link.href === "/tools" || (inHero && link.href.startsWith("#")) ? false : null}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5">
          <Link
            className={cn(
              "liquid-glass inline-flex h-10 items-center justify-center rounded-full px-4 text-[14px] font-semibold text-white transition-colors hover:[--glass-fill:rgb(255_255_255/0.14)]",
              focusRing,
            )}
            href="/resume"
            aria-current={pathname === "/resume" ? "page" : undefined}
          >
            Resume
          </Link>
          <button
            ref={buttonRef}
            type="button"
            className={cn(
              "grid h-10 w-10 place-items-center rounded-full text-white transition-colors hover:bg-white/[0.08] lg:hidden",
              focusRing,
            )}
            aria-label="Menu"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Sibling of the glass bar, not a child: glass clips its children (overflow: hidden). */}
      <div
        id={menuId}
        hidden={!open}
        className="liquid-glass-strong pointer-events-auto mx-auto mt-2 max-w-[1120px] origin-top rounded-[28px] p-2 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95 lg:hidden"
      >
        <ul className="max-h-[calc(100dvh-120px)] overflow-y-auto">
          {navLinks.map((link) => {
            const active = isCurrent(link.href, pathname);

            return (
              <li key={link.href}>
                <Link
                  className={cn(
                    "block rounded-[20px] px-4 py-3 text-[17px] font-medium transition-colors",
                    active
                      ? "bg-white/[0.1] text-white"
                      : "text-white/75 hover:bg-white/[0.06] hover:text-white",
                    focusRing,
                    "focus-visible:outline-offset-[-2px]",
                  )}
                  href={link.href}
                  prefetch={link.href === "/news" || link.href === "/tools" || (inHero && link.href.startsWith("#")) ? false : null}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      </nav>
    </header>
  );
};

export default V3Navbar;
