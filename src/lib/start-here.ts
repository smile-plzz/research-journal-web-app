import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { Work } from "@/lib/catalog/schema";
import { Project } from "@/lib/showcase/schema";

export interface StartHereSelection {
  work: Work | null;
  projects: Project[];
  hourSeed: number;
}

/**
 * Mulberry32 deterministic PRNG from an integer seed.
 */
function createRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickWeightedOne<T extends { slug: string; featured?: boolean }>(
  items: T[],
  rng: () => number,
  excludeSlugs: Set<string>
): T | null {
  const candidates = items.filter((item) => !excludeSlugs.has(item.slug));
  const pool = candidates.length > 0 ? candidates : items;
  if (pool.length === 0) return null;

  const weights = pool.map((item) => (item.featured ? 2 : 1));
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);
  let target = rng() * totalWeight;

  for (let i = 0; i < pool.length; i++) {
    target -= weights[i];
    if (target <= 0) {
      return pool[i];
    }
  }
  return pool[pool.length - 1];
}

function pickForSingleHour(
  works: Work[],
  curatedProjects: Project[],
  hourSeed: number,
  previousWorkSlugs: Set<string>,
  previousProjectSlugs: Set<string>
): { work: Work | null; projects: Project[] } {
  const rng = createRng(hourSeed * 2654435761 + 17);
  const work = pickWeightedOne(works, rng, previousWorkSlugs);

  const usedProjects = new Set<string>(previousProjectSlugs);
  const pickedProjects: Project[] = [];

  for (let i = 0; i < 2; i++) {
    const pick = pickWeightedOne(curatedProjects, rng, usedProjects);
    if (pick && !pickedProjects.some((p) => p.slug === pick.slug)) {
      pickedProjects.push(pick);
      usedProjects.add(pick.slug);
    }
  }

  return { work, projects: pickedProjects };
}

/**
 * Picks 1 work and 2 curated projects seeded from the current hour.
 * Featured items are weighted 2x, and items never repeat across consecutive hours.
 */
export function pickStartHereItems(
  works: Work[],
  projects: Project[],
  hourSeed: number = Math.floor(Date.now() / 3_600_000)
): StartHereSelection {
  const curatedProjects = projects.filter((p) => p.curated);
  const poolProjects = curatedProjects.length >= 2 ? curatedProjects : projects;

  // Replay a short 8-hour window so consecutive-hour non-repetition is deterministic
  const windowStart = hourSeed - 8;
  let prevWorks = new Set<string>();
  let prevProjects = new Set<string>();
  let current: { work: Work | null; projects: Project[] } = {
    work: null,
    projects: [],
  };

  for (let h = windowStart; h <= hourSeed; h++) {
    current = pickForSingleHour(
      works,
      poolProjects,
      h,
      prevWorks,
      prevProjects
    );
    prevWorks = new Set(current.work ? [current.work.slug] : []);
    prevProjects = new Set(current.projects.map((p) => p.slug));
  }

  return {
    work: current.work,
    projects: current.projects,
    hourSeed,
  };
}

export interface NowNote {
  updated: string;
  body: string;
}

export function getNowNote(): NowNote | null {
  const nowPath = path.join(process.cwd(), "src/content/now.md");
  if (!fs.existsSync(nowPath)) return null;
  try {
    const raw = fs.readFileSync(nowPath, "utf-8");
    const parsed = matter(raw);
    const body = parsed.content.trim();
    if (!body) return null;
    return {
      updated: String(parsed.data?.updated || "").trim(),
      body,
    };
  } catch {
    return null;
  }
}
