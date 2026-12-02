import { eyebrow } from "@components/case-studies/CaseStudySection";
import { GlassOrb, OrbitRings } from "@components/v3/shared/Decor";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

interface ProjectHeroProps {
  title: string;
  titleDescription: string;
  details: { label: string; value: string }[];
  liveUrl?: string;
  /** Screenshot composition shown under the facts; the orb behind it is refracted by its glass. */
  children?: ReactNode;
}

const ProjectHero = ({
  title,
  titleDescription,
  details,
  liveUrl,
  children,
}: ProjectHeroProps) => (
  <header className="relative isolate overflow-x-clip px-5 pt-32 pb-16 sm:px-6 sm:pt-40 lg:pb-24">
    <OrbitRings className="pointer-events-none absolute top-16 -right-32 -z-10 h-[420px] w-[420px] opacity-70 sm:right-0 lg:h-[520px] lg:w-[520px]" />

    <div className="mx-auto max-w-[1120px]">
      <p className={eyebrow}>Web Dev Project</p>
      <h1 className="mt-5 max-w-[900px] font-display text-[52px] leading-[0.95] text-white sm:text-[76px] lg:text-[96px]">
        {title}
        <span className="sr-only"> - </span>
        <span className="mt-3 block text-[30px] leading-[1.05] text-white/70 sm:text-[44px] lg:text-[56px]">
          {titleDescription}
        </span>
      </h1>

      {liveUrl && (
        <a
          className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-semibold text-black transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
          href={liveUrl}
          rel="noreferrer"
          target="_blank"
        >
          Visit the live site
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}

      <dl className="liquid-glass mt-10 grid divide-y divide-white/10 rounded-[24px] sm:auto-cols-fr sm:grid-flow-col sm:divide-x sm:divide-y-0">
        {details.map(({ label, value }) => (
          <div className="px-6 py-5" key={label}>
            <dt className={eyebrow}>{label}</dt>
            <dd className="mt-3 text-[17px] leading-6 font-semibold text-white">
              {value}
            </dd>
          </div>
        ))}
      </dl>

      {children && (
        <div className="relative mt-14 lg:mt-20">
          <GlassOrb
            hue="violet"
            className="pointer-events-none absolute -top-16 -left-12 -z-10 h-56 w-56 sm:h-80 sm:w-80"
          />
          {children}
        </div>
      )}
    </div>
  </header>
);

export default ProjectHero;
