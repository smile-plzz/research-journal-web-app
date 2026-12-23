# Research and Projects: clearer navigation, real visuals, automatic categories

**Status:** proposed on 2026-12-23, not started. The questions at the end are still open.

Goal: a visitor finds the right paper or app in two clicks, and new repos file themselves correctly.

## What I found (repo at `ca9d56f`, viewed as a local copy)
- 49 of 84 projects sit in "Web apps". Categories are guessed from the repo name only.
- A new `-paper` repo missing from the config is silently filed under "AI & HCI".
- 0 of 84 projects have a cover image, so every card shows a large grey tile with initials.
- Cards say "Open app" or "Download" but only open the detail page.
- 54 projects need copy review; some have a tagline of "1." or none. 18 of 19 papers have no keywords.

## PR 1: Automatic categories (first, because the pages depend on it)
- Add a **topic** to each project: Movies & TV, Travel & Maps, Health, AI, Files & Media, Work Tools, Learning & Science, Games. Platform stays a separate filter.
- Pick it in this order: your manual override, GitHub topics on the repo, then whole-word rules over name, description and README.
- Do the same for paper areas. An unclear result becomes "Unsorted", never a wrong guess.
- The existing daily Action applies this and keeps one "Needs sorting" issue listing unclear repos with a suggestion. You fix one by adding a GitHub topic such as `topic-travel`; the next sync picks it up.

## PR 2: Covers and link health
- Add a weekly Action that screenshots the 62 live apps, saves small WebP covers, and uses README images for desktop and Android apps.
- It also checks the links. An app that fails two runs in a row loses its "Works in browser" label and joins the issue.

## PR 3: Projects page
- Show featured projects, then a section per topic with "See all". Topic chips show counts; platform and sort share one row.
- Make the Back button restore filters, stop rewriting the URL on every keystroke, and keep old filter links working.
- Cards: honest button labels, two-line taglines, no cut-off details, compact layout on phones. Detail page: name and button above the image.

## PR 4: Home and Research
- Home order: short intro, Research and Projects doors, fixed featured picks, themes, recent work. Hide "What I'm working on" once it is 45 days old.
- Build the themes from the four collections already written in `collections.ts` but shown nowhere; they link papers with related apps.
- Research: area chips with counts, clean titles (one is still `listener-taste-growth-profile`), and a real TCRA abstract from your thesis.

## Checks and limits
- Every PR: tests for the new rules, existing CI and bundle budget, plus phone and desktop screenshots in light and dark. Add the mobile smoke test to CI, where it does not run today.
- Merge each PR before starting the next. Keep the colours, fonts, URLs and three-item menu. No database or paid AI calls.

## Your call
1. May I add GitHub topics to your public repos to seed the categories? I recommend yes, after you approve the list. Otherwise they go in a config file.
2. Replace the hourly "Start here" rotation with fixed picks? I recommend yes, so returning visitors see the same page.
3. Are the eight topic names right?
