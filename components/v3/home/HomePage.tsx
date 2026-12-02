import ContactPrompt from "@components/v3/home/ContactPrompt";
import LazyVideo from "@components/v3/home/LazyVideo";
import Reveal from "@components/v3/home/Reveal";
import ScreensStrip from "@components/v3/home/ScreensStrip";
import ScrollWords from "@components/v3/home/ScrollWords";
import { AiArt, FrontendArt, SeoArt } from "@components/v3/home/ServiceArt";
import TiltStage from "@components/v3/home/TiltStage";
import {
  ArrowUpRight,
  Bot,
  ChartLine,
  Code2,
  Gauge,
  Github,
  Instagram,
  Linkedin,
  RefreshCw,
  Rocket,
  Search,
} from "lucide-react";
import GithubContributionCalendar from "@components/github/GithubContributionCalendar";
import Accent, { accentWords } from "@components/v3/shared/Accent";
import CallToAction from "@components/v3/shared/CallToAction";
import { GlassOrb, GlowGrid, OrbitRings } from "@components/v3/shared/Decor";
import V3Navbar from "@components/v3/shared/V3Navbar";
import { projects } from "@config/projects";
import { cn } from "@lib/utils";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  SiCss,
  SiFigma,
  SiFramer,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiMongodb,
  SiNextdotjs,
  SiOpenjdk,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import emilyPhoto from "../../../public/images/opinions/emily.webp";
import kacperPhoto from "../../../public/images/opinions/kacper.webp";
import szymonPhoto from "../../../public/images/opinions/szymon.webp";

const cloudinaryVideo = (path: string, width: number) =>
  `https://res.cloudinary.com/dibzgjsiw/video/upload/f_auto,q_auto:good,vc_auto,w_${width}/${path}.mp4`;

const videos = {
  heroMobile: cloudinaryVideo("v1780432001/Heroo_hodcrs", 1080),
  heroDesktop: cloudinaryVideo("v1780432001/Heroo_hodcrs", 1920),
};

const heroVideoPlaceholder =
  "https://res.cloudinary.com/dibzgjsiw/image/upload/f_auto,q_auto/v1780432806/placeholder_1_1_h24mum.png";

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/hubertgrzesiakjs/",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/hubert-grzesiak",
    icon: Github,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/habincjusz/",
    icon: Instagram,
  },
];

const services = [
  {
    title: "Frontend and Fullstack Apps",
    tag: "Product build",
    description:
      "Responsive React and Next.js applications with polished interfaces, practical backend integrations, and clean production architecture.",
    icon: Code2,
    art: FrontendArt,
  },
  {
    title: "SEO and Web Optimization",
    tag: "Growth",
    description:
      "Core Web Vitals, technical SEO, loading strategy, analytics, and content structure improvements that help websites rank and convert.",
    icon: Gauge,
    art: SeoArt,
  },
  {
    title: "AI Automations",
    tag: "Automation",
    description:
      "Useful AI workflows for websites and teams: auto-generated blog systems, chatbots, intelligent search, and custom content tools.",
    icon: Bot,
    art: AiArt,
  },
];

const approachSteps = [
  {
    title: "Understand",
    description: "Get clear on the problem before writing code.",
    icon: Search,
  },
  {
    title: "Ship",
    description: "Put a clean first version in front of people.",
    icon: Rocket,
  },
  {
    title: "Measure",
    description: "Track the signals that actually matter.",
    icon: ChartLine,
  },
  {
    title: "Improve",
    description: "Keep refining the experience, one pass at a time.",
    icon: RefreshCw,
  },
];

const skills = [
  { name: "JavaScript", icon: SiJavascript },
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "HTML", icon: SiHtml5 },
  { name: "CSS", icon: SiCss },
  { name: "Java", icon: SiOpenjdk },
  { name: "Laravel", icon: SiLaravel },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Git", icon: SiGit },
  { name: "GitHub", icon: SiGithub },
  { name: "Framer Motion", icon: SiFramer },
  { name: "Figma", icon: SiFigma },
];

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

const opinions: Array<{
  name: string;
  role: string;
  quote: string;
  image: StaticImageData;
}> = [
  {
    name: "Szymon",
    role: "Full Stack Developer",
    quote:
      "Hubert consistently delivers high-quality code and brings strong React, Next.js, TypeScript, Tailwind CSS, and Git skills to the team.",
    image: szymonPhoto,
  },
  {
    name: "Emily",
    role: "Frontend Developer",
    quote:
      "His expertise in modern frontend technologies and responsive design is second to none. He brings creativity and precision to every project.",
    image: emilyPhoto,
  },
  {
    name: "Kacper",
    role: "Frontend Developer",
    quote:
      "Hubert has excellent problem-solving skills and deep React and Next.js knowledge, which makes him a strong collaborator on any frontend team.",
    image: kacperPhoto,
  },
];

const eyebrow =
  "text-[12px] leading-none font-semibold tracking-[0.2em] text-white/60 uppercase";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70";

// Reveal without the opacity fade, for blocks that contain glass: opacity < 1 on an ancestor switches off the blur.
const slideIn = { initial: { y: 28 }, whileInView: { y: 0 } };

const SectionHeader = ({
  label,
  title,
  id,
  children,
}: {
  label: string;
  title: string;
  id?: string;
  children?: ReactNode;
}) => (
  <Reveal
    className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end lg:mb-12"
    {...slideIn}
  >
    <div>
      <p className={cn(eyebrow, "mb-4")}>{label}</p>
      <h2
        className="text-[34px] leading-[1.05] font-semibold tracking-[-0.03em] text-white sm:text-[48px]"
        id={id}
      >
        {title}
      </h2>
    </div>
    {children}
  </Reveal>
);

const HomePage = () => {
  return (
    <main className="min-h-screen overflow-clip text-white">
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden">
        {/* the mask fades the clip into the ambient backdrop instead of ending on a hard edge */}
        <LazyVideo
          className="absolute -top-[4svh] left-0 h-[110%] w-full translate-y-[5svh] [mask-image:linear-gradient(to_bottom,#000_72%,transparent_90%)] object-cover object-bottom sm:-top-[6svh] sm:h-[114%] sm:translate-y-[4svh]"
          src={videos.heroDesktop}
          sources={[
            {
              src: videos.heroMobile,
              media: "(max-width: 639px)",
            },
            {
              src: videos.heroDesktop,
              media: "(min-width: 640px)",
            },
          ]}
          eager
          poster={heroVideoPlaceholder}
          preload="metadata"
        />

        <V3Navbar inHero />

        {/* initial={false}: above-the-fold content must be visible in the SSR HTML (LCP). */}
        <Reveal
          initial={false}
          className="relative z-10 mx-auto flex w-full max-w-[1120px] flex-1 -translate-y-[4svh] flex-col items-center justify-center px-5 py-10 text-center sm:-translate-y-[5svh] sm:py-14 lg:-translate-y-[6svh]"
        >
          <p className={cn(eyebrow, "mb-5")}>Frontend developer</p>
          <h1 className="font-display max-w-[900px] text-[52px] leading-[0.95] font-normal text-white sm:text-[76px] lg:text-[96px]">
            {/* one text node incl. the space, "." inside the accent: Chrome's accessible name drops a separate " " node before an inline-flex and adds one after it */}
            {"Web products that feel "}
            <Accent>fast.</Accent>
          </h1>
          <ContactPrompt />
          <p className="mt-5 max-w-[610px] text-[14px] leading-7 text-white/75 sm:text-[16px]">
            I design and build clean, production-ready websites and applications
            with React, Next.js, TypeScript, and a practical eye for
            performance.
          </p>
        </Reveal>

        <Reveal
          initial={false}
          delay={0.08}
          className="relative z-10 flex justify-center gap-3 pb-8"
          role="group"
          aria-label="Social links"
        >
          {socials.map((item) => {
            const Icon = item.icon;

            return (
              <a
                className={cn(
                  "liquid-glass grid h-12 w-12 place-items-center rounded-full text-white/80 transition-colors hover:text-white hover:[--glass-fill:rgb(255_255_255/0.12)]",
                  focusRing,
                )}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={item.label}
                key={item.label}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </a>
            );
          })}
        </Reveal>
      </section>

      <section
        className="relative isolate scroll-mt-8 px-5 pt-16 pb-5 sm:px-6 lg:pt-24"
        id="about"
      >
        <OrbitRings className="pointer-events-none absolute -top-10 -right-32 -z-10 h-[340px] w-[340px] sm:-right-16 lg:right-[calc(50%-660px)] lg:h-[460px] lg:w-[460px]" />
        <Reveal className="liquid-glass mx-auto max-w-[1120px] overflow-clip rounded-[32px] px-6 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-16">
          <p className={cn(eyebrow, "mb-6")}>About</p>
          <h2 className="font-display max-w-[920px] text-[34px] leading-[1.08] font-normal text-white sm:text-[44px] lg:text-[56px]">
            <ScrollWords
              emClassName={accentWords}
              parts={[
                "I turn ideas into focused web experiences that are easy to use, simple to maintain, and built with the ",
                { em: "details users actually feel" },
                ".",
              ]}
            />
          </h2>
        </Reveal>
      </section>

      <section
        className="relative isolate px-5 pb-16 sm:px-6 lg:pb-24"
        aria-labelledby="approach-title"
      >
        <GlassOrb
          hue="violet"
          className="pointer-events-none absolute top-[10%] -left-24 -z-10 hidden h-72 w-72 lg:block"
        />
        <div className="mx-auto grid max-w-[1120px] gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="liquid-glass flex flex-col justify-center rounded-[28px] p-7 sm:p-10">
            <p className={cn(eyebrow, "mb-4")}>Approach</p>
            <h2
              className="font-display text-[40px] leading-none font-normal text-white sm:text-[48px]"
              id="approach-title"
            >
              Clean craft, fast feedback.
            </h2>
            <p className="mt-5 max-w-[520px] text-[16px] leading-7 text-white/70 sm:text-[17px] sm:leading-8">
              I like projects where strategy and implementation stay close
              together: understand the problem, ship a clean first version,
              measure what matters, and keep improving the experience.
            </p>
          </Reveal>
          <Reveal delay={0.06} {...slideIn}>
            <ol className="grid h-full gap-3 sm:grid-cols-2 sm:gap-4">
              {approachSteps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <li
                    className="liquid-glass flex items-start gap-4 rounded-[24px] p-5 sm:flex-col sm:gap-0 sm:p-6"
                    key={step.title}
                  >
                    <div className="flex shrink-0 items-center justify-between sm:w-full">
                      <span className="liquid-glass grid h-10 w-10 place-items-center rounded-full text-white [--glass-fill:rgb(255_255_255/0.08)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-display hidden text-[28px] leading-none text-white/60 sm:inline"
                      >
                        0{index + 1}
                      </span>
                    </div>
                    <div className="sm:mt-8">
                      <h3 className="text-[18px] leading-tight font-semibold tracking-[-0.02em] text-white">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-6 text-white/70">
                        {step.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </Reveal>
        </div>
      </section>

      <section
        className="relative isolate px-5 py-16 sm:px-6 lg:py-24"
        aria-labelledby="skills-title"
      >
        <GlowGrid className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 w-full lg:h-64" />
        <div className="mx-auto max-w-[1120px]">
          <SectionHeader
            label="Stack"
            title="Skills I use to ship."
            id="skills-title"
          >
            <p className="max-w-[420px] text-[15px] leading-7 text-white/70">
              A practical stack for modern products, from interface work to
              backend integrations and iteration.
            </p>
          </SectionHeader>
          <Reveal
            className="liquid-glass rounded-[32px] p-3 sm:p-4"
            {...slideIn}
          >
            <ul className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3 md:grid-cols-7">
              {skills.map((skill) => {
                const Icon = skill.icon;

                return (
                  <li
                    className="liquid-glass flex aspect-square flex-col items-center justify-center gap-3 rounded-[22px] p-3 text-center text-white/75 shadow-[inset_0_1px_0_rgb(255_255_255/0.16),0_1px_2px_rgb(0_0_0/0.3)] transition-colors [--glass-fill:rgb(255_255_255/0.03)] hover:text-white hover:[--glass-fill:rgb(255_255_255/0.08)]"
                    key={skill.name}
                  >
                    <Icon className="h-7 w-7" aria-hidden="true" />
                    <span className="text-[12px] leading-4 font-medium">
                      {skill.name}
                    </span>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </section>

      <section
        className="scroll-mt-8 px-5 py-16 sm:px-6 lg:py-24"
        id="services"
      >
        <div className="mx-auto max-w-[1120px]">
          <SectionHeader label="Services" title="What I do">
            <span className="text-[15px] font-medium text-white/70">
              Three focused services
            </span>
          </SectionHeader>

          <div className="grid gap-5 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              const Art = service.art;

              return (
                <Reveal
                  className="h-full"
                  delay={index * 0.06}
                  key={service.title}
                  {...slideIn}
                >
                  <article className="group liquid-glass flex h-full flex-col rounded-[28px] p-2 transition-transform duration-300 motion-safe:hover:-translate-y-1">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-white/[0.02] ring-1 ring-white/10 ring-inset">
                      <Art className="absolute inset-0 h-full w-full transition-transform duration-700 motion-safe:group-hover:scale-105" />
                    </div>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="mb-5 flex items-center justify-between gap-4">
                        <span className={eyebrow}>{service.tag}</span>
                        <span className="liquid-glass grid h-10 w-10 place-items-center rounded-full text-white">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                      </div>
                      <h3 className="text-[22px] leading-tight font-semibold tracking-[-0.02em] text-white">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-7 text-white/70">
                        {service.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="scroll-mt-8 px-5 py-16 sm:px-6 lg:py-24" id="work">
        <div className="mx-auto max-w-[1120px]">
          <SectionHeader label="Experience" title="Work experience, aligned.">
            <p className="max-w-[460px] text-[15px] leading-7 text-white/70">
              A clean view of roles and milestones without animated layout
              shifts, built for quick scanning.
            </p>
          </SectionHeader>

          <Reveal className="liquid-glass rounded-[32px] px-6 py-8 sm:px-10 sm:py-10">
            <ol>
              {experience.map((item, index) => (
                <li
                  className="group relative grid gap-2 pb-10 pl-9 last:pb-0 md:grid-cols-[220px_1fr] md:gap-8 md:pl-10"
                  key={item.company}
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-[24px] bottom-[-2px] left-[5px] w-px bg-linear-to-b from-white/25 to-white/10 group-last:hidden"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-[7px] left-0 h-[11px] w-[11px] rounded-full ring-4 ring-white/[0.06]",
                      index === 0
                        ? "bg-white shadow-[0_0_14px_rgb(150_180_255/0.9)]"
                        : "bg-white/35",
                    )}
                  />
                  <p className="text-[13px] leading-6 font-medium text-white/60">
                    {item.period}
                  </p>
                  <div>
                    <h3 className="text-[22px] leading-tight font-semibold tracking-[-0.02em] text-white">
                      {item.company}
                    </h3>
                    <p className="mt-1 text-[15px] font-medium text-white/80">
                      {item.role}
                    </p>
                    <p className="mt-3 max-w-[600px] text-[15px] leading-7 text-white/70">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal className="mt-5" {...slideIn}>
            <GithubContributionCalendar />
          </Reveal>
        </div>
      </section>

      <section
        className="relative isolate px-5 py-16 sm:px-6 lg:py-24"
        aria-labelledby="case-study-title"
      >
        <GlassOrb
          hue="blue"
          className="pointer-events-none absolute top-[260px] right-[2%] -z-10 hidden h-64 w-64 lg:block"
        />
        <div className="mx-auto max-w-[1120px]">
          <SectionHeader
            label="Selected work"
            title="Featured case studies"
            id="case-study-title"
          >
            <Link
              className={cn(
                "liquid-glass inline-flex h-11 w-fit items-center gap-2 rounded-full px-5 text-[14px] font-semibold text-white transition-colors hover:[--glass-fill:rgb(255_255_255/0.12)]",
                focusRing,
              )}
              href="/case-studies"
            >
              View all
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </SectionHeader>

          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project, index) => {
              // an odd last card spans both columns as a horizontal card
              const wide =
                projects.length % 2 === 1 && index === projects.length - 1;

              return (
                <Reveal
                  className={cn("h-full", wide && "md:col-span-2")}
                  delay={index * 0.06}
                  key={project.slug}
                  {...slideIn}
                >
                  <Link
                    className={cn(
                      "group liquid-glass flex h-full flex-col rounded-[32px] p-2.5 transition-transform duration-300 motion-safe:hover:-translate-y-1",
                      wide && "md:flex-row md:items-stretch",
                      focusRing,
                    )}
                    href={`/case-studies/${project.slug}`}
                  >
                    <div
                      className={cn(
                        "relative aspect-[16/10] [--tc-rim-color:rgb(255_255_255/0.1)]",
                        wide && "md:w-[56%] md:shrink-0",
                      )}
                    >
                      <TiltStage>
                        <div className="absolute inset-0 bg-[radial-gradient(90%_80%_at_85%_100%,rgb(86_120_255/0.32),transparent_70%),radial-gradient(70%_60%_at_10%_0%,rgb(255_255_255/0.1),transparent_70%)]">
                          <Image
                            src={project.image}
                            alt={`${project.name} desktop interface`}
                            sizes={
                              wide
                                ? "(min-width: 768px) 440px, 72vw"
                                : "(min-width: 768px) 380px, 72vw"
                            }
                            className="absolute top-[12%] left-[7%] h-auto w-[72%] rounded-[1.5%_/_2.8%] drop-shadow-[0_24px_32px_rgb(0_0_0/0.5)] transition-transform duration-500 motion-safe:group-hover:-translate-y-1"
                          />
                          <Image
                            src={project.mobileImage}
                            alt={`${project.name} mobile interface`}
                            sizes={
                              wide
                                ? "(min-width: 768px) 130px, 22vw"
                                : "(min-width: 768px) 120px, 22vw"
                            }
                            className="absolute right-[7%] bottom-[7%] h-auto w-[21%] rounded-[13%_/_6%] drop-shadow-[0_24px_32px_rgb(0_0_0/0.55)] transition-transform duration-500 motion-safe:group-hover:-translate-y-2"
                          />
                        </div>
                      </TiltStage>
                    </div>
                    <div
                      className={cn(
                        "flex flex-1 flex-col p-5 sm:p-6",
                        wide && "md:justify-center md:p-8 lg:p-10",
                      )}
                    >
                      <p className={cn(eyebrow, "mb-4")}>{project.name}</p>
                      <h3 className="max-w-[440px] text-[22px] leading-tight font-semibold tracking-[-0.02em] text-white sm:text-[24px]">
                        {project.tagline}
                      </h3>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <li
                            className="liquid-glass rounded-full px-3 py-1.5 text-[12px] font-medium text-white/80"
                            key={tech}
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                      <span
                        className={cn(
                          "mt-auto inline-flex items-center gap-1.5 pt-7 text-[15px] font-semibold text-white",
                          wide && "md:mt-0",
                        )}
                      >
                        See case study
                        <ArrowUpRight
                          className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-8 lg:py-12" aria-labelledby="screens-title">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-6">
          <SectionHeader
            label="Gallery"
            title="Selected screens"
            id="screens-title"
          >
            <p className="max-w-[420px] text-[15px] leading-7 text-white/70">
              A closer look at pages from the projects above.
            </p>
          </SectionHeader>
        </div>
        <ScreensStrip />
      </section>

      <section
        className="px-5 py-16 sm:px-6 lg:py-24"
        aria-labelledby="opinions-title"
      >
        <div className="mx-auto max-w-[1120px]">
          <SectionHeader
            label="Testimonials"
            title="What they say"
            id="opinions-title"
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {opinions.map((opinion, index) => (
              <Reveal
                className="h-full"
                delay={index * 0.06}
                key={opinion.name}
                {...slideIn}
              >
                <figure className="liquid-glass flex h-full flex-col rounded-[28px] p-7">
                  <span
                    aria-hidden="true"
                    className="font-display text-[64px] leading-[0.6] text-white/30"
                  >
                    &ldquo;
                  </span>
                  <blockquote className="mt-4 flex-1 text-[16px] leading-7 text-white/80">
                    <p>{opinion.quote}</p>
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    <Image
                      src={opinion.image}
                      alt=""
                      sizes="48px"
                      className="h-12 w-12 rounded-full object-cover ring-1 ring-white/20"
                    />
                    <div>
                      <p className="leading-5 font-semibold text-white">
                        {opinion.name}
                      </p>
                      <p className="text-[13px] leading-5 text-white/60">
                        {opinion.role}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CallToAction />
    </main>
  );
};

export default HomePage;
