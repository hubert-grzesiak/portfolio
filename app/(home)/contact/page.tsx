import React from "react";
import type { Metadata } from "next";
import { Mail } from "lucide-react";
import ContactForm from "@components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Hubert Grzesiak - Software Engineer",
  description:
    "Get in touch with Hubert Grzesiak for freelance web development, React and Next.js applications, Core Web Vitals optimization, or project consultations.",
  keywords: [
    "Hubert Grzesiak contact",
    "contact software engineer",
    "hire React developer",
    "freelance Next.js developer",
    "web development inquiries",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Hubert Grzesiak - Software Engineer",
    description:
      "Get in touch with Hubert Grzesiak for freelance web development, React and Next.js applications, Core Web Vitals optimization, or project consultations.",
    type: "website",
    url: "https://hubertgrzesiak.com/contact",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Hubert Grzesiak - Software Engineer",
    description:
      "Get in touch with Hubert Grzesiak for freelance web development, React and Next.js applications, or project consultations.",
  },
};

const Contact = () => {
  return (
    <main className="overflow-x-clip px-5 pt-32 pb-16 sm:px-6 sm:pt-40 lg:pb-24">
      <div className="mx-auto max-w-[1120px]">
        <header className="mb-12 max-w-[760px] lg:mb-16">
          <p className="mb-5 text-[12px] leading-none font-semibold tracking-[0.2em] text-ink/70 uppercase">
            Contact
          </p>
          <h1 className="font-display text-[52px] leading-[0.95] text-ink sm:text-[76px] lg:text-[96px]">
            Get in touch
          </h1>
          <p className="mt-6 max-w-[560px] text-[17px] leading-8 text-ink/70">
            Have a project in mind? Send me a message.
          </p>
        </header>

        <div className="group relative isolate">
          <div className="liquid-glass grid rounded-[32px] lg:grid-cols-[0.86fr_1.14fr]">
            <aside className="flex flex-col border-b border-ink/10 p-6 sm:p-10 lg:border-r lg:border-b-0 lg:p-12">
              <p className="mb-5 text-[12px] leading-none font-semibold tracking-[0.2em] text-ink/70 uppercase">
                Project inquiry
              </p>
              <h2 className="font-display text-[38px] leading-[1] text-ink sm:text-[48px]">
                Tell me what you are trying to build.
              </h2>
              <p className="mt-5 max-w-[400px] text-[15px] leading-7 text-ink/70">
                Share the goal, timeline, and the best way to reach you. I will
                reply with the next practical step.
              </p>

              <div className="mt-10 lg:mt-auto lg:pt-10">
                <h3 className="mb-3 text-[13px] font-medium text-ink/70">
                  Email Address
                </h3>
                <a
                  href="mailto:hubertgrzesiak.dev@gmail.com"
                  className="group inline-flex items-center gap-3 rounded-full text-[16px] font-semibold text-ink transition-colors hover:text-ink/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink/70 sm:text-[18px]"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink/10 shadow-[inset_0_1px_0_rgb(255_255_255/0.18)] transition-colors group-hover:bg-ink/15">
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
            className="pointer-events-none absolute inset-0 rounded-[32px] shadow-[0_0_0_1px_#ffdeaa88,0_0_26px_#ffb34e33] opacity-40 group-focus-within:opacity-100 motion-safe:transition-opacity motion-safe:duration-500 pointer-fine:opacity-80"
          />
        </div>
      </div>
    </main>
  );
};

export default Contact;
