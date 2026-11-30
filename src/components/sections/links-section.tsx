import type { ExternalLink } from "@/types/site-content";
import { ExternalLinkCard } from "@/components/ui/external-link-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";

type LinksSectionProps = {
  links: ExternalLink[];
};

export function LinksSection({ links }: LinksSectionProps) {
  return (
    <SectionShell id="links" className="pb-16">
      <SectionHeading title="Elsewhere on the web" />

      <div className="link-grid">
        {links.map((link) => (
          <ExternalLinkCard key={link.href} link={link} />
        ))}
      </div>
    </SectionShell>
  );
}
