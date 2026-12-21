import { siteConfig } from "@config/site";
import { IconArrowUp } from "@tabler/icons-react";
import Link from "next/link";
import { Link as SectionLink } from "./Navigation";
import Postcards from "./Postcards";
import { Guide } from "./Journey";
import trip from "./roadtrip.module.css";

export default function Footer({ passport = false }: { passport?: boolean }) {
  return (
    <footer className={trip.footer}>
      <span>© {new Date().getFullYear()} Hubert Grzesiak</span>
      <Postcards />
      {passport && <Guide passport />}
      <a href={siteConfig.links.github}>GitHub</a>
      <a href={siteConfig.links.linkedin}>LinkedIn</a>
      <a href="https://www.instagram.com/habincjusz/">Instagram</a>
      <Link href="/versions">Versions</Link>
      <Link href="/privacy">Privacy</Link>
      <SectionLink href="#top">
        Back to top <IconArrowUp aria-hidden="true" />
      </SectionLink>
    </footer>
  );
}
