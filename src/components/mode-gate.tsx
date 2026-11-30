"use client";

import { useState, useEffect } from "react";
import { HomePage } from "@/components/home-page";
import { RetroHomePage } from "@/components/retro-home-page";

type Mode = "standard" | "retro";

const STORAGE_KEY = "dck-site-mode";
const SHOW_MODE_TOGGLE = process.env.NEXT_PUBLIC_ENABLE_RETRO_MODE === "true";

export function ModeGate() {
  const [mode, setMode] = useState<Mode>("standard");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === "retro") setMode("retro");
    } catch {
      // The hub remains usable when browser storage is unavailable.
    }
  }, []);

  const toggle = () => {
    const next: Mode = mode === "standard" ? "retro" : "standard";
    setMode(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The selected mode stays active for this visit.
    }
  };

  const isRetro = mounted && mode === "retro";

  return (
    <>
      {isRetro ? <RetroHomePage /> : <HomePage />}

      {SHOW_MODE_TOGGLE && (
        <button
          type="button"
          onClick={toggle}
          className={`mode-toggle ${isRetro ? "mode-toggle--retro" : "mode-toggle--standard"}`}
        >
          <span className="mode-toggle__mark" aria-hidden>DK</span>
          <span>{isRetro ? "Standard mode" : "Retro mode"}</span>
        </button>
      )}
    </>
  );
}
