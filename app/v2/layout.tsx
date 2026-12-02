import type { Metadata } from "next";
import Footer from "@components/shared/sections/Footer";
import { FloatingNav } from "@components/v2/home/sections/floating-navbar";
import { poppins } from "@lib/fonts-archive";
import { Toaster } from "@components/ui/sonner-legacy";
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

// The root layout owns <body>, so v2's black padded page lives on a wrapper.
const V2Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className={`${poppins.className} bg-black p-4`}>
      <FloatingNav />
      {children}
      {/* portals (menus, toasts) render into <body>, outside this wrapper */}
      <style>{`body{font-family:${poppins.style.fontFamily}}`}</style>
      <Toaster />
      <Footer className="bg-black p-4 dark:bg-black" />
    </div>
  );
};

export default V2Layout;
