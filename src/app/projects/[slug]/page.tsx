import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ExternalLink,
} from "lucide-react";
import {
  getAllProjects,
  getProjectBySlug,
  getProjectReadme,
  getRelatedProjects,
  getRelatedWorksForProject,
} from "@/lib/showcase/queries";
import {
  PROJECT_PLATFORM_LABELS,
  PROJECT_STATUS_META,
  getCategoryMeta,
} from "@/lib/showcase/schema";
import { getSupervisorForProject } from "@/config/profile";
import { formatRelativeDate } from "@/lib/format-date";
import { siteConfig } from "@/config/site";
import { DownloadPanel } from "@/components/showcase/DownloadPanel";
import { PrimaryProjectAction } from "@/components/showcase/PrimaryProjectAction";
import { ProjectCard } from "@/components/showcase/ProjectCard";
import { ProjectCoverTile } from "@/components/showcase/ProjectCoverTile";
import { ServerMarkdown } from "@/components/markdown/ServerMarkdown";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Chip, ChipList } from "@/components/ui/Chip";
import { GetInTouch } from "@/components/ui/GetInTouch";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  const description =
    project.tagline ||
    project.description.slice(0, 155) ||
    `${project.name} by Md. Ismail Hossain.`;

  return {
    title: `${project.name} | Projects`,
    description,
    alternates: {
      canonical: `${siteConfig.url}/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} | ${siteConfig.name}`,
      description,
      siteName: siteConfig.name,
      type: "website",
      url: `${siteConfig.url}/projects/${project.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | ${siteConfig.name}`,
      description,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const allProjects = getAllProjects();
  const navPool = project.curated
    ? allProjects.filter((p) => p.curated)
    : allProjects;
  const currentIndex = navPool.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? navPool[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < navPool.length - 1
      ? navPool[currentIndex + 1]
      : null;

  const categoryMeta = getCategoryMeta(project.category);
  const statusMeta = PROJECT_STATUS_META[project.status];
  const readmeContent = getProjectReadme(project.slug);
  const relatedProjects = getRelatedProjects(project, 3);
  const relatedWorks = getRelatedWorksForProject(project);
  const supervisorCredit = getSupervisorForProject(project.slug);
  const primaryDownload = project.downloads[0];
  const updatedLabel = formatRelativeDate(project.updatedAt);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.name,
    description: project.tagline || project.description,
    applicationCategory: categoryMeta.groupLabel,
    operatingSystem:
      project.platforms.length > 0
        ? project.platforms.map((p) => PROJECT_PLATFORM_LABELS[p] || p).join(", ")
        : "Web",
    url: project.liveUrl || `${siteConfig.url}/projects/${project.slug}`,
    downloadUrl: primaryDownload?.url,
    softwareVersion: project.releaseInfo?.tag,
    author: {
      "@type": "Person",
      name: siteConfig.author.name,
      url: siteConfig.links.portfolio,
      sameAs: [
        siteConfig.links.portfolio,
        siteConfig.links.github,
        siteConfig.links.linkedin,
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="max-w-3xl mx-auto space-y-12">
        <Breadcrumbs
          items={[
            { label: "Projects", href: "/projects" },
            { label: project.name },
          ]}
        />

        {/* Hero: Visual, Name, One-line Tagline, One Primary Button */}
        <header className="space-y-6">
          {project.cover ? (
            <div className="rounded-lg overflow-hidden border border-hairline bg-surface-muted">
              <div className="relative w-full aspect-[16/10]">
                <Image
                  src={project.cover}
                  alt={`${project.name} preview`}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
              </div>
            </div>
          ) : (
            <ProjectCoverTile name={project.name} category={project.category} />
          )}

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] leading-5 text-ink-secondary">
              <span>{categoryMeta.groupLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{statusMeta.label}</span>
              {updatedLabel && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Worked on {updatedLabel}</span>
                </>
              )}
            </div>

            <h1 className="font-serif text-[28px] leading-[36px] sm:text-[32px] sm:leading-[40px] font-semibold text-ink tracking-[-0.015em]">
              {project.name}
            </h1>

            {project.tagline && (
              <p className="text-[15px] sm:text-base leading-6 text-ink-secondary">
                {project.tagline}
              </p>
            )}

            <div className="text-[13px] leading-5 text-ink-secondary flex flex-wrap items-center gap-x-2 gap-y-1">
              <a
                href={siteConfig.links.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-ink hover:text-accent transition-colors"
              >
                <span>By {siteConfig.author.name}</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </a>
              {supervisorCredit && (
                <span>
                  · Supervised by {supervisorCredit.supervisor} (
                  {supervisorCredit.institution})
                </span>
              )}
            </div>
          </div>

          <PrimaryProjectAction
            liveUrl={project.liveUrl}
            downloads={project.downloads}
            repoUrl={project.repo.url}
          />
        </header>

        {/* Block 1: What it does */}
        {(project.description ||
          project.whyBuilt ||
          project.features.length > 0) && (
          <section className="space-y-4 pt-8 border-t border-hairline">
            <h2 className="font-serif text-[22px] leading-[30px] font-semibold text-ink">
              What it does
            </h2>
            {project.description && (
              <p className="text-[15px] leading-6 text-ink-secondary">
                {project.description}
              </p>
            )}
            {project.whyBuilt && (
              <p className="text-[15px] leading-6 text-ink border-l-2 border-accent pl-4">
                <span className="font-medium">Why I built this:</span>{" "}
                {project.whyBuilt}
              </p>
            )}
            {project.features.length > 0 && (
              <ul className="space-y-2 text-[15px] leading-6 text-ink">
                {project.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-accent flex-shrink-0 mt-1"
                      strokeWidth={1.5}
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {/* Block 2 & 3: How to use it (+ Is this safe collapsed) */}
        <section
          id="how-to-use"
          className="space-y-4 pt-8 border-t border-hairline scroll-mt-20"
        >
          <h2 className="font-serif text-[22px] leading-[30px] font-semibold text-ink">
            How to use it
          </h2>

          {project.downloads.length > 0 ? (
            <DownloadPanel
              downloads={project.downloads}
              releaseInfo={project.releaseInfo}
              safetyNote={project.safetyNote || project.downloads.length > 0}
              platforms={project.platforms}
              projectName={project.name}
              repoUrl={project.repo.url}
            />
          ) : project.liveUrl ? (
            <p className="text-[15px] leading-6 text-ink-secondary">
              Runs in your browser with no install or account required. Select{" "}
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline underline-offset-2"
              >
                Open app
              </a>{" "}
              above to launch it.
            </p>
          ) : (
            <p className="text-[15px] leading-6 text-ink-secondary">
              No prebuilt installer or hosted demo is published yet. Setup steps are
              inside the developer documentation below.
            </p>
          )}
        </section>

        {/* Screenshots when available */}
        {project.screenshots.length > 0 && (
          <section className="space-y-4 pt-8 border-t border-hairline">
            <h2 className="font-serif text-[22px] leading-[30px] font-semibold text-ink">
              Screenshots
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.screenshots.map((src, idx) => (
                <figure
                  key={src}
                  className="rounded-lg overflow-hidden border border-hairline bg-surface-muted"
                >
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={src}
                      alt={
                        project.screenshotAlts?.[idx] ||
                        `${project.name} screenshot ${idx + 1}`
                      }
                      fill
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="object-cover"
                    />
                  </div>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Related Research (when cross-links exist) */}
        {(relatedWorks.length > 0 || relatedProjects.length > 0) && (
          <section className="space-y-6 pt-8 border-t border-hairline">
            {relatedWorks.length > 0 && (
              <div className="space-y-3">
                <h2 className="font-serif text-[22px] leading-[30px] font-semibold text-ink">
                  Related research
                </h2>
                <div className="space-y-3">
                  {relatedWorks.map((work) => (
                    <Link
                      key={work.slug}
                      href={`/works/${work.slug}`}
                      className="block p-4 rounded-card border border-hairline bg-surface hover:border-hairline-strong transition-colors"
                    >
                      <div className="text-[13px] leading-5 text-ink-secondary mb-1">
                        {work.status}
                      </div>
                      <div className="font-serif font-semibold text-base text-ink">
                        {work.title}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {relatedProjects.length > 0 && (
              <div className="space-y-3">
                <h2 className="font-serif text-[22px] leading-[30px] font-semibold text-ink">
                  Related projects
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {relatedProjects.map((rel) => (
                    <ProjectCard key={rel.slug} project={rel} showVisual={false} />
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Collapsed Developer Documentation */}
        <section id="for-developers" className="pt-8 border-t border-hairline">
          <details className="group rounded-card border border-hairline bg-surface">
            <summary className="list-none cursor-pointer px-4 sm:px-5 py-3.5 min-h-[48px] flex items-center justify-between gap-4 select-none">
              <div>
                <span className="font-serif font-semibold text-base text-ink block">
                  Developer details and README
                </span>
                <span className="text-[13px] leading-5 text-ink-secondary">
                  Tech stack, license, source repository, and README
                </span>
              </div>
              <ChevronDown
                className="w-4 h-4 text-ink-secondary transition-transform duration-150 group-open:rotate-180 flex-shrink-0"
                strokeWidth={1.5}
              />
            </summary>

            <div className="px-4 sm:px-5 pb-6 pt-4 border-t border-hairline space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-[15px]">
                <div className="space-y-1.5">
                  <span className="block text-[13px] leading-5 text-ink-secondary">
                    Stack
                  </span>
                  {project.tech.length > 0 ? (
                    <ChipList items={project.tech} maxVisible={3} />
                  ) : (
                    <Chip>Not specified</Chip>
                  )}
                </div>

                <div className="space-y-1.5">
                  <span className="block text-[13px] leading-5 text-ink-secondary">
                    License
                  </span>
                  <span className="text-[15px] text-ink">
                    {project.repo.license || "See repository"}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <span className="block text-[13px] leading-5 text-ink-secondary">
                    Source
                  </span>
                  <a
                    href={project.repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-accent hover:underline break-all"
                  >
                    <span>
                      {project.repo.owner}/{project.repo.name}
                    </span>
                    <ExternalLink
                      className="w-3.5 h-3.5 flex-shrink-0"
                      strokeWidth={1.5}
                    />
                  </a>
                </div>
              </div>

              {readmeContent && (
                <div className="pt-4 border-t border-hairline prose-academic">
                  <ServerMarkdown
                    content={readmeContent}
                    repoContext={{
                      owner: project.repo.owner,
                      name: project.repo.name,
                      defaultBranch: project.repo.defaultBranch,
                    }}
                    stripLeadingHeading
                    stripAiStudioBanner
                    baseHeadingLevel={2}
                  />
                </div>
              )}
            </div>
          </details>
        </section>

        {/* Single Contact Component */}
        <GetInTouch
          subject={`About: ${project.name}`}
          description={`Have a question, bug report, or request about ${project.name}? Send an email directly.`}
        />

        {/* Quiet Prev / Next */}
        {(prevProject || nextProject) && (
          <nav
            aria-label="Neighboring projects"
            className="pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="min-h-[44px] p-4 rounded-card border border-hairline bg-surface hover:border-hairline-strong transition-colors text-left"
              >
                <span className="inline-flex items-center gap-1 text-[13px] leading-5 text-ink-secondary">
                  <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
                  Previous
                </span>
                <p className="mt-1 font-serif text-[15px] font-semibold text-ink truncate">
                  {prevProject.name}
                </p>
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="min-h-[44px] p-4 rounded-card border border-hairline bg-surface hover:border-hairline-strong transition-colors text-left sm:text-right"
              >
                <span className="inline-flex items-center gap-1 text-[13px] leading-5 text-ink-secondary">
                  Next
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </span>
                <p className="mt-1 font-serif text-[15px] font-semibold text-ink truncate">
                  {nextProject.name}
                </p>
              </Link>
            )}
          </nav>
        )}
      </article>
    </>
  );
}
