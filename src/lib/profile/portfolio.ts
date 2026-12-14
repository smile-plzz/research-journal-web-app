import { z } from "zod";

/**
 * The portfolio (github.com/smile-plzz/Ismail_Hossain, a single index.html
 * served on GitHub Pages) is the single source for the biography on /about.
 * The sync reads it from GitHub and writes src/data/generated/profile.json,
 * so the page never fetches at runtime and the CSP stays unchanged.
 */
export const PORTFOLIO_REPO = "Ismail_Hossain";
export const PORTFOLIO_FILE = "index.html";

export const PortfolioProfileSchema = z.object({
  headline: z.string().min(1).nullable(),
  status: z.string().min(1).nullable(),
  bio: z.array(z.string().min(20)).min(1),
  resumeUrl: z.string().url().nullable(),
});

export const ProfileFileSchema = z.object({
  source: z.literal(`smile-plzz/${PORTFOLIO_REPO}/${PORTFOLIO_FILE}`),
  sourceCommit: z.string().nullable(),
  profile: PortfolioProfileSchema,
});

export type PortfolioProfile = z.infer<typeof PortfolioProfileSchema>;
export type ProfileFile = z.infer<typeof ProfileFileSchema>;

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  ndash: "–",
  mdash: "—",
  rsquo: "’",
  lsquo: "‘",
  rdquo: "”",
  ldquo: "“",
  hellip: "…",
};

/** Strips tags and decodes the entities the portfolio uses. */
export function htmlToText(fragment: string): string {
  return fragment
    .replace(/<[^>]+>/g, "")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, name) => ENTITIES[name.toLowerCase()] ?? m)
    .replace(/\s+/g, " ")
    .trim();
}

function firstMatch(html: string, re: RegExp): string | null {
  const m = html.match(re);
  return m ? htmlToText(m[1]) || null : null;
}

/**
 * Finds the bio block: the element with id="bio" if the portfolio adds one,
 * otherwise the first `.block` div inside <main> (the intro paragraphs).
 */
function findBioBlock(html: string): string | null {
  const byId = html.match(/<div[^>]*\bid="bio"[^>]*>([\s\S]*?)<\/div>/i);
  if (byId) return byId[1];
  const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1];
  if (!main) return null;
  const block = main.match(/<div[^>]*class="[^"]*\bblock\b[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
  return block ? block[1] : null;
}

export function parsePortfolioHtml(html: string): PortfolioProfile {
  const block = findBioBlock(html);
  const bio = block
    ? Array.from(block.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi))
        .map((m) => htmlToText(m[1]))
        .filter(Boolean)
    : [];

  const resumeHref = html.match(/<a[^>]*href="([^"]+)"[^>]*>\s*R[ée]sum[ée]/i)?.[1] ?? null;
  const resumeUrl =
    resumeHref && /^https?:\/\//.test(resumeHref)
      ? resumeHref
      : resumeHref
        ? new URL(resumeHref, "https://smile-plzz.github.io/Ismail_Hossain/").toString()
        : null;

  return PortfolioProfileSchema.parse({
    headline: firstMatch(html, /<p[^>]*class="headline"[^>]*>([\s\S]*?)<\/p>/i),
    status: firstMatch(html, /<div[^>]*class="status"[^>]*>([\s\S]*?)<\/div>/i),
    bio,
    resumeUrl,
  });
}

export function toProfileFile(html: string, sourceCommit: string | null): ProfileFile {
  return {
    source: `smile-plzz/${PORTFOLIO_REPO}/${PORTFOLIO_FILE}`,
    sourceCommit,
    profile: parsePortfolioHtml(html),
  };
}
