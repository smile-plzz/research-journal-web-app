"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, Search, X } from "lucide-react";
import { getCategoryMeta, ProjectGroupId } from "@/lib/showcase/schema";
import { ProjectCard, ProjectCardData } from "./ProjectCard";
import { buttonClasses } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";

export type IntentFilter =
  | "all"
  | "browser"
  | "windows"
  | "android"
  | "code";

const INTENT_OPTIONS: { id: IntentFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "browser", label: "Use in browser" },
  { id: "windows", label: "Download for Windows" },
  { id: "android", label: "Get on Android" },
  { id: "code", label: "Explore the code" },
];

const GROUP_OPTIONS: { id: ProjectGroupId | "all"; label: string }[] = [
  { id: "all", label: "All categories" },
  { id: "web", label: "Web apps" },
  { id: "desktop-mobile", label: "Desktop and mobile" },
  { id: "data-tools", label: "Data and research tools" },
  { id: "games-experiments", label: "Games and experiments" },
];

function ParamsSync({
  onSync,
}: {
  onSync: (params: {
    intent: IntentFilter;
    group: ProjectGroupId | "all";
    sort: "featured" | "date" | "name";
    q: string;
  }) => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const doParam = searchParams.get("do") || "";
    const statusParam = searchParams.get("status") || "";
    const platformParam = searchParams.get("platform") || "";
    const groupParam = searchParams.get("group") || "";
    const sortParam = searchParams.get("sort") || "featured";
    const qParam = searchParams.get("q") || "";

    let intent: IntentFilter = "all";
    if (INTENT_OPTIONS.some((o) => o.id === doParam)) {
      intent = doParam as IntentFilter;
    } else if (statusParam === "live" || platformParam === "web") {
      intent = "browser";
    } else if (platformParam === "windows") {
      intent = "windows";
    } else if (platformParam === "android") {
      intent = "android";
    }

    const group: ProjectGroupId | "all" = GROUP_OPTIONS.some(
      (g) => g.id === groupParam
    )
      ? (groupParam as ProjectGroupId | "all")
      : "all";

    const sort =
      sortParam === "date" || sortParam === "name" ? sortParam : "featured";

    onSync({ intent, group, sort, q: qParam });
  }, [searchParams, onSync]);

  return null;
}

function matchesIntent(project: ProjectCardData, intent: IntentFilter): boolean {
  switch (intent) {
    case "all":
      return true;
    case "browser":
      return Boolean(project.liveUrl);
    case "windows":
      return (
        project.platforms.includes("windows") ||
        project.downloads.some((d) =>
          d.platform.toLowerCase().includes("windows")
        )
      );
    case "android":
      return (
        project.platforms.includes("android") ||
        project.downloads.some((d) =>
          d.platform.toLowerCase().includes("android")
        )
      );
    case "code":
      return !project.liveUrl && project.downloads.length === 0;
  }
}

interface ShowcaseBrowserProps {
  initialProjects: ProjectCardData[];
}

export function ShowcaseBrowser({ initialProjects }: ShowcaseBrowserProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIntent, setSelectedIntent] = useState<IntentFilter>("all");
  const [selectedGroup, setSelectedGroup] = useState<ProjectGroupId | "all">(
    "all"
  );
  const [sortBy, setSortBy] = useState<"featured" | "date" | "name">(
    "featured"
  );
  const [showMore, setShowMore] = useState(false);

  const handleSync = useCallback(
    ({
      intent,
      group,
      sort,
      q,
    }: {
      intent: IntentFilter;
      group: ProjectGroupId | "all";
      sort: "featured" | "date" | "name";
      q: string;
    }) => {
      setSelectedIntent(intent);
      setSelectedGroup(group);
      setSortBy(sort);
      setSearchQuery(q);
    },
    []
  );

  const pushUrlParams = useCallback(
    (next: {
      intent: IntentFilter;
      group: ProjectGroupId | "all";
      sort: "featured" | "date" | "name";
      q: string;
    }) => {
      const params = new URLSearchParams();
      if (next.intent !== "all") params.set("do", next.intent);
      if (next.group !== "all") params.set("group", next.group);
      if (next.sort !== "featured") params.set("sort", next.sort);
      if (next.q.trim()) params.set("q", next.q.trim());
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router]
  );

  const filteredProjects = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return initialProjects
      .filter((p) => {
        if (!matchesIntent(p, selectedIntent)) return false;
        if (selectedGroup !== "all") {
          const meta = getCategoryMeta(p.category);
          if (meta.groupId !== selectedGroup) return false;
        }
        if (q) {
          const meta = getCategoryMeta(p.category);
          return (
            p.name.toLowerCase().includes(q) ||
            p.tagline.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.tech.some((t) => t.toLowerCase().includes(q)) ||
            meta.groupLabel.toLowerCase().includes(q) ||
            p.platforms.some((pl) => pl.toLowerCase().includes(q))
          );
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "featured") {
          if (a.featured !== b.featured) return a.featured ? -1 : 1;
          if (a.curated !== b.curated) return a.curated ? -1 : 1;
          if (a.curated && b.curated) {
            const orderA = a.order ?? 999;
            const orderB = b.order ?? 999;
            if (orderA !== orderB) return orderA - orderB;
          }
          return (
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
          );
        }
        if (sortBy === "date") {
          return (
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
          );
        }
        return a.name.localeCompare(b.name);
      });
  }, [initialProjects, searchQuery, selectedIntent, selectedGroup, sortBy]);

  const curatedMatches = useMemo(
    () => filteredProjects.filter((p) => p.curated),
    [filteredProjects]
  );

  const uncuratedMatches = useMemo(
    () => filteredProjects.filter((p) => !p.curated),
    [filteredProjects]
  );

  const hasActiveFilters =
    searchQuery !== "" ||
    selectedIntent !== "all" ||
    selectedGroup !== "all" ||
    sortBy !== "featured";

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedIntent("all");
    setSelectedGroup("all");
    setSortBy("featured");
    router.replace(pathname, { scroll: false });
  };

  const showUncuratedGrid =
    showMore || hasActiveFilters || curatedMatches.length === 0;

  return (
    <div className="space-y-6">
      <Suspense fallback={null}>
        <ParamsSync onSync={handleSync} />
      </Suspense>

      {/* Search Field */}
      <div className="relative">
        <label htmlFor="projects-search-input" className="sr-only">
          Search projects
        </label>
        <Search
          className="w-4 h-4 text-ink-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          strokeWidth={1.5}
        />
        <input
          id="projects-search-input"
          type="search"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          value={searchQuery}
          onChange={(e) => {
            const q = e.target.value;
            setSearchQuery(q);
            pushUrlParams({
              intent: selectedIntent,
              group: selectedGroup,
              sort: sortBy,
              q,
            });
          }}
          placeholder="Search web apps, Windows software, Android tools..."
          className="w-full min-h-[44px] pl-10 pr-11 py-2 rounded-control border border-hairline-strong bg-surface text-[15px] text-ink placeholder:text-ink-secondary focus:outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              pushUrlParams({
                intent: selectedIntent,
                group: selectedGroup,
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

      {/* Primary Question: What do you want to do? */}
      <div className="space-y-2.5">
        <div className="text-[13px] leading-5 font-medium text-ink-secondary">
          What do you want to do?
        </div>
        <div
          role="tablist"
          aria-label="What do you want to do?"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar sm:flex-wrap pb-1"
        >
          {INTENT_OPTIONS.map((opt) => {
            const active = selectedIntent === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedIntent(opt.id);
                  pushUrlParams({
                    intent: opt.id,
                    group: selectedGroup,
                    sort: sortBy,
                    q: searchQuery,
                  });
                }}
                className={`min-h-[40px] px-3.5 rounded-full text-[13px] leading-5 font-medium whitespace-nowrap flex-shrink-0 transition-colors duration-150 ${
                  active
                    ? "bg-accent text-accent-ink"
                    : "bg-surface border border-hairline text-ink-secondary hover:text-ink"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Secondary Row: Category Group + Sort + Count */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-hairline">
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter by category"
            value={selectedGroup}
            onChange={(e) => {
              const group = e.target.value as ProjectGroupId | "all";
              setSelectedGroup(group);
              pushUrlParams({
                intent: selectedIntent,
                group,
                sort: sortBy,
                q: searchQuery,
              });
            }}
            className="min-h-[44px] sm:min-h-[40px] px-3 py-2 rounded-control border border-hairline-strong bg-surface text-[15px] text-ink focus:outline-none"
          >
            {GROUP_OPTIONS.map((g) => (
              <option key={g.id} value={g.id}>
                {g.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Sort projects"
            value={sortBy}
            onChange={(e) => {
              const sort = e.target.value as "featured" | "date" | "name";
              setSortBy(sort);
              pushUrlParams({
                intent: selectedIntent,
                group: selectedGroup,
                sort,
                q: searchQuery,
              });
            }}
            className="min-h-[44px] sm:min-h-[40px] px-3 py-2 rounded-control border border-hairline-strong bg-surface text-[15px] text-ink focus:outline-none"
          >
            <option value="featured">Featured first</option>
            <option value="date">Recently worked on</option>
            <option value="name">A to Z</option>
          </select>
        </div>

        <div className="flex items-center gap-3 text-[13px] leading-5 text-ink-secondary">
          <span>
            {filteredProjects.length}{" "}
            {filteredProjects.length === 1 ? "project" : "projects"}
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

      {/* Results */}
      {filteredProjects.length === 0 ? (
        <EmptyState
          message="No projects match your current selection."
          actionLabel="Clear filters"
          onAction={clearFilters}
        />
      ) : (
        <div className="space-y-12">
          {curatedMatches.length > 0 && (
            <section className="space-y-4">
              <h2 className="sr-only">Curated projects</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {curatedMatches.map((project) => (
                  <ProjectCard key={project.slug} project={project} showVisual />
                ))}
              </div>
            </section>
          )}

          {uncuratedMatches.length > 0 && (
            <section className="pt-6 border-t border-hairline space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="font-serif text-[22px] leading-[30px] font-semibold text-ink">
                    More projects ({uncuratedMatches.length})
                  </h2>
                  <p className="text-[13px] leading-5 text-ink-secondary mt-0.5">
                    Smaller prototypes and utilities indexed from source repositories.
                  </p>
                </div>

                {!hasActiveFilters && curatedMatches.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowMore((prev) => !prev)}
                    aria-expanded={showUncuratedGrid}
                    className={buttonClasses({ variant: "secondary" })}
                  >
                    <span>
                      {showUncuratedGrid
                        ? "Hide list"
                        : `Show ${uncuratedMatches.length} more`}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-150 ${
                        showUncuratedGrid ? "rotate-180" : ""
                      }`}
                      strokeWidth={1.5}
                    />
                  </button>
                )}
              </div>

              {showUncuratedGrid && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {uncuratedMatches.map((project) => (
                    <ProjectCard
                      key={project.slug}
                      project={project}
                      showVisual={false}
                    />
                  ))}
                </div>
              )}
            </section>
          )}
        </div>
      )}
    </div>
  );
}
