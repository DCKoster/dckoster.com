"use client";

import { useState, useEffect } from "react";
import { HomePage } from "@/components/home-page";
import { RetroHomePage } from "@/components/retro-home-page";

type Mode = "standard" | "retro";

const STORAGE_KEY = "dck-site-mode";

export function ModeGate() {
  const [mode, setMode] = useState<Mode>("standard");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem(STORAGE_KEY) as Mode | null;
    if (saved === "retro") setMode("retro");
  }, []);

  const toggle = () => {
    const next: Mode = mode === "standard" ? "retro" : "standard";
    setMode(next);
    localStorage.setItem(STORAGE_KEY, next);
  };

  const isRetro = mounted && mode === "retro";

  return (
    <>
      {isRetro ? <RetroHomePage /> : <HomePage />}

      {/* Floating mode toggle — styled to match the active mode */}
      {/*
      <button
        onClick={toggle}
        aria-label={isRetro ? "Switch to standard mode" : "Switch to retro mode"}
        style={
          isRetro
            ? {
                // Pixel-art press button for retro mode
                position: "fixed",
                bottom: 24,
                right: 24,
                zIndex: 9999,
                fontFamily: "'Press Start 2P', monospace",
                fontSize: "8px",
                padding: "10px 14px",
                background: "#1e0840",
                color: "#e8d0ff",
                borderTop: "4px solid #5a2090",
                borderLeft: "4px solid #5a2090",
                borderBottom: "4px solid #080212",
                borderRight: "4px solid #080212",
                cursor: "pointer",
                letterSpacing: "0.04em",
                lineHeight: 1.8,
              }
            : {
                // Smooth pill button for standard mode
                position: "fixed",
                bottom: 24,
                right: 24,
                zIndex: 9999,
                fontFamily: "var(--font-sora, sans-serif)",
                fontSize: "13px",
                fontWeight: 600,
                padding: "10px 18px",
                background: "#2d6a4f",
                color: "#c8f0d8",
                border: "none",
                borderRadius: "999px",
                cursor: "pointer",
                boxShadow: "0 4px 14px rgba(45, 106, 79, 0.35)",
              }
        }
      >
        {isRetro ? "← Normal" : "🕹 Retro"}
      </button>
      */}
    </>
  );
}
