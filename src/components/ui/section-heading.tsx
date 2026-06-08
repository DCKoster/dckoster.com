type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
};

export function SectionHeading({ eyebrow, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-8 space-y-3">
      {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-700">{eyebrow}</p> : null}
      <h2 className="text-2xl font-semibold tracking-tight text-[#1a2e1a] sm:text-3xl">{title}</h2>
      {subtitle ? <p className="max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">{subtitle}</p> : null}
    </div>
  );
}
