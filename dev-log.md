# Development Log & Execution Record

## 2026-11-09
### Session 01: Project Initialization & Architectural Formulation
- **Timestamp:** 2026-11-09T15:42:00+06:00
- **Action:** Initialized project repository at `C:\Users\ismai\.gemini\antigravity\scratch\research-journal`.
- **Milestones:**
  - Audited local research repositories in `paper_repos` and remote repositories under GitHub profile `smile-plzz`.
  - Identified 15 core `-paper` repositories spanning 5 academic domains and 5 recurring repository archetypes.
  - Formulated consolidated project specification merging Work/Repository separation, metadata provenance tracking, dual content-metadata layer, and daily GitHub Actions sync.
  - Created initial governance documentation: `README.md`, `context.md`, `dev-log.md`, and `CHANGELOG.md`.

### Session 02: Full System Implementation & Production Build Verification
- **Timestamp:** 2026-11-09T15:53:00+06:00
- **Action:** Implemented complete Next.js publication archive, ingestion engine, parsers, and UI components.
- **Milestones Completed:**
  1. Configured Next.js App Router, TypeScript strict mode, and Tailwind CSS design system with custom warm academic color palette (`cream`, `charcoal`, `academic`, `sage`, `navy`).
  2. Built the GitHub and local ingestion engine (`scripts/sync-github.ts` and `src/lib/ingestion/sync.ts`) supporting all 15 candidate repositories.
  3. Implemented Work-to-Repository decoupling: grouped the 4 TCRA Master's Thesis repositories under unified canonical Work entity (`tcra-intelligence-automation-boundary`) with edition labels and revision history.
  4. Implemented 5 architecture classifiers (`numbered-stage-monograph`, `modular-latex-thesis`, `geospatial-empirical-data-science`, `computational-cultural-ecosystem`, `open-science-investigative-corpus`).
  5. Implemented metadata provenance tracking with auditable verification flags.
  6. Implemented separate content storage: fast `catalog.json` metadata index (~30 KB) and isolated cached manuscripts in `src/content/generated/works/[slug].md`.
  7. Built editorial homepage `/` with live client search, domain filters, status filters, and publication cards.
  8. Built scholarly publication detail page `/works/[slug]` with sticky Table of Contents, responsive manuscript reader, citation export (BibTeX & APA), artifact downloads, and JSON-LD `ScholarlyArticle` metadata.
  9. Built research taxonomies `/research-areas` & `/research-areas/[slug]`, researcher biography `/about`, and publishing workflow documentation `/methodology`.
  10. Added dark/light theme switching with `next-themes`.
  11. Configured automated daily synchronization via `.github/workflows/sync-github.yml` with conditional commits.
  12. Built automated test suite using Vitest (14/14 tests passing).
  13. Verified Next.js production build (`npm run build`), successfully pre-rendering all 26 static routes.

## 2026-11-10
### Session 03: Complete Production Shipping & Deployment Readiness
- **Timestamp:** 2026-11-10T01:06:00+06:00
- **Action:** Executed production shipping plan approved by user.
- **Milestones Completed:**
  1. Installed `katex` package and imported `katex/dist/katex.min.css` in `src/app/globals.css` for self-contained, high-performance mathematical typesetting without external CDN requests.
  2. Enhanced `src/lib/github/client.ts` with `fetchRepoTree` (recursive Git tree inspection) and branch fallback handling (`main`/`master`).
  3. Upgraded `src/lib/ingestion/sync.ts` with dual-engine discovery: uses high-speed local disk scanning when `paper_repos` is present, and gracefully switches to GitHub REST API + raw content fetching in cloud CI runners (GitHub Actions).
  4. Configured `vercel.json` with production security headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `X-XSS-Protection`, `Referrer-Policy`) and immutable asset caching for `_next/static`.
  5. Updated `README.md` with explicit remote setup commands (`git remote add origin https://github.com/smile-plzz/research-journal.git`) and Vercel deployment options.
  6. Ran automated Vitest test suite (14/14 tests passing).

### Session 04: Advanced Scholarly Refinements & Syndication
- **Timestamp:** 2026-11-10T01:21:00+06:00
- **Action:** Implemented Google Scholar indexing metadata, inline Artifact Viewer Modal, Reading Progress Toolbar, multi-format Citation generator, and Academic RSS 2.0 Feed.
- **Milestones Completed:**
  1. Added Google Scholar / Highwire Press citation meta tags (`citation_title`, `citation_author`, `citation_publication_date`, `citation_pdf_url`, `citation_technical_report_institution`) to all publication detail routes.
  2. Built `ArtifactViewerModal.tsx` for inline interactive viewing of PDFs and HTML maps/dashboards (such as Kishoreganj spatial access gap analysis).
  3. Built `ReadingToolbar.tsx` with dynamic scroll-reading percentage, font size toggle (Standard/Large), typeface switcher (Serif/Sans), and instant URL share.
  4. Enhanced `CitationBox.tsx` to support 4 academic citation formats (BibTeX, APA 7th, IEEE, Chicago Author-Date) plus direct `.bib` file download.
  5. Built automated XML syndication feed at `/feed.xml` for research aggregators, Zotero, and Mendeley.
  6. Expanded test suite with `tests/features/enhanced-features.test.ts` (17/17 tests passing).

### Session 05: Build Verification & Remote Repository Push
- **Timestamp:** 2026-11-10T14:16:00+06:00
- **Action:** Verified production test suite (17/17 passing) and Next.js full static production build (27/27 routes successfully pre-rendered). Pushed all commits and documentation to remote origin (`smile-plzz/research-journal`).
- **Milestones Completed:**
  1. Ran Vitest test suite (`npm test`) verifying all 17 automated tests pass across classification, parsers, ingestion catalog, and scholarly syndication features.
  2. Executed full static production build (`npm run build`), compiling all 27 static and SSG routes including `/feed.xml`, `/sitemap.xml`, `/robots.txt`, domain taxonomies, and publication manuscripts.
  3. Finalized documentation and pushed repository changes to GitHub `origin/main`.

### Session 06: Production Deployment to Vercel
- **Timestamp:** 2026-11-10T21:44:00+06:00
- **Action:** Connected repository to Vercel and executed production deployment using the Vercel CLI.
- **Milestones Completed:**
  1. Authenticated and linked repository `smile-plzz/research-journal` to Vercel project `research-journal` under scope `smile-plzzs-projects`.
  2. Executed `npx vercel --prod --yes` triggering remote cloud build on Vercel build infrastructure.
  3. All 27 static routes, Edge functions, and Next.js assets compiled cleanly into production output.
  4. Verified deployment readiness (`status: Ready`) and live production aliases:
     - Primary: `https://research-journal-kappa.vercel.app`
     - Project alias: `https://research-journal-smile-plzzs-projects.vercel.app`
  5. Updated `.gitignore` to exclude `.vercel` local deployment state and updated documentation.

## 2026-11-12
### Session 07: Showcase Architecture, Ingestion Pipeline & Two-Wing UI (Phases 1-4)
- **Timestamp:** 2026-11-12T02:02:00+06:00
- **Action:** Audited existing repository, designed Showcase schema and editorial config, implemented Showcase GitHub discovery and release parsing, and built the two-wing UI.
- **Milestones Completed:**
  1. Audited `README.md`, `context.md`, `dev-log.md`, `src/lib/*`, `src/config/*`, and baseline test/build pipeline (17/17 tests and 27/27 static routes verified).
  2. Audited all 119 public GitHub repositories under `smile-plzz` (115 non-fork repos, including 8 repos with GitHub Release assets and 74 live web apps).
  3. Added Showcase Zod schema (`src/lib/showcase/schema.ts`), editorial config (`src/config/showcase.ts`), wing routing (`src/lib/showcase/routing.ts`), release asset parser (`src/lib/showcase/releases.ts`), normalizer (`src/lib/showcase/normalize.ts`), editorial merge (`src/lib/showcase/merge.ts`), discovery engine (`src/lib/showcase/discover.ts`), validator (`src/lib/showcase/validate.ts`), and query helpers (`src/lib/showcase/queries.ts`).
  4. Extended `src/lib/github/client.ts` with paginated owner repo discovery, release fetching, and rate-limit awareness; updated `scripts/sync-github.ts` with `--target research|showcase|all`; added build-time validator `scripts/validate-showcase.ts`; updated `.github/workflows/sync-github.yml`.
  5. Built Showcase UI components (`ProjectCard`, `ShowcaseBrowser`, `DownloadPanel`, `DownloadSafetyNote`, `CategoryVisuals`), routes (`/showcase`, `/showcase/[slug]`, `/showcase/categories/[category]`), top-level `Research | Showcase | About` navigation switch, two-wing homepage, `sitemap.ts` coverage, and bidirectional cross-links on `/works/[slug]`.
  6. Generated `src/data/generated/showcase.json` (97 projects, 12 starter curated drafts marked `needsReview: true`, 6 featured) and cached READMEs under `src/content/generated/showcase/`.
  7. Added Vitest coverage in `tests/showcase/showcase.test.ts` (28/28 total tests passing) while keeping `catalog.json` and the Research wing untouched.

### Session 08: Content Curation, Rebrand, Polish & Production Ship (Phases 5-7)
- **Timestamp:** 2026-11-12T02:26:00+06:00
- **Action:** Rebranded site to **Research and Projects**, expanded curated Showcase entries, filtered superseded/meta/broken repositories, added email buy/contribute CTAs, completed accessibility/SEO polish, updated docs, and verified full sync, tests, and production build.
- **Milestones Completed:**
  1. Rebranded `siteConfig`, `Navbar`, `Footer`, and `AboutPage` to **Research and Projects** with public contact email `ismailhossain013@gmail.com`.
  2. Expanded `src/config/showcase.ts` to 30 curated projects (6 featured) derived from verified READMEs (flagged `needsReview: true`), excluded 21 superseded/meta/broken-link/abandoned repos, enabled dual-wing routing on `bangladesh-music-evolution-paper`, and cross-linked TCRA tools to the TCRA thesis.
  3. Hardened `src/lib/showcase/normalize.ts` (filtering AI Studio template boilerplate) and `src/lib/showcase/discover.ts` (rate-limit download preservation + stale README pruning).
  4. Added direct email CTA ("Want to buy a build, collaborate, or contribute?") on `/showcase/[slug]` and `/about`, skip-to-content accessibility link in `layout.tsx`, and OG/Twitter metadata across showcase routes.
  5. Updated `README.md`, `context.md`, `CHANGELOG.md`, and `dev-log.md` with zero em-dashes in new copy and documentation.

### Session 09: GitHub Content Refinement, Customizable Document Reader, Tooltips & Guided Navigation
- **Timestamp:** 2026-11-12T03:10:00+06:00
- **Action:** Upgraded ingested GitHub Markdown/LaTeX rendering, added customizable document reading and interactive sortable tables, and added guided navigation and accessible tooltips across both wings.
- **Milestones Completed:**
  1. Implemented `src/lib/markdown/refine.ts`, `src/lib/markdown/table-utils.ts`, and `src/lib/markdown/reader-prefs.ts` to clean LaTeX `.tex` manuscripts, strip AI Studio banner HTML, convert `<p align="center"><img><sub>` captions, resolve relative repository assets/links, and power heading extraction and numeric/unit-aware table sorting.
  2. Built `SortableMarkdownTable.tsx`, `CodeBlock.tsx`, `DocumentReader.tsx`, and updated `MarkdownRenderer.tsx`, `TableOfContents.tsx`, and `globals.css` with persisted typography/layout controls, `Reader`/`Outline`/`Raw` views, focus mode, in-document find, mobile-collapsible searchable TOC, and CSV/Markdown table exports.
  3. Added `Tooltip.tsx` (`Tooltip` + `InfoHint`), `Breadcrumbs.tsx`, `BackToTopButton.tsx`, `GuidedSubnav.tsx`, and global `Ctrl+K` `QuickJumpModal.tsx`, integrating them across `Navbar.tsx`, `ThemeToggle.tsx`, `layout.tsx`, `page.tsx`, `works/[slug]/page.tsx`, `showcase/page.tsx`, `showcase/[slug]/page.tsx`, `showcase/categories/[category]/page.tsx`, `research-areas/page.tsx`, `research-areas/[slug]/page.tsx`, `methodology/page.tsx`, `about/page.tsx`, and all publication/showcase cards and filter components.
  4. Added `tests/markdown/refine.test.ts`, scanned source code and docs for zero em-dashes, verified `npx tsc --noEmit`, `npm test` (6 files / 36 tests passing), and `npm run build` (117 static/SSG routes built cleanly).



## 2026-12-01
### Session 10: Production Unblock, Design System Tightening, Product Redesign & Personalization
- **Timestamp:** 2026-12-01T15:45:00+06:00
- **Action:** Resolved all 7 handoff issues, shipped design releases (a)-(c), added owner personalization and CV timeline, reviewed curated Showcase entries against READMEs, enforced CSP, and completed the post-redesign mobile/Lighthouse audit.
- **Milestones Completed:**
  1. **Deployment, CI & Build Stability (Issues 1-4, 6 & Improvements):**
     - Repaired invalid JSON in `vercel.json`, added `vercel.json` JSON validation to `.github/workflows/ci.yml`, added `npm run build` + `npm run check:bundle` + timestamp-diff skipping (`scripts/check-sync-diff.mjs`, `.sync-meta.json`) to `.github/workflows/sync-github.yml`.
     - Migrated `npm run lint` from deprecated `next lint` to ESLint 9 CLI (`eslint.config.mjs`).
     - Added `sanitizeOgText` (`src/lib/og-text.ts`) so OG images never trigger external `cdn.jsdelivr.net` glyph fetches offline.
     - Wired `siteConfig.url` to `NEXT_PUBLIC_SITE_URL` with fallback `https://research-journal-kappa.vercel.app`, removed placeholder URL from `.env.example`, and removed unused `ogImage`.
  2. **Design Release (a) — Tokens, Typography & Shared Components:**
     - Added `--success` and `--warning` tokens (light/dark), removed all 28 raw Tailwind palette classes from `domains.ts` and `schema.ts`, loaded `JetBrains_Mono` via `next/font/google`, and replaced all 77 `text-xs` occurrences with 13 px meta sizing (`text-[13px]`).
     - Standardized `Button` (`primary`, `secondary`, `ghost`), `Chip` (max 3 per card), `ListRow`, `EmptyState`, `ProjectCoverTile`, and reusable `GetInTouch`.
  3. **Design Release (b) & (c) — Navigation, Home, Research, Work, Projects & Search:**
     - Unified desktop/mobile `Navbar` (`Research`, `Projects`, `About`, nothing highlighted on Home).
     - Redesigned Home (`/`) with local `portrait.webp` (96 px), research statement, `src/content/now.md`, hourly-rotated **Start here** (`revalidate = 3600`, featured weighted 2x, zero consecutive repeats via `src/lib/start-here.ts`), two door cards, and **Recently worked on** feed.
     - Built `/research` with URL-synced area/type/sort filters and streamlined `/works/[slug]` (above-the-fold abstract within 600 px at 390 px, `Read` + 1-click `Cite`, collapsed `Edition` menu, single `Reader` popover with font/size/theme, optional English/Bangla abstract toggle, supervisor credits).
     - Built `/projects` and `/projects/[slug]` with intent-based filtering ("What do you want to do?"), 4 consolidated category labels, OS-aware primary CTA, collapsed safety/developer sections, `GetInTouch` with prefilled subject, and permanent HTTP 308 redirects in `next.config.ts` from `/showcase/*`, `/research-areas/*`, `/collections`, and `/methodology` (keeping `/showcase/feed.xml` active).
     - Grouped `SearchOverlay` results under Research and Projects (5 per group + "See all"), browser-only recent searches, and `/` + `Ctrl+K` hints.
  4. **Personalization & Showcase Editorial Review (Issue 5):**
     - Added `public/images/portrait.webp`, monogram `IH` icons, `src/config/profile.ts` (CV timeline, certifications, research credits with `owner-cv` provenance), and updated `/about`.
     - Verified 29 curated entries in `src/config/showcase.ts` against cached READMEs, added grounded `whyBuilt` lines, cross-linked `med-tech` to Research, set `needsReview: false` on verified entries, and updated `showcase.json` (`validate:showcase --strict`: 83 projects, 0 warnings).
  5. **Security & Audit Verification (Issues 3 & 7):**
     - Enforced `Content-Security-Policy` with `frame-ancestors 'self' https://smile-plzz.github.io` and dropped `X-Frame-Options` in `vercel.json`.
     - Verified `npx tsc --noEmit`, `npm run lint`, `npm test` (48/48 passing), `npm run build` (214 static routes), `npm run check:bundle`, `scripts/smoke-mobile.mjs`, and mobile Lighthouse (100 Accessibility / 100 Best Practices / 100 SEO, 0 px overflow across 360/390/768/1280 px), recording results in `docs/audit/REPORT.md`.

## 2026-12-15
### Session: December papers, About from the portfolio, dependency fixes, research UX
- Renamed `behind-the-high`, `bangladesh-mountain-geopolitics` and `politics-of-remembering-1971` to `-paper` and registered them; added README abstracts to the 1971 and mountain repos. A sync run right after pushing a README can still read the old file from raw.githubusercontent.com's cache for a few minutes.
- About bio now comes from `smile-plzz/Ismail_Hossain/index.html` (first `.block` in `<main>`, or `id="bio"` if added). `portfolio-cms-ismail-web-app` is outdated and archived; do not use it.
- Branch `chore/next-16` builds and passes lint/tests on Next 16.5.1 but the client runtime is ~31 KB gzip heavier per page (same with `--webpack`), so main stays on Next 15.5.29 with a postcss override.
- Verified: lint, `tsc --noEmit`, 58/58 tests, `validate:showcase --strict` (83 projects), build, `check:bundle`; dispatched sync and CI on `3c9c82f` both green; live `/about` and `/research` show the changes.
