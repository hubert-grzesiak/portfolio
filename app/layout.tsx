import "@styles/globals.css";
import "@styles/Post.css";
import type { Metadata } from "next";
import React from "react";
import { Analytics } from "@vercel/analytics/react";
import { Poppins } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { cn } from "@lib/utils";
import { Toaster } from "@/components/ui/sonner";
import { Providers } from "@app/providers";
import LiquidGlassFilters from "@components/v3/shared/LiquidGlassFilters";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  // No title template: every page title already carries the brand.
  title: siteConfig.name,
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.author, url: siteConfig.url }],
  creator: siteConfig.author,
  publisher: siteConfig.author,
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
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
};

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400"],
});

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html
      lang="en"
      className="dark"
      style={{ colorScheme: "dark" }}
      suppressHydrationWarning
    >
      <head>
        <link rel="describedby" href="/llms.txt" />
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
      </head>
      <body className={cn(poppins.className, "antialiased")}>
        <LiquidGlassFilters />
        <Providers>{children}</Providers>
        <Analytics />
        <SpeedInsights />
        <Toaster />
      </body>
    </html>
  );
};

export default RootLayout;
