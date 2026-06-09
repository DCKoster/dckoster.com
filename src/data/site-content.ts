import type { SiteContent } from "@/types/site-content";

// Centralized content model for easy editing and reordering.
export const siteContent: SiteContent = {
  hero: {
    name: "Dani\u00ebl Koster",
    intro:
      "I build practical digital tools for what piques my interests.",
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
      description: "Simple scoring workflows for several kinds of boardgames.",
      status: "Live",
      category: "Productivity",
      href: "https://scoresheet.dckoster.com",
      actionLabel: "Open App",
      section: "mountain",
    },
    {
      slug: "filmster",
      name: "Filmster card game app",
      description: "A simple camera webapp for the self-made cardgame Filmster.",
      status: "Live",
      category: "Gaming",
      href: "https://filmster.dckoster.com",
      actionLabel: "Open App",
      section: "music",
    },
    {
      slug: "ratingplaza",
      name: "RatingPlaza",
      description: "Rate places and activities with lightweight personal insights.",
      status: "Coming Soon",
      category: "Lifestyle",
      href: "https://ratings.dckoster.com",
      actionLabel: "Explore",
      section: "jungle",
    },
    {
      slug: "stock-tracker",
      name: "Stock Tracker",
      description: "Monitoring DeGiro stock portfolio, because they don't show you anything.",
      status: "Coming Soon",
      category: "Finance",
      href: "https://stocks.dckoster.com",
      actionLabel: "Coming Soon",
      section: "underwater",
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
