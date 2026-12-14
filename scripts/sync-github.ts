import fs from "fs";
import path from "path";
import { runIngestion } from "../src/lib/ingestion/sync";
import { runShowcaseIngestion } from "../src/lib/showcase/discover";
import { validateShowcaseCatalog } from "../src/lib/showcase/validate";
import { Work } from "../src/lib/catalog/schema";
import { PORTFOLIO_FILE, PORTFOLIO_REPO, toProfileFile } from "../src/lib/profile/portfolio";

type SyncTarget = "research" | "showcase" | "profile" | "all";
const TARGETS: SyncTarget[] = ["research", "showcase", "profile", "all"];

function parseArgs(argv: string[]): {
  target: SyncTarget;
  strict: boolean;
  checkUrls: boolean;
  remote: boolean;
} {
  let target: SyncTarget = "all";
  let strict = false;
  let checkUrls = false;
  // --remote ignores any local paper_repos folder and ingests from the GitHub
  // API, exactly as CI does. Without it a developer machine with a stale
  // paper_repos checkout silently produces a different catalog.
  let remote = process.env.CI === "true";

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--target" && argv[i + 1]) {
      const val = argv[i + 1].toLowerCase();
      if (TARGETS.includes(val as SyncTarget)) {
        target = val as SyncTarget;
      } else {
        throw new Error(`Invalid --target "${argv[i + 1]}". Expected: research | showcase | profile | all`);
      }
      i += 1;
    } else if (arg.startsWith("--target=")) {
      const val = arg.split("=")[1]?.toLowerCase();
      if (TARGETS.includes(val as SyncTarget)) {
        target = val as SyncTarget;
      } else {
        throw new Error(`Invalid --target "${val}". Expected: research | showcase | profile | all`);
      }
    } else if (arg === "--strict") {
      strict = true;
    } else if (arg === "--check-urls") {
      checkUrls = true;
    } else if (arg === "--remote") {
      remote = true;
    }
  }

  return { target, strict, checkUrls, remote };
}

function loadKnownWorkSlugs(): string[] {
  const catalogPath = path.join(process.cwd(), "src/data/generated/catalog.json");
  if (!fs.existsSync(catalogPath)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(catalogPath, "utf-8"));
    return Array.isArray(parsed.works)
      ? parsed.works.map((w: Work) => w.slug)
      : [];
  } catch {
    return [];
  }
}

/**
 * Pulls the About-page biography from the portfolio repo. A failed fetch keeps
 * the committed profile.json (the page never goes blank); a portfolio whose
 * bio block can no longer be found fails the sync so the layout change gets
 * noticed.
 */
async function syncProfile(): Promise<void> {
  const profilePath = path.join(process.cwd(), "src/data/generated/profile.json");
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = { "User-Agent": "ResearchJournal-Ingestion/1.0" };
  if (token) headers.Authorization = `Bearer ${token}`;
  const api = `https://api.github.com/repos/smile-plzz/${PORTFOLIO_REPO}`;

  let html: string;
  let sha: string | null = null;
  try {
    const [fileRes, commitRes] = await Promise.all([
      fetch(`${api}/contents/${PORTFOLIO_FILE}`, {
        headers: { ...headers, Accept: "application/vnd.github.raw+json" },
      }),
      fetch(`${api}/commits?path=${PORTFOLIO_FILE}&per_page=1`, { headers }),
    ]);
    if (!fileRes.ok) throw new Error(`HTTP ${fileRes.status}`);
    html = await fileRes.text();
    if (commitRes.ok) {
      const commits = (await commitRes.json()) as Array<{ sha: string }>;
      sha = commits[0]?.sha ?? null;
    }
  } catch (err) {
    if (fs.existsSync(profilePath)) {
      console.warn(`⚠️ Portfolio fetch failed (${(err as Error).message}); keeping existing profile.json`);
      return;
    }
    throw err;
  }

  const file = toProfileFile(html, sha);
  fs.writeFileSync(profilePath, JSON.stringify(file, null, 2) + "\n", "utf-8");
  console.log(`👤 Profile: ${file.profile.bio.length} bio paragraph(s) from ${file.source}`);
}

async function main() {
  const { target, strict, checkUrls, remote } = parseArgs(process.argv.slice(2));

  console.log("=================================================");
  console.log(`🚀 Starting GitHub Sync (target: ${target})`);
  console.log("=================================================");

  try {
    if (target === "research" || target === "all") {
      const catalog = await runIngestion({ forceRemote: remote });
      console.log(`📊 Total Scholarly Works: ${catalog.totalWorks}`);
      console.log(`📦 Research Repositories Integrated: ${catalog.totalRepositories}`);
    }

    if (target === "profile" || target === "all") {
      await syncProfile();
    }

    if (target === "showcase" || target === "all") {
      const showcaseCatalog = await runShowcaseIngestion();
      const validation = await validateShowcaseCatalog(showcaseCatalog, {
        strict,
        checkUrls,
        knownWorkSlugs: loadKnownWorkSlugs(),
      });

      for (const warn of validation.warnings) {
        console.warn(`⚠️ [Showcase:${warn.slug}] ${warn.message}`);
      }
      for (const err of validation.errors) {
        console.error(`❌ [Showcase:${err.slug}] ${err.message}`);
      }

      if (!validation.valid) {
        throw new Error(`Showcase validation failed with ${validation.errors.length} error(s).`);
      }

      console.log(
        `🧩 Showcase Projects: ${showcaseCatalog.totalProjects} (${showcaseCatalog.curatedCount} curated, ${showcaseCatalog.featuredCount} featured)`
      );
    }

    // Record real lastSynced timestamp outside files shipped by Next.js
    const syncMetaPath = path.join(process.cwd(), ".sync-meta.json");
    fs.writeFileSync(
      syncMetaPath,
      JSON.stringify(
        {
          lastSynced: new Date().toISOString(),
          target,
        },
        null,
        2
      ) + "\n",
      "utf-8"
    );

    console.log("=================================================");
    console.log("🎉 Sync Complete!");
    console.log("=================================================");
  } catch (error) {
    console.error("❌ Sync Failed:", error);
    process.exit(1);
  }
}

main();
