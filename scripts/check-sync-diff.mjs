import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const TIMESTAMP_KEYS = new Set([
  "generatedAt",
  "updatedAt",
  "lastPushedAt",
  "pushedAt",
]);

/**
 * Recursively clones JSON data while stripping sync/push timestamp fields
 * so timestamp-only sync diffs do not trigger noisy commits and redeploys.
 */
export function stripTimestampFields(value) {
  if (Array.isArray(value)) {
    return value.map((item) => stripTimestampFields(item));
  }
  if (value !== null && typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      if (TIMESTAMP_KEYS.has(k)) continue;
      out[k] = stripTimestampFields(v);
    }
    return out;
  }
  return value;
}

function readJsonAtHead(relPath) {
  try {
    const raw = execFileSync("git", ["show", `HEAD:${relPath}`], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function readJsonWorking(relPath) {
  const absPath = path.join(process.cwd(), relPath);
  if (!fs.existsSync(absPath)) return null;
  return JSON.parse(fs.readFileSync(absPath, "utf8"));
}

export function hasNonTimestampCatalogChanges() {
  const reasons = [];

  const contentStatus = execFileSync(
    "git",
    ["status", "--porcelain", "src/content/generated"],
    { encoding: "utf8" }
  ).trim();
  if (contentStatus.length > 0) {
    reasons.push("src/content/generated changed");
  }

  for (const relPath of [
    "src/data/generated/catalog.json",
    "src/data/generated/showcase.json",
    "src/data/generated/profile.json",
  ]) {
    const headJson = readJsonAtHead(relPath);
    const workJson = readJsonWorking(relPath);
    if (!headJson || !workJson) {
      if (headJson !== workJson) reasons.push(`${relPath} added or removed`);
      continue;
    }
    const a = JSON.stringify(stripTimestampFields(headJson));
    const b = JSON.stringify(stripTimestampFields(workJson));
    if (a !== b) {
      reasons.push(`${relPath} has non-timestamp changes`);
    }
  }

  return { changed: reasons.length > 0, reasons };
}

const isCli =
  typeof process !== "undefined" &&
  process.argv[1] &&
  path.resolve(process.argv[1]) ===
    path.resolve(
      new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")
    );

if (isCli) {
  const result = hasNonTimestampCatalogChanges();
  if (result.changed) {
    console.log(`Content changes detected: ${result.reasons.join("; ")}`);
    process.exit(0);
  } else {
    console.log("Only timestamp fields changed; skipping commit and deploy.");
    process.exit(1);
  }
}
