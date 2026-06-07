import type { PersonalContent } from "@/types/site-content";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";

type PersonalSectionProps = {
  content: PersonalContent;
};

export function PersonalSection({ content }: PersonalSectionProps) {
  return (
    <SectionShell id="about" className="pt-4">
      <div className="rounded-3xl border border-white/70 bg-white/70 p-8 shadow-[0_16px_40px_-28px_rgba(15,23,42,0.35)] backdrop-blur-sm sm:p-10">
        <SectionHeading eyebrow="Personal" title={content.title} />
        <p className="max-w-3xl text-base leading-8 text-slate-600">{content.bio}</p>
      </div>
    </SectionShell>
  );
}
