// Coastal transition — no content, pure environmental storytelling

// Cliff silhouettes on left/right edges
const ROCKS = [
  { left: "0%", bottom: "38%", w: 120, h: 90, color: "#5a4a38" },
  { left: "2%", bottom: "45%", w: 70, h: 60, color: "#6b5a48" },
  { right: "0%", bottom: "35%", w: 100, h: 80, color: "#5a4a38" },
  { right: "5%", bottom: "42%", w: 55, h: 50, color: "#6b5a48" },
];

// Wave crest positions
const WAVES = Array.from({ length: 8 }, (_, i) => ({
  left: `${i * 13}%`,
  bottom: `${18 + (i % 3) * 4}%`,
  w: 90 + (i % 3) * 20,
}));

export function CoastalSection() {
  return (
    <section className="env-coastal relative overflow-hidden" style={{ minHeight: "55vh" }}>
      {/* ── Cliff rocks ──────────────────────────── */}
      {ROCKS.map((r, i) => (
        <div
          key={i}
          className="absolute pointer-events-none"
          style={{
            left: "left" in r ? r.left : undefined,
            right: "right" in r ? r.right : undefined,
            bottom: r.bottom,
            width: r.w,
            height: r.h,
            background: r.color,
            clipPath:
              i % 2 === 0
                ? "polygon(0% 100%, 10% 30%, 30% 10%, 55% 5%, 80% 20%, 95% 50%, 100% 100%)"
                : "polygon(5% 100%, 0% 60%, 20% 20%, 50% 0%, 80% 15%, 100% 55%, 95% 100%)",
          }}
          aria-hidden
        />
      ))}

      {/* ── Wave crests ──────────────────────────── */}
      {WAVES.map((wave, i) => (
        <div
          key={i}
          className="absolute pointer-events-none"
          style={{
            left: wave.left,
            bottom: wave.bottom,
            width: wave.w,
            height: 6,
            background: "rgba(255, 255, 255, 0.55)",
            clipPath: "polygon(0% 100%, 5% 0%, 95% 0%, 100% 100%)",
          }}
          aria-hidden
        />
      ))}

      {/* ── Seafoam strip ────────────────────────── */}
      <div
        className="absolute inset-x-0 pointer-events-none"
        style={{
          bottom: "22%",
          height: 12,
          background: "rgba(255, 255, 255, 0.3)",
        }}
        aria-hidden
      />

      {/* ── Label ────────────────────────────────── */}
      <div
        className="relative"
        style={{ zIndex: 10, padding: "clamp(40px, 8vh, 80px) clamp(16px, 5vw, 80px) 0", textAlign: "center" }}
      >
        <p
          style={{
            fontFamily: "var(--pixel-font)",
            fontSize: "8px",
            color: "#5a3a10",
            textTransform: "uppercase",
            letterSpacing: "0.2em",
            opacity: 0.7,
          }}
        >
          🌊 The coast — land gives way to ocean
        </p>
      </div>
    </section>
  );
}
