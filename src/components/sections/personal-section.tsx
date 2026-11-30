import type { PersonalContent } from "@/types/site-content";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";

type PersonalSectionProps = {
  content: PersonalContent;
};

export function PersonalSection({ content }: PersonalSectionProps) {
  return (
    <SectionShell id="about" className="pt-4">
      <div className="about-panel">
        <SectionHeading title={content.title} />
        <p className="about-copy">{content.bio}</p>
      </div>
    </SectionShell>
  );
}
