import { z } from "zod";

export const ProjectCategoryEnum = z.enum([
  "web-app",
  "desktop-app",
  "mobile-app",
  "tool",
  "game",
  "automation",
  "data",
  "other",
]);
export type ProjectCategory = z.infer<typeof ProjectCategoryEnum>;

export const ProjectStatusEnum = z.enum([
  "live",
  "downloadable",
  "in-development",
  "prototype",
  "archived",
]);
export type ProjectStatus = z.infer<typeof ProjectStatusEnum>;

export const ProjectPlatformEnum = z.enum([
  "web",
  "windows",
  "android",
  "macos",
  "linux",
  "cli",
  "browser-extension",
]);
export type ProjectPlatform = z.infer<typeof ProjectPlatformEnum>;

export const ShowcaseProvenanceEnum = z.enum([
  "github-api",
  "readme",
  "manual-override",
  "release",
]);
export type ShowcaseProvenanceSource = z.infer<typeof ShowcaseProvenanceEnum>;

export const DownloadAssetSchema = z.object({
  label: z.string(),
  platform: z.string(),
  url: z.string().url(),
  fileName: z.string().optional(),
  size: z.string().optional(),
  sizeBytes: z.number().optional(),
  version: z.string().optional(),
  isPrerelease: z.boolean().default(false),
  sha256Url: z.string().url().optional(),
});
export type DownloadAsset = z.infer<typeof DownloadAssetSchema>;

export const ProjectReleaseInfoSchema = z.object({
  tag: z.string(),
  name: z.string().optional(),
  publishedAt: z.string().optional(),
  isPrerelease: z.boolean().default(false),
  releaseUrl: z.string().url(),
});
export type ProjectReleaseInfo = z.infer<typeof ProjectReleaseInfoSchema>;

export const ProjectRepoSchema = z.object({
  owner: z.string(),
  name: z.string(),
  url: z.string().url(),
  license: z.string().optional(),
  defaultBranch: z.string().default("main"),
  isArchived: z.boolean().default(false),
});
export type ProjectRepo = z.infer<typeof ProjectRepoSchema>;

export const ProjectSchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  tagline: z.string().max(160).default(""),
  description: z.string().default(""),
  whyBuilt: z.string().optional(),
  audience: z.string().optional(),
  features: z.array(z.string()).default([]),
  category: ProjectCategoryEnum,
  status: ProjectStatusEnum,
  platforms: z.array(ProjectPlatformEnum).default([]),
  tech: z.array(z.string()).default([]),
  cover: z.string().optional(),
  screenshots: z.array(z.string()).default([]),
  screenshotAlts: z.array(z.string()).optional(),
  liveUrl: z.string().url().optional(),
  downloads: z.array(DownloadAssetSchema).default([]),
  releaseInfo: ProjectReleaseInfoSchema.optional(),
  safetyNote: z.boolean().default(false),
  statusNote: z.string().optional(),
  readmeFile: z.string().optional(),
  repo: ProjectRepoSchema,
  curated: z.boolean().default(false),
  needsReview: z.boolean().default(true),
  featured: z.boolean().default(false),
  order: z.number().optional(),
  updatedAt: z.string(),
  relatedWorks: z.array(z.string()).default([]),
  relatedProjects: z.array(z.string()).default([]),
  provenance: z.record(z.string(), ShowcaseProvenanceEnum),
});
export type Project = z.infer<typeof ProjectSchema>;

export const ShowcaseCatalogSchema = z.object({
  version: z.string(),
  generatedAt: z.string(),
  totalProjects: z.number(),
  curatedCount: z.number(),
  featuredCount: z.number(),
  projects: z.array(ProjectSchema),
});
export type ShowcaseCatalog = z.infer<typeof ShowcaseCatalogSchema>;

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

