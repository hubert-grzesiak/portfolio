import { Poppins } from "next/font/google";

// Archived /v1 and /v2 keep their original font; imported only by their layouts so live routes don't preload it.
export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400"],
});
