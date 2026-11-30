"use client";

import { useEffect, useRef } from "react";
import type { HeroContent } from "@/types/site-content";

const TRANSITION_START = 0.35;

const CLOUD_LAYERS = [
  "back-left",
  "back-right",
  "bottom",
  "front-left",
  "front-right",
  "fog",
] as const;

function clamp(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function ParallaxSection({ content }: { content: HeroContent }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrame = 0;

    const updateScene = () => {
      animationFrame = 0;
      if (reducedMotion.matches) {
        section.removeAttribute("style");
        return;
      }

      const rect = section.getBoundingClientRect();
      const scrollableDistance = Math.max(
        section.offsetHeight - window.innerHeight,
        1,
      );
      const progress = clamp(-rect.top / scrollableDistance);
      const transition = clamp(
        (progress - TRANSITION_START) / (1 - TRANSITION_START),
      );

      // The cloud banks meet in the middle before the scene swaps, then keep
      // travelling past one another to reveal the mountain sky underneath.
      const cloudCover = clamp(1 - Math.abs(transition * 2 - 1));
      const { style } = section;
      style.setProperty("--cloud-cover", cloudCover.toFixed(4));
      style.setProperty("--outgoing-opacity", (1 - transition).toFixed(4));
      style.setProperty("--haze-opacity", (cloudCover * 0.72).toFixed(4));
      style.setProperty("--fog-scale", (0.94 + cloudCover * 0.16).toFixed(4));
      style.setProperty("--far-shift", `${(-progress * 18).toFixed(1)}px`);
      style.setProperty("--near-shift", `${(-progress * 42).toFixed(1)}px`);
      style.setProperty("--back-left-shift", `${(-45 + cloudCover * 30).toFixed(2)}%`);
      style.setProperty("--back-right-shift", `${(45 - cloudCover * 30).toFixed(2)}%`);
      style.setProperty("--front-left-shift", `${(-75 + cloudCover * 35).toFixed(2)}%`);
      style.setProperty("--front-right-shift", `${(75 - cloudCover * 35).toFixed(2)}%`);
      style.setProperty("--middle-shift", `${(-75 + transition * 50).toFixed(2)}%`);
    };

    const requestUpdate = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(updateScene);
    };

    updateScene();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    reducedMotion.addEventListener("change", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      reducedMotion.removeEventListener("change", requestUpdate);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <section id="top" ref={sectionRef} className="sky-journey" aria-labelledby="retro-title">
      <div className="sky-journey__sticky">
        <div className="sky-journey__mountain-sky" aria-hidden />

        <div className="sky-journey__world sky-journey__world--far" aria-hidden />
        <div className="sky-journey__world sky-journey__world--near" aria-hidden />

        <div className="sky-transition-cloudscape" aria-hidden>
          {CLOUD_LAYERS.map((layer) => (
            <div
              className={`sky-transition-cloud sky-transition-cloud--${layer}`}
              key={layer}
            />
          ))}
        </div>

        <div className="sky-journey__haze" aria-hidden />

        <div className="sky-journey__intro">
          <span className="retro-family-mark" aria-hidden>DK</span>
          <h1 id="retro-title">{content.name}</h1>
          <p>{content.intro}</p>
          <a className="sky-journey__scroll" href="#projects">
            Explore projects <span aria-hidden>↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
