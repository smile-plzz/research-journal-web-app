"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { researchDomains } from "@/config/domains";
import type { Work } from "@/lib/catalog/schema";
import { PublicationCard, WorkCardData } from "../publication/PublicationCard";
import { EmptyState } from "@/components/ui/EmptyState";

interface JournalSearchProps {
  initialWorks: WorkCardData[];
}

const TYPE_OPTIONS: { value: Work["type"]; label: string }[] = [
  { value: "thesis", label: "Thesis" },
  { value: "research-monograph", label: "Monograph" },
  { value: "empirical-study", label: "Empirical study" },
  { value: "computational-study", label: "Computational study" },
  { value: "working-paper", label: "Working paper" },
  { value: "technical-report", label: "Technical report" },
];

function ResearchParamsReader({
  onSync,
}: {
  onSync: (params: {
    area: string;
    type: string;
    sort: "date" | "title";
    q: string;
  }) => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const areaParam = searchParams.get("area") || "all";
    const typeParam = searchParams.get("type") || "all";
    const sortParam = searchParams.get("sort") === "title" ? "title" : "date";
    const qParam = searchParams.get("q") || "";

    const validArea =
      areaParam === "all" || researchDomains.some((d) => d.id === areaParam || d.slug === areaParam)
        ? areaParam
        : "all";
    const validType =
      typeParam === "all" || TYPE_OPTIONS.some((t) => t.value === typeParam)
        ? typeParam
        : "all";

    onSync({
      area: validArea,
      type: validType,
      sort: sortParam,
      q: qParam,
    });
  }, [searchParams, onSync]);

  return null;
}

export function JournalSearch({ initialWorks }: JournalSearchProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDomain, setSelectedDomain] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"date" | "title">("date");

  const handleSync = useCallback(
    ({
      area,
      type,
      sort,
      q,
    }: {
      area: string;
      type: string;
      sort: "date" | "title";
      q: string;
    }) => {
      setSelectedDomain(area);
      setSelectedType(type);
      setSortBy(sort);
      setSearchQuery(q);
    },
    []
  );

  const pushUrlParams = useCallback(
    (next: { area: string; type: string; sort: "date" | "title"; q: string }) => {
      const params = new URLSearchParams();
      if (next.area !== "all") params.set("area", next.area);
      if (next.type !== "all") params.set("type", next.type);
      if (next.sort !== "date") params.set("sort", next.sort);
      if (next.q.trim()) params.set("q", next.q.trim());
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router]
  );

  const filteredWorks = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return initialWorks
      .filter((w) => {
        if (selectedDomain !== "all" && w.domainId !== selectedDomain) {
          return false;
        }
        if (selectedType !== "all" && w.type !== selectedType) {
          return false;
        }
        if (q) {
          return (
            w.title.toLowerCase().includes(q) ||
            w.abstract.toLowerCase().includes(q) ||
            w.keywords.some((k) => k.toLowerCase().includes(q)) ||
            w.authors.some((a) => a.name.toLowerCase().includes(q)) ||
            w.editions.some((e) => e.repoName.toLowerCase().includes(q))
          );
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "title") {
          return a.title.localeCompare(b.title);
        }
        return (
          new Date(b.publishedAt || b.lastPushedAt).getTime() -
          new Date(a.publishedAt || a.lastPushedAt).getTime()
        );
      });
  }, [initialWorks, searchQuery, selectedDomain, selectedType, sortBy]);

  const hasActiveFilters =
    searchQuery !== "" ||
    selectedDomain !== "all" ||
    selectedType !== "all" ||
    sortBy !== "date";

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedDomain("all");
    setSelectedType("all");
    setSortBy("date");
    router.replace(pathname, { scroll: false });
  };

  const activeDomain =
    selectedDomain !== "all"
      ? researchDomains.find((d) => d.id === selectedDomain)
      : undefined;

  return (
    <div className="space-y-6">
      <Suspense fallback={null}>
        <ResearchParamsReader onSync={handleSync} />
      </Suspense>

      {/* Search Input */}
      <div className="relative">
        <label htmlFor="research-search-input" className="sr-only">
          Search publications
        </label>
        <Search
          className="w-4 h-4 text-ink-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          strokeWidth={1.5}
        />
        <input
          id="research-search-input"
          type="search"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          value={searchQuery}
          onChange={(e) => {
            const q = e.target.value;
            setSearchQuery(q);
            pushUrlParams({
              area: selectedDomain,
              type: selectedType,
              sort: sortBy,
              q,
            });
          }}
          placeholder="Search papers by title, topic, or keyword..."
          className="w-full min-h-[44px] pl-10 pr-11 py-2 rounded-control border border-hairline-strong bg-surface text-[15px] text-ink placeholder:text-ink-secondary focus:outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              pushUrlParams({
                area: selectedDomain,
                type: selectedType,
                sort: sortBy,
                q: "",
              });
            }}
            aria-label="Clear search"
            className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-ink-secondary hover:text-ink"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        )}
      </div>

      {/* Single Filter Row: Area + Type + Sort + Result count + Clear */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-hairline">
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter by area"
            value={selectedDomain}
            onChange={(e) => {
              const area = e.target.value;
              setSelectedDomain(area);
              pushUrlParams({
                area,
                type: selectedType,
                sort: sortBy,
                q: searchQuery,
              });
            }}
            className="min-h-[44px] sm:min-h-[40px] px-3 py-2 rounded-control border border-hairline-strong bg-surface text-[15px] text-ink focus:outline-none"
          >
            <option value="all">All areas</option>
            {researchDomains.map((d) => (
              <option key={d.id} value={d.id}>
                {d.shortName}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by type"
            value={selectedType}
            onChange={(e) => {
              const type = e.target.value;
              setSelectedType(type);
              pushUrlParams({
                area: selectedDomain,
                type,
                sort: sortBy,
                q: searchQuery,
              });
            }}
            className="min-h-[44px] sm:min-h-[40px] px-3 py-2 rounded-control border border-hairline-strong bg-surface text-[15px] text-ink focus:outline-none"
          >
            <option value="all">All types</option>
            {TYPE_OPTIONS.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Sort publications"
            value={sortBy}
            onChange={(e) => {
              const sort = e.target.value === "title" ? "title" : "date";
              setSortBy(sort);
              pushUrlParams({
                area: selectedDomain,
                type: selectedType,
                sort,
                q: searchQuery,
              });
            }}
            className="min-h-[44px] sm:min-h-[40px] px-3 py-2 rounded-control border border-hairline-strong bg-surface text-[15px] text-ink focus:outline-none"
          >
            <option value="date">Newest</option>
            <option value="title">A to Z</option>
          </select>
        </div>

        <div className="flex items-center gap-3 text-[13px] leading-5 text-ink-secondary">
          <span>
            {filteredWorks.length}{" "}
            {filteredWorks.length === 1 ? "work" : "works"}
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="min-h-[44px] sm:min-h-[40px] inline-flex items-center text-accent hover:underline font-medium"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {activeDomain && (
        <div className="rounded-card border border-hairline bg-surface-muted/50 p-4 space-y-1">
          <div className="font-serif text-base font-semibold text-ink">
            {activeDomain.name}
          </div>
          <p className="text-[13px] leading-5 text-ink-secondary">
            {activeDomain.description}
          </p>
        </div>
      )}

      {/* Cards Grid */}
      {filteredWorks.length > 0 ? (
        <section aria-label="Publications list">
          <h2 className="sr-only">Publications</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredWorks.map((work) => (
              <PublicationCard key={work.id} work={work} />
            ))}
          </div>
        </section>
      ) : (
        <EmptyState
          message="No works match those filters."
          actionLabel="Clear filters"
          onAction={clearFilters}
        />
      )}
    </div>
  );
}
