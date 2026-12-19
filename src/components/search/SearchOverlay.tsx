"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, BookOpen, Clock, Compass, Search, X } from "lucide-react";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Chip } from "@/components/ui/Chip";
import { filterAndRankSearch } from "@/lib/search/fuzzy";
import type {
  SearchIndexItem,
  SearchIndexPayload,
} from "@/app/search-index.json/route";

let cachedIndex: SearchIndexItem[] | null = null;
const RECENT_KEY = "rj-recent-searches-v1";
const MAX_RECENT = 5;

export function SearchTrigger() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<SearchIndexItem[]>(cachedIndex || []);
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const loadIndex = useCallback(async () => {
    if (cachedIndex) {
      setItems(cachedIndex);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/search-index.json");
      if (res.ok) {
        const data = (await res.json()) as SearchIndexPayload;
        cachedIndex = data.items || [];
        setItems(cachedIndex);
      }
    } catch {
      // ignore offline/network errors gracefully
    } finally {
      setLoading(false);
    }
  }, []);

  // The overlay always opens on an empty query with the first result active.
  const openOverlay = useCallback(() => {
    setQuery("");
    setActiveIndex(0);
    setOpen(true);
    void loadIndex();
  }, [loadIndex]);

  /* eslint-disable react-hooks/set-state-in-effect --
     Restoring saved state from localStorage has to wait until after
     hydration, or the server and client markup would differ. */
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(RECENT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setRecentSearches(
            parsed.filter((v): v is string => typeof v === "string").slice(0, MAX_RECENT)
          );
        }
      }
    } catch {
      // ignore
    }
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const recordRecentSearch = (term: string) => {
    const clean = term.trim();
    if (clean.length < 2) return;
    setRecentSearches((prev) => {
      const next = [clean, ...prev.filter((item) => item.toLowerCase() !== clean.toLowerCase())].slice(
        0,
        MAX_RECENT
      );
      try {
        window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    try {
      window.localStorage.removeItem(RECENT_KEY);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTypingField =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) {
          setOpen(false);
        } else {
          openOverlay();
        }
      } else if (e.key === "/" && !isTypingField && !open) {
        e.preventDefault();
        openOverlay();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [loadIndex, open, openOverlay]);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(timer);
  }, [open]);

  const { researchResults, projectResults, flatResults, totalResearch, totalProjects } =
    useMemo(() => {
      const trimmed = query.trim();
      const researchAll = items.filter((i) => i.wing === "research");
      const projectsAll = items.filter((i) => i.wing === "projects");

      if (!trimmed) {
        const resSlice = researchAll.slice(0, 5);
        const projSlice = projectsAll.slice(0, 5);
        return {
          researchResults: resSlice,
          projectResults: projSlice,
          flatResults: [...resSlice, ...projSlice],
          totalResearch: researchAll.length,
          totalProjects: projectsAll.length,
        };
      }

      const rankedResearch = filterAndRankSearch(researchAll, trimmed, 50);
      const rankedProjects = filterAndRankSearch(projectsAll, trimmed, 50);
      const resSlice = rankedResearch.slice(0, 5);
      const projSlice = rankedProjects.slice(0, 5);

      return {
        researchResults: resSlice,
        projectResults: projSlice,
        flatResults: [...resSlice, ...projSlice],
        totalResearch: rankedResearch.length,
        totalProjects: rankedProjects.length,
      };
    }, [items, query]);

  // Any change to the query moves the highlight back to the first result.
  const updateQuery = (next: string) => {
    setQuery(next);
    setActiveIndex(0);
  };

  const navigate = (href: string) => {
    if (query.trim()) {
      recordRecentSearch(query);
    }
    setOpen(false);
    router.push(href);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) =>
        flatResults.length ? (prev + 1) % flatResults.length : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        flatResults.length
          ? (prev - 1 + flatResults.length) % flatResults.length
          : 0
      );
    } else if (e.key === "Enter" && flatResults[activeIndex]) {
      e.preventDefault();
      navigate(flatResults[activeIndex].href);
    }
  };

  const seeAllResearchHref = query.trim()
    ? `/research?q=${encodeURIComponent(query.trim())}`
    : "/research";
  const seeAllProjectsHref = query.trim()
    ? `/projects?q=${encodeURIComponent(query.trim())}`
    : "/projects";

  const renderGroup = (
    heading: string,
    groupItems: SearchIndexItem[],
    total: number,
    seeAllHref: string,
    offset: number
  ) => {
    if (groupItems.length === 0) return null;
    return (
      <div className="space-y-1.5">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-[13px] leading-5 font-semibold uppercase tracking-wider text-ink-secondary">
            {heading} ({total})
          </h3>
          <button
            type="button"
            onClick={() => navigate(seeAllHref)}
            className="min-h-[36px] inline-flex items-center gap-1 text-[13px] leading-5 font-medium text-accent hover:underline"
          >
            <span>See all</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
        </div>

        <ul className="divide-y divide-hairline rounded-card border border-hairline bg-bg overflow-hidden">
          {groupItems.map((item, localIdx) => {
            const globalIdx = offset + localIdx;
            const isSelected = globalIdx === activeIndex;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  id={`search-opt-${globalIdx}`}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => navigate(item.href)}
                  className={`w-full min-h-[48px] py-2.5 px-3 text-left flex items-start justify-between gap-3 transition-colors duration-150 ${
                    isSelected
                      ? "bg-accent-soft"
                      : "hover:bg-surface-muted/70"
                  }`}
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-1.5 text-[13px] leading-5 text-ink-secondary">
                      {item.wing === "research" ? (
                        <BookOpen className="w-3.5 h-3.5 flex-shrink-0" strokeWidth={1.5} />
                      ) : (
                        <Compass className="w-3.5 h-3.5 flex-shrink-0" strokeWidth={1.5} />
                      )}
                      <span>{item.meta}</span>
                    </div>
                    <div className="font-medium text-[15px] leading-6 text-ink truncate">
                      {item.title}
                    </div>
                    {item.summary && (
                      <p className="text-[13px] leading-5 text-ink-secondary line-clamp-1">
                        {item.summary}
                      </p>
                    )}
                  </div>
                  {item.badge && (
                    <Chip className="hidden sm:inline-flex flex-shrink-0 mt-1">{item.badge}</Chip>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  };

  return (
    <>
      <button
        type="button"
        onClick={openOverlay}
        aria-label="Search papers and projects"
        className="inline-flex items-center justify-center gap-2 min-w-[44px] min-h-[44px] sm:min-h-[40px] sm:min-w-0 sm:px-3 rounded-control border border-hairline bg-surface hover:bg-surface-muted text-[15px] text-ink-secondary hover:text-ink transition-colors duration-150"
      >
        <Search className="w-4 h-4 flex-shrink-0" strokeWidth={1.5} />
        <span className="hidden md:inline text-[13px] leading-5">Search</span>
        <kbd className="hidden lg:inline-block px-1.5 py-0.5 rounded bg-surface-muted text-[13px] leading-4 font-mono text-ink-secondary">
          /
        </kbd>
      </button>

      <BottomSheet
        open={open}
        onClose={() => setOpen(false)}
        title="Search"
        subtitle="Press / or Ctrl+K anytime · Use arrow keys and Enter"
      >
        <div className="space-y-4">
          <div className="relative">
            <Search
              className="w-4 h-4 text-ink-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.5}
            />
            <input
              ref={inputRef}
              type="search"
              role="combobox"
              aria-expanded={flatResults.length > 0}
              aria-controls="search-results-listbox"
              aria-activedescendant={
                flatResults[activeIndex] ? `search-opt-${activeIndex}` : undefined
              }
              inputMode="search"
              enterKeyHint="search"
              autoComplete="off"
              data-autofocus
              value={query}
              onChange={(e) => updateQuery(e.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder="Search titles, summaries, or tags..."
              aria-label="Search research and projects"
              className="w-full min-h-[44px] pl-10 pr-10 py-2 rounded-control border border-hairline-strong bg-bg text-[15px] text-ink placeholder:text-ink-secondary focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => updateQuery("")}
                aria-label="Clear search query"
                className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-ink-secondary hover:text-ink"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            )}
          </div>

          {!query.trim() && (
            <div className="space-y-3">
              {recentSearches.length > 0 && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[13px] leading-5 text-ink-secondary">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
                      Recent searches
                    </span>
                    <button
                      type="button"
                      onClick={clearRecentSearches}
                      className="text-accent hover:underline"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {recentSearches.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => updateQuery(term)}
                        className="min-h-[32px] px-3 rounded-full bg-surface-muted hover:bg-accent-soft text-[13px] leading-5 text-ink transition-colors"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between rounded-control border border-hairline bg-bg px-3 py-2 text-[13px] leading-5 text-ink-secondary">
                <span>Tip: press `/` or `Ctrl+K` to open search from any page</span>
              </div>
            </div>
          )}

          {loading ? (
            <p className="text-[15px] text-ink-secondary py-6 text-center">
              Loading index...
            </p>
          ) : flatResults.length === 0 ? (
            <div className="py-6 text-center space-y-2">
              <p className="text-[15px] text-ink-secondary">
                No matching research or projects found.
              </p>
              {query.trim() && (
                <button
                  type="button"
                  onClick={() => updateQuery("")}
                  className="text-[13px] leading-5 font-medium text-accent hover:underline"
                >
                  Clear search
                </button>
              )}
            </div>
          ) : (
            <div
              id="search-results-listbox"
              role="listbox"
              aria-label="Search results"
              className="space-y-4"
            >
              {renderGroup(
                "Research",
                researchResults,
                totalResearch,
                seeAllResearchHref,
                0
              )}
              {renderGroup(
                "Projects",
                projectResults,
                totalProjects,
                seeAllProjectsHref,
                researchResults.length
              )}
            </div>
          )}
        </div>
      </BottomSheet>
    </>
  );
}
