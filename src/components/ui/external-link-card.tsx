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
      className="external-link-card"
    >
      <span className="external-link-card__arrow" aria-hidden>↗</span>
      <p>{link.label}</p>
      <small>{link.description}</small>
      <span>Visit resource</span>
    </a>
  );
}
