import type { Project } from "@/types/site-content";
import { StatusBadge } from "@/components/ui/status-badge";

type ProjectCardProps = {
  project: Project;
};

const destinationMeta = {
  mountain: { label: "Highlands", symbol: "↗" },
  music: { label: "Sound valley", symbol: "♫" },
  jungle: { label: "Wild gardens", symbol: "✶" },
  underwater: { label: "Deep water", symbol: "≈" },
} as const;

export function ProjectCard({ project }: ProjectCardProps) {
  const isDisabled = project.status === "Coming Soon";
  const destination = destinationMeta[project.section ?? "mountain"];

  return (
    <article className={`project-card project-card--${project.section ?? "mountain"}`}>
      <div className="project-card__landscape" aria-hidden>
        <span className="project-card__route" />
        <span className="project-card__symbol">{destination.symbol}</span>
      </div>

      <div className="project-card__body">
        <div className="project-card__kicker">
          <span>{destination.label}</span>
          <StatusBadge status={project.status} />
        </div>

        <h3>{project.name}</h3>

        <p className="project-card__description">{project.description}</p>

        {project.category ? (
          <span className="project-card__category">
            {project.category}
          </span>
        ) : null}

        <div className="project-card__action">
          {isDisabled ? (
            <span className="destination-link destination-link--disabled">
              {project.actionLabel}
            </span>
          ) : (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="destination-link"
            >
              {project.actionLabel}<span aria-hidden> ↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
