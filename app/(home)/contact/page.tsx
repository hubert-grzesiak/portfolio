import React from "react";
import type { Metadata } from "next";
import { Mail } from "lucide-react";
import ContactForm from "@components/contact/ContactForm";
import Accent from "@components/v3/shared/Accent";
import { GlassOrb } from "@components/v3/shared/Decor";

export const metadata: Metadata = {
  title: "Contact Hubert Grzesiak - Frontend Developer",
  description:
    "Get in touch with Hubert Grzesiak for freelance web development, React and Next.js applications, Core Web Vitals optimization, or project consultations.",
  keywords: [
    "Hubert Grzesiak contact",
    "contact frontend developer",
    "hire React developer",
    "freelance Next.js developer",
    "web development inquiries",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Hubert Grzesiak - Frontend Developer",
    description:
      "Get in touch with Hubert Grzesiak for freelance web development, React and Next.js applications, Core Web Vitals optimization, or project consultations.",
    type: "website",
    url: "https://hubertgrzesiak.com/contact",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Hubert Grzesiak - Frontend Developer",
    description:
      "Get in touch with Hubert Grzesiak for freelance web development, React and Next.js applications, or project consultations.",
  },
};

const Contact = () => {
  return (
    <main className="overflow-x-clip px-5 pt-32 pb-16 sm:px-6 sm:pt-40 lg:pb-24">
      <div className="mx-auto max-w-[1120px]">
        <header className="mb-12 max-w-[760px] lg:mb-16">
          <p className="mb-5 text-[12px] leading-none font-semibold tracking-[0.2em] text-white/60 uppercase">
            Contact
          </p>
          <h1 className="font-display text-[52px] leading-[0.95] text-white sm:text-[76px] lg:text-[96px]">
            Get in <Accent>Touch</Accent>
          </h1>
          <p className="mt-6 max-w-[560px] text-[17px] leading-8 text-white/70">
            Let&apos;s Collaborate on Your Next Project
          </p>
        </header>

        <div className="group relative isolate">
          {/* Orbs peek out from behind the panel corners (off the text) so the glass refracts them. */}
          <GlassOrb
            hue="violet"
            className="pointer-events-none absolute -top-28 -right-20 -z-10 hidden h-64 w-64 sm:block"
          />
          <GlassOrb
            hue="blue"
            className="pointer-events-none absolute -bottom-20 -left-20 -z-10 h-44 w-44 sm:-bottom-24 sm:-left-32 sm:h-56 sm:w-56"
          />
          <div className="liquid-glass grid rounded-[32px] lg:grid-cols-[0.86fr_1.14fr]">
            <aside className="flex flex-col border-b border-white/10 p-6 sm:p-10 lg:border-r lg:border-b-0 lg:p-12">
              <p className="mb-5 text-[12px] leading-none font-semibold tracking-[0.2em] text-white/60 uppercase">
                Project inquiry
              </p>
              <h2 className="font-display text-[38px] leading-[1] text-white sm:text-[48px]">
                Tell me what you are trying to build.
              </h2>
              <p className="mt-5 max-w-[400px] text-[15px] leading-7 text-white/70">
                Share the goal, timeline, and the best way to reach you. I will
                reply with the next practical step.
              </p>

              <div className="mt-10 lg:mt-auto lg:pt-10">
                <h3 className="mb-3 text-[13px] font-medium text-white/60">
                  Email Address
                </h3>
                <a
                  href="mailto:hubertgrzesiak.dev@gmail.com"
                  className="group inline-flex items-center gap-3 rounded-full text-[16px] font-semibold text-white transition-colors hover:text-white/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70 sm:text-[18px]"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 shadow-[inset_0_1px_0_rgb(255_255_255/0.18)] transition-colors group-hover:bg-white/15">
                    <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <span>
                    hubertgrzesiak.dev
                    <wbr />
                    @gmail.com
                  </span>
                </a>
              </div>
            </aside>

            <div className="p-6 sm:p-10 lg:p-12">
              <ContactForm />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[32px] shadow-[0_0_0_1px_#c7d2fe,0_0_8px_#a5b4fc,0_0_26px_#8b5cf699] opacity-40 group-focus-within:opacity-100 motion-safe:transition-opacity motion-safe:duration-500 pointer-fine:opacity-80"
          />
        </div>
      </div>
    </main>
  );
};

export default Contact;
