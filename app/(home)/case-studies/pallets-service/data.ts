import type { ProcessPhase } from "@components/case-studies/sections/ProjectProcess";
import {
  Bot,
  ClipboardList,
  Gauge,
  Languages,
  Ruler,
  ScanSearch,
} from "lucide-react";
import {
  SiAstro,
  SiGoogleforms,
  SiGooglemaps,
  SiLucide,
  SiModelcontextprotocol,
  SiReact,
  SiTailwindcss,
  SiVercel,
} from "react-icons/si";

// Facts observed on https://pallets-service.pl/ (old) and https://pallets-service.vercel.app/ (new)
// on 21 Nov 2026. Role, dates and business results are deliberately absent: only the owner knows them.

export const technologies = [
  { icon: SiAstro, title: "Astro" },
  { icon: SiReact, title: "React" },
  { icon: SiTailwindcss, title: "Tailwind CSS" },
  { icon: SiVercel, title: "Vercel" },
  { icon: SiGoogleforms, title: "Google Forms" },
  { icon: SiGooglemaps, title: "Google Maps" },
  { icon: SiLucide, title: "Lucide" },
  { icon: SiModelcontextprotocol, title: "WebMCP" },
];

export const problemStatement =
  "The old website (© 2016) still listed the company's pallets, but it had stopped working as a sales tool. Its jQuery library was loaded over plain HTTP, so browsers blocked it, and with it the Bootstrap scripts. On a phone, the menu button did nothing. There was no inquiry form. Every page shared the same title and a two-word description, links were marked nofollow, and there was no sitemap or structured data. The English and German pages even declared themselves Polish. The homepage downloaded about 3 MB on first visit, most of it an autoplaying video. The goal was a site that loads fast on a phone, turns visits into structured quote requests and can be found in all three of the company's markets.";

export const goals = [
  {
    icon: ClipboardList,
    text: "Make the quote request the main action, with a structured form (pallet type, quantity, delivery place, date, contact) and a CTA in the header, hero and on every product card.",
  },
  {
    icon: Ruler,
    text: "Give each product family its own indexable page with real specs: dimensions, load capacity, variants and construction.",
  },
  {
    icon: Languages,
    text: "Serve Polish, English and German buyers with fully translated pages, localized URLs and hreflang.",
  },
  {
    icon: ScanSearch,
    text: "Fix technical SEO: unique titles and descriptions, canonical URLs, a sitemap, and JSON-LD for the business, products, FAQs and articles.",
  },
  {
    icon: Gauge,
    text: "Load fast on mobile. That meant no autoplay video, first-party assets only and a small JavaScript budget.",
  },
  {
    icon: Bot,
    text: "Make the offer readable for AI assistants: llms.txt, an MCP manifest and a WebMCP quote tool.",
  },
];

export const processSteps: Record<ProcessPhase, string> = {
  Definition:
    "Took stock of the old site's offer (DHP, EURO/EPAL, one-way pallets, DHP parts) and its technical problems: blocked scripts, missing metadata, a nofollow robots tag and no inquiry form.",
  Plan: "A one-page home (company, products, components, quality and delivery, FAQ, contact), four product pages, contact, blog and legal pages, repeated in three locales with localized slugs such as /palety-euro-epal, /en/euro-epal-pallets and /de/euro-epal-paletten.",
  Design:
    "An industrial 'technical sheet' look: cream paper background, deep forest green and amber CTAs, Lato with JetBrains Mono labels and Roboto Slab, line drawings with figure captions and spec grids, keeping the company's red logo.",
  Develop:
    "Astro static pages with three React islands hydrated on visibility (product carousel with a pause control, quote form, FAQ) and Tailwind CSS v4. A native details/summary mobile menu that works without JavaScript. The quote form submits to Google Forms with a honeypot field. Fonts are self-hosted and the map embed loads lazily.",
  Deployment:
    "Vercel with immutable caching for hashed assets. A sitemap index with hreflang and image entries, robots.txt, JSON-LD on every page type, llms.txt, /.well-known/mcp.json and a web app manifest.",
};

// Lab numbers: headless Chrome over CDP, 21 Nov 2026, cold cache, same harness for both sites.
export const labResults = [
  {
    measure: "Homepage transfer, first visit (desktop / mobile)",
    before: "3022 / 2866 KB",
    after: "419 / 355 KB",
  },
  {
    measure: "Requests (desktop / mobile)",
    before: "27–29 / 28",
    after: "18 / 17",
  },
  {
    measure: "LCP, throttled mobile profile",
    before: "3.84–3.94 s",
    after: "1.36–1.47 s",
  },
  {
    measure: "Console errors on load",
    before: "5 (2 blocked scripts, 3 exceptions)",
    after: "0",
  },
  { measure: "Third-party hosts on load", before: "5", after: "0" },
];

export const siteResults = [
  {
    measure: "Mobile menu",
    before: "Does not open",
    after: "Works, no JavaScript needed",
  },
  { measure: "Inquiry form", before: "None", after: "Structured quote form" },
  {
    measure: "Page titles and descriptions",
    before: "1 shared title, 15-character description",
    after: "Unique per page, 114–179 characters",
  },
  { measure: "robots meta", before: "index, nofollow", after: "index, follow" },
  { measure: "Sitemap", before: "404", after: "99 URLs with hreflang" },
  { measure: "Canonical URLs", before: "None", after: "On every page" },
  { measure: "Structured data (JSON-LD)", before: "None", after: "5+ schema types" },
  { measure: "Open Graph and Twitter card", before: "None", after: "Yes" },
  {
    measure: "Languages declared correctly",
    before: "No: EN/DE pages say pl-PL",
    after: "Yes: pl / en / de + hreflang",
  },
];

export const challenges = [
  "Three languages done properly: 24 pages and 72 articles across PL/EN/DE, each locale with its own slugs, lang attribute, hreflang alternates, OG locale and translated structured data.",
  "A real quote form without a custom backend. Fields map to Google Forms entry IDs, the date is split into the year/month/day fields Google expects, submission goes through a hidden iframe so the visitor stays on the page, and a honeypot field filters bots.",
  "Interactivity without a heavy bundle. The carousel, form and FAQ hydrate only when visible, so the first load ships about 71 KB of JavaScript, and the mobile menu needs none.",
  "Making a niche B2B offer understandable. DHP construction counts, load capacities, IPPC variants and export rules had to be presented as scannable specs and FAQs rather than marketing copy.",
];

export const learnings = [
  "One hard-coded http:// script URL was enough to break the old site's whole mobile navigation. Mixed content fails silently for the owner and loudly for users.",
  "The biggest single performance win was dropping the autoplay hero video. At about 2.3 MB it was most of the old homepage's weight; a single WebP hero image does the same job.",
];
