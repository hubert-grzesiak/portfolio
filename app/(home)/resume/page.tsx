import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import { GlassOrb, OrbitRings } from "@components/v3/shared/Decor";

export const metadata: Metadata = {
  title: "Hubert Grzesiak - Resume & Experience",
  description:
    "Explore Hubert Grzesiak's resume, frontend development experience, technical skills in React, Next.js, and TypeScript, and education history.",
  alternates: {
    canonical: "/resume",
  },
};

// Same roles, periods and copy as the homepage experience section.
const experience = [
  {
    company: "Certifier",
    role: "Frontend Developer",
    period: "August 2025 - Now",
    description:
      "Building product interfaces with attention to performance, accessibility, and maintainable frontend architecture.",
  },
  {
    company: "Freelance",
    role: "Web Developer",
    period: "January 2025 - July 2025",
    description:
      "Delivered websites and applications for clients using React, Next.js, Tailwind CSS, and pragmatic backend integrations.",
  },
  {
    company: "Helpfind",
    role: "Frontend Developer",
    period: "January 2023 - January 2025",
    description:
      "Worked on user-facing web experiences, reusable UI, and frontend delivery in a collaborative product environment.",
  },
  {
    company: "University",
    role: "IT Student",
    period: "September 2021 - March 2025",
    description:
      "Studied information technology while sharpening web development, computer science, and project fundamentals.",
  },
];

const skills = [
  {
    title: "Programming Languages",
    items: ["JavaScript / TypeScript", "Java", "HTML / CSS / SQL"],
  },
  {
    title: "Technologies",
    items: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Storybook",
      "MongoDB",
      "Microsoft SQL Server",
    ],
  },
  { title: "Soft Skills", items: ["Humility", "Teamwork"] },
];

const eyebrow =
  "text-[12px] leading-none font-semibold tracking-[0.2em] text-white/60 uppercase";
const sectionTitle =
  "text-[34px] leading-[1.05] font-semibold tracking-[-0.03em] text-white sm:text-[48px]";
const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70";

const Resume = () => {
  return (
    <main className="overflow-x-clip px-5 pt-32 pb-16 sm:px-6 sm:pt-40 lg:pb-24">
      <div className="relative isolate mx-auto grid max-w-[1120px] gap-6 lg:grid-cols-[360px_1fr] lg:items-start lg:gap-8">
        {/* Decor peeks out behind the card corners (off the text) so the glass refracts it. */}
        <GlassOrb
          hue="blue"
          className="pointer-events-none absolute -top-16 -left-36 -z-10 h-64 w-64"
        />
        <OrbitRings className="pointer-events-none absolute top-[360px] -right-56 -z-10 h-[480px] w-[480px] opacity-60" />

        <aside className="liquid-glass rounded-[32px] p-6 sm:p-8 lg:sticky lg:top-28">
          <Image
            src="https://res.cloudinary.com/dev6yhoh3/image/upload/v1723471058/portfolio/3D402557-DD54-4F55-87A2-4194940B68FC_1_201_a_fz9tge.jpg"
            width={96}
            height={96}
            alt="Hubert Grzesiak"
            className="h-24 w-24 rounded-full object-cover shadow-[0_0_0_1px_rgb(255_255_255/0.25),0_12px_32px_-8px_rgb(0_0_0/0.6)]"
          />
          <p className={`mt-8 mb-3 ${eyebrow}`}>Resume</p>
          <h1 className="font-display text-[52px] leading-[0.95] text-white">
            Hubert Grzesiak<span className="sr-only"> - Resume</span>
          </h1>
          <p className="mt-3 text-[17px] font-medium text-white/80">
            Frontend Developer
          </p>
          <p className="mt-2 inline-flex items-center gap-1.5 text-[14px] text-white/60">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Based in Poland
          </p>

          <div className="mt-8 border-t border-white/10 pt-6">
            <a
              href="mailto:hubertgrzesiak.dev@gmail.com"
              className={`group flex items-center gap-3 rounded-full text-[15px] font-medium break-all text-white transition-colors hover:text-white/80 ${focusRing}`}
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 shadow-[inset_0_1px_0_rgb(255_255_255/0.18)] transition-colors group-hover:bg-white/15">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              hubertgrzesiak.dev@gmail.com
            </a>

            <div className="mt-5 flex flex-wrap gap-2">
              {[
                { label: "LinkedIn", href: "https://www.linkedin.com/in/hubertgrzesiakjs/" },
                { label: "GitHub", href: "https://github.com/hubert-grzesiak" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`liquid-glass inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[14px] font-semibold text-white hover:[--glass-fill:rgb(255_255_255/0.1)] ${focusRing}`}
                >
                  {link.label}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>

            <a
              href="/RESUME_EN_Hubert_Grzesiak.pdf"
              download
              className={`mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-6 text-[15px] font-semibold text-black transition-colors hover:bg-white/90 ${focusRing}`}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download PDF
            </a>
          </div>
        </aside>

        <div className="space-y-6">
          <section
            className="liquid-glass rounded-[32px] p-6 sm:p-10"
            aria-labelledby="experience-title"
          >
            <p className={`mb-4 ${eyebrow}`}>Career</p>
            <h2 id="experience-title" className={sectionTitle}>
              Experience
            </h2>
            <ol className="relative mt-10 space-y-10 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-gradient-to-b before:from-white/40 before:via-white/15 before:to-white/0">
              {experience.map((item, index) => (
                <li key={item.company} className="relative pl-10">
                  <span
                    aria-hidden="true"
                    className={`absolute top-[7px] left-0 h-[15px] w-[15px] rounded-full ring-1 ring-white/40 ${
                      index === 0
                        ? "bg-[radial-gradient(circle_at_35%_30%,#fff,#8fb2ff_45%,#3b5bff)] shadow-[0_0_14px_rgb(120_150_255/0.7)]"
                        : "bg-[radial-gradient(circle_at_35%_30%,rgb(255_255_255/0.7),rgb(255_255_255/0.15))]"
                    }`}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                    <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-white">
                      {item.company}
                    </h3>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-[12px] font-medium text-white/80 shadow-[inset_0_1px_0_rgb(255_255_255/0.14)]">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-[15px] font-medium text-white/80">
                    {item.role}
                  </p>
                  <p className="mt-3 max-w-[620px] text-[15px] leading-7 text-white/70">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section
            className="liquid-glass rounded-[32px] p-6 sm:p-10"
            aria-labelledby="skills-title"
          >
            <p className={`mb-4 ${eyebrow}`}>Toolkit</p>
            <h2 id="skills-title" className={sectionTitle}>
              Skills
            </h2>
            <div className="mt-10 space-y-8">
              {skills.map((group) => (
                <div key={group.title}>
                  <h3 className="mb-4 text-[15px] font-semibold text-white">
                    {group.title}
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="liquid-glass rounded-full px-3.5 py-1.5 text-[13px] font-medium text-white/80"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <div className="grid gap-6 md:grid-cols-2">
            <section className="liquid-glass rounded-[28px] p-6 sm:p-8">
              <h2 className={`mb-4 ${eyebrow}`}>Education</h2>
              <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-white">
                University Degree in Computer Science
              </h3>
              <p className="mt-2 text-[15px] leading-7 text-white/70">
                Faculty of Computer Science &amp; Engineering
              </p>
              <p className="mt-4 text-[14px] font-medium text-white/60">
                2021 - 2025
              </p>
            </section>

            <section className="liquid-glass rounded-[28px] p-6 sm:p-8">
              <h2 className={`mb-4 ${eyebrow}`}>Hobby</h2>
              <p className="text-[15px] leading-7 text-white/70">
                I am interested in creating websites with the latest
                technologies such as Next.js. I spend my free time learning new
                things to always be up to date. Apart from programming, I love
                calisthenics and cooking.
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Resume;
