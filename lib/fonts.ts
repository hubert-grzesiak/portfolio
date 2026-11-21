import { Inter, Instrument_Serif } from "next/font/google";

// Live site: Inter (closest freely licensed match to Apple's SF Pro) + Instrument Serif for display.
export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

