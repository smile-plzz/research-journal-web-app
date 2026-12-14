# Research Context, Goals, Stack & Constraints

## 1. Project Identity & Author
- **Project Title:** Research and Projects (Academic Publication Archive & Software Showcase)
- **Author/Owner:** Md. Ismail Hossain
- **GitHub Account:** `smile-plzz` (https://github.com/smile-plzz)
- **Contact Email:** `ismailhossain013@gmail.com`
- **Deployment Platform:** Vercel
- **Primary Discipline:** Academic Publishing, Scholarly Web Platforms, Local-First Software Showcase, Static-First Data Systems

## 2. Strategic Objectives & Core Vision
Transform GitHub repositories into structured, peer-reviewed/working-paper publication records with an editorial reading experience. Rather than serving as a code portfolio or typical blog, this platform provides an intellectual archive for:
1. **Master's Theses & Formal Frameworks** (Jahangirnagar University PMIT TCRA Research)
2. **Critical Game Studies & Ludology Monographs** (60k–90k word studies with structured matrices)
3. **Public Health, GIS & Biomedical Engineering** (Health Access Gap spatial modeling, MRI Brain Tumor classification)
4. **Political Science & Digital Forensics** (Social Media mobilization and cancellation empirical analysis)
5. **Computational Musicology & Cultural Studies** (Evolution of contemporary Bangladeshi music)

## 3. Key Architectural Decisions & Constraints
- **Work vs. Repository Separation:** A single academic publication ("Work") can encompass multiple repository editions, revisions, or supporting toolkits. The TCRA thesis series maps 4 distinct repositories (`tcra-thesis-draft-01-paper`, `JU-PMIT-TCRA-Research-SubmissionCopy-paper`, `JU-PMIT-TCRA-Research-Tightened-paper`, `JU-PMIT-TCRA-Research-humanize-paper`) into a single canonical Work entity with distinct edition tags.
- **Content vs. Metadata Decoupling:** `catalog.json` stores lightweight metadata, abstracts, and artifact references to guarantee instant initial page loads and fast client search. Complete long-form manuscripts are stored in `src/content/generated/works/[slug].md` and loaded on demand.
- **Auditable Metadata Provenance:** Every extracted field (title, abstract, authors, publication date) retains its extraction source (`.publication.json`, `CITATION.cff`, `.zenodo.json`, `README.md`, or configured default) and verification flag. No academic peer-review status, DOI, or co-authorship is ever fabricated.
- **Workflow Document Privacy:** Internal development logs (`dev-log.md`) and raw investigative records are recognized during ingestion for metadata extraction but are never directly exposed to the public reading interface.
- **Two-Wing Architecture (Research + Projects):** Research (`catalog.json`, `/research`, `/works/*`) remains strictly scholarly with Work vs. Repository decoupling, while Projects (`showcase.json`, `/projects/*`, with permanent redirects from `/showcase/*`) presents software repositories as accessible products with plain-language descriptions, live web links, and direct GitHub Release downloads without forcing software into academic archetypes.
- **Showcase Editorial Precedence & Zero Fabrication:** `src/config/showcase.ts` provides hand-written product copy (`whyBuilt`, taglines, features) that overrides auto-derived GitHub/README metadata while recording field-level provenance (`manual-override`, `release`, `readme`, `github-api`) and `needsReview` flags.
- **Single Biography Source:** The `/about` bio, headline and availability line are generated from the portfolio repo `smile-plzz/Ismail_Hossain` (`src/data/generated/profile.json`, written by `sync:github`). Edit the portfolio, not this site. `portfolio-cms-ismail-web-app` is retired and must not be used as a source.
- **Zero Runtime Database Dependency:** Pure static-first architecture generated through GitHub Actions (daily cron skipping timestamp-only diffs, or workflow dispatch) and served on Vercel with zero live API calls required during browser page views.
- **Design Language:** Quiet, warm, editorial layout (`#FAF9F7` / `#1A1918`, single terracotta accent `#9A3F2E` / `#E07D62`, `--success`, `--warning`, `Source Serif 4` + `Inter` + `JetBrains Mono` via `next/font`, 13 px minimum meta text, mobile-first bottom sheets, dark/light theme support).

## 4. Technology Stack
- **Framework:** Next.js 15+ (App Router) with TypeScript (Strict Mode)
- **Styling:** Tailwind CSS with typography and theme customization
- **Theming:** `next-themes` (Light, Dark, System)
- **Data Validation:** Zod
- **Markdown & Math Rendering:** `react-markdown`, `remark-gfm`, `remark-math`, `rehype-katex`, `rehype-sanitize`
- **Automation:** GitHub Actions workflow with conditional commits
- **Testing:** Vitest for schema validation, parsers, and classification heuristics

