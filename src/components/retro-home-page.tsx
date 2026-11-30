import "@/app/retro.css";
import { siteContent } from "@/data/site-content";
import { ParallaxSection } from "@/components/sections/parallax-section";
import { MountainSection } from "@/components/sections/mountain-section";
import { MusicSection } from "@/components/sections/music-section";
import { JungleSection } from "@/components/sections/jungle-section";
import { CoastalSection } from "@/components/sections/coastal-section";
import { UnderwaterSection } from "@/components/sections/underwater-section";
import { OceanFloorSection } from "@/components/sections/ocean-floor-section";
import type { ProjectSection } from "@/types/site-content";

function projectsBySection(section: ProjectSection) {
  return siteContent.projects.filter((p) => p.section === section);
}

export function RetroHomePage() {
  return (
    <div className="retro-mode">
      <main>
        <ParallaxSection content={siteContent.hero} />
        <MountainSection
          hero={siteContent.hero}
          projects={projectsBySection("mountain")}
        />
        <MusicSection projects={projectsBySection("music")} />
        <JungleSection
          projects={projectsBySection("jungle")}
          personal={siteContent.personal}
        />
        <CoastalSection />
        <UnderwaterSection projects={projectsBySection("underwater")} />
        <OceanFloorSection links={siteContent.links} />
      </main>
    </div>
  );
}
