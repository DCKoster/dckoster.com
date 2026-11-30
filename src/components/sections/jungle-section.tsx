import type { PersonalContent, Project } from "@/types/site-content";
import { PixelProjectCard } from "@/components/ui/pixel-project-card";

type JungleSectionProps = {
  projects: Project[];
  personal: PersonalContent;
};

// Jungle canopy leaf shapes — deterministic positions
const CANOPY_CLUSTERS = [
  { left: "0%", width: "22%", h: 140, color: "#1b4a32" },
  { left: "16%", width: "20%", h: 110, color: "#2d6a4f" },
  { left: "32%", width: "18%", h: 130, color: "#1b4a32" },
  { left: "46%", width: "22%", h: 100, color: "#40916c" },
  { left: "62%", width: "20%", h: 120, color: "#2d6a4f" },
  { left: "78%", width: "16%", h: 145, color: "#1b4a32" },
  { left: "88%", width: "14%", h: 115, color: "#40916c" },
];

// Hanging vines
const VINES = [10, 22, 38, 52, 66, 79, 91].map((left, i) => ({
  left: `${left}%`,
  height: 80 + ((i * 23) % 60),
  opacity: 0.4 + (i % 3) * 0.15,
}));

// Jungle light shafts through canopy
const LIGHT_SHAFTS = [15, 35, 58, 78].map((x, i) => ({
  left: `${x}%`,
  delay: `${i * 0.6}s`,
}));

const LABEL_STYLE: React.CSSProperties = {
  fontFamily: "var(--pixel-font)",
  fontSize: "8px",
  textTransform: "uppercase" as const,
  letterSpacing: "0.2em",
};

export function JungleSection({ projects, personal }: JungleSectionProps) {
  return (
    <section className="env-jungle relative overflow-hidden" style={{ minHeight: "120vh" }}>
      {/* ── Canopy layer ─────────────────────────── */}
      <div className="absolute inset-x-0 top-0 pointer-events-none" style={{ height: "28%" }} aria-hidden>
        {CANOPY_CLUSTERS.map((c, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: 0,
              left: c.left,
              width: c.width,
              height: c.h,
              background: c.color,
              clipPath: `polygon(${8 + (i % 3) * 4}% 100%, 0% ${40 + (i % 4) * 8}%, ${12 + i * 2}% 0%, ${35 + i * 3}% ${20 + i}%, 50% 0%, ${65 + i}% ${15 + i * 2}%, 88% 0%, 100% ${38 + (i % 3) * 10}%, ${92 - i}% 100%)`,
            }}
          />
        ))}
      </div>

      {/* ── Light shafts through canopy ──────────── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {LIGHT_SHAFTS.map((shaft, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: 0,
              left: shaft.left,
              width: "6%",
              height: "65%",
              background: "linear-gradient(to bottom, rgba(180, 220, 120, 0.12), transparent)",
              clipPath: "polygon(25% 0%, 75% 0%, 100% 100%, 0% 100%)",
              animation: "ray-flicker 4s ease-in-out infinite",
              animationDelay: shaft.delay,
            }}
          />
        ))}
      </div>

      {/* ── Hanging vines ────────────────────────── */}
      <div className="absolute inset-x-0 top-0 pointer-events-none" style={{ zIndex: 2 }} aria-hidden>
        {VINES.map((vine, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: 0,
              left: vine.left,
              width: 4,
              height: vine.height,
              background: "#4a7c40",
              opacity: vine.opacity,
              transformOrigin: "top center",
              animation: "sway 3s ease-in-out infinite",
              animationDelay: `${i * 0.4}s`,
            }}
          />
        ))}
      </div>

      {/* ── Jungle floor ─────────────────────────── */}
      <div
        className="absolute inset-x-0 bottom-0 pointer-events-none"
        style={{ height: "28%", background: "linear-gradient(to bottom, #4a3010 0%, #3a2208 100%)" }}
        aria-hidden
      />

      {/* ── Dirt path through jungle ─────────────── */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: "8%",
          left: "44%",
          width: "16%",
          height: "24%",
          background: "#8d6e63",
          clipPath: "polygon(22% 0%, 78% 0%, 100% 100%, 0% 100%)",
        }}
        aria-hidden
      />

      {/* ── Ancient ruin stones ───────────────────── */}
      {[
        { bottom: "28%", left: "8%", w: 40, h: 24 },
        { bottom: "29%", left: "12%", w: 28, h: 16 },
        { bottom: "28%", right: "10%", w: 44, h: 20 },
        { bottom: "30%", right: "16%", w: 20, h: 12 },
      ].map((stone, i) => (
        <div
          key={i}
          className="absolute pointer-events-none"
          style={{
            bottom: stone.bottom,
            left: "left" in stone ? stone.left : undefined,
            right: "right" in stone ? stone.right : undefined,
            width: stone.w,
            height: stone.h,
            background: "#5a4a3a",
            border: "2px solid #3a2a1a",
            zIndex: 3,
          }}
          aria-hidden
        />
      ))}

      {/* ── Waterfall ────────────────────────────── */}
      <div
        className="absolute pointer-events-none"
        style={{ top: "28%", right: "15%", zIndex: 2 }}
        aria-hidden
      >
        <div
          style={{
            width: 18,
            height: 120,
            background: "linear-gradient(to bottom, #4a90d9, #1565c0)",
            opacity: 0.6,
          }}
        />
        <div
          style={{
            width: 40,
            height: 14,
            background: "rgba(74, 144, 217, 0.35)",
            marginTop: -4,
            marginLeft: -11,
          }}
        />
      </div>

      {/* ── Content ──────────────────────────────── */}
      <div style={{ height: "30vh" }} aria-hidden />

      <div
        className="relative"
        style={{ zIndex: 10, padding: "0 clamp(16px, 5vw, 80px) 60px" }}
      >
        <p style={{ ...LABEL_STYLE, color: "#74c69d", marginBottom: 16 }}>
          🌿 Jungle Region — Dense and alive
        </p>

        <h2
          id="about"
          style={{
            fontFamily: "var(--pixel-font)",
            fontSize: "clamp(14px, 1.6vw, 22px)",
            color: "#d4f5e0",
            lineHeight: 1.8,
            marginBottom: 16,
            textShadow: "3px 3px 0 #0d2010",
          }}
        >
          Hidden in the undergrowth
        </h2>

        {/* Bio from personal section */}
        <p
          style={{
            fontFamily: "var(--retro-font)",
            fontSize: "clamp(18px, 1.6vw, 22px)",
            color: "#a8d4b8",
            lineHeight: 1.7,
            maxWidth: 580,
            marginBottom: 40,
          }}
        >
          {personal.bio}
        </p>

        {projects.length > 0 && (
          <>
            <p style={{ ...LABEL_STYLE, color: "#74c69d", marginBottom: 20 }}>
              ▸ Ancient discoveries
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 380px))",
                gap: 24,
                maxWidth: 820,
              }}
            >
              {projects.map((project) => (
                <PixelProjectCard key={project.slug} project={project} variant="jungle" />
              ))}
            </div>
          </>
        )}

        <div style={{ paddingTop: 64, textAlign: "center" }}>
          <p style={{ ...LABEL_STYLE, color: "#74c69d", opacity: 0.6 }}>
            ↓ The jungle meets the sea…
          </p>
        </div>
      </div>
    </section>
  );
}
