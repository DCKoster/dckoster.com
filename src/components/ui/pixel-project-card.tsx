import type { Project, ProjectSection } from "@/types/site-content";

type PixelProjectCardProps = {
  project: Project;
  variant: ProjectSection;
};

const statusClass: Record<string, string> = {
  Live: "pixel-status--live",
  Beta: "pixel-status--beta",
  "Coming Soon": "pixel-status--coming-soon",
};

export function PixelProjectCard({ project, variant }: PixelProjectCardProps) {
  const isDisabled = project.status === "Coming Soon";

  return (
    <div className={`pixel-card pixel-card--${variant}`}>
      {/* Header row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
        <h3
          style={{
            fontFamily: "var(--pixel-font)",
            fontSize: "10px",
            lineHeight: 1.8,
            margin: 0,
          }}
        >
          {project.name}
        </h3>
        <span className={`pixel-status ${statusClass[project.status]}`} style={{ flexShrink: 0 }}>
          {project.status}
        </span>
      </div>

      {/* Description */}
      <p
        style={{
          fontFamily: "var(--retro-font)",
          fontSize: "20px",
          lineHeight: 1.5,
          margin: 0,
          opacity: 0.9,
        }}
      >
        {project.description}
      </p>

      {/* Category tag */}
      {project.category ? (
        <span
          style={{
            fontFamily: "var(--pixel-font)",
            fontSize: "7px",
            padding: "3px 8px",
            background: "rgba(0,0,0,0.25)",
            letterSpacing: "0.08em",
            display: "inline-block",
            alignSelf: "flex-start",
          }}
        >
          {project.category}
        </span>
      ) : null}

      {/* Action */}
      <div style={{ marginTop: "auto", paddingTop: "4px" }}>
        {isDisabled ? (
          <span className="pixel-btn pixel-btn--disabled">{project.actionLabel}</span>
        ) : (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-btn"
          >
            {project.actionLabel}
          </a>
        )}
      </div>
    </div>
  );
}
