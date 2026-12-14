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

// Display metadata lives in a zod-free module so client components can use
// it without bundling zod. Re-exported here for server code.
export * from "./meta";
