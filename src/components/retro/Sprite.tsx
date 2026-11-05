/**
 * <Sprite> — renders a single sprite clipped from a pixel-art sheet.
 *
 * Usage:
 *   import { Sprite } from "@/components/retro/Sprite";
 *   import { MOUNTAIN_SPRITES, SHEETS } from "@/components/retro/sprite-maps";
 *
 *   <Sprite src={SHEETS.mountain} coord={MOUNTAIN_SPRITES.sprite_000} scale={2} alt="Mountain peak" />
 */

import type { SpriteCoord } from "./sprite-maps";

type SpriteProps = {
  /** Absolute public path, e.g. "/retro/environments/mountain-peak-trails.png" */
  src: string;
  coord: SpriteCoord;
  /** Pixel scale multiplier — 1 = natural size, 2 = 2× etc. */
  scale?: number;
  alt?: string;
  className?: string;
  style?: React.CSSProperties;
};

/**
 * Div-based sprite: crops via background-position. Fast, no layout impact.
 */
export function Sprite({ src, coord, scale = 1, alt = "", className, style }: SpriteProps) {
  const { x, y, w, h } = coord;
  return (
    <div
      role={alt ? "img" : "presentation"}
      aria-label={alt || undefined}
      className={className}
      style={{
        display: "inline-block",
        width: w * scale,
        height: h * scale,
        backgroundImage: `url(${src})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: `-${x * scale}px -${y * scale}px`,
        backgroundSize: `auto`,
        imageRendering: "pixelated",
        flexShrink: 0,
        ...style,
      }}
    />
  );
}

/**
 * Img-based sprite: uses a real <img> for accessibility / SEO.
 * Wraps in an overflow:hidden container and translates the full sheet.
 */
export function SpriteImg({
  src,
  coord,
  scale = 1,
  alt = "",
  className,
}: Omit<SpriteProps, "style">) {
  const { x, y, w, h } = coord;
  return (
    <div
      className={className}
      style={{
        width: w * scale,
        height: h * scale,
        overflow: "hidden",
        display: "inline-block",
        flexShrink: 0,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        style={{
          imageRendering: "pixelated",
          transform: `translate(-${x * scale}px, -${y * scale}px)`,
          maxWidth: "none",
        }}
      />
    </div>
  );
}
