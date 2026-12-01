"use client";

import { useState } from "react";

interface AbstractBlockProps {
  abstract: string;
  abstractBn?: string;
}

export function AbstractBlock({ abstract, abstractBn }: AbstractBlockProps) {
  const [lang, setLang] = useState<"en" | "bn">("en");

  const text = lang === "bn" && abstractBn ? abstractBn : abstract;

  return (
    <section
      aria-labelledby="abstract-heading"
      className="max-w-[68ch] space-y-2"
    >
      <div className="flex items-center justify-between gap-2">
        <h2
          id="abstract-heading"
          className="text-[13px] leading-5 font-medium uppercase tracking-wider text-ink-secondary"
        >
          Abstract
        </h2>

        {abstractBn && (
          <div
            role="group"
            aria-label="Abstract language"
            className="inline-flex items-center rounded-control border border-hairline bg-surface p-0.5 text-[13px] leading-5"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`min-h-[32px] px-2.5 rounded-lg transition-colors ${
                lang === "en"
                  ? "bg-accent-soft text-accent font-medium"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang("bn")}
              aria-pressed={lang === "bn"}
              className={`min-h-[32px] px-2.5 rounded-lg transition-colors ${
                lang === "bn"
                  ? "bg-accent-soft text-accent font-medium"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              বাংলা
            </button>
          </div>
        )}
      </div>

      <p className="font-serif text-[17px] leading-[28px] sm:text-[18px] sm:leading-[30px] text-ink">
        {text}
      </p>
    </section>
  );
}
