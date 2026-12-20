import Portfolio from "../big-sur/Portfolio";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hubert Grzesiak - Software Engineer | React, Next.js & Web Performance",
  description:
    "Portfolio of Hubert Grzesiak - Software Engineer specializing in React, Next.js, Core Web Vitals optimization, and modern web applications.",
  alternates: {
    canonical: "/",
  },
};

const Page = () => {
  return <Portfolio bay />;
};

export default Page;
