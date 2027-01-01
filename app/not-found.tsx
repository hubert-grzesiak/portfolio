import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
export const metadata: Metadata = {
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="grid min-h-svh items-center bg-[#fff0d4] bg-[linear-gradient(90deg,#fff1dce0,transparent),url('/big-sur/pacific.webp')] bg-cover bg-[position:80%_center] px-[8vw] py-16 text-[#292c32]">
      <div>
        <p className="text-sm font-semibold tracking-widest uppercase">
          Error 404
        </p>
        <h1 className="font-display mt-4 text-7xl leading-none sm:text-8xl">
          Page not found
        </h1>
        <Link
          href="/"
          className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-[#fff8e9] px-6 font-semibold text-[#102e28] hover:bg-[#ffce95]"
        >
          <ArrowLeft size={18} aria-hidden="true" />
          Back home
        </Link>
      </div>
    </main>
  );
}
