import type { Metadata } from "next";
import { getAllWorks } from "@/lib/catalog/queries";
import { JournalSearch } from "@/components/search/JournalSearch";
import { WorkCardData } from "@/components/publication/PublicationCard";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Academic theses, critical game studies monographs, spatial public health studies, and empirical investigations by Md. Ismail Hossain.",
  alternates: {
    canonical: `${siteConfig.url}/research`,
    types: {
      "application/rss+xml": `${siteConfig.url}/feed.xml`,
    },
  },
};

export default function ResearchPage() {
  const allWorks = getAllWorks();

  const workCards: WorkCardData[] = allWorks.map((w) => ({
    id: w.id,
    slug: w.slug,
    title: w.title,
    subtitle: w.subtitle,
    // The ingestion placeholder says nothing about the work; keep it off cards.
    abstract: w.abstractProvenance?.method === "heuristic-derived" ? "" : w.abstract,
    domainId: w.domainId,
    keywords: w.keywords,
    type: w.type,
    status: w.status,
    publishedAt: w.publishedAt,
    lastPushedAt: w.lastPushedAt,
    featured: w.featured,
    readingTimeMinutes: w.readingTimeMinutes,
    authors: w.authors.slice(0, 1),
    editions: w.editions,
  }));

  return (
    <div className="space-y-8">
      <header className="space-y-2 pb-6 border-b border-hairline">
        <h1 className="font-serif text-[28px] leading-[36px] sm:text-[32px] sm:leading-[40px] font-semibold text-ink tracking-[-0.015em]">
          Research
        </h1>
        <p className="text-[15px] leading-6 text-ink-secondary max-w-2xl">
          {allWorks.length} theses, monographs, and empirical studies archived directly from their source repositories.
        </p>
      </header>

      <JournalSearch initialWorks={workCards} />
    </div>
  );
}
