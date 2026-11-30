import type { HeroContent, Project } from "@/types/site-content";
import { PixelProjectCard } from "@/components/ui/pixel-project-card";
import { Sprite } from "@/components/retro/Sprite";
import { MOUNTAIN_SPRITES, SHEETS } from "@/components/retro/sprite-maps";

type MountainSectionProps = {
  hero: HeroContent;
  projects: Project[];
};

const S = SHEETS.mountain;
const M = MOUNTAIN_SPRITES;

const LABEL_STYLE: React.CSSProperties = {
  fontFamily: "var(--pixel-font)",
  fontSize: "8px",
  textTransform: "uppercase",
  letterSpacing: "0.2em",
};

export function MountainSection({ hero, projects }: MountainSectionProps) {
  return (
    <section className="env-mountain relative overflow-hidden" style={{ minHeight: "120vh" }}>

      {/* ─────────────────────────────────────────────────────────
          BACKGROUND LAYER — Mountains (centred, pinned to top)
      ───────────────────────────────────────────────────────── */}
      <div
        className="absolute inset-x-0 top-0 pointer-events-none"
        style={{ height: "60%", display: "flex", alignItems: "flex-end", justifyContent: "center" }}
        aria-hidden
      >
        {/* Large mountain mass — anchored to bottom of this zone */}
        <Sprite src={S} coord={M.mountain_mass}
          style={{ position: "absolute", bottom: 0, left: "calc(50% - 142px)" }} />
        {/* Snow-capped peak — floats above it */}
        <Sprite src={S} coord={M.mountain_snow_top}
          style={{ position: "absolute", bottom: "55%", left: "calc(50% - 222px)" }} />
      </div>

      {/* ─────────────────────────────────────────────────────────
          MID LAYER — Rock faces & path (30–50% from bottom)
      ───────────────────────────────────────────────────────── */}
      <div className="absolute inset-x-0 pointer-events-none" style={{ bottom: "28%", height: "22%" }} aria-hidden>
        {/* Winding rock paths spread across the width */}
        <Sprite src={S} coord={M.rock_path_incline_sw_ne}
          style={{ position: "absolute", left: "2%",  bottom: "50%" }} />
        <Sprite src={S} coord={M.path_we}
          style={{ position: "absolute", left: "14%", bottom: "40%" }} />
        <Sprite src={S} coord={M.wooden_path_we}
          style={{ position: "absolute", left: "30%", bottom: "55%" }} />
        <Sprite src={S} coord={M.rock_path_decline_nw_se}
          style={{ position: "absolute", left: "50%", bottom: "45%" }} />
        <Sprite src={S} coord={M.path_we_2}
          style={{ position: "absolute", left: "65%", bottom: "35%" }} />
        <Sprite src={S} coord={M.wooden_path_wse}
          style={{ position: "absolute", right: "3%", bottom: "50%" }} />
      </div>

      {/* ─────────────────────────────────────────────────────────
          PINE LAYER — Trees along the trail (20–32% from bottom)
      ───────────────────────────────────────────────────────── */}
      <div className="absolute inset-x-0 pointer-events-none" style={{ bottom: "18%", height: "20%" }} aria-hidden>
        <Sprite src={S} coord={M.pine_big}
          style={{ position: "absolute", left: "5%",  bottom: 0 }} />
        <Sprite src={S} coord={M.pine_small}
          style={{ position: "absolute", left: "12%", bottom: 0 }} />
        <Sprite src={S} coord={M.pine_medium}
          style={{ position: "absolute", left: "18%", bottom: 0 }} />
        <Sprite src={S} coord={M.pine_small_2}
          style={{ position: "absolute", left: "75%", bottom: 0 }} />
        <Sprite src={S} coord={M.pine_big}
          style={{ position: "absolute", right: "5%", bottom: 0 }} />
      </div>

      {/* ─────────────────────────────────────────────────────────
          PROP LAYER — Camp items (10–20% from bottom)
      ───────────────────────────────────────────────────────── */}
      <div className="absolute inset-x-0 pointer-events-none" style={{ bottom: "10%", height: "14%" }} aria-hidden>
        {/* Left cluster */}
        <Sprite src={S} coord={M.tent}
          style={{ position: "absolute", left: "8%",  bottom: 0 }} />
        <Sprite src={S} coord={M.campfire_crook_pot}
          style={{ position: "absolute", left: "19%", bottom: 0 }} />
        <Sprite src={S} coord={M.backpack}
          style={{ position: "absolute", left: "27%", bottom: 0 }} />

        {/* Centre markers */}
        <Sprite src={S} coord={M.signpost_exclamation}
          style={{ position: "absolute", left: "44%", bottom: 0 }} />
        <Sprite src={S} coord={M.signpost_arrow_west}
          style={{ position: "absolute", left: "50%", bottom: 0 }} />

        {/* Right cluster */}
        <Sprite src={S} coord={M.campfire}
          style={{ position: "absolute", right: "22%", bottom: 0 }} />
        <Sprite src={S} coord={M.bench}
          style={{ position: "absolute", right: "13%", bottom: 0 }} />
        <Sprite src={S} coord={M.oil_lamp}
          style={{ position: "absolute", right: "7%",  bottom: 0 }} />
      </div>

      {/* ─────────────────────────────────────────────────────────
          GROUND LAYER — Small detail props (0–10% from bottom)
      ───────────────────────────────────────────────────────── */}
      <div className="absolute inset-x-0 bottom-0 pointer-events-none" style={{ height: "12%" }} aria-hidden>
        <Sprite src={S} coord={M.rock_grass_small}
          style={{ position: "absolute", left: "3%",  bottom: 0 }} />
        <Sprite src={S} coord={M.log_small}
          style={{ position: "absolute", left: "35%", bottom: 0 }} />
        <Sprite src={S} coord={M.rocks_small}
          style={{ position: "absolute", left: "58%", bottom: 0 }} />
        <Sprite src={S} coord={M.map_card}
          style={{ position: "absolute", right: "18%", bottom: 0 }} />
        <Sprite src={S} coord={M.chest}
          style={{ position: "absolute", right: "5%",  bottom: 0 }} />
      </div>

      {/* ─────────────────────────────────────────────────────────
          CONTENT — Interests + projects
      ───────────────────────────────────────────────────────── */}
      <div style={{ height: "68vh" }} aria-hidden />

      <div className="relative" style={{ zIndex: 10, padding: "0 clamp(16px, 5vw, 80px) 60px" }}>
        <p className="mountain-label" style={{ ...LABEL_STYLE, marginBottom: 16 }}>
          ⛰ Mountain Summit — Start of the journey
        </p>

        {/* Interest badges */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 44 }}>
          {hero.interests.map((interest) => (
            <span
              key={interest.label}
              style={{
                fontFamily: "var(--pixel-font)",
                fontSize: "7px",
                padding: "5px 10px",
                background: "#3a2810",
                border: "2px solid #c4a05a",
                color: "#c4a05a",
                letterSpacing: "0.06em",
              }}
            >
              {interest.emoji} {interest.label}
            </span>
          ))}
        </div>

        {/* Project discoveries */}
        {projects.length > 0 && (
          <>
            <h2 className="mountain-label" id="projects" tabIndex={-1} style={{ ...LABEL_STYLE, marginBottom: 20 }}>
              Projects on the trail
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 380px))",
                gap: 24,
                maxWidth: 820,
              }}
            >
              {projects.map((project) => (
                <PixelProjectCard key={project.slug} project={project} variant="mountain" />
              ))}
            </div>
          </>
        )}

        <div style={{ paddingTop: 64, textAlign: "center" }}>
          <p style={{ ...LABEL_STYLE, color: "#c4a05a", opacity: 0.7 }}>
            ↓ The path descends…
          </p>
        </div>
      </div>
    </section>
  );
}
