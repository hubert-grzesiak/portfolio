import type { Metadata } from "next";
import Footer from "@components/shared/sections/Footer";
import { FloatingNav } from "@components/ui/floating-navbar";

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
    <>
      <FloatingNav />
      {children}
      <Footer />
    </>
  );
};

export default V1Layout;
