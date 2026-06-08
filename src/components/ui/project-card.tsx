import type { Project } from "@/types/site-content";
import { StatusBadge } from "@/components/ui/status-badge";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const isDisabled = project.status === "Coming Soon";

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/60 bg-white/80 p-6 shadow-[0_6px_24px_-16px_rgba(45,106,79,0.30)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(45,106,79,0.45)]">
      <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="h-full w-full bg-[radial-gradient(circle_at_top_right,rgba(134,209,139,0.40),transparent_50%)]" />
      </div>

      <div className="relative flex h-full flex-col gap-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold text-slate-900">{project.name}</h3>
          <StatusBadge status={project.status} />
        </div>

        <p className="text-sm leading-7 text-slate-600">{project.description}</p>

        {project.category ? (
          <span className="inline-flex w-fit rounded-full bg-green-100/80 px-3 py-1 text-xs font-medium text-green-800">
            {project.category}
          </span>
        ) : null}

        <div className="mt-auto pt-2">
          {isDisabled ? (
            <span className="inline-flex cursor-not-allowed items-center justify-center rounded-xl bg-green-800/40 px-4 py-2 text-sm font-medium text-white/60">
              {project.actionLabel}
            </span>
          ) : (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-green-800 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-900"
            >
              {project.actionLabel}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
