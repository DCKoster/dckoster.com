import { siteContent } from "@/data/site-content";
import { HeroSection } from "@/components/sections/hero-section";
import { LinksSection } from "@/components/sections/links-section";
import { PersonalSection } from "@/components/sections/personal-section";
import { ProjectsSection } from "@/components/sections/projects-section";

export function HomePage() {
  return (
    <main className="relative isolate">
      {/* Ambient background layers provide atmosphere while keeping focus on content. */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="aurora-layer" aria-hidden />
        <div className="topography-layer" aria-hidden />
      </div>

      <HeroSection content={siteContent.hero} />
      <ProjectsSection projects={siteContent.projects} />
      <PersonalSection content={siteContent.personal} />
      <LinksSection links={siteContent.links} />
    </main>
  );
}
