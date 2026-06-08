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
      className="group block rounded-2xl border border-white/65 bg-white/75 p-5 shadow-[0_8px_20px_-14px_rgba(45,106,79,0.30)] backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-20px_rgba(45,106,79,0.45)]"
    >
      <p className="text-base font-semibold text-slate-900">{link.label}</p>
      <p className="mt-2 text-sm leading-6 text-green-900/70">{link.description}</p>
      <span className="mt-3 inline-flex text-sm font-medium text-green-700 transition group-hover:text-green-900">Visit resource</span>
    </a>
  );
}
