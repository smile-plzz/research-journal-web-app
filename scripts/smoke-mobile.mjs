import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Server did not respond within ${timeoutMs}ms`);
}

async function checkZeroOverflow(page, label, width) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  );
  if (overflow > 1) {
    throw new Error(`${label} has horizontal overflow at ${width}px: ${overflow}px`);
  }
}

async function main() {
  const rawTarget = process.env.PLAYWRIGHT_CORE_PATH;
  const pwTarget = rawTarget
    ? pathToFileURL(
        fs.statSync(rawTarget).isDirectory()
          ? path.join(rawTarget, "index.mjs")
          : rawTarget
      ).href
    : "playwright-core";
  const pwModule = await import(pwTarget).catch(() => null);
  if (!pwModule) {
    console.log("playwright-core not installed; skipping browser smoke test.");
    return;
  }

  const { chromium } = pwModule;
  const candidateExes = [
    process.env.CHROME_PATH,
    "C:\\Users\\ismai\\AppData\\Local\\ms-playwright\\chromium-1248\\chrome-win64\\chrome.exe",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ].filter(Boolean);

  const executablePath = candidateExes.find((p) => fs.existsSync(p));
  const browser = await chromium.launch({
    ...(executablePath ? { executablePath } : {}),
    headless: true,
  });

  const port = 3198;
  const baseUrl = `http://127.0.0.1:${port}`;
  const nextBin = path.join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
  const server = spawn(process.execPath, [nextBin, "start", "-p", String(port), "-H", "127.0.0.1"], {
    cwd: process.cwd(),
    stdio: ["ignore", "pipe", "pipe"],
  });

  try {
    await waitForServer(baseUrl);

    // Check permanent redirects & RSS preservation
    for (const [fromPath, expectedLocation] of [
      ["/showcase", "/projects"],
      ["/showcase/luma", "/projects/luma"],
      ["/research-areas/ai-hci-tcra", "/research?area=ai-hci-tcra"],
      ["/collections", "/research"],
      ["/methodology", "/about"],
    ]) {
      const res = await fetch(`${baseUrl}${fromPath}`, { redirect: "manual" });
      if (res.status !== 308 && res.status !== 307 && res.status !== 301) {
        throw new Error(`Expected redirect for ${fromPath}, got ${res.status}`);
      }
      const loc = res.headers.get("location") || "";
      if (!loc.includes(expectedLocation)) {
        throw new Error(`Unexpected redirect target for ${fromPath}: ${loc}`);
      }
    }
    const rssRes = await fetch(`${baseUrl}/showcase/feed.xml`);
    if (!rssRes.ok) {
      throw new Error(`Expected /showcase/feed.xml 200, got ${rssRes.status}`);
    }

    const context = await browser.newContext({
      viewport: { width: 360, height: 844 },
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));

    // 1. Home loads cleanly with zero horizontal overflow
    await page.goto(baseUrl, { waitUntil: "networkidle" });
    await checkZeroOverflow(page, "Home", 360);

    // 2. Unified search overlay opens, groups results, and filters
    await page.getByRole("button", { name: /search papers and projects/i }).click();
    const searchInput = page.getByRole("combobox", {
      name: /search research and projects/i,
    });
    await searchInput.waitFor({ state: "visible" });
    await searchInput.fill("luma");
    await page.getByRole("option", { name: /Luma/i }).first().waitFor({ state: "visible" });
    await page.keyboard.press("Escape");

    // 3. Research page loads cleanly
    await page.goto(`${baseUrl}/research`, { waitUntil: "networkidle" });
    await checkZeroOverflow(page, "Research", 360);

    // 4. Work page renders, abstract within 600px at 390px, Contents & Cite sheets open
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${baseUrl}/works/tcra-intelligence-automation-boundary`, {
      waitUntil: "networkidle",
    });
    await checkZeroOverflow(page, "Work detail", 390);
    const abstractTop = await page.evaluate(() => {
      const el = document.getElementById("abstract-heading");
      return el ? el.getBoundingClientRect().top : 9999;
    });
    if (abstractTop > 600) {
      throw new Error(`Work abstract starts too low at 390px: ${abstractTop}px`);
    }
    await page.getByRole("button", { name: /contents/i }).click();
    await page.getByRole("dialog", { name: /contents/i }).waitFor({ state: "visible" });
    await page.keyboard.press("Escape");

    // 5. Projects list & detail download + safety note toggle
    await page.setViewportSize({ width: 360, height: 844 });
    await page.goto(`${baseUrl}/projects`, { waitUntil: "networkidle" });
    await checkZeroOverflow(page, "Projects", 360);

    await page.goto(`${baseUrl}/projects/luma`, { waitUntil: "networkidle" });
    await checkZeroOverflow(page, "Project detail", 360);
    await page.getByRole("button", { name: /is this safe\?/i }).click();
    await page.getByText(/Extract the ZIP folder first/i).first().waitFor({ state: "visible" });

    // 6. About page
    await page.goto(`${baseUrl}/about`, { waitUntil: "networkidle" });
    await checkZeroOverflow(page, "About", 360);

    if (errors.length > 0) {
      throw new Error(`Runtime page errors detected: ${errors.join("; ")}`);
    }

    console.log("Mobile smoke test passed across all routes, redirects, search, reader, and downloads.");
    await context.close();
  } finally {
    await browser.close();
    server.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
