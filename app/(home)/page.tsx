import HomePage from "@components/v3/home/HomePage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hubert Grzesiak - Frontend Developer | React, Next.js & Web Performance",
  description:
    "Portfolio of Hubert Grzesiak - Frontend Developer specializing in React, Next.js, Core Web Vitals optimization, and modern web applications.",
  alternates: {
    canonical: "/",
  },
};

const Page = () => {
  return <HomePage />;
};

export default Page;
