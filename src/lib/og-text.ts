/**
 * Strips emoji, variation selectors, and zero-width joiners from OG image text
 * so `next/og` never triggers external CDN glyph fetches during offline builds.
 */
export function sanitizeOgText(value: string): string {
  return value
    .replace(/[\p{Extended_Pictographic}\p{Emoji_Presentation}\uFE0E\uFE0F\u200D]/gu, "")
    .replace(/[^\x20-\x7E\u00A0-\u024F\u2013\u2014\u2018\u2019\u201C\u201D\u00B7]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
