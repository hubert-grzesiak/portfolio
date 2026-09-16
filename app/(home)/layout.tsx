import "@styles/globals.css";
import "@styles/Post.css";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { Poppins } from "next/font/google";
import { cn } from "@lib/utils";
import { Toaster } from "@/components/ui/sonner";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Providers } from "@app/providers";
import RouteAwareFooter from "@components/shared/RouteAwareFooter";
import RouteAwareNav from "@components/shared/RouteAwareNav";
import LiquidGlassFilters from "@components/v3/shared/LiquidGlassFilters";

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
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    card: "summary_large_image",
    site: "@HubertGrzesiak",
  },
  openGraph: {
    title: "Hubert Grzesiak - Frontend Developer",
    description:
      "I'm Hubert Grzesiak, a passionate Frontend Developer specializing in React.js, Tailwind CSS, Next.js, and Web Performance. Check out my portfolio and case studies.",
    type: "website",
    locale: "en_US",
    url: "https://hubertgrzesiak.com",
    siteName: "Hubert Grzesiak",
    images: "https://hubertgrzesiak.com/opengraph-image.png",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400"],
});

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
      inLanguage: "pl-PL",
    },
  ],
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html
      lang="pl"
      className="dark"
      style={{ colorScheme: "dark" }}
      suppressHydrationWarning
    >
      <head>
        <link rel="describedby" href="/llms.txt" />
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={cn(poppins.className, "antialiased")}>
        <LiquidGlassFilters />
        <Providers>
          <RouteAwareNav />
          {children}
        </Providers>
        <Analytics />
        <SpeedInsights />
        <Toaster />
        <RouteAwareFooter />
      </body>
    </html>
  );
};

export default RootLayout;
