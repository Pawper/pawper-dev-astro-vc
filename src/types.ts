export interface Project {
  id: string;
  name: string;
  title: string;       // title-cased from repo name
  description: string; // repo.description
  githubURL: string;
  webURL: string;
  topics: string[];
  languages: Record<string, { percent: string; color: string }>;
  readme?: string;
  image: string;
  year: string;
  pushedAt: string;
  allCommitDates: string[];
  commitsByLanguage: Record<string, string[]>;
  status: "live" | "archived" | "ongoing";
  categories: string[]; // from README frontmatter — e.g. ["featured", "ai-assisted"]
  stack?: string;       // from README frontmatter — e.g. "Astro", "React"; falls back to detection
  statusLabel?: string; // human-readable status shown on cards and the detail view, e.g. "Live", "In development"
  order?: number;       // explicit position in Featured and custom categories; lower first, unordered entries follow by date
  curated?: boolean;    // hand-written entry from projects-curated.json (no public repo), not generated from GitHub
  repoName?: string;    // curated only: the GitHub repo this entry stands in for, when it differs from `name`
}

export interface Log {
  id: string;
  title: string;
  date: string;
  updated?: string;
  words: number;
  kicker: string;
  tags?: string[];
  image?: string;
  hook?: string;
  devto?: string;
  series?: { name: string; part: number; total: number };
  noThumb?: string[];
  mentor?: boolean;
  draft?: boolean; // true for entries sourced from src/content/logs/drafts/ (dev only)
}

export type ViewKind = "home" | "entry" | "grid";

export interface View {
  kind: ViewKind;
  cat?: string;
  entry?: string;
}

export type ModalSibling = { kind: "project" | "log" | "media"; id: string; label?: string };

export interface ModalState {
  kind: "project" | "log" | "skill" | "series" | "search" | "experience" | "media";
  id: string;
  color?: string;
  filterType?: "topic" | "language";
  siblings?: ModalSibling[];
  query?: string;
  label?: string;
  anchor?: string;
}

export interface CXEntry {
  id: string;
  label: string;
  sub?: string;
  isSeries?: boolean;
}

export interface CXCategory {
  id: string;
  label: string;
  code: string;
  accent: string;
  accentDeep: string;
  accentRgb: string;
  accentLight?: string;
  accentDeepLight?: string;
  accentRgbLight?: string;
  rootIsGrid?: boolean;
  rootIsCombo?: boolean;
  entries: CXEntry[];
}

export type Theme = "light" | "dark";
