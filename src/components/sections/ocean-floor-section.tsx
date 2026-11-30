import type { ExternalLink } from "@/types/site-content";

type OceanFloorSectionProps = {
  links: ExternalLink[];
};

// Bioluminescent glow spots
const GLOWS = [
  { left: "8%", bottom: "30%", size: 80, color: "rgba(99, 102, 241, 0.35)" },
  { left: "25%", bottom: "18%", size: 60, color: "rgba(0, 180, 216, 0.3)" },
  { left: "60%", bottom: "25%", size: 70, color: "rgba(99, 102, 241, 0.3)" },
  { left: "80%", bottom: "14%", size: 50, color: "rgba(0, 180, 216, 0.28)" },
  { left: "92%", bottom: "32%", size: 65, color: "rgba(139, 92, 246, 0.32)" },
];

// Ancient ruin columns
const COLUMNS = [6, 16, 76, 86].map((left, i) => ({
  left: `${left}%`,
  height: 80 + ((i * 23) % 50),
  broken: i % 2 === 1,
}));

// Small glowing particles on the seafloor
const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  left: `${(i * 5 + (i % 3) * 2) % 96 + 2}%`,
  bottom: `${8 + ((i * 7) % 12)}%`,
  size: 2 + (i % 3),
  color: i % 3 === 0 ? "#4361ee" : i % 3 === 1 ? "#00b4d8" : "#7c3aed",
}));

const LABEL_STYLE: React.CSSProperties = {
  fontFamily: "var(--pixel-font)",
  fontSize: "8px",
  textTransform: "uppercase" as const,
  letterSpacing: "0.2em",
};

export function OceanFloorSection({ links }: OceanFloorSectionProps) {
  return (
    <section className="env-ocean-floor relative overflow-hidden" style={{ minHeight: "100vh" }}>
      {/* ── Bioluminescent glows ─────────────────── */}
      {GLOWS.map((glow, i) => (
        <div
          key={i}
          className="bio-glow absolute pointer-events-none"
          style={{
            left: glow.left,
            bottom: glow.bottom,
            width: glow.size,
            height: glow.size,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${glow.color} 0%, transparent 70%)`,
            animationDelay: `${i * 0.5}s`,
          }}
          aria-hidden
        />
      ))}

      {/* ── Ancient ruin columns ─────────────────── */}
      {COLUMNS.map((col, i) => (
        <div
          key={i}
          className="absolute pointer-events-none"
          style={{ bottom: "18%", left: col.left, zIndex: 3 }}
          aria-hidden
        >
          <div
            style={{
              width: 16,
              height: col.broken ? col.height * 0.6 : col.height,
              background: "#1e2a4a",
              border: "2px solid #2a3a5a",
            }}
          />
          {col.broken && (
            <div
              style={{
                position: "absolute",
                bottom: -8,
                left: 4,
                width: 12,
                height: col.height * 0.4,
                background: "#1e2a4a",
                transform: "rotate(12deg)",
                border: "2px solid #2a3a5a",
              }}
            />
          )}
        </div>
      ))}

      {/* ── Seafloor ─────────────────────────────── */}
      <div
        className="absolute inset-x-0 bottom-0 pointer-events-none"
        style={{ height: "20%", background: "linear-gradient(to bottom, #010f3a 0%, #00050f 100%)" }}
        aria-hidden
      />

      {/* ── Glowing particles on floor ───────────── */}
      {PARTICLES.map((p, i) => (
        <div
          key={i}
          className="bio-glow absolute pointer-events-none"
          style={{
            left: p.left,
            bottom: p.bottom,
            width: p.size,
            height: p.size,
            background: p.color,
            animationDelay: `${(i * 0.18) % 2}s`,
          }}
          aria-hidden
        />
      ))}

      {/* ── Treasure chest ───────────────────────── */}
      <div
        className="absolute pointer-events-none"
        style={{ bottom: "21%", left: "50%", transform: "translateX(-50%)", zIndex: 4 }}
        aria-hidden
      >
        {/* Glow behind chest */}
        <div
          style={{
            position: "absolute",
            top: -30,
            left: -40,
            width: 140,
            height: 100,
            background: "radial-gradient(circle, rgba(255, 214, 10, 0.25) 0%, transparent 70%)",
            animation: "glow-pulse 1.5s ease-in-out infinite alternate",
          }}
        />
        <svg width="64" height="52" viewBox="0 0 64 52">
          {/* Chest body */}
          <rect fill="#5c3a00" x="4" y="24" width="56" height="28" />
          <rect fill="#7a5010" x="4" y="24" width="56" height="28"
            style={{ opacity: 0.6 }}
          />
          {/* Chest lid */}
          <rect fill="#6b4500" x="4" y="8" width="56" height="20" />
          {/* Lid curve */}
          <rect fill="#8a5a18" x="4" y="8" width="56" height="10"
            style={{ clipPath: "ellipse(50% 100% at 50% 0%)" }}
          />
          {/* Gold band */}
          <rect fill="#ffd60a" x="4" y="26" width="56" height="5" />
          <rect fill="#ffd60a" x="4" y="8" width="56" height="3" />
          {/* Lock */}
          <rect fill="#ffd60a" x="27" y="22" width="10" height="10" />
          <rect fill="#8a5a18" x="29" y="25" width="6" height="7" />
          {/* Keyhole */}
          <rect fill="#3a2800" x="31" y="26" width="2" height="4" />
          {/* Corner studs */}
          {[[4, 26], [60, 26], [4, 48], [60, 48]].map(([x, y], j) => (
            <rect key={j} fill="#ffd60a" x={x - 2} y={y - 2} width={4} height={4} />
          ))}
          {/* Glow from inside (lid slightly open) */}
          <rect fill="#fff8c0" x="6" y="24" width="52" height="2" opacity="0.8" />
        </svg>
      </div>

      {/* ── Content ──────────────────────────────── */}
      <div style={{ height: "18vh" }} aria-hidden />

      <div
        className="relative"
        style={{ zIndex: 10, padding: "0 clamp(16px, 5vw, 80px) 80px", textAlign: "center" }}
      >
        <p style={{ ...LABEL_STYLE, color: "#4361ee", marginBottom: 16 }}>
          🏺 Ocean Floor — End of the road
        </p>

        <h2
          id="links"
          style={{
            fontFamily: "var(--pixel-font)",
            fontSize: "clamp(14px, 1.6vw, 22px)",
            color: "#a8c8f0",
            lineHeight: 1.8,
            marginBottom: 16,
            textShadow: "3px 3px 0 #000510",
          }}
        >
          You made it to the bottom
        </h2>

        <p
          style={{
            fontFamily: "var(--retro-font)",
            fontSize: "clamp(18px, 1.6vw, 22px)",
            color: "#6888b0",
            lineHeight: 1.7,
            maxWidth: 500,
            margin: "0 auto 48px",
          }}
        >
          The treasure was the journey all along. Find me at these links.
        </p>

        {/* Link cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 280px))",
            gap: 24,
            maxWidth: 920,
            margin: "0 auto",
          }}
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-link-card"
            >
              <p
                style={{
                  fontFamily: "var(--pixel-font)",
                  fontSize: "9px",
                  color: "#ffd60a",
                  marginBottom: 10,
                  letterSpacing: "0.06em",
                }}
              >
                {link.label}
              </p>
              <p
                style={{
                  fontFamily: "var(--retro-font)",
                  fontSize: "18px",
                  color: "#6888b0",
                  lineHeight: 1.5,
                  marginBottom: 12,
                }}
              >
                {link.description}
              </p>
              <span
                style={{
                  fontFamily: "var(--pixel-font)",
                  fontSize: "7px",
                  color: "#4361ee",
                  letterSpacing: "0.08em",
                }}
              >
                → Visit
              </span>
            </a>
          ))}
        </div>

        {/* Footer */}
        <div style={{ marginTop: 80 }}>
          <p
            style={{
              fontFamily: "var(--pixel-font)",
              fontSize: "7px",
              color: "#2a3a5a",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            © Daniël Koster — Built with curiosity
          </p>
        </div>
      </div>
    </section>
  );
}
