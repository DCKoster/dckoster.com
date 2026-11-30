import { siteContent } from "@/data/site-content";
import { HeroSection } from "@/components/sections/hero-section";
import { LinksSection } from "@/components/sections/links-section";
import { PersonalSection } from "@/components/sections/personal-section";
import { ProjectsSection } from "@/components/sections/projects-section";

export function HomePage() {
  return (
    <div className="standard-mode relative isolate overflow-hidden">
      {/* Ambient background layers */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="aurora-layer" aria-hidden />
        <div className="topography-layer" aria-hidden />
      </div>

      <header id="top" className="site-header">
        <a className="family-lockup" href="#top" aria-label="Daniël Koster, back to top">
          <span className="family-mark" aria-hidden>DK</span>
          <span className="family-lockup__text">
            <strong>{siteContent.hero.name}</strong>
            <span>Project hub</span>
          </span>
        </a>

        <nav aria-label="Main navigation">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#links">Links</a>
        </nav>
      </header>

      <main>
        <HeroSection content={siteContent.hero} />
        <ProjectsSection projects={siteContent.projects} />
        <PersonalSection content={siteContent.personal} />
        <LinksSection links={siteContent.links} />
      </main>
    </div>
  );
}
