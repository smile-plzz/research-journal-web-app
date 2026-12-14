"use client";

import React, { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  List,
  Quote,
  SlidersHorizontal,
} from "lucide-react";
import type { Work } from "@/lib/catalog/schema";
import { formatWorkCitation } from "@/lib/catalog/citations";
import { ExtractedHeading } from "@/lib/markdown/reader-prefs";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { buttonClasses } from "@/components/ui/Button";
import { CitationBox } from "@/components/publication/CitationBox";

interface WorkReaderShellProps {
  work: Work;
  headings: ExtractedHeading[];
  archetypeDesc: string;
  children: React.ReactNode;
}

type FontFamilyOption = "serif" | "sans";
type FontSizeOption = "sm" | "base" | "lg" | "xl";

const PREFS_KEY = "rj-reader-prefs-v2";
const FONT_SIZE_ORDER: FontSizeOption[] = ["sm", "base", "lg", "xl"];

export function WorkReaderShell({
  work,
  headings,
  archetypeDesc,
  children,
}: WorkReaderShellProps) {
  const { theme, setTheme } = useTheme();
  const [fontFamily, setFontFamily] = useState<FontFamilyOption>("serif");
  const [fontSize, setFontSize] = useState<FontSizeOption>("base");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState("");
  const [tocOpen, setTocOpen] = useState(false);
  const [citeOpen, setCiteOpen] = useState(false);
  const [copiedCite, setCopiedCite] = useState(false);
  const [displayPopoverOpen, setDisplayPopoverOpen] = useState(false);
  const [editionOpen, setEditionOpen] = useState(false);
  const [displaySheetOpen, setDisplaySheetOpen] = useState(false);
  const displayRef = useRef<HTMLDivElement>(null);
  const editionRef = useRef<HTMLDivElement>(null);

  /* eslint-disable react-hooks/set-state-in-effect --
     Restoring saved state from localStorage has to wait until after
     hydration, or the server and client markup would differ. */
  useEffect(() => {
    try {
      const savedPrefs = window.localStorage.getItem(PREFS_KEY);
      if (savedPrefs) {
        const parsed = JSON.parse(savedPrefs) as {
          fontFamily?: FontFamilyOption;
          fontSize?: FontSizeOption;
        };
        if (parsed.fontFamily === "serif" || parsed.fontFamily === "sans") {
          setFontFamily(parsed.fontFamily);
        }
        if (parsed.fontSize && FONT_SIZE_ORDER.includes(parsed.fontSize)) {
          setFontSize(parsed.fontSize);
        }
      }

      const savedScroll = window.localStorage.getItem(`rj-scroll-${work.slug}`);
      if (savedScroll && window.scrollY < 40 && !window.location.hash) {
        const y = Number(savedScroll);
        if (!Number.isNaN(y) && y > 160) {
          window.scrollTo({ top: y, behavior: "auto" });
        }
      }
    } catch {
      // ignore storage failures
    }
  }, [work.slug]);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (displayRef.current && !displayRef.current.contains(target)) {
        setDisplayPopoverOpen(false);
      }
      if (editionRef.current && !editionRef.current.contains(target)) {
        setEditionOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const persistPrefs = (
    nextFamily: FontFamilyOption,
    nextSize: FontSizeOption
  ) => {
    try {
      window.localStorage.setItem(
        PREFS_KEY,
        JSON.stringify({ fontFamily: nextFamily, fontSize: nextSize })
      );
    } catch {
      // ignore
    }
  };

  const stepFontSize = (delta: -1 | 1) => {
    const idx = FONT_SIZE_ORDER.indexOf(fontSize);
    const nextIdx = Math.min(
      FONT_SIZE_ORDER.length - 1,
      Math.max(0, idx + delta)
    );
    const nextSize = FONT_SIZE_ORDER[nextIdx];
    setFontSize(nextSize);
    persistPrefs(fontFamily, nextSize);
  };

  const changeFontFamily = (nextFamily: FontFamilyOption) => {
    setFontFamily(nextFamily);
    persistPrefs(nextFamily, fontSize);
  };

  useEffect(() => {
    let saveTimer: number | undefined;
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        setScrollProgress(
          Math.min(100, Math.max(0, (window.scrollY / total) * 100))
        );
      }
      window.clearTimeout(saveTimer);
      saveTimer = window.setTimeout(() => {
        try {
          window.localStorage.setItem(
            `rj-scroll-${work.slug}`,
            String(Math.round(window.scrollY))
          );
        } catch {
          // ignore
        }
      }, 250);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(saveTimer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [work.slug]);

  useEffect(() => {
    if (headings.length < 2) return;
    let observer: IntersectionObserver | null = null;
    const timer = window.setTimeout(() => {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActiveId(entry.target.id);
            }
          }
        },
        { rootMargin: "-80px 0% -70% 0%" }
      );

      const nodes = document.querySelectorAll(
        ".prose-academic h1, .prose-academic h2, .prose-academic h3"
      );
      nodes.forEach((n) => observer?.observe(n));
    }, 150);

    return () => {
      window.clearTimeout(timer);
      observer?.disconnect();
    };
  }, [headings]);

  const scrollToSection = (id: string) => {
    setTocOpen(false);
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 60);
  };

  const handleOneClickCite = () => {
    const citationText =
      formatWorkCitation(work, "bibtex") || formatWorkCitation(work, "apa");
    if (typeof navigator !== "undefined" && navigator.clipboard && citationText) {
      navigator.clipboard.writeText(citationText).catch(() => {});
      setCopiedCite(true);
      window.setTimeout(() => setCopiedCite(false), 2000);
    }
    setCiteOpen(true);
  };

  const sizeClass =
    fontSize === "sm"
      ? "reader-size-sm"
      : fontSize === "lg"
      ? "reader-size-lg"
      : fontSize === "xl"
      ? "reader-size-xl"
      : "reader-size-base";

  const familyClass =
    fontFamily === "sans" ? "reader-font-sans" : "reader-font-serif";

  const handleProseClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
      "a[data-copy-anchor]"
    );
    if (!target) return;
    const id = target.getAttribute("data-copy-anchor");
    if (!id || typeof window === "undefined") return;
    e.preventDefault();
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    navigator.clipboard?.writeText(url);
    window.history.replaceState(null, "", `#${id}`);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const renderControlsBody = () => (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <span className="text-[13px] leading-5 font-medium text-ink-secondary block">
          Font
        </span>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => changeFontFamily("serif")}
            className={`min-h-[40px] rounded-control border text-[15px] font-serif transition-colors ${
              fontFamily === "serif"
                ? "border-accent bg-accent-soft text-ink font-medium"
                : "border-hairline bg-bg text-ink-secondary"
            }`}
          >
            Serif
          </button>
          <button
            type="button"
            onClick={() => changeFontFamily("sans")}
            className={`min-h-[40px] rounded-control border text-[15px] font-sans transition-colors ${
              fontFamily === "sans"
                ? "border-accent bg-accent-soft text-ink font-medium"
                : "border-hairline bg-bg text-ink-secondary"
            }`}
          >
            Sans
          </button>
        </div>
      </div>

      <div className="space-y-1.5">
        <span className="text-[13px] leading-5 font-medium text-ink-secondary block">
          Text size
        </span>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => stepFontSize(-1)}
            disabled={fontSize === "sm"}
            className="min-h-[40px] rounded-control border border-hairline bg-bg text-[15px] text-ink disabled:opacity-40"
          >
            Smaller (A-)
          </button>
          <button
            type="button"
            onClick={() => stepFontSize(1)}
            disabled={fontSize === "xl"}
            className="min-h-[40px] rounded-control border border-hairline bg-bg text-[15px] text-ink disabled:opacity-40"
          >
            Larger (A+)
          </button>
        </div>
      </div>

      <div className="space-y-1.5">
        <span className="text-[13px] leading-5 font-medium text-ink-secondary block">
          Theme
        </span>
        <div className="grid grid-cols-3 gap-2">
          {(["light", "dark", "system"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTheme(t)}
              className={`min-h-[40px] rounded-control border text-[13px] leading-5 capitalize transition-colors ${
                theme === t
                  ? "border-accent bg-accent-soft text-ink font-medium"
                  : "border-hairline bg-bg text-ink-secondary hover:text-ink"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Thin hairline reading progress */}
      <div
        data-no-print="true"
        aria-hidden="true"
        className="fixed top-0 left-0 h-[2px] bg-accent z-50 transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Primary Action Pair (Read + Cite) & Compact Controls */}
      <div
        data-no-print="true"
        className="flex flex-wrap items-center justify-between gap-3 py-3 border-y border-hairline"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <a href="#manuscript" className={buttonClasses({ variant: "primary" })}>
            Read
          </a>
          <button
            type="button"
            onClick={handleOneClickCite}
            className={buttonClasses({ variant: "secondary" })}
          >
            {copiedCite ? (
              <>
                <Check className="w-4 h-4 text-accent" strokeWidth={1.5} />
                <span>Cited</span>
              </>
            ) : (
              <>
                <Quote className="w-4 h-4" strokeWidth={1.5} />
                <span>Cite</span>
              </>
            )}
          </button>
        </div>

        <div className="flex items-center gap-2">
          {/* Edition Menu */}
          {work.editions.length > 0 && (
            <div ref={editionRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setEditionOpen((prev) => !prev);
                  setDisplayPopoverOpen(false);
                }}
                aria-expanded={editionOpen}
                className={buttonClasses({ variant: "ghost" })}
              >
                <span>
                  Edition{work.editions.length > 1 ? ` (${work.editions.length})` : ""}
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    editionOpen ? "rotate-180" : ""
                  }`}
                  strokeWidth={1.5}
                />
              </button>

              {editionOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-card border border-hairline bg-surface shadow-sheet p-2 z-30 space-y-1">
                  {work.editions.map((ed) => (
                    <a
                      key={ed.repoName}
                      href={ed.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setEditionOpen(false)}
                      className="min-h-[48px] px-3 py-2 rounded-control hover:bg-surface-muted flex items-center justify-between gap-3 transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="text-[13px] leading-5 font-medium text-ink truncate">
                          {ed.editionLabel}
                        </div>
                        <div className="text-[13px] leading-5 font-mono text-ink-secondary truncate">
                          {ed.repoName}
                        </div>
                      </div>
                      <ExternalLink
                        className="w-3.5 h-3.5 text-ink-secondary flex-shrink-0"
                        strokeWidth={1.5}
                      />
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Single Reader Controls Popover (Desktop) */}
          <div ref={displayRef} className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => {
                setDisplayPopoverOpen((prev) => !prev);
                setEditionOpen(false);
              }}
              aria-expanded={displayPopoverOpen}
              className={buttonClasses({ variant: "secondary" })}
            >
              <SlidersHorizontal className="w-4 h-4" strokeWidth={1.5} />
              <span>Reader</span>
            </button>

            {displayPopoverOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-card border border-hairline bg-surface shadow-sheet p-4 z-30">
                {renderControlsBody()}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Reader Grid */}
      <div
        id="manuscript"
        className={
          headings.length >= 2
            ? "grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_220px] gap-10 items-start scroll-mt-16"
            : "block scroll-mt-16"
        }
      >
        <div
          onClick={handleProseClick}
          className={`prose-academic ${familyClass} ${sizeClass} min-w-0`}
        >
          {children}
        </div>

        {headings.length >= 2 && (
          <aside
            data-no-print="true"
            className="hidden lg:block sticky top-6 max-h-[calc(100dvh-3rem)] overflow-y-auto pl-4 border-l border-hairline text-[13px] leading-5"
          >
            <div className="font-medium text-ink mb-3">Contents</div>
            <nav aria-label="Table of contents">
              <ul className="space-y-1.5">
                {headings.map((h, idx) => {
                  const isActive = activeId === h.id;
                  return (
                    <li
                      key={`${h.id}-${idx}`}
                      style={{ paddingLeft: `${(h.level - 1) * 0.65}rem` }}
                    >
                      <a
                        href={`#${h.id}`}
                        className={`block py-1 leading-snug transition-colors ${
                          isActive
                            ? "text-accent font-medium"
                            : "text-ink-secondary hover:text-ink"
                        }`}
                      >
                        {h.text}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>
        )}
      </div>

      {/* Mobile Floating Action Bar */}
      <div
        data-no-print="true"
        className="lg:hidden fixed bottom-4 left-4 right-4 z-30 flex justify-center pointer-events-none pb-[env(safe-area-inset-bottom)]"
      >
        <div className="pointer-events-auto inline-flex items-center gap-1 p-1 rounded-full border border-hairline-strong bg-surface/95 backdrop-blur-sm shadow-sheet">
          {headings.length >= 2 && (
            <button
              type="button"
              onClick={() => setTocOpen(true)}
              className="min-h-[44px] px-4 rounded-full inline-flex items-center gap-1.5 text-[15px] font-medium text-ink hover:bg-surface-muted transition-colors"
            >
              <List className="w-4 h-4 text-accent" strokeWidth={1.5} />
              <span>Contents</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setDisplaySheetOpen(true)}
            aria-label="Reader settings"
            className="min-h-[44px] px-3.5 rounded-full inline-flex items-center gap-1.5 text-[15px] font-medium text-ink-secondary hover:text-ink hover:bg-surface-muted transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" strokeWidth={1.5} />
            <span>Reader</span>
          </button>
          <button
            type="button"
            onClick={handleOneClickCite}
            className="min-h-[44px] px-3.5 rounded-full inline-flex items-center gap-1.5 text-[15px] font-medium text-ink-secondary hover:text-ink hover:bg-surface-muted transition-colors"
          >
            <Quote className="w-4 h-4" strokeWidth={1.5} />
            <span>Cite</span>
          </button>
        </div>
      </div>

      {/* Mobile Contents Bottom Sheet */}
      <BottomSheet
        open={tocOpen}
        onClose={() => setTocOpen(false)}
        title="Contents"
        subtitle={`${headings.length} sections`}
      >
        <nav aria-label="Mobile table of contents">
          <ul className="divide-y divide-hairline">
            {headings.map((h, idx) => (
              <li key={`${h.id}-${idx}`}>
                <a
                  href={`#${h.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(h.id);
                  }}
                  style={{ paddingLeft: `${(h.level - 1) * 0.85}rem` }}
                  className={`min-h-[44px] flex items-center py-2.5 text-[15px] transition-colors ${
                    activeId === h.id
                      ? "text-accent font-medium"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {h.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </BottomSheet>

      {/* Mobile Reader Controls Sheet */}
      <BottomSheet
        open={displaySheetOpen}
        onClose={() => setDisplaySheetOpen(false)}
        title="Reader settings"
      >
        {renderControlsBody()}
      </BottomSheet>

      {/* Cite / Sources Sheet */}
      <BottomSheet
        open={citeOpen}
        onClose={() => setCiteOpen(false)}
        title="Cite and sources"
        subtitle={copiedCite ? "BibTeX copied to clipboard" : work.title}
      >
        <div className="space-y-6">
          <CitationBox work={work} />

          <div className="pt-4 border-t border-hairline space-y-2 text-[13px] leading-5">
            <div className="font-medium text-ink">Metadata provenance</div>
            <ul className="space-y-1.5 text-ink-secondary">
              <li className="flex items-center justify-between gap-2">
                <span>Authorship</span>
                <span className="inline-flex items-center gap-1 text-ink">
                  {work.authorsProvenance.verified && (
                    <CheckCircle2
                      className="w-3.5 h-3.5 text-accent"
                      strokeWidth={1.5}
                    />
                  )}
                  {work.authorsProvenance.source} ({work.authorsProvenance.method})
                </span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span>Abstract</span>
                <span className="text-ink">
                  {work.abstractProvenance.source} ({work.abstractProvenance.method})
                </span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span>Structure</span>
                <span className="text-ink capitalize">
                  {work.archetype.replace(/-/g, " ")}
                </span>
              </li>
            </ul>
            <p className="text-[13px] leading-5 text-ink-secondary pt-1">
              {archetypeDesc}
            </p>
          </div>
        </div>
      </BottomSheet>
    </>
  );
}
