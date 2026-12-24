import { Toaster } from "@/components/ui/sonner";
import Portfolio from "../big-sur/Portfolio";

export const metadata = {
  title: "Hubert Grzesiak — San Francisco",
  robots: { index: false, follow: false },
};

export default function SanFrancisco() {
  return (
    <>
      <Portfolio bay />
      <Toaster />
    </>
  );
}
