import CaseStudySection from "@components/case-studies/CaseStudySection";
import ProjectCard from "@components/case-studies/ProjectCard";
import { projects } from "@config/projects";

const ProjectOtherCaseStudies = ({ currentSlug }: { currentSlug: string }) => (
  <CaseStudySection label="Projects" title="Other case studies">
    <div className="grid gap-6">
      {projects
        .filter((project) => project.slug !== currentSlug)
        .map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
    </div>
  </CaseStudySection>
);

export default ProjectOtherCaseStudies;
