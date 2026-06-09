import type { Project } from "@/types/site-content";
import { PixelProjectCard } from "@/components/ui/pixel-project-card";

type MusicSectionProps = {
  projects: Project[];
};

// Deterministic floating note positions
const NOTES = [
  { left: "8%", top: "20%", delay: "0s", char: "♪" },
  { left: "18%", top: "55%", delay: "0.8s", char: "♫" },
  { left: "30%", top: "30%", delay: "1.6s", char: "♩" },
  { left: "55%", top: "18%", delay: "0.4s", char: "♪" },
  { left: "68%", top: "42%", delay: "1.2s", char: "♫" },
  { left: "80%", top: "25%", delay: "2s", char: "♩" },
  { left: "90%", top: "60%", delay: "0.2s", char: "♪" },
];

// Piano key strip — 14 keys (10 white, 4 black holes)
const WHITE_KEYS = Array.from({ length: 14 }, (_, i) => i);
const BLACK_POSITIONS = [1, 2, 4, 5, 8, 9, 11, 12]; // indices between white keys

const LABEL_STYLE: React.CSSProperties = {
  fontFamily: "var(--pixel-font)",
  fontSize: "8px",
  textTransform: "uppercase" as const,
  letterSpacing: "0.2em",
};

export function MusicSection({ projects }: MusicSectionProps) {
  return (
    <section className="env-music relative overflow-hidden" style={{ minHeight: "110vh" }}>
      {/* ── Stars / ambient dots ─────────────────── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {[
          [5, 8], [12, 3], [22, 14], [35, 6], [48, 2], [60, 11], [70, 5], [82, 9], [91, 3],
          [15, 22], [40, 18], [62, 25], [88, 19], [25, 35], [75, 38],
        ].map(([x, y], i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${x}%`,
              top: `${y}%`,
              width: i % 4 === 0 ? 3 : 2,
              height: i % 4 === 0 ? 3 : 2,
              background: i % 5 === 0 ? "#a78bfa" : "#ffffff",
              opacity: 0.6 + (i % 4) * 0.1,
            }}
          />
        ))}
      </div>

      {/* ── Staff lines ──────────────────────────── */}
      <div className="absolute inset-x-0 pointer-events-none" style={{ top: "15%", zIndex: 1 }} aria-hidden>
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            style={{
              height: 1,
              background: "rgba(167, 139, 250, 0.2)",
              marginBottom: 24,
            }}
          />
        ))}
      </div>

      {/* ── Floating music notes ─────────────────── */}
      {NOTES.map((note, i) => (
        <div
          key={i}
          className="music-note"
          style={{
            left: note.left,
            top: note.top,
            animationDelay: note.delay,
            color: i % 2 === 0 ? "#ffd60a" : "#a78bfa",
            zIndex: 2,
          }}
          aria-hidden
        >
          {note.char}
        </div>
      ))}

      {/* ── Piano key path strip ─────────────────── */}
      <div
        className="absolute pointer-events-none"
        style={{ bottom: "18%", left: "28%", width: "44%", zIndex: 3 }}
        aria-hidden
      >
        <div style={{ display: "flex", height: 80 }}>
          {WHITE_KEYS.map((k) => (
            <div
              key={k}
              style={{
                flex: 1,
                background: "#f0f0f0",
                border: "2px solid #2a1a3e",
                position: "relative",
              }}
            >
              {BLACK_POSITIONS.includes(k) && (
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    right: "-30%",
                    width: "60%",
                    height: "60%",
                    background: "#0a0218",
                    zIndex: 1,
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── Spotlight cones ──────────────────────── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {[20, 50, 80].map((x, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: 0,
              left: `${x}%`,
              width: "12%",
              height: "55%",
              background: `linear-gradient(to bottom, ${i === 1 ? "rgba(255,214,10,0.08)" : "rgba(167,139,250,0.06)"}, transparent)`,
              clipPath: "polygon(30% 0%, 70% 0%, 100% 100%, 0% 100%)",
              animation: "ray-flicker 3s ease-in-out infinite",
              animationDelay: `${i * 0.7}s`,
            }}
          />
        ))}
      </div>

      {/* ── Content ──────────────────────────────── */}
      <div style={{ height: "24vh" }} aria-hidden />

      <div
        className="relative"
        style={{ zIndex: 10, padding: "0 clamp(16px, 5vw, 80px) 60px" }}
      >
        <p style={{ ...LABEL_STYLE, color: "#a78bfa", marginBottom: 16 }}>
          ♪ Music Region — A creative passage
        </p>

        <h2
          style={{
            fontFamily: "var(--pixel-font)",
            fontSize: "clamp(14px, 1.6vw, 22px)",
            color: "#e8d0ff",
            lineHeight: 1.8,
            marginBottom: 16,
            textShadow: "3px 3px 0 #080212",
          }}
        >
          Where code meets rhythm
        </h2>

        <p
          style={{
            fontFamily: "var(--retro-font)",
            fontSize: "clamp(18px, 1.6vw, 22px)",
            color: "#c8a8e8",
            lineHeight: 1.7,
            maxWidth: 560,
            marginBottom: 40,
          }}
        >
          Music runs alongside every build. Whether debugging late at night or
          designing something new — there is always a playlist in the background.
        </p>

        {projects.length > 0 && (
          <>
            <p style={{ ...LABEL_STYLE, color: "#ffd60a", marginBottom: 20 }}>
              ▸ Found along the way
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
                <PixelProjectCard key={project.slug} project={project} variant="music" />
              ))}
            </div>
          </>
        )}

        <div style={{ paddingTop: 64, textAlign: "center" }}>
          <p style={{ ...LABEL_STYLE, color: "#a78bfa", opacity: 0.6 }}>
            ↓ Into the jungle…
          </p>
        </div>
      </div>
    </section>
  );
}
