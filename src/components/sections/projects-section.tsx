import type { Project } from "@/types/site-content";
import { ProjectCard } from "@/components/ui/project-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";

type ProjectsSectionProps = {
  projects: Project[];
};

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <SectionShell id="projects" className="scroll-mt-20">
      <SectionHeading
        eyebrow="Projects"
        title="Launch what I am building"
        subtitle="Each card is generated from configuration data so projects can be added, removed, or reordered with minimal code changes."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </SectionShell>
  );
}
