import type { ExternalLink } from "@/types/site-content";

type ExternalLinkCardProps = {
  link: ExternalLink;
};

export function ExternalLinkCard({ link }: ExternalLinkCardProps) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-2xl border border-white/65 bg-white/75 p-5 shadow-[0_8px_20px_-14px_rgba(15,23,42,0.35)] backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-20px_rgba(2,132,199,0.4)]"
    >
      <p className="text-base font-semibold text-slate-900">{link.label}</p>
      <p className="mt-2 text-sm leading-6 text-slate-600">{link.description}</p>
      <span className="mt-3 inline-flex text-sm font-medium text-sky-700 transition group-hover:text-sky-800">Visit resource</span>
    </a>
  );
}
