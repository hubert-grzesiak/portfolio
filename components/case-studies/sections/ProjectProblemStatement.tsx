import CaseStudySection from "@components/case-studies/CaseStudySection";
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
    <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
      <p className="text-[17px] leading-8 text-ink/70">{description}</p>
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
