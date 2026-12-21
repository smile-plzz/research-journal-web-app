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
const BUDGETS_KB = {
  "/": { html: "index.html", max: 130 },
  "/research": { html: "research.html", max: 135 },
  "/projects": { html: "projects.html", max: 145 },
  "/works/[slug]": { dir: "works", max: 135 },
  "/projects/[slug]": { dir: "projects", max: 135 },
  // /about ships the same chunks as / (framework + next/image), so it gets
  // the same budget. 120 KB left only 0.5 KB of headroom (Dec 2026).
  "/about": { html: "about.html", max: 130 },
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
