import CaseStudySection, {
  eyebrow,
} from "@components/case-studies/CaseStudySection";
import { OrbitRings } from "@components/v3/shared/Decor";
import { ClipboardList, CodeXml, Palette, Rocket, Route } from "lucide-react";

const phases = [
  { name: "Definition", icon: ClipboardList },
  { name: "Plan", icon: Route },
  { name: "Design", icon: Palette },
  { name: "Develop", icon: CodeXml },
  { name: "Deployment", icon: Rocket },
] as const;

export type ProcessPhase = (typeof phases)[number]["name"];

const ProjectProcess = ({
  descriptions,
}: {
  /** What happened in each phase; without it only the phase names are shown. */
  descriptions?: Record<ProcessPhase, string>;
}) => (
  <CaseStudySection label="Way of work" title="My process">
    <OrbitRings className="pointer-events-none absolute -top-32 -right-24 -z-10 h-[360px] w-[360px] opacity-60 sm:h-[460px] sm:w-[460px]" />
    <div className="liquid-glass rounded-[32px] p-6 sm:p-10">
      <div className="relative">
        {/* the thread linking the steps: vertical on mobile, horizontal on desktop */}
        <span
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-[21px] w-px bg-linear-to-b from-white/30 via-white/15 to-white/0 lg:top-[22px] lg:right-10 lg:bottom-auto lg:left-10 lg:h-px lg:w-auto lg:bg-linear-to-r"
        />
        <ol className="relative grid gap-8 lg:grid-cols-5 lg:gap-6">
          {phases.map(({ name, icon: Icon }, index) => (
            <li className="flex gap-5 lg:flex-col" key={name}>
              {/* solid fill so the thread does not show through the chip */}
              <span className="liquid-glass grid h-11 w-11 shrink-0 place-items-center rounded-full text-white [--glass-fill:rgb(24_26_36)]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className={eyebrow}>Step {String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-2.5 text-[20px] font-semibold tracking-[-0.02em] text-white">
                  {name}
                </h3>
                {descriptions && (
                  <p className="mt-2 text-[14px] leading-6 text-white/70">
                    {descriptions[name]}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </CaseStudySection>
);

export default ProjectProcess;
