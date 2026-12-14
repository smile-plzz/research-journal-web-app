import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Work } from "@/lib/catalog/schema";
import { getDomainById } from "@/config/domains";
import { ChipList } from "@/components/ui/Chip";

export type WorkCardData = Pick<
  Work,
  | "id"
  | "slug"
  | "title"
  | "subtitle"
  | "abstract"
  | "domainId"
  | "keywords"
  | "type"
  | "status"
  | "publishedAt"
  | "lastPushedAt"
  | "featured"
  | "readingTimeMinutes"
  | "authors"
  | "editions"
>;

interface PublicationCardProps {
  work: WorkCardData;
}

const TYPE_LABELS: Record<Work["type"], string> = {
  thesis: "Thesis",
  "research-monograph": "Monograph",
  "empirical-study": "Empirical study",
  "technical-report": "Technical report",
  "computational-study": "Computational study",
  "working-paper": "Working paper",
};

export function PublicationCard({ work }: PublicationCardProps) {
  const domain = getDomainById(work.domainId);
  const year = new Date(work.publishedAt || work.lastPushedAt).getFullYear();

  const metaParts = [
    domain?.shortName,
    TYPE_LABELS[work.type] || work.status,
    Number.isNaN(year) ? null : String(year),
    work.readingTimeMinutes ? `${work.readingTimeMinutes} min` : null,
  ].filter(Boolean);

  return (
    <Link
      href={`/works/${work.slug}`}
      className="group rounded-card border border-hairline bg-surface hover:border-hairline-strong transition-colors duration-150 ease-out p-4 sm:p-6 flex flex-col justify-between gap-4"
    >
      <div className="space-y-3">
        <div className="text-[13px] leading-5 text-ink-secondary line-clamp-2">
          {metaParts.join(" · ")}
        </div>

        <div className="space-y-1.5">
          <h3 className="font-serif text-lg font-semibold text-ink leading-snug line-clamp-3 group-hover:text-accent transition-colors duration-150">
            {work.title}
          </h3>
          {work.abstract && (
            <p className="text-[15px] leading-6 text-ink-secondary line-clamp-3">
              {work.abstract}
            </p>
          )}
        </div>

        <ChipList items={work.keywords} maxVisible={3} />
      </div>

      <div className="pt-3 border-t border-hairline flex items-center justify-between gap-3">
        <span className="text-[13px] leading-5 text-ink-secondary truncate">
          {work.authors[0]?.name}
          {work.editions.length > 1 ? ` · ${work.editions.length} editions` : ""}
        </span>
        <span className="inline-flex items-center gap-1 text-[15px] font-medium text-accent flex-shrink-0">
          <span>Read</span>
          <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
        </span>
      </div>
    </Link>
  );
}
