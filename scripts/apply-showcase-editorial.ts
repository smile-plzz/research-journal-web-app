import fs from "fs";
import path from "path";
import { showcaseEditorialEntries } from "../src/config/showcase";
import { mergeProjectWithEditorial } from "../src/lib/showcase/merge";
import { ShowcaseCatalog } from "../src/lib/showcase/schema";

const catalogPath = path.join(process.cwd(), "src/data/generated/showcase.json");
const raw = JSON.parse(fs.readFileSync(catalogPath, "utf-8")) as ShowcaseCatalog;

const updatedProjects = raw.projects.map((proj) => {
  const editorial = showcaseEditorialEntries[proj.repo.name];
  if (!editorial) return proj;
  const merged = mergeProjectWithEditorial(proj, editorial);
  // Preserve collision-resolved slug & readmeFile from generated catalog
  merged.slug = proj.slug;
  merged.readmeFile = proj.readmeFile;
  return merged;
});

const updated: ShowcaseCatalog = {
  ...raw,
  curatedCount: updatedProjects.filter((p) => p.curated).length,
  featuredCount: updatedProjects.filter((p) => p.featured).length,
  projects: updatedProjects,
};

fs.writeFileSync(catalogPath, JSON.stringify(updated, null, 2) + "\n", "utf-8");
console.log(
  `Applied editorial entries to ${updatedProjects.length} projects (reviewed: ${
    updatedProjects.filter((p) => !p.needsReview).length
  }).`
);
