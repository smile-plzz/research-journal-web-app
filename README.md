# Research and Projects: Academic Archive & Software Showcase

**Owner:** Md. Ismail Hossain  
**GitHub Profile:** [https://github.com/smile-plzz](https://github.com/smile-plzz)  
**Deployment Target:** Vercel  
**Architecture:** Next.js App Router (Static-first) + TypeScript + Tailwind CSS + GitHub Ingestion Engine + Research & Showcase Catalogs

---

## Overview

A two-wing static-first platform by Md. Ismail Hossain combining an academic publication archive (**Research**) with a plain-language **Software Projects** showcase (**Projects**).

- **Home (`/`)**: Editorial intro with portrait, research statement, "What I'm working on" note (`src/content/now.md`), hourly-rotated **Start here** picks (1 work + 2 curated projects via ISR `revalidate = 3600`), two door cards, and **Recently worked on** feed.
- **Research Wing (`/research`, `/works/[slug]`):** Discovers, ingests, and normalizes academic repositories into structured scholarly publication records with URL-synced area/type/sort filters, provenance tracking, one-click citation copy + BibTeX/APA/IEEE/Chicago sheet, unified Reader popover (font, size, theme), optional English/Bangla abstract toggle, static Open Graph images, and RSS syndication (`/feed.xml`, `/feed-all.xml`).
- **Projects Wing (`/projects`, `/projects/[slug]`):** Presents software projects as accessible products with intent-based filtering ("What do you want to do?"), four plain category groups, generated initials+icon cover tiles, OS-aware GitHub Release downloads, collapsed `"Is this safe?"` guidance, `"Why I built this"` notes, collapsed developer documentation, and RSS (`/projects/feed.xml`, `/showcase/feed.xml`).
- **Permanent Redirects:** Legacy `/showcase/*`, `/research-areas/*`, `/collections`, and `/methodology` routes redirect permanently (HTTP 308) into the 5 core page types + `/about`.
- **Unified Lazy Search (`/search-index.json`):** Command-style search overlay (`/` or `Cmd/Ctrl+K`, plus header search icon) grouping up to 5 results per wing with recent browser searches and full keyboard navigation.

### Core Capabilities

- **Two-Wing Routing & Cross-Linking**: Routes `-paper` and academic repositories to Research and software repositories to Showcase, with explicit dual-wing overrides and bidirectional cross-links where relevant.
- **Automated Repository Discovery & Ingestion**: Discovers candidate `-paper` and research repositories via GitHub API and local repository inspection with inclusion/exclusion filters, plus public Showcase discovery with direct GitHub Release asset extraction.
- **Work vs. Repository Decoupling (Research)**: Distinguishes canonical academic Works from raw GitHub repositories, grouping multi-stage revisions (e.g., TCRA Thesis drafts, submission copies, tightened editions, and humanized revisions) into cohesive editions of a single publication.
- **Editorial Override Layer (Showcase)**: Merges auto-discovered GitHub/README metadata and release assets with hand-curated plain-language product copy (`src/config/showcase.ts`), tracking field provenance and `needsReview` flags without fabricating missing fields.
- **5 Academic Archetypes Supported**:
  1. `numbered-stage-monograph` (Long-form game studies monographs, e.g., Bad Company 2, Metro Last Light, Spec Ops: The Line, The Last of Us Part II)
  2. `modular-latex-thesis` (Jahangirnagar University PMIT TCRA Master's Thesis chapters & defense presentations)
  3. `geospatial-empirical-data-science` (Bangladesh Health Access Gap spatial pipelines, GIS maps, tests)
  4. `computational-cultural-ecosystem` (Contemporary Bangladeshi Music Evolution networks, schemas, and dashboards)
  5. `open-science-investigative-corpus` (Social media cancellation empirical studies, claims ledgers, ITS regressions, and Zenodo preprints)
- **Separate Content & Metadata Layers**: Fast lightweight `catalog.json` and `showcase.json` indexes for client-side search; isolated markdown files (`works/[slug].md`, `showcase/[slug].md`) loaded only on detail routes.
- **Metadata Provenance Tracking**: Tracks exact extraction sources (`CITATION.cff`, `.zenodo.json`, `.publication.json`, `README.md`, GitHub API, release assets, or manual overrides) with verification flags to prevent metadata fabrication.
- **Scheduled & Manual Synchronization**: Daily GitHub Actions synchronization (`npm run sync:github`, supporting `--target research|showcase|all`) with zero runtime database dependencies.

---

## Getting Started

### Prerequisites
- Node.js >= 18.18 (Node 20+ or 22+ recommended)
- npm >= 9.0

### Installation
```bash
npm install
```

### Ingestion & Catalog Build
To run the ingestion pipeline and generate `catalog.json`, `showcase.json`, and cached markdown files:
```bash
npm run sync:github
# Optional targets:
npm run sync:github -- --target research
npm run sync:github -- --target showcase --strict
npm run sync:github -- --target profile   # About bio from smile-plzz/Ismail_Hossain
npm run sync:github -- --remote           # ignore local paper_repos folders, like CI
```

### Showcase Validation
```bash
npm run validate:showcase -- --strict
```

### Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build, Lint & Test
```bash
npm run lint
npm run test
npm run build
npm run check:bundle
npm start
```

---

## Production Deployment & Shipping

### 1. GitHub Remote Setup
To connect this repository to your GitHub account:
```bash
git remote add origin https://github.com/smile-plzz/research-journal.git
git branch -M main
git push -u origin main
```

### 2. Vercel Deployment
The platform is fully configured and live on Vercel:
- **Live Production URL:** [https://research-journal-kappa.vercel.app](https://research-journal-kappa.vercel.app)
- **Project Alias:** [https://research-journal-smile-plzzs-projects.vercel.app](https://research-journal-smile-plzzs-projects.vercel.app)

Deploying or promoting future updates is zero-configuration:
- **Automatic GitHub Integration (Active):**
  Every push to the `main` branch automatically triggers a production build and deployment on Vercel.
- **Manual CLI Deployments:**
  ```bash
  # Preview deployment:
  npx vercel
  # Production promotion:
  npx vercel --prod
  ```

### 3. Automated Daily Sync Pipeline
- `.github/workflows/sync-github.yml` fires daily at `00:00 UTC` and supports manual triggers via `workflow_dispatch`.
- It executes `npm run sync:github` in cloud mode, fetching candidate repositories via GitHub API, regenerating the catalog, running tests, and pushing changes back to the repository.
- A failed run opens (or comments on) a `sync-failure` issue, which sends a GitHub notification; the next successful run closes it.
- Vercel automatically deploys the updated catalog on commit.


---

## Repository Structure

```
research-journal/
├── .github/
│   └── workflows/
│       ├── ci.yml               # PR & push CI (type-check, lint, tests, build, bundle budget)
│       └── sync-github.yml      # Scheduled daily GitHub Actions sync
├── public/                      # PWA icons & minimal visited-works service worker
├── src/
│   ├── app/                     # Next.js App Router pages (static/SSG)
│   │   ├── layout.tsx           # Root layout with Inter + Source Serif 4 fonts & theme provider
│   │   ├── page.tsx             # Quiet editorial homepage with Recently Updated feed
│   │   ├── collections/         # Curated cross-wing collections
│   │   ├── showcase/            # Software showcase gallery, categories, RSS & project pages
│   │   ├── works/[slug]/        # Reading-first publication view & static OG images
│   │   ├── research-areas/      # Academic domain taxonomies
│   │   ├── about/               # Bio, research/software focus & contact
│   │   ├── methodology/         # GitHub-as-source-of-truth workflow documentation
│   │   ├── search-index.json/   # Static lightweight search index
│   │   ├── feed.xml/            # Research RSS feed
│   │   ├── feed-all.xml/        # Combined Research & Showcase RSS feed
│   │   ├── manifest.ts          # Web app manifest
│   │   ├── sitemap.ts           # Dynamic SEO sitemap
│   │   └── robots.ts            # Robots configuration
│   ├── components/              # Modular UI components
│   │   ├── layout/              # Navbar (with mobile bottom-sheet), Footer, ThemeToggle
│   │   ├── ui/                  # Button, Chip, BottomSheet, Breadcrumbs, ShareButton
│   │   ├── publication/         # PublicationCard, WorkReaderShell, CitationBox, ArtifactList
│   │   ├── showcase/            # ProjectCard, ShowcaseBrowser, DownloadPanel, DownloadSafetyNote
│   │   ├── markdown/            # ServerMarkdown, CodeBlock, SortableMarkdownTable, KatexCssLoader
│   │   ├── search/              # SearchOverlay & JournalSearch
│   │   └── artifacts/           # Lazy-loaded desktop PDF/dashboard modal viewer
│   ├── content/
│   │   └── generated/
│   │       ├── works/           # Cached full manuscripts (slug.md)
│   │       └── showcase/        # Cached showcase project READMEs (slug.md)
│   ├── data/
│   │   └── generated/           # Normalized catalog.json and showcase.json
│   ├── lib/
│   │   ├── catalog/             # Research schema, citations & queries
│   │   ├── showcase/            # Showcase schema, discovery, releases, merge, validate, queries
│   │   ├── search/              # Fuzzy matching & ranking helpers
│   │   ├── classification/      # Archetype detection heuristics
│   │   ├── github/              # Shared API client, releases, tree inspection, rate-limit handler
│   │   ├── ingestion/           # Research normalizer, validator, edition grouping
│   │   └── parsers/             # Manifest, CFF, Zenodo, and README parsers
│   └── config/
│       ├── site.ts              # Site identity, contact & navigation
│       ├── authors.ts           # Authorship fallback rules
│       ├── collections.ts       # Hand-curated cross-wing collections
│       ├── domains.ts           # 5 academic domain taxonomies
│       ├── repositories.ts      # Research repository lists & overrides
│       └── showcase.ts          # Showcase exclusions, wing overrides & editorial copy
├── scripts/
│   ├── sync-github.ts           # Unified Ingestion CLI (--target research|showcase|all)
│   ├── validate-showcase.ts     # Build-time showcase catalog validator
│   ├── check-bundle-budget.mjs  # Gzipped JS bundle budget checker
│   └── smoke-mobile.mjs         # Mobile Playwright smoke test
└── tests/                       # Vitest unit tests (classification, parsers, catalog, showcase, UI utils)
```

---

## License
MIT © Md. Ismail Hossain

