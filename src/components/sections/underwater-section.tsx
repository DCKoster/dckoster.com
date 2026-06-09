import type { Project } from "@/types/site-content";
import { PixelProjectCard } from "@/components/ui/pixel-project-card";

type UnderwaterSectionProps = {
  projects: Project[];
};

// Light rays from surface
const RAYS = [8, 22, 38, 55, 70, 85].map((x, i) => ({
  left: `${x}%`,
  delay: `${i * 0.55}s`,
  width: 5 + (i % 3),
}));

// Bubble positions + sizes
const BUBBLES = [
  { left: "12%", bottom: "15%", size: 10, duration: "4s", delay: "0s" },
  { left: "28%", bottom: "8%", size: 7, duration: "5s", delay: "1.2s" },
  { left: "45%", bottom: "20%", size: 12, duration: "3.5s", delay: "0.6s" },
  { left: "60%", bottom: "10%", size: 8, duration: "4.5s", delay: "2s" },
  { left: "72%", bottom: "18%", size: 6, duration: "3.8s", delay: "0.3s" },
  { left: "88%", bottom: "12%", size: 11, duration: "4.2s", delay: "1.6s" },
];

// Coral clusters at bottom
const CORALS = [
  { left: "4%", color: "#ff6b6b", h: 60, w: 16 },
  { left: "8%", color: "#ff8c69", h: 45, w: 12 },
  { left: "14%", color: "#ff6b6b", h: 70, w: 14 },
  { left: "72%", color: "#ff8c69", h: 55, w: 12 },
  { left: "78%", color: "#ff6b6b", h: 75, w: 16 },
  { left: "84%", color: "#ffb347", h: 48, w: 10 },
  { left: "90%", color: "#ff6b6b", h: 62, w: 14 },
];

// Seaweed clusters
const SEAWEEDS = [20, 35, 62, 95].map((left, i) => ({
  left: `${left}%`,
  height: 50 + ((i * 19) % 35),
  delay: `${i * 0.6}s`,
}));

// Deterministic fish
const FISH = [
  { top: "22%", duration: "9s", delay: "0s", dir: "right", color: "#ff8c00", size: 20 },
  { top: "40%", duration: "12s", delay: "3s", dir: "left", color: "#00bcd4", size: 16 },
  { top: "58%", duration: "8s", delay: "5s", dir: "right", color: "#ffeb3b", size: 18 },
  { top: "30%", duration: "14s", delay: "1s", dir: "left", color: "#e91e63", size: 14 },
];

const LABEL_STYLE: React.CSSProperties = {
  fontFamily: "var(--pixel-font)",
  fontSize: "8px",
  textTransform: "uppercase" as const,
  letterSpacing: "0.2em",
};

export function UnderwaterSection({ projects }: UnderwaterSectionProps) {
  return (
    <section className="env-underwater relative overflow-hidden" style={{ minHeight: "120vh" }}>
      {/* ── Light rays from surface ───────────────── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {RAYS.map((ray, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: 0,
              left: ray.left,
              width: `${ray.width}%`,
              height: "60%",
              background: "linear-gradient(to bottom, rgba(100, 200, 255, 0.15), transparent)",
              clipPath: "polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)",
              animation: "ray-flicker 5s ease-in-out infinite",
              animationDelay: ray.delay,
            }}
          />
        ))}
      </div>

      {/* ── Swimming fish ────────────────────────── */}
      {FISH.map((fish, i) => (
        <div
          key={i}
          className="absolute pointer-events-none"
          style={{
            top: fish.top,
            animation: `${fish.dir === "right" ? "swim-right" : "swim-left"} ${fish.duration} linear infinite`,
            animationDelay: fish.delay,
            zIndex: 2,
          }}
          aria-hidden
        >
          <svg width={fish.size * 2} height={fish.size} viewBox="0 0 32 16">
            <rect fill={fish.color} x="4" y="4" width="20" height="8" />
            <polygon fill={fish.color} points="24,0 24,16 32,8" />
            <rect fill="white" x="6" y="5" width="3" height="3" />
            <rect fill="black" x="7" y="6" width="2" height="2" />
          </svg>
        </div>
      ))}

      {/* ── Bubbles ───────────────────────────────── */}
      {BUBBLES.map((b, i) => (
        <div
          key={i}
          className="bubble"
          style={{
            left: b.left,
            bottom: b.bottom,
            width: b.size,
            height: b.size,
            animationDuration: b.duration,
            animationDelay: b.delay,
          }}
          aria-hidden
        />
      ))}

      {/* ── Seafloor ─────────────────────────────── */}
      <div
        className="absolute inset-x-0 bottom-0 pointer-events-none"
        style={{ height: "22%", background: "linear-gradient(to bottom, #023e60 0%, #01264a 100%)" }}
        aria-hidden
      />

      {/* ── Coral ────────────────────────────────── */}
      {CORALS.map((coral, i) => (
        <div
          key={i}
          className="absolute pointer-events-none"
          style={{ bottom: "20%", left: coral.left, zIndex: 3 }}
          aria-hidden
        >
          <svg width={coral.w} height={coral.h} viewBox={`0 0 ${coral.w} ${coral.h}`}>
            {/* Main branch */}
            <rect fill={coral.color} x={coral.w / 2 - 2} y={0} width={4} height={coral.h} />
            {/* Side branches */}
            <rect fill={coral.color} x={coral.w / 2 - 2} y={coral.h * 0.3} width={coral.w * 0.4} height={3} />
            <rect fill={coral.color} x={coral.w * 0.1} y={coral.h * 0.55} width={coral.w * 0.4} height={3} />
            <rect fill={coral.color} x={coral.w / 2 - 2} y={coral.h * 0.7} width={coral.w * 0.35} height={3} />
            {/* Tips */}
            <rect fill={coral.color} x={coral.w - 4} y={coral.h * 0.28} width={4} height={4} />
            <rect fill={coral.color} x={coral.w * 0.08} y={coral.h * 0.52} width={4} height={4} />
          </svg>
        </div>
      ))}

      {/* ── Seaweed ──────────────────────────────── */}
      {SEAWEEDS.map((sw, i) => (
        <div
          key={i}
          className="seaweed absolute pointer-events-none"
          style={{
            bottom: "20%",
            left: sw.left,
            width: 8,
            height: sw.height,
            background: "#2d6a4f",
            clipPath: "polygon(25% 0%, 75% 20%, 80% 50%, 75% 80%, 25% 100%, 20% 80%, 30% 50%, 20% 20%)",
            animationDelay: sw.delay,
            zIndex: 3,
          }}
          aria-hidden
        />
      ))}

      {/* ── Content ──────────────────────────────── */}
      <div style={{ height: "28vh" }} aria-hidden />

      <div
        className="relative"
        style={{ zIndex: 10, padding: "0 clamp(16px, 5vw, 80px) 60px" }}
      >
        <p style={{ ...LABEL_STYLE, color: "#64d2ff", marginBottom: 16 }}>
          🤿 Underwater — The deep dive
        </p>

        <h2
          style={{
            fontFamily: "var(--pixel-font)",
            fontSize: "clamp(14px, 1.6vw, 22px)",
            color: "#c0e4ff",
            lineHeight: 1.8,
            marginBottom: 16,
            textShadow: "3px 3px 0 #01081e",
          }}
        >
          Beneath the surface
        </h2>

        <p
          style={{
            fontFamily: "var(--retro-font)",
            fontSize: "clamp(18px, 1.6vw, 22px)",
            color: "#88c4e8",
            lineHeight: 1.7,
            maxWidth: 560,
            marginBottom: 40,
          }}
        >
          Diving is about slowing down and looking closer. The same applies to
          the projects hidden here — tools that go below the surface of
          everyday data.
        </p>

        {projects.length > 0 && (
          <>
            <p style={{ ...LABEL_STYLE, color: "#64d2ff", marginBottom: 20 }}>
              ▸ Submerged projects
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
                <PixelProjectCard key={project.slug} project={project} variant="underwater" />
              ))}
            </div>
          </>
        )}

        <div style={{ paddingTop: 64, textAlign: "center" }}>
          <p style={{ ...LABEL_STYLE, color: "#64d2ff", opacity: 0.55 }}>
            ↓ Descending to the ocean floor…
          </p>
        </div>
      </div>
    </section>
  );
}
