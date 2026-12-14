import type { ProjectCategory } from "@/lib/showcase/schema";
import { CategoryIcon } from "./CategoryVisuals";

interface ProjectCoverTileProps {
  name: string;
  category: ProjectCategory;
  className?: string;
}

function extractInitials(name: string): string {
  const cleaned = name
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (cleaned.length === 0) return "PR";
  if (cleaned.length === 1) return cleaned[0].slice(0, 2).toUpperCase();
  return `${cleaned[0][0]}${cleaned[1][0]}`.toUpperCase();
}

/**
 * Generated 16:10 tile for projects without a cover screenshot:
 * project initials on --surface-muted alongside the category icon.
 */
export function ProjectCoverTile({
  name,
  category,
  className = "",
}: ProjectCoverTileProps) {
  const initials = extractInitials(name);

  return (
    <div
      aria-hidden="true"
      className={`w-full aspect-[16/10] rounded-lg bg-surface-muted border border-hairline flex items-center justify-between px-5 py-4 ${className}`.trim()}
    >
      <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
        {initials}
      </span>
      <span className="inline-flex items-center justify-center w-10 h-10 rounded-control bg-surface border border-hairline text-ink-secondary">
        <CategoryIcon category={category} className="w-5 h-5" />
      </span>
    </div>
  );
}
