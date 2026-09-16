import React from "react";
import ContactForm from "./ContactForm";
import type { Metadata } from "next";
import Hero from "@components/contact/sections/Hero";
import Typography from "@components/shared/Typography";
import { MessageIcon } from "@components/icons";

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
    <main>
      <Hero />
      <section className="w-full bg-white-900 px-6 py-9 dark:bg-black-200 md:p-[72px]">
        <div className="mx-auto flex max-w-[1240px] flex-col-reverse lg:flex-row lg:justify-between lg:gap-4">
          <div className="flex max-w-full flex-col gap-[40px] lg:w-[434px]">
            <div className="flex flex-col gap-[30px]">
              <Typography className="text-[20px] leading-[30px] text-black-300 dark:text-white-900 md:text-[24px] md:leading-[31px]">
                Email Address
              </Typography>
              <div className="flex items-center gap-[13px]">
                <MessageIcon className="shrink-0 [&>path]:fill-black-400 dark:[&>path]:fill-white-800" />
                <a
                  href="mailto:hubertgrzesiak.dev@gmail.com"
                  className="font-poppins text-[18px] !font-semibold leading-[26px] text-black-400 dark:text-white-800 md:text-[24px] md:leading-[31px]"
                >
                  hubertgrzesiak.dev@gmail.com
                </a>
              </div>
            </div>
          </div>
          <div className="w-full pb-[48px] md:pb-[70px] lg:max-w-[700px] lg:pb-0">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
