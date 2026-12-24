import type { Metadata } from "next";
import HomePage from "@components/v3/home/HomePage";
import ConsoleGreeting from "@components/v3/shared/ConsoleGreeting";
import FruitIntro from "@components/v3/shared/FruitIntro";
import GlassPointer from "@components/v3/shared/GlassPointer";
import V3Footer from "@components/v3/shared/V3Footer";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "Hubert Grzesiak | Cinematic portfolio (v3)",
  robots: { index: false, follow: true },
};

export default function CinematicPortfolio() {
  return (
    <>
      <FruitIntro />
      <div aria-hidden="true" className="ambient-backdrop" />
      <GlassPointer />
      <ConsoleGreeting />
      <HomePage />
      <V3Footer />
      <Toaster />
    </>
  );
}
