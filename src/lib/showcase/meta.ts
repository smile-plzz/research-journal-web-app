// Zod-free display metadata for showcase categories, statuses and platforms.
// Client components import from here; importing "./schema" would bundle zod.
import type { ProjectCategory, ProjectPlatform, ProjectStatus } from "./schema";

export type ProjectGroupId =
  | "web"
  | "desktop-mobile"
  | "data-tools"
  | "games-experiments";

export interface CategoryMeta {
  id: ProjectCategory;
  label: string;
  shortLabel: string;
  groupId: ProjectGroupId;
  groupLabel: string;
  description: string;
}

export const PROJECT_CATEGORIES: CategoryMeta[] = [
  {
    id: "web-app",
    label: "Web Apps",
    shortLabel: "Web apps",
    groupId: "web",
    groupLabel: "Web apps",
    description:
      "Interactive applications that run directly in your browser with no installation.",
  },
  {
    id: "desktop-app",
    label: "Desktop Software",
    shortLabel: "Desktop and mobile",
    groupId: "desktop-mobile",
    groupLabel: "Desktop and mobile",
    description:
      "Native Windows, macOS, and Linux applications you can download and run locally.",
  },
  {
    id: "mobile-app",
    label: "Mobile & TV Apps",
    shortLabel: "Desktop and mobile",
    groupId: "desktop-mobile",
    groupLabel: "Desktop and mobile",
    description:
      "Android and Android TV apps designed for phones, tablets, and living room screens.",
  },
  {
    id: "tool",
    label: "Tools & Extensions",
    shortLabel: "Data and research tools",
    groupId: "data-tools",
    groupLabel: "Data and research tools",
    description:
      "Focused utilities, browser extensions, and developer productivity helpers.",
  },
  {
    id: "game",
    label: "Games & Interactive",
    shortLabel: "Games and experiments",
    groupId: "games-experiments",
    groupLabel: "Games and experiments",
    description:
      "Browser games, interactive story worlds, and 3D visual experiments.",
  },
  {
    id: "automation",
    label: "Automation & Workflows",
    shortLabel: "Data and research tools",
    groupId: "data-tools",
    groupLabel: "Data and research tools",
    description: "Background scripts, schedulers, and AI routing workflows.",
  },
  {
    id: "data",
    label: "Data & AI Systems",
    shortLabel: "Data and research tools",
    groupId: "data-tools",
    groupLabel: "Data and research tools",
    description:
      "Analytics dashboards, retrieval systems, simulations, and data explorers.",
  },
  {
    id: "other",
    label: "Other Projects",
    shortLabel: "Games and experiments",
    groupId: "games-experiments",
    groupLabel: "Games and experiments",
    description:
      "Experiments, sandboxes, and specialized software prototypes.",
  },
];

export const PROJECT_STATUS_META: Record<
  ProjectStatus,
  { label: string; badgeClass: string }
> = {
  live: {
    label: "Works in browser",
    badgeClass: "bg-success-soft text-success border-hairline",
  },
  downloadable: {
    label: "Direct download",
    badgeClass: "bg-success-soft text-success border-hairline",
  },
  "in-development": {
    label: "Needs setup",
    badgeClass: "bg-warning-soft text-warning border-hairline",
  },
  prototype: {
    label: "Prototype",
    badgeClass: "bg-surface-muted text-ink-secondary border-hairline",
  },
  archived: {
    label: "Archived",
    badgeClass: "bg-surface-muted text-ink-secondary border-hairline",
  },
};

export const PROJECT_PLATFORM_LABELS: Record<ProjectPlatform, string> = {
  web: "Web Browser",
  windows: "Windows",
  android: "Android",
  macos: "macOS",
  linux: "Linux",
  cli: "Command Line",
  "browser-extension": "Browser Extension",
};

export function getCategoryMeta(category: ProjectCategory): CategoryMeta {
  return (
    PROJECT_CATEGORIES.find((c) => c.id === category) ||
    PROJECT_CATEGORIES[PROJECT_CATEGORIES.length - 1]
  );
}

