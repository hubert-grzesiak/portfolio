import Accent from "@components/v3/shared/Accent";
import { DevilFruit } from "@components/v3/shared/Decor";
import LazyGradientWaves from "@components/v3/shared/LazyGradientWaves";
import { ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";

// Live-site CTA. Waves and the fruit sit behind the glass panel on purpose: the blur refracts them.
// The shader pauses itself off screen, in hidden tabs and for prefers-reduced-motion.
const CallToAction = () => (
  <section className="relative isolate px-5 py-16 sm:px-6 lg:py-24">
    <DevilFruit className="pointer-events-none absolute top-2 right-[7%] -z-10 hidden h-64 w-64 rotate-12 opacity-80 sm:block" />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 -z-20 h-[80%] [mask-image:linear-gradient(to_bottom,transparent,black_40%,black_85%,transparent)]"
    >
      <LazyGradientWaves
        horizonColor="#16206b"
        waveColor="#6a78ff"
        crestColor="#d6e2ff"
        quality="low"
        dpr={1.5}
        speed={0.3}
        opacity={0.8}
        grain={0.15}
      />
    </div>

    <div className="liquid-glass mx-auto max-w-[1120px] rounded-[32px] px-6 py-12 sm:px-12 sm:py-16">
      <p className="mb-5 text-[12px] leading-none font-semibold tracking-[0.2em] text-white/60 uppercase">
        Let&apos;s work together
      </p>
      <h2 className="max-w-[720px] font-display text-[44px] leading-[0.98] text-white sm:text-[64px]">
        Have a project that needs to feel <Accent>fast?</Accent>
      </h2>
      <p className="mt-5 max-w-[560px] text-[15px] leading-7 text-white/70">
        Websites, web apps, performance audits and AI automations. Tell me what
        you are building and I will reply with the next practical step.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-semibold text-black transition-colors hover:bg-white/90"
          href="/contact"
        >
          Start a project
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <a
          className="liquid-glass inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-semibold text-white"
          href="mailto:hubertgrzesiak.dev@gmail.com"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          Email me
        </a>
      </div>
    </div>
  </section>
);

export default CallToAction;
