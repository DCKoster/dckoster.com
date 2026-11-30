import type { HeroContent } from "@/types/site-content";
import { SectionShell } from "@/components/ui/section-shell";

type HeroSectionProps = {
  content: HeroContent;
};

export function HeroSection({ content }: HeroSectionProps) {
  return (
    <SectionShell className="relative pb-8 pt-6 sm:pt-10">
      <div className="hero-panel">
        <div className="hero-contours" aria-hidden />
        <div className="hero-horizon" aria-hidden>
          <span className="hero-horizon__sun" />
          <span className="hero-horizon__ridge hero-horizon__ridge--far" />
          <span className="hero-horizon__ridge hero-horizon__ridge--near" />
        </div>

        <div className="hero-copy">
          <h1>{content.name}</h1>
          <p className="hero-intro">{content.intro}</p>

          <ul className="interest-list" aria-label="Interests">
            {content.interests.map((interest) => (
              <li key={interest.label}>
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
        className="scroll-cue"
      >
        <span>Explore projects</span>
        <span className="scroll-dot" aria-hidden />
      </a>
    </SectionShell>
  );
}
