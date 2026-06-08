import type { ProjectStatus } from "@/types/site-content";

type StatusBadgeProps = {
  status: ProjectStatus;
};

const statusClassMap: Record<ProjectStatus, string> = {
  Live: "bg-green-100 text-green-800 ring-green-300",
  Beta: "bg-sky-100 text-sky-700 ring-sky-200",
  "Coming Soon": "bg-amber-100 text-amber-700 ring-amber-200",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${statusClassMap[status]}`}>
      {status}
    </span>
  );
}
