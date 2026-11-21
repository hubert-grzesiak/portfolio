import ScreenTilt from "@components/case-studies/ScreenTilt";
import type { Project } from "@config/projects";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70";

const ratio = ({ width, height }: StaticImageData) => width / height;

// Glass card for one entry of config/projects.ts (used on /case-studies and under each case study).
const ProjectCard = ({ project }: { project: Project }) => (
  <article className="liquid-glass grid rounded-[32px] lg:grid-cols-[0.95fr_1.05fr]">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_82%,rgb(65_108_234/0.28),transparent_45%)]"
    />

    <div className="flex flex-col justify-between gap-8 p-7 sm:p-10">
      <div>
        <h3 className="font-display text-[44px] leading-none text-white sm:text-[56px]">
          {project.name}
        </h3>
        <p className="mt-4 text-[19px] leading-7 font-medium tracking-[-0.01em] text-white/90">
          {project.tagline}
        </p>
        <p className="mt-3 text-[15px] leading-7 text-white/70">
          {project.summary}
        </p>
      </div>

      <div>
        <ul aria-label="Technologies" className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li
              className="liquid-glass rounded-full px-3 py-1.5 text-[12px] font-medium text-white/80"
              key={tech}
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            className={`group inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-semibold text-black transition-colors hover:bg-white/90 ${focusRing}`}
            href={`/case-studies/${project.slug}`}
          >
            Read case study
            <span className="sr-only">: {project.name}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
          {project.liveUrl && (
            <a
              className={`liquid-glass inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-semibold text-white ${focusRing}`}
              href={project.liveUrl}
              rel="noreferrer"
              target="_blank"
            >
              Live site
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">{` of ${project.name} (opens in a new tab)`}</span>
            </a>
          )}
        </div>
      </div>
    </div>

    <div className="flex items-end justify-center px-6 pb-8 sm:px-10 lg:py-10">
      {/* desktop = 78% of the row, phone = 23% overlapping it by 9%; the margins reserve the phone's overhang */}
      <ScreenTilt
        className="mr-[14%] w-[78%]"
        style={{
          aspectRatio: `${project.image.width} / ${project.image.height}`,
          marginTop: `${Math.max(0, 23 / ratio(project.mobileImage) - 78 / ratio(project.image))}%`,
        }}
        overlay={
          // drop-shadow (not a ring) follows the transparent edges of device mockups too
          <Image
            src={project.mobileImage}
            alt={`${project.name} on a phone`}
            sizes="(min-width: 1024px) 130px, 22vw"
            className="absolute bottom-0 left-[88.5%] h-auto w-[29.5%] rounded-[18px] drop-shadow-[0_24px_40px_rgb(0_0_0/0.6)]"
          />
        }
      >
        <Image
          src={project.image}
          alt={`${project.name} on a desktop screen`}
          sizes="(min-width: 1024px) 440px, 75vw"
          className="h-full w-full"
        />
      </ScreenTilt>
    </div>
  </article>
);

export default ProjectCard;
