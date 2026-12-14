/**
 * Pulls an abstract out of a manuscript when the repository metadata has none:
 * the body of an Abstract / Executive Summary / Summary heading if present,
 * otherwise the first substantial prose paragraph. Returns null rather than
 * inventing text.
 */
const SECTION_RE =
  /^#{1,4}\s*(?:\d+[.)]?\s*)?(?:abstract|executive summary|summary|overview)\s*$/im;

const MIN_LENGTH = 120;
const MAX_LENGTH = 1200;

/**
 * True for front-matter blocks such as "Authors: ... Affiliation: ..." or
 * "**Author:** ...", which are not abstracts even when they are long.
 */
export function looksLikeMetadata(block: string): boolean {
  const t = block.trim();
  if (/^\**\s*(authors?|affiliations?|institutional affiliation|supervisor|date|keywords|status|version|course|student id|correspondence)\s*\**\s*:/i.test(t)) {
    return true;
  }
  const labelled = t.match(/(^|\n|\s{2,})\**[A-Z][A-Za-z ]{1,30}\**:\**\s/g) ?? [];
  return labelled.length >= 2;
}

function isProse(block: string): boolean {
  const t = block.trim();
  if (t.length < MIN_LENGTH) return false;
  if (looksLikeMetadata(t)) return false;
  // Skip headings, tables, lists, quotes, code, metadata lines and HTML.
  if (/^(#|\||[-*+] |\d+\. |>|```|<|!\[|\*\*[^*]+:\*\*)/.test(t)) return false;
  if (/^\[a-z]+/i.test(t)) return false; // LaTeX commands
  return /[.!?]["')\]]?$/.test(t) || t.length > 300;
}

function clean(block: string): string {
  return block
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function trimToSentence(text: string): string {
  if (text.length <= MAX_LENGTH) return text;
  const cut = text.slice(0, MAX_LENGTH);
  const end = cut.lastIndexOf(". ");
  return end > MIN_LENGTH ? cut.slice(0, end + 1) : `${cut.trimEnd()}…`;
}

export function extractManuscriptAbstract(markdown: string | null | undefined): string | null {
  if (!markdown) return null;
  const text = markdown.replace(/\r\n/g, "\n").replace(/^---\n[\s\S]*?\n---\n/, "");

  const heading = text.match(SECTION_RE);
  if (heading && heading.index !== undefined) {
    const rest = text.slice(heading.index + heading[0].length);
    const body = rest.split(/\n#{1,4}\s/)[0];
    const paras = body.split(/\n\s*\n/).filter(isProse).map(clean);
    if (paras.length > 0) return trimToSentence(paras.join(" "));
  }

  const first = text.split(/\n\s*\n/).find(isProse);
  return first ? trimToSentence(clean(first)) : null;
}
