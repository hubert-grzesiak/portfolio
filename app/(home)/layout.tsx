import type { Metadata } from "next";
import RouteAwareNav from "@components/shared/RouteAwareNav";
import ConsoleGreeting from "@components/v3/shared/ConsoleGreeting";
import FruitIntro from "@components/v3/shared/FruitIntro";
import GlassPointer from "@components/v3/shared/GlassPointer";
import V3Footer from "@components/v3/shared/V3Footer";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "Hubert Grzesiak - Frontend Developer | React, Next.js",
  description:
    "I'm Hubert Grzesiak, a passionate Frontend Developer specializing in React.js, Tailwind CSS, Next.js, and Web Performance. Check out my portfolio and case studies.",
  keywords: [
    "Hubert Grzesiak",
    "frontend developer",
    "Web Developer",
    "React",
    "Tailwind CSS",
    "Next.js",
    "TypeScript",
    "Core Web Vitals",
    "web development portfolio",
  ],
  twitter: {
    card: "summary_large_image",
    site: "@HubertGrzesiak",
  },
  // Pages without their own openGraph inherit this object as is, so title and
  // description are left out (Next fills them from the page's metadata) and
  // "./" resolves against each page's pathname.
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "./",
    siteName: "Hubert Grzesiak",
    images: "https://hubertgrzesiak.com/opengraph-image.png",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://hubertgrzesiak.com/#person",
      name: "Hubert Grzesiak",
      url: "https://hubertgrzesiak.com",
      jobTitle: "Frontend Developer",
      sameAs: [
        "https://github.com/hubert-grzesiak",
        "https://www.linkedin.com/in/hubertgrzesiakjs/",
      ],
      description:
        "Frontend Developer specializing in React, Next.js, Web Performance, and practical AI integrations.",
    },
    {
      "@type": "WebSite",
      "@id": "https://hubertgrzesiak.com/#website",
      url: "https://hubertgrzesiak.com",
      name: "Hubert Grzesiak Portfolio",
      description:
        "Portfolio and technical blog of Hubert Grzesiak, Frontend Developer.",
      publisher: {
        "@id": "https://hubertgrzesiak.com/#person",
      },
      inLanguage: "en-US",
    },
  ],
};

const HomeLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <FruitIntro />
      <div aria-hidden="true" className="ambient-backdrop" />
      <GlassPointer />
      <ConsoleGreeting />
      <RouteAwareNav />
      {children}
      <V3Footer />
      <Toaster />
    </>
  );
};

export default HomeLayout;
