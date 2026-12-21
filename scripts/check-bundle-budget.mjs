import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

/**
 * Measures the JavaScript each key page loads on first visit: every
 * <script src="/_next/static/..."> in the prerendered HTML, gzipped and
 * summed (noModule polyfills excluded). Reading the HTML rather than a
 * bundler manifest keeps the check working across Next.js versions and
 * bundlers (webpack, Turbopack).
 */
const nextDir = path.join(process.cwd(), ".next");
const appDir = path.join(nextDir, "server", "app");

if (!fs.existsSync(appDir)) {
  console.error("Missing .next/server/app. Run npm run build first.");
  process.exit(1);
}

// Dynamic routes are measured on their first prerendered page.
//
// Re-baselined for Next 16.5.1 / React 19 (Dec 2026). The framework alone
// (react-dom + Next client + Turbopack runtime) is ~127 KB gzip, so the old
// Next 15 budgets (130-145 KB) could not be met by any amount of app-level
// trimming; the upgrade adds ~31 KB gzip per page. Measured on a clean build:
//   /  151.0   /research 150.4   /projects 156.6
//   /works/[slug] 155.6   /projects/[slug] 156.8   /about 151.0
// Each budget is the measurement plus ~5 KB of headroom (CI measured about
// 1.3 KB higher than local before the search overlay was lazy-loaded), so a
// real regression still fails the check.
const BUDGETS_KB = {
  "/": { html: "index.html", max: 156 },
  "/research": { html: "research.html", max: 156 },
  "/projects": { html: "projects.html", max: 162 },
  "/works/[slug]": { dir: "works", max: 161 },
  "/projects/[slug]": { dir: "projects", max: 162 },
  // /about ships the same chunks as / (framework + next/image), so it gets
  // the same budget.
  "/about": { html: "about.html", max: 156 },
};

function resolveHtml(spec) {
  if (spec.html) return path.join(appDir, spec.html);
  const dir = path.join(appDir, spec.dir);
  const first = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".html"))
    .sort()[0];
  return first ? path.join(dir, first) : null;
}

let failed = false;

for (const [route, spec] of Object.entries(BUDGETS_KB)) {
  const htmlPath = resolveHtml(spec);
  if (!htmlPath || !fs.existsSync(htmlPath)) {
    console.log(`FAIL ${route}: no prerendered HTML found`);
    failed = true;
    continue;
  }

  const html = fs.readFileSync(htmlPath, "utf8");
  // noModule scripts (legacy polyfills) never run in modern browsers.
  const scripts = new Set(
    Array.from(html.matchAll(/<script\b[^>]*>/g), (m) => m[0])
      .filter((tag) => !/\bnoModule\b/i.test(tag))
      .map((tag) => tag.match(/src="\/_next\/(static\/[^"?]+\.js)/)?.[1])
      .filter(Boolean)
  );

  let totalGzipBytes = 0;
  const chunkSizes = [];
  for (const rel of scripts) {
    const abs = path.join(nextDir, rel);
    if (fs.existsSync(abs)) {
      const bytes = zlib.gzipSync(fs.readFileSync(abs)).length;
      totalGzipBytes += bytes;
      chunkSizes.push({ rel, kb: Number((bytes / 1024).toFixed(1)) });
    }
  }

  const gzipKb = Number((totalGzipBytes / 1024).toFixed(1));
  const ok = scripts.size > 0 && gzipKb <= spec.max;
  console.log(
    `${ok ? "PASS" : "FAIL"} ${route}: ${gzipKb} KB gzip in ${scripts.size} scripts (budget <= ${spec.max} KB)`
  );
  if (!ok) {
    failed = true;
    for (const chunk of chunkSizes.sort((a, b) => b.kb - a.kb)) {
      console.log(`  CHUNK ${route}: ${chunk.kb} KB gzip — ${chunk.rel}`);
    }
  }
}

if (failed) {
  process.exit(1);
}
