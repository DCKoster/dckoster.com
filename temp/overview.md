## Repository overview

  This is a single-page Next.js 16 personal portfolio with two visual modes: standard and retro.

  src/app/page.tsx
  └─ ModeGate
     ├─ HomePage        → standard portfolio
     └─ RetroHomePage   → pixel-art scrolling world

  ### Main directories

  - src/app/
      - layout.tsx — root HTML layout, metadata, and Google fonts.
      - page.tsx — / route; delegates everything to ModeGate.
      - globals.css — standard-mode styling and shared global styles.
      - retro.css — retro-mode styling.
      - favicon.ico — browser icon.

  - src/components/
      - mode-gate.tsx — switches between standard and retro modes and remembers the choice in localStorage.
      - home-page.tsx — assembles the standard page.
      - retro-home-page.tsx — assembles the retro page.
      - sections/ — full-page content sections for both modes.
      - ui/ — reusable cards, headings, shells, and badges.
      - retro/ — sprite renderer and generated sprite coordinates.

  - src/data/site-content.ts
      - Central source for the name, introduction, projects, personal text, and external links.
      - Shared by both visual modes.

  - src/types/site-content.ts
      - TypeScript definitions for the content model.

  - public/retro/
      - Pixel-art backgrounds and sprite sheets used by the retro experience.
      - Files under public/ are served directly from /retro/....

  ### What connects to what

  The standard path is:

  HomePage
  ├─ HeroSection
  ├─ ProjectsSection → ProjectCard → StatusBadge
  ├─ PersonalSection
  └─ LinksSection → ExternalLinkCard

  These sections use SectionShell and SectionHeading for shared presentation.

  The retro path is:

  RetroHomePage
  ├─ ParallaxSection
  ├─ MountainSection
  ├─ MusicSection
  ├─ JungleSection
  ├─ CoastalSection
  ├─ UnderwaterSection
  └─ OceanFloorSection

  Retro projects are assigned to environments through each project’s section field in site-content.ts. MountainSection also connects to Sprite.tsx, sprite-maps.ts, and the sprite-sheet images.

  ### Configuration and tooling

  - package.json — Next.js, React, Tailwind/PostCSS, TypeScript, and ESLint dependencies/scripts.
  - next.config.ts — currently contains no custom Next.js behavior.
  - tsconfig.json — strict TypeScript and the @/* → src/* import alias.
  - postcss.config.mjs — enables Tailwind CSS 4 processing.
  - eslint.config.mjs — Next.js and TypeScript lint rules.
  - AGENTS.md — warns that the bundled Next.js documentation must be consulted before code changes.
  - .gitignore — excludes builds, dependencies, environment files, debug sprite output, and temporary files.

  ### Apparently standalone or unused

  - Root index.html — an older standalone HTML page; Next.js does not route through it.
  - README.md — mostly the untouched create-next-app template and no longer accurately describes the site.
  - CLAUDE.md — only points readers to AGENTS.md.
  - public/file.svg, globe.svg, next.svg, vercel.svg, and window.svg — default starter assets with no references in src.
  - public/retro/environments/foreground_world-2.png — currently unreferenced.
  - public/retro/sprites/ambient-animations.png and public/retro/ui/content-ui-props.png — duplicates or alternate locations not referenced by the current sprite map.
  - Much of sprite-maps.ts defines sheets and coordinates beyond the mountain sprites; those definitions are not currently imported by the other retro sections.