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
      <SectionHeading
        eyebrow="Links"
        title="Elsewhere on the web"
        subtitle="Social and external resources are separated from projects so the project grid remains the main focus."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((link) => (
          <ExternalLinkCard key={link.href} link={link} />
        ))}
      </div>
    </SectionShell>
  );
}
