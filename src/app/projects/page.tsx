import type { Metadata } from "next";
import { getAllProjects } from "@/lib/showcase/queries";
import { ShowcaseBrowser } from "@/components/showcase/ShowcaseBrowser";
import { ProjectCardData } from "@/components/showcase/ProjectCard";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Web apps, desktop software, and mobile tools built by Md. Ismail Hossain. Use in your browser or download directly.",
  alternates: {
    canonical: `${siteConfig.url}/projects`,
    types: {
      "application/rss+xml": `${siteConfig.url}/showcase/feed.xml`,
    },
  },
  openGraph: {
    title: `Projects | ${siteConfig.name}`,
    description:
      "Web apps, Windows software, Android TV apps, and everyday tools you can use live or download directly.",
    siteName: siteConfig.name,
    url: `${siteConfig.url}/projects`,
    type: "website",
  },
};

export default function ProjectsPage() {
  const allProjects = getAllProjects();
  const liveCount = allProjects.filter((p) => Boolean(p.liveUrl)).length;
  const downloadCount = allProjects.filter((p) => p.downloads.length > 0).length;

  const projectCards: ProjectCardData[] = allProjects.map((p) => ({
    slug: p.slug,
    name: p.name,
    tagline: p.tagline,
    description: p.description,
    category: p.category,
    status: p.status,
    platforms: p.platforms,
    tech: p.tech,
    cover: p.cover,
    liveUrl: p.liveUrl,
    downloads: p.downloads.slice(0, 1),
    updatedAt: p.updatedAt,
    curated: p.curated,
    featured: p.featured,
    order: p.order,
  }));

  return (
    <div className="space-y-8">
      <header className="space-y-2 pb-6 border-b border-hairline">
        <h1 className="font-serif text-[28px] leading-[36px] sm:text-[32px] sm:leading-[40px] font-semibold text-ink tracking-[-0.015em]">
          Projects
        </h1>
        <p className="text-[15px] leading-6 text-ink-secondary max-w-2xl">
          Web apps you can try right away and desktop or Android software you can download directly.
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] leading-5 text-ink-secondary">
          <span>{allProjects.length} projects</span>
          <span aria-hidden="true">·</span>
          <span>{liveCount} in browser</span>
          <span aria-hidden="true">·</span>
          <span>{downloadCount} direct downloads</span>
        </div>
      </header>

      <ShowcaseBrowser initialProjects={projectCards} />
    </div>
  );
}
