import "@styles/globals.css";
import "@styles/Post.css";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { Poppins } from "next/font/google";
import { cn } from "@lib/utils";
import { Toaster } from "@/components/ui/sonner";
import Footer from "@components/shared/sections/Footer";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Providers } from "@app/providers";
import { FloatingNav } from "@components/v2/home/sections/floating-navbar";
export const metadata: Metadata = {
  title: "Hubert Grzesiak - Frontend Developer | React, Next.js",
  description:
    "I'm Hubert Grzesiak, a passionate Frontend Developer specializing in React.js, Tailwind CSS, Next.js, and MongoDB. Check out my portfolio to see my projects.",
  keywords: [
    "Hubert Grzesiak",
    "frontend developer",
    "Web Developer",
    "web dev",
    "React",
    "Tailwind CSS",
    "Next.js",
    "MongoDB",
    "web development portfolio",
  ],
  robots: {
    index: false,
    follow: true,
  },
  twitter: {
    card: "summary_large_image",
    site: "@HubertGrzesiak",
  },
  alternates: {
    canonical: "https://hubertgrzesiak.com",
  },
  metadataBase: new URL("https://hubertgrzesiak.com/"),
  openGraph: {
    title: "Hubert Grzesiak - Frontend Developer",
    description:
      "I'm Hubert Grzesiak, a passionate Frontend Developer specializing in React.js, Tailwind CSS, Next.js, and MongoDB. Check out my portfolio to see my projects.",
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

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html
      lang="pl"
      className="dark"
      style={{ colorScheme: "dark" }}
      suppressHydrationWarning
    >
      <body className={cn(poppins.className, "bg-black p-4 antialiased")}>
        <Providers>
          <FloatingNav />
          {children}
        </Providers>
        <Analytics />
        <SpeedInsights />
        <Toaster />
        <Footer className="bg-black p-4 dark:bg-black" />
      </body>
    </html>
  );
};

export default RootLayout;
