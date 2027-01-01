import type { Metadata } from "next";
import Footer from "@components/shared/sections/Footer";
import { FloatingNav } from "@components/ui/floating-navbar";
import { poppins } from "@lib/fonts-archive";
import { Toaster } from "@components/ui/sonner-legacy";

export const metadata: Metadata = {
  metadataBase: new URL("https://hubertgrzesiak.com/"),
  title: "Hubert Grzesiak - Portfolio v1",
  description:
    "Version 1 of Hubert Grzesiak's portfolio website, preserved as an archive of the previous homepage design.",
  robots: {
    index: false,
    follow: true,
  },
};

const V1Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className={poppins.className}>
      <FloatingNav />
      {children}
      {/* portals (menus, toasts) render into <body>, outside this wrapper */}
      <style>{`body{font-family:${poppins.style.fontFamily}}`}</style>
      <Toaster />
      <Footer />
    </div>
  );
};

export default V1Layout;
