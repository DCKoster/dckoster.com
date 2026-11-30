import type { ProjectStatus } from "@/types/site-content";

type StatusBadgeProps = {
  status: ProjectStatus;
};

const statusClassMap: Record<ProjectStatus, string> = {
  Live: "status-badge--live",
  Beta: "status-badge--beta",
  "Coming Soon": "status-badge--soon",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`status-badge ${statusClassMap[status]}`}>
      {status}
    </span>
  );
}
