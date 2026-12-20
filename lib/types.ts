export const PROJECT_STATUSES = ["Featured", "Completed", "In progress", "Lab"] as const;
export const PROJECT_ACCENTS = ["azure", "aws", "kubernetes", "cloud", "fullstack"] as const;
export const TIMELINE_TYPES = ["experience", "education"] as const;

export type ProjectStatus = (typeof PROJECT_STATUSES)[number];
export type ProjectAccent = (typeof PROJECT_ACCENTS)[number];
export type TimelineEntryType = (typeof TIMELINE_TYPES)[number];

export type Project = {
  id?: string;
  title: string;
  description: string;
  technologies: string[];
  flow: string[];
  status: ProjectStatus;
  accent: ProjectAccent;
  featured: boolean;
  enabled?: boolean;
  repositoryUrl: string;
  liveUrl: string;
  order?: number;
};

export type TimelineEntry = {
  id?: string;
  type: TimelineEntryType;
  organization: string;
  role: string;
  date: string;
  summary: string;
  highlights: string[];
  order?: number;
};

export type ResumeLink = {
  id?: string;
  url: string;
  label: string;
  enabled?: boolean;
};

export type ApiResponse<T> = T[] | { data: T[] };
