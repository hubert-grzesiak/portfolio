import type { ProcessPhase } from "@components/case-studies/sections/ProjectProcess";
import {
  CalendarClock,
  HeartHandshake,
  LayoutDashboard,
  Newspaper,
  ScanSearch,
  ShieldCheck,
} from "lucide-react";
import {
  SiCloudinary,
  SiNextdotjs,
  SiRadixui,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiVercel,
  SiZod,
} from "react-icons/si";

// Facts observed on https://www.parafialatowice.pl/ (Nov 2026). Dates, metrics and learnings are
// deliberately absent: they are not public and must come from the owner.

export const technologies = [
  { icon: SiReact, title: "React" },
  { icon: SiNextdotjs, title: "Next.js" },
  { icon: SiTailwindcss, title: "Tailwind CSS" },
  { icon: SiSupabase, title: "Supabase" },
  { icon: SiCloudinary, title: "Cloudinary" },
  { icon: SiVercel, title: "Vercel" },
  { icon: SiRadixui, title: "Radix UI" },
  { icon: SiZod, title: "Zod" },
];

export const problemStatement =
  "A parish community relies on information that changes every week: announcements, mass intentions and schedule changes. It also has a lot of reference material, such as sacrament requirements, documents and its history. The goal was one fast, mobile-friendly website where parishioners can find all of this quickly, that can be kept up to date without changing code, and that search engines can index properly.";

export const goals = [
  {
    icon: Newspaper,
    text: "Publish weekly announcements as individual, shareable, indexable pages.",
  },
  {
    icon: CalendarClock,
    text: "Make mass times, confession and sacrament requirements reachable in one tap from the home page.",
  },
  {
    icon: LayoutDashboard,
    text: "Let editors manage the site's content through an admin panel instead of code.",
  },
  {
    icon: HeartHandshake,
    text: "Present the parish's history and charitable work (Caritas, hippotherapy, mission wells) properly.",
  },
  {
    icon: ShieldCheck,
    text: "Respect church data-protection rules (the KEP decree) and GDPR: technical cookies only, no ad trackers.",
  },
  {
    icon: ScanSearch,
    text: "Be readable by search engines and AI assistants: structured data, llms.txt and Markdown versions of pages.",
  },
];

export const processSteps: Record<ProcessPhase, string> = {
  Definition:
    "Gathered the parish's content: mass and confession schedules, sacrament rules, documents, history, and material about Caritas and the hippotherapy centre.",
  Plan: "Information architecture around Polish routes such as /ogloszenia, /msze-swiete, /sakramenty, /historia, /galeria and /kontakt, plus a separate /admin area.",
  Design:
    "A warm visual language: ivory and cream backgrounds, navy headings, gold accents, Merriweather with Plus Jakarta Sans, and a photo hero of the church interior.",
  Develop:
    "Next.js 16 App Router, Tailwind CSS v4 and Radix-based UI. Supabase for auth and document storage, Cloudinary for images and video, Zod for form validation.",
  Deployment:
    "Vercel with prerendered, revalidated pages, security headers, a sitemap, JSON-LD structured data, llms.txt and Markdown content negotiation.",
};

export const challenges = [
  "New announcements go up every week, so publishing had to work without code changes. That meant an authenticated admin panel, kept separate from a public site that is statically prerendered and revalidated.",
  "The pages mix very different content: short weekly notices with mass intentions for each day, long archival history texts, galleries and PDFs. Each needed its own layout and its own structured data.",
  "Parish information had to be accurate and machine-readable: JSON-LD with the address, location and office hours, NewsArticle markup for announcements, and plain-Markdown versions of key pages for AI assistants.",
  "The site had to comply with the Polish Episcopal Conference's data-protection decree as well as GDPR, without any third-party analytics.",
];
