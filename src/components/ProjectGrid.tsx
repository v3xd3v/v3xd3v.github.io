import type { ProjectCardData } from "@/lib/card";
import { ProjectCard } from "./ProjectCard";

type Props = {
  projects: ProjectCardData[];
  /** Первая карточка широкая. Остальные идут по две. */
  leadWide?: boolean;
  priorityFirst?: boolean;
  headingLevel?: "h2" | "h3";
};

export function ProjectGrid({ projects, leadWide, priorityFirst, headingLevel }: Props) {
  return (
    <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-16">
      {projects.map((project, index) => (
        <ProjectCard
          key={project.id}
          project={project}
          // Широкая первая карточка только если после неё не остаётся пустой ячейки.
          wide={leadWide && index === 0 && projects.length % 2 === 1}
          priority={priorityFirst && index === 0}
          headingLevel={headingLevel}
        />
      ))}
    </div>
  );
}
