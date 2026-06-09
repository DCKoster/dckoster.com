import type { HeroContent, Project } from "@/types/site-content";
import { PixelProjectCard } from "@/components/ui/pixel-project-card";

type MountainSectionProps = {
  hero: HeroContent;
  projects: Project[];
};

// Deterministic tree positions — avoids hydration mismatch from Math.random()
const TREES = Array.from({ length: 24 }, (_, i) => ({
  x: (i / 24) * 1160 + 20 + ((i * 37) % 22) - 11,
  h: 58 + ((i * 17) % 34),
  dark: i % 3 !== 1,
}));

function TreeLine() {
  return (
    <svg
      viewBox="0 0 1200 140"
      preserveAspectRatio="xMidYMax meet"
      className="absolute w-full pointer-events-none"
      style={{ bottom: "32%", height: "15%" }}
      aria-hidden
    >
      {TREES.map(({ x, h, dark }, i) => {
        const c1 = dark ? "#1a4a1a" : "#2d5a27";
        const c2 = dark ? "#2d5a27" : "#3d7a30";
        return (
          <g key={i}>
            <polygon fill={c1} points={`${x},0 ${x + 13},${h * 0.36} ${x - 13},${h * 0.36}`} />
            <polygon fill={c1} points={`${x},${h * 0.22} ${x + 16},${h * 0.60} ${x - 16},${h * 0.60}`} />
            <polygon fill={c2} points={`${x},${h * 0.46} ${x + 19},${h} ${x - 19},${h}`} />
            <rect fill="#5c3318" x={x - 3} y={h} width={6} height={20} />
          </g>
        );
      })}
    </svg>
  );
}

const LABEL_STYLE: React.CSSProperties = {
  fontFamily: "var(--pixel-font)",
  fontSize: "8px",
  textTransform: "uppercase",
  letterSpacing: "0.2em",
};

export function MountainSection({ hero, projects }: MountainSectionProps) {
  return (
    <section className="env-mountain relative overflow-hidden" style={{ minHeight: "120vh" }}>
      {/* ── Mountain range ───────────────────────── */}
      <div
        className="absolute inset-x-0 top-0 pointer-events-none"
        style={{ height: "66%" }}
        aria-hidden
      >
        {/* Far mountains — atmospheric grayish-blue */}
        <div
          className="absolute inset-0"
          style={{
            background: "#8facbf",
            clipPath:
              "polygon(0% 100%, 4% 52%, 9% 72%, 15% 30%, 23% 62%, 31% 16%, 41% 55%, 49% 10%, 58% 48%, 67% 24%, 74% 52%, 82% 8%, 91% 42%, 97% 26%, 100% 42%, 100% 100%)",
          }}
        />
        {/* Snow caps */}
        <div
          className="absolute inset-0"
          style={{
            background: "#ddeef8",
            clipPath:
              "polygon(30% 16%, 33% 25%, 27% 25%, 30% 16%, 48% 10%, 51% 20%, 45% 20%, 48% 10%, 81% 8%, 84% 18%, 78% 18%, 81% 8%)",
            opacity: 0.9,
          }}
        />
        {/* Mid mountains — forest green */}
        <div
          className="absolute inset-0"
          style={{
            background: "#4d7a50",
            clipPath:
              "polygon(0% 100%, 5% 62%, 15% 74%, 26% 38%, 40% 68%, 52% 24%, 64% 60%, 76% 20%, 88% 56%, 96% 36%, 100% 52%, 100% 100%)",
          }}
        />
        {/* Near hills — dark forest */}
        <div
          className="absolute inset-0"
          style={{
            background: "#2d5a34",
            clipPath:
              "polygon(0% 100%, 8% 70%, 20% 80%, 34% 56%, 50% 74%, 64% 44%, 80% 68%, 92% 50%, 100% 62%, 100% 100%)",
          }}
        />
      </div>

      {/* ── Tree line ────────────────────────────── */}
      <TreeLine />

      {/* ── Ground ───────────────────────────────── */}
      <div
        className="absolute inset-x-0 bottom-0 pointer-events-none"
        style={{ height: "36%", background: "linear-gradient(to bottom, #8b6520 0%, #6a4818 100%)" }}
        aria-hidden
      />

      {/* ── Dirt path ────────────────────────────── */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: "8%",
          left: "40%",
          width: "20%",
          height: "29%",
          background: "#c4a05a",
          clipPath: "polygon(18% 0%, 82% 0%, 100% 100%, 0% 100%)",
        }}
        aria-hidden
      />

      {/* ── Campfire ─────────────────────────────── */}
      <div
        className="absolute pointer-events-none"
        style={{ bottom: "38%", right: "24%", zIndex: 4 }}
        aria-hidden
      >
        <div className="campfire-glow" style={{ width: 80, height: 80, top: -28, left: -26 }} />
        <svg width="28" height="34" viewBox="0 0 28 34">
          <ellipse fill="#2a1a08" cx="14" cy="32" rx="10" ry="3" />
          <polygon
            fill="#ff4500"
            points="14,4 22,24 26,34 2,34 6,24"
            style={{ animation: "flicker 0.45s ease-in-out infinite" }}
          />
          <polygon
            fill="#ff8c00"
            points="14,8 20,24 23,34 5,34 8,24"
            style={{ animation: "flicker 0.45s 0.15s ease-in-out infinite", opacity: 0.85 }}
          />
          <polygon
            fill="#ffff00"
            points="14,14 18,26 20,34 8,34 10,26"
            style={{ animation: "flicker 0.45s 0.08s ease-in-out infinite", opacity: 0.6 }}
          />
        </svg>
      </div>

      {/* ── Wooden signpost ──────────────────────── */}
      <div
        className="absolute pointer-events-none"
        style={{ bottom: "44%", left: "20%", zIndex: 4 }}
        aria-hidden
      >
        <div
          style={{
            background: "#8b5e3c",
            border: "3px solid #5c3318",
            borderTop: "4px solid #b08050",
            borderLeft: "4px solid #b08050",
            padding: "5px 10px",
            fontFamily: "var(--pixel-font)",
            fontSize: "7px",
            color: "#f5e6d0",
            whiteSpace: "nowrap",
            letterSpacing: "0.06em",
          }}
        >
          ↓ Projects
        </div>
        <div style={{ width: 4, height: 26, background: "#6b4020", margin: "0 auto" }} />
      </div>

      {/* ── Stars ────────────────────────────────── */}
      <div className="absolute pointer-events-none" style={{ top: "2%", left: 0, right: 0 }} aria-hidden>
        {[[8, 10], [18, 4], [28, 16], [42, 7], [55, 13], [65, 3], [76, 10], [86, 6], [93, 15]].map(
          ([x, y], i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: `${x}%`,
                top: `${y}%`,
                width: 3,
                height: 3,
                background: "#fff",
              }}
            />
          )
        )}
      </div>

      {/* ── Content ──────────────────────────────── */}
      {/* Spacer pushes content to the ground level */}
      <div style={{ height: "68vh" }} aria-hidden />

      <div
        className="relative"
        style={{ zIndex: 10, padding: "0 clamp(16px, 5vw, 80px) 60px" }}
      >
        <p style={{ ...LABEL_STYLE, color: "#c4a05a", marginBottom: 16 }}>
          ⛰ Mountain Summit — Start of the journey
        </p>

        <h1
          style={{
            fontFamily: "var(--pixel-font)",
            fontSize: "clamp(18px, 2.2vw, 30px)",
            color: "#f5e6d0",
            lineHeight: 1.8,
            marginBottom: 16,
            textShadow: "3px 3px 0 #3a2810",
          }}
        >
          {hero.name}
        </h1>

        <p
          style={{
            fontFamily: "var(--retro-font)",
            fontSize: "clamp(18px, 1.6vw, 22px)",
            color: "#d4c0a0",
            lineHeight: 1.7,
            maxWidth: 560,
            marginBottom: 28,
          }}
        >
          {hero.intro}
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
            <p style={{ ...LABEL_STYLE, color: "#52b788", marginBottom: 20 }}>
              ▸ Discoveries on the trail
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
