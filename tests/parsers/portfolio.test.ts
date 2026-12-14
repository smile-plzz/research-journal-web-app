import { describe, it, expect } from "vitest";
import {
  htmlToText,
  parsePortfolioHtml,
  toProfileFile,
  ProfileFileSchema,
} from "../../src/lib/profile/portfolio";

const PAGE = `
<aside>
  <p class="headline">Product-minded IT professional &amp; researcher.</p>
  <div class="status"><strong>Open to work.</strong> Dhaka or remote.</div>
  <a href="https://example.org/cv.pdf">Résumé (PDF)</a>
</aside>
<main>
  <div class="block" style="gap:12px">
    <p class="lead">I'm Ismail, an IT professional based in Dhaka &mdash; first paragraph.</p>
    <p>Second paragraph with <em>markup</em> and Computer Science &amp; Engineering.</p>
  </div>
  <section class="block" id="work"><p>Not part of the bio.</p></section>
</main>`;

describe("portfolio profile parser", () => {
  it("extracts headline, status, bio paragraphs and résumé link", () => {
    const p = parsePortfolioHtml(PAGE);
    expect(p.headline).toBe("Product-minded IT professional & researcher.");
    expect(p.status).toBe("Open to work. Dhaka or remote.");
    expect(p.bio).toEqual([
      "I'm Ismail, an IT professional based in Dhaka — first paragraph.",
      "Second paragraph with markup and Computer Science & Engineering.",
    ]);
    expect(p.resumeUrl).toBe("https://example.org/cv.pdf");
  });

  it("prefers an explicit id=bio block when present", () => {
    const html = PAGE.replace(
      "<main>",
      '<main><div class="intro" id="bio"><p>Explicit bio paragraph, long enough.</p></div>'
    );
    expect(parsePortfolioHtml(html).bio).toEqual(["Explicit bio paragraph, long enough."]);
  });

  it("fails loudly when the bio block disappears", () => {
    expect(() => parsePortfolioHtml("<main><section><p>x</p></section></main>")).toThrow();
  });

  it("produces a file that matches the schema the About page reads", () => {
    const file = toProfileFile(PAGE, "abc123");
    expect(ProfileFileSchema.parse(file).sourceCommit).toBe("abc123");
  });

  it("decodes numeric entities", () => {
    expect(htmlToText("It&#39;s &#x2014; ok")).toBe("It's — ok");
  });
});
