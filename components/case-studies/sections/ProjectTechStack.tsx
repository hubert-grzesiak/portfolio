import CaseStudySection from "@components/case-studies/CaseStudySection";
import type { IconType } from "react-icons/lib";

// One glass panel holds the chips: nested glass skips its own blur, so 13 chips cost one backdrop pass.
const ProjectTechStack = ({
  technologies,
}: {
  technologies: { icon: IconType; title: string }[];
}) => (
  <CaseStudySection label="Technologies used" title="Tech stack">
    <ul className="liquid-glass flex flex-wrap gap-2.5 rounded-[28px] p-5 sm:gap-3 sm:p-8">
      {technologies.map(({ icon: Icon, title }) => (
        <li
          className="liquid-glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-[14px] font-medium text-white/80"
          key={title}
        >
          <Icon className="h-4 w-4 text-white" aria-hidden="true" />
          {title}
        </li>
      ))}
    </ul>
  </CaseStudySection>
);

export default ProjectTechStack;
