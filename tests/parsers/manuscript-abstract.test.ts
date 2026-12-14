import { describe, it, expect } from "vitest";
import {
  extractManuscriptAbstract,
  looksLikeMetadata,
} from "../../src/lib/parsers/manuscript-abstract";

const PROSE =
  "This study examines how players interpret moral choice in a narrative game, drawing on interviews and close reading to argue that agency is staged rather than granted.";

describe("manuscript abstract extraction", () => {
  it("uses the Abstract section when present", () => {
    const md = `# Title\n\nAuthors: A, B\n\n## Abstract\n\n${PROSE}\n\n## 1. Introduction\n\nOther text that is long enough to count as prose but should not be used here at all.`;
    expect(extractManuscriptAbstract(md)).toBe(PROSE);
  });

  it("falls back to the first prose paragraph and skips front matter", () => {
    const md = `# Title\n\nAuthors: MD Kawser Islam, Shamin Yeaser Shams, MD. Ismail Hossain Affiliation: Department of Electrical and Computer Engineering, North South University, Dhaka\n\n${PROSE}`;
    expect(extractManuscriptAbstract(md)).toBe(PROSE);
  });

  it("returns null instead of inventing text", () => {
    expect(extractManuscriptAbstract("# Title\n\n| a | b |\n|---|---|")).toBeNull();
    expect(extractManuscriptAbstract(null)).toBeNull();
  });

  it("strips markdown emphasis and links", () => {
    const md = `## Abstract\n\nA study of *Red Dead Redemption 2* and [its world](https://example.org), long enough to pass the minimum length check for prose.`;
    expect(extractManuscriptAbstract(md)).toBe(
      "A study of Red Dead Redemption 2 and its world, long enough to pass the minimum length check for prose."
    );
  });

  it("detects labelled metadata blocks", () => {
    expect(looksLikeMetadata("**Author:** Md. Ismail Hossain   **Institutional Affiliation:** IIT")).toBe(true);
    expect(looksLikeMetadata("**Authors**: MD Kawser Islam, Shamin Yeaser Shams, MD. Ismail Hossain")).toBe(true);
    expect(looksLikeMetadata(PROSE)).toBe(false);
  });
});
