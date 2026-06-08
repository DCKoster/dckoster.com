import type { HeroContent } from "@/types/site-content";
import { SectionShell } from "@/components/ui/section-shell";

type HeroSectionProps = {
  content: HeroContent;
};

export function HeroSection({ content }: HeroSectionProps) {
  return (
    <SectionShell className="relative pb-8 pt-20 sm:pt-24">
      <div className="hero-panel relative overflow-hidden rounded-3xl border border-white/70 p-8 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.35)] sm:p-12">
        <div className="relative z-10 max-w-3xl space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-700">Project Hub</p>
          <h1 className="text-4xl font-semibold tracking-tight text-[#1a2e1a] sm:text-5xl md:text-6xl">{content.name}</h1>
          <p className="max-w-2xl text-base leading-8 text-green-900/70 sm:text-lg">{content.intro}</p>

          <ul className="flex flex-wrap gap-2 pt-2">
            {content.interests.map((interest) => (
              <li
                key={interest.label}
                className="inline-flex items-center gap-2 rounded-full border border-green-200/70 bg-green-50/80 px-3 py-1 text-sm text-green-900"
              >
                <span aria-hidden>{interest.emoji}</span>
                <span>{interest.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Scroll cue keeps project discovery obvious without adding visual noise. */}
      <a
        href="#projects"
        className="group mx-auto mt-8 flex w-fit flex-col items-center gap-2 text-sm font-medium text-green-700 transition hover:text-green-900"
      >
        <span>See projects</span>
        <span className="scroll-dot" aria-hidden />
      </a>
    </SectionShell>
  );
}
