import CaseStudySection from "@components/case-studies/CaseStudySection";
import { cn } from "@lib/utils";
import { ArrowRight, Check, Lightbulb, Mountain } from "lucide-react";

const ProjectChallengesLearnings = ({
  challenges,
  learnings = [],
}: {
  challenges: string[];
  learnings?: string[];
}) => {
  const panels = [
    {
      title: "Challenges",
      items: challenges,
      icon: Mountain,
      bullet: ArrowRight,
      accent: "text-red-300",
      rim: "shadow-[inset_0_0_0_1px_rgb(248_113_113/0.24)] bg-[radial-gradient(90%_55%_at_0%_0%,rgb(248_113_113/0.13),transparent_70%)]",
    },
    {
      title: "Learnings",
      items: learnings,
      icon: Lightbulb,
      bullet: Check,
      accent: "text-emerald-300",
      rim: "shadow-[inset_0_0_0_1px_rgb(52_211_153/0.24)] bg-[radial-gradient(90%_55%_at_0%_0%,rgb(52_211_153/0.11),transparent_70%)]",
    },
  ].filter((panel) => panel.items.length > 0);
  const single = panels.length === 1;

  return (
    <CaseStudySection
      label="Retrospective"
      title={single ? "The hard parts" : "Challenges & learnings"}
    >
      <div className={cn("grid gap-5", !single && "lg:grid-cols-2")}>
        {panels.map(({ title, items, icon: Icon, bullet: Bullet, accent, rim }) => (
          <div className="liquid-glass rounded-[28px] p-6 sm:p-8" key={title}>
            {/* tinted rim + corner glow, under the content and the specular rim */}
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-0 -z-10 rounded-[inherit]",
                rim,
              )}
            />
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "liquid-glass grid h-10 w-10 place-items-center rounded-full",
                  accent,
                )}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-white">
                {title}
              </h3>
            </div>
            <ul
              className={cn(
                "mt-6 grid gap-4",
                single && "lg:grid-cols-2 lg:gap-x-10",
              )}
            >
              {items.map((item) => (
                <li
                  className="flex gap-3 text-[15px] leading-7 text-white/70"
                  key={item}
                >
                  <Bullet
                    className={cn("mt-1.5 h-4 w-4 shrink-0", accent)}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </CaseStudySection>
  );
};

export default ProjectChallengesLearnings;
