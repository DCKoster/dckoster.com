export type ProjectStatus = "Live" | "Beta" | "Coming Soon";

export type ProjectSection = "mountain" | "music" | "jungle" | "underwater";

export type Project = {
  slug: string;
  name: string;
  description: string;
  status: ProjectStatus;
  category?: string;
  href: string;
  actionLabel: string;
  section?: ProjectSection;
};

export type Interest = {
  label: string;
  emoji: string;
};

export type ExternalLink = {
  label: string;
  description: string;
  href: string;
};

export type HeroContent = {
  name: string;
  intro: string;
  interests: Interest[];
};

export type PersonalContent = {
  title: string;
  bio: string;
};

export type SiteContent = {
  hero: HeroContent;
  projects: Project[];
  personal: PersonalContent;
  links: ExternalLink[];
};
