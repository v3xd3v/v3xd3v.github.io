import Link from "next/link";
import type { ProjectCardData } from "@/lib/card";
import { ProjectImage } from "./ProjectImage";

type Props = {
  project: ProjectCardData;
  /** Широкая карточка на всю строку. */
  wide?: boolean;
  priority?: boolean;
  headingLevel?: "h2" | "h3";
};

export function ProjectCard({ project, wide, priority, headingLevel: Heading = "h3" }: Props) {
  return (
    <article className={wide ? "md:col-span-2" : undefined}>
      <Link href={project.href} className="group block">
        <div className={`relative aspect-[4/3] overflow-hidden bg-line ${wide ? "md:aspect-[2/1]" : ""}`}>
          <ProjectImage
            src={project.image}
            alt={project.imageAlt}
            fallback={project.imageFallback}
            sizes={wide ? "(min-width: 1200px) 1120px, 100vw" : "(min-width: 1200px) 544px, (min-width: 768px) 50vw, 100vw"}
            priority={priority}
            className="transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.025]"
          />
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-6">
          <Heading className="text-xl leading-snug tracking-[-0.01em] underline decoration-transparent decoration-1 underline-offset-4 transition-colors group-hover:decoration-ink">
            {project.title}
          </Heading>
          <span className="shrink-0 text-sm tabular-nums text-muted">{project.year}</span>
        </div>
        <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
          <span>{project.categoryLabel}</span>
          <span className="border border-muted/50 px-2 text-ink">{project.statusLabel}</span>
        </p>
      </Link>
    </article>
  );
}
