import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/lib/showcase/schema";
import { PROJECT_STATUS_META, getCategoryMeta } from "@/lib/showcase/meta";
import { formatRelativeDate } from "@/lib/format-date";
import { ChipList } from "@/components/ui/Chip";
import { ProjectCoverTile } from "./ProjectCoverTile";

export type ProjectCardData = Pick<
  Project,
  | "slug"
  | "name"
  | "tagline"
  | "description"
  | "category"
  | "status"
  | "platforms"
  | "tech"
  | "cover"
  | "liveUrl"
  | "downloads"
  | "updatedAt"
  | "curated"
  | "featured"
  | "order"
>;

interface ProjectCardProps {
  project: ProjectCardData;
  showVisual?: boolean;
}

export function ProjectCard({ project, showVisual = true }: ProjectCardProps) {
  const categoryMeta = getCategoryMeta(project.category);
  const statusMeta = PROJECT_STATUS_META[project.status];
  const primaryDownload = project.downloads[0];
  const summaryText =
    project.tagline ||
    project.description ||
    "Open details to see how it works.";
  const updatedLabel = formatRelativeDate(project.updatedAt);

  const actionLabel = project.liveUrl
    ? "Open app"
    : primaryDownload
    ? "Download"
    : "View project";

  const metaParts = [
    categoryMeta.groupLabel,
    statusMeta.label,
    updatedLabel ? `Worked on ${updatedLabel}` : null,
  ].filter(Boolean);

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group rounded-card border border-hairline bg-surface hover:border-hairline-strong transition-colors duration-150 ease-out p-4 sm:p-6 flex flex-col justify-between gap-4"
    >
      <div className="space-y-3">
        {showVisual &&
          (project.cover ? (
            <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden bg-surface-muted border border-hairline">
              <Image
                src={project.cover}
                alt={`${project.name} preview`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
          ) : (
            <ProjectCoverTile name={project.name} category={project.category} />
          ))}

        <div className="text-[13px] leading-5 text-ink-secondary truncate">
          {metaParts.join(" · ")}
        </div>

        <div className="space-y-1">
          <h3 className="font-serif text-lg font-semibold text-ink leading-snug line-clamp-2 group-hover:text-accent transition-colors duration-150">
            {project.name}
          </h3>
          <p className="text-[15px] leading-6 text-ink-secondary line-clamp-1">
            {summaryText}
          </p>
        </div>

        <ChipList items={project.tech} maxVisible={3} />
      </div>

      <div className="pt-3 border-t border-hairline flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 text-[15px] font-medium text-accent">
          <span>{actionLabel}</span>
          <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
        </span>
      </div>
    </Link>
  );
}
