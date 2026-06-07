import type { SiteContent } from "@/types/site-content";

// Centralized content model for easy editing and reordering.
export const siteContent: SiteContent = {
  hero: {
    name: "Dani\u00ebl Koster",
    intro:
      "I build practical digital tools and experiments that blend curiosity, craftsmanship, and everyday usefulness.",
    interests: [
      { label: "Music", emoji: "\ud83c\udfb5" },
      { label: "Gaming", emoji: "\ud83c\udfae" },
      { label: "Nature", emoji: "\ud83c\udf3f" },
      { label: "Hiking", emoji: "\ud83e\udd7e" },
      { label: "Diving", emoji: "\ud83e\udd3f" },
    ],
  },
  projects: [
    {
      slug: "score-sheet",
      name: "Score Sheet App",
      description: "Simple scoring workflows for games and shared activities.",
      status: "Live",
      category: "Productivity",
      href: "https://scoresheet.dckoster.com",
      actionLabel: "Open App",
    },
    {
      slug: "filmster",
      name: "Filmster board game app",
      description: "A companion experience for tracking rounds, stats, and game moments.",
      status: "Beta",
      category: "Gaming",
      href: "https://filmster.dckoster.com",
      actionLabel: "Try Beta",
    },
    {
      slug: "ratingplaza",
      name: "Restaurant & Activity Ratings",
      description: "Rate places and activities with lightweight personal insights.",
      status: "Live",
      category: "Lifestyle",
      href: "https://ratings.dckoster.com",
      actionLabel: "Explore",
    },
    {
      slug: "stock-tracker",
      name: "Stock Tracker",
      description: "A focused way to monitor stocks and follow trend snapshots.",
      status: "Coming Soon",
      category: "Finance",
      href: "https://stocks.dckoster.com",
      actionLabel: "Coming Soon",
    },
  ],
  personal: {
    title: "About",
    bio: "I am driven by curiosity and a love for building useful things. Most of my projects start as a practical need and grow into crafted digital tools shaped by interests like music, games, hiking trails, and ocean adventures.",
  },
  links: [
    {
      label: "GitHub",
      description: "Code, experiments, and ongoing builds.",
      href: "https://github.com/DCKoster",
    },
    {
      label: "LinkedIn",
      description: "Professional background and collaborations.",
      href: "https://www.linkedin.com/in/dani\u00ebl-koster/",
    },
    {
      label: "Spotify Playlist",
      description: "Current soundtrack while building.",
      href: "https://open.spotify.com/playlist/5Y2FoBHlAmHcHBqZ50Q0tx",
    },
  ],
};
