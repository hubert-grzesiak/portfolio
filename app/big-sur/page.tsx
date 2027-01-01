import { Toaster } from "@/components/ui/sonner";
import Portfolio from "./Portfolio";

export const metadata = {
  title: "Hubert Grzesiak — Big Sur",
  robots: { index: false, follow: false },
};

export default function BigSur() {
  return (
    <>
      <Portfolio />
      <Toaster />
    </>
  );
}
