import CaseStudySection from "@components/case-studies/CaseStudySection";
import { GlassOrb } from "@components/v3/shared/Decor";
import Image, { type StaticImageData } from "next/image";

interface ProjectProblemStatementProps {
  description: string;
  image: StaticImageData;
  alt: string;
}

const ProjectProblemStatement = ({
  description,
  image,
  alt,
}: ProjectProblemStatementProps) => (
  <CaseStudySection label="Problem" title="Problem statement">
    <GlassOrb
      hue="blue"
      className="pointer-events-none absolute -right-10 -bottom-12 -z-10 h-56 w-56 sm:h-72 sm:w-72"
    />
    <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
      <p className="text-[17px] leading-8 text-white/70">{description}</p>
      <div className="liquid-glass rounded-[28px] p-2">
        <Image
          src={image}
          alt={alt}
          sizes="(min-width: 1024px) 530px, (min-width: 640px) 90vw, 100vw"
          className="h-auto w-full rounded-[20px]"
        />
      </div>
    </div>
  </CaseStudySection>
);

export default ProjectProblemStatement;
