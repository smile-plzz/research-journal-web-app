import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getAllWorks } from "@/lib/catalog/queries";
import { getAllProjects } from "@/lib/showcase/queries";
import { getDomainById } from "@/config/domains";
import { researchStatement } from "@/config/profile";
import { siteConfig } from "@/config/site";
import { formatRelativeDate } from "@/lib/format-date";
import { getNowNote, pickStartHereItems } from "@/lib/start-here";
import { getCategoryMeta } from "@/lib/showcase/schema";
import { ListRow } from "@/components/ui/ListRow";
import { ProjectCoverTile } from "@/components/showcase/ProjectCoverTile";

export const revalidate = 3600;

interface RecentItem {
  id: string;
  title: string;
  meta: string;
  href: string;
  timestamp: string;
}

export default function HomePage() {
  const allWorks = getAllWorks();
  const allProjects = getAllProjects();
  const startHere = pickStartHereItems(allWorks, allProjects);
  const nowNote = getNowNote();

  const recentItems: RecentItem[] = [
    ...allWorks.map((w) => {
      const rel = formatRelativeDate(w.lastPushedAt);
      return {
        id: `work-${w.slug}`,
        title: w.title,
        meta: rel ? `Research · Worked on ${rel}` : "Research",
        href: `/works/${w.slug}`,
        timestamp: w.lastPushedAt,
      };
    }),
    ...allProjects.map((p) => {
      const rel = formatRelativeDate(p.updatedAt);
      return {
        id: `project-${p.slug}`,
        title: p.name,
        meta: rel ? `Projects · Worked on ${rel}` : "Projects",
        href: `/projects/${p.slug}`,
        timestamp: p.updatedAt,
      };
    }),
  ]
    .sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    )
    .slice(0, 6);

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Intro: Portrait, Name, Role, Portfolio Link, Research Statement */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
          <Image
            src="/images/portrait.webp"
            alt={`Portrait of ${siteConfig.author.name}`}
            width={96}
            height={96}
            priority
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border border-hairline flex-shrink-0 bg-surface-muted"
          />
          <div className="space-y-1.5 min-w-0">
            <h1 className="font-serif text-[32px] leading-[40px] sm:text-[40px] sm:leading-[48px] font-semibold text-ink tracking-[-0.02em]">
              {siteConfig.author.name}
            </h1>
            <p className="text-[15px] leading-6 text-ink-secondary">
              {siteConfig.author.role}
            </p>
            <div className="pt-0.5">
              <a
                href={siteConfig.links.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[36px] text-[15px] font-medium text-accent hover:underline"
              >
                <span>Portfolio and CV</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        {/* Research Statement */}
        <div className="max-w-2xl space-y-2 text-[15px] leading-6 text-ink-secondary">
          <p className="text-ink font-medium">{researchStatement.lead}</p>
          <ul className="space-y-1 list-disc pl-5">
            {researchStatement.questions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
          <p className="pt-1">{researchStatement.musicThread}</p>
        </div>
      </section>

      {/* Start Here: 1 work + 2 curated projects rotated hourly */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-hairline">
          <h2 className="font-serif text-[22px] leading-[30px] font-semibold text-ink">
            Start here
          </h2>
          <span className="text-[13px] leading-5 text-ink-secondary">
            Rotated hourly
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {startHere.work && (
            <Link
              href={`/works/${startHere.work.slug}`}
              className="group rounded-card border border-hairline bg-surface hover:border-hairline-strong transition-colors duration-150 ease-out p-4 sm:p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="text-[13px] leading-5 text-ink-secondary">
                  Research ·{" "}
                  {getDomainById(startHere.work.domainId)?.shortName ||
                    startHere.work.status}
                </div>
                <h3 className="font-serif text-lg font-semibold text-ink leading-snug line-clamp-2 group-hover:text-accent transition-colors duration-150">
                  {startHere.work.title}
                </h3>
                <p className="text-[15px] leading-6 text-ink-secondary line-clamp-2">
                  {startHere.work.abstract}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-[15px] font-medium text-accent pt-2 border-t border-hairline">
                <span>Read paper</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </span>
            </Link>
          )}

          {startHere.projects.map((project) => {
            const cat = getCategoryMeta(project.category);
            return (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group rounded-card border border-hairline bg-surface hover:border-hairline-strong transition-colors duration-150 ease-out p-4 sm:p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  {project.cover ? (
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
                    <ProjectCoverTile
                      name={project.name}
                      category={project.category}
                    />
                  )}
                  <div className="text-[13px] leading-5 text-ink-secondary">
                    Projects · {cat.groupLabel}
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-ink leading-snug line-clamp-2 group-hover:text-accent transition-colors duration-150">
                    {project.name}
                  </h3>
                  <p className="text-[15px] leading-6 text-ink-secondary line-clamp-1">
                    {project.tagline || project.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-[15px] font-medium text-accent pt-2 border-t border-hairline">
                  <span>{project.liveUrl ? "Open app" : "View project"}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Two Door Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          href="/research"
          className="group rounded-card border border-hairline bg-surface hover:border-hairline-strong transition-colors duration-150 ease-out p-4 sm:p-6 flex flex-col justify-between gap-4"
        >
          <div className="space-y-2">
            <div className="text-[13px] leading-5 text-ink-secondary">
              Research · {allWorks.length} works
            </div>
            <h2 className="font-serif text-[22px] leading-[30px] font-semibold text-ink">
              Research Archive
            </h2>
            <p className="text-[15px] leading-6 text-ink-secondary">
              Master&apos;s theses, game studies monographs, public health GIS studies, and
              empirical investigations.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[15px] font-medium text-accent">
            <span>Browse research</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </span>
        </Link>

        <Link
          href="/projects"
          className="group rounded-card border border-hairline bg-surface hover:border-hairline-strong transition-colors duration-150 ease-out p-4 sm:p-6 flex flex-col justify-between gap-4"
        >
          <div className="space-y-2">
            <div className="text-[13px] leading-5 text-ink-secondary">
              Projects · {allProjects.length} projects
            </div>
            <h2 className="font-serif text-[22px] leading-[30px] font-semibold text-ink">
              Software Projects
            </h2>
            <p className="text-[15px] leading-6 text-ink-secondary">
              Browser-ready web apps and direct Windows or Android downloads with no developer
              setup needed.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[15px] font-medium text-accent">
            <span>Browse projects</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </span>
        </Link>
      </section>

      {/* Now Section */}
      {nowNote && (
        <section className="rounded-card border border-hairline bg-surface p-4 sm:p-6 space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-serif text-[22px] leading-[30px] font-semibold text-ink">
              What I&apos;m working on
            </h2>
            {nowNote.updated && (
              <span className="text-[13px] leading-5 text-ink-secondary">
                Updated {nowNote.updated}
              </span>
            )}
          </div>
          <p className="text-[15px] leading-6 text-ink-secondary max-w-2xl">
            {nowNote.body}
          </p>
        </section>
      )}

      {/* Recently Worked On: 6 most recent items across both sections */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-hairline">
          <h2 className="font-serif text-[22px] leading-[30px] font-semibold text-ink">
            Recently worked on
          </h2>
          <Link
            href="/projects"
            className="text-[13px] leading-5 text-ink-secondary hover:text-ink transition-colors"
          >
            All projects
          </Link>
        </div>

        <ul className="divide-y divide-hairline rounded-card border border-hairline bg-surface overflow-hidden">
          {recentItems.map((item) => (
            <li key={item.id}>
              <ListRow
                title={item.title}
                meta={item.meta}
                href={item.href}
              />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
