import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  certifications,
  journeyTimeline,
  researchCredits,
  researchStatement,
} from "@/config/profile";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buttonClasses } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { GetInTouch } from "@/components/ui/GetInTouch";
import profileData from "@/data/generated/profile.json";
import { ProfileFileSchema } from "@/lib/profile/portfolio";

// Bio, headline and status are synced from the portfolio repo
// (smile-plzz/Ismail_Hossain) by `npm run sync:github`; edit them there.
const { profile } = ProfileFileSchema.parse(profileData);

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, journey timeline, research credits, and how this site works for Md. Ismail Hossain (North South University and Jahangirnagar University).",
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
};

export default function AboutPage() {
  return (
    <div className="max-w-2xl space-y-12">
      <Breadcrumbs items={[{ label: "About" }]} />

      {/* Header with 144px Portrait */}
      <header className="flex flex-col sm:flex-row sm:items-center gap-5 pb-8 border-b border-hairline">
        <Image
          src="/images/portrait.webp"
          alt={`Portrait of ${siteConfig.author.name}`}
          width={144}
          height={144}
          priority
          className="w-28 h-28 sm:w-36 sm:h-36 rounded-full object-cover border border-hairline flex-shrink-0 bg-surface-muted"
        />
        <div className="space-y-1.5 min-w-0">
          <h1 className="font-serif text-[28px] leading-[36px] sm:text-[32px] sm:leading-[40px] font-semibold text-ink tracking-[-0.015em]">
            {siteConfig.author.name}
          </h1>
          <p className="text-[13px] leading-5 text-ink-secondary">
            {siteConfig.author.banglaName}
          </p>
          <p className="text-[15px] leading-6 text-ink-secondary">
            {profile.headline ?? siteConfig.author.expandedRole}
          </p>
          {profile.status && (
            <p className="text-[13px] leading-5 text-ink-secondary">{profile.status}</p>
          )}
          <div className="pt-1 flex flex-wrap gap-x-5">
            <a
              href={siteConfig.links.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 min-h-[36px] text-[15px] font-medium text-accent hover:underline"
            >
              <span>Portfolio</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </a>
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[36px] text-[15px] font-medium text-accent hover:underline"
              >
                <span>Résumé</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Bio & Research Statement */}
      <section className="prose-academic space-y-4">
        {profile.bio.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p>{researchStatement.lead}</p>
        <ul>
          {researchStatement.questions.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
        <p>{researchStatement.musicThread}</p>
      </section>

      {/* Journey Timeline (newest first, 6 entries) */}
      <section className="space-y-6 pt-8 border-t border-hairline">
        <h2 className="font-serif text-[22px] leading-[30px] font-semibold text-ink">
          Journey
        </h2>

        <ol className="relative border-l border-hairline-strong ml-2 space-y-6">
          {journeyTimeline.map((entry) => (
            <li key={`${entry.when}-${entry.title}`} className="pl-6 relative">
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 rounded-full bg-accent absolute -left-[5.5px] top-2 ring-4 ring-bg"
              />
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-[13px] leading-5 text-ink-secondary">
                  <span>{entry.when}</span>
                  <Chip>{entry.kind}</Chip>
                </div>
                <h3 className="font-serif text-lg font-semibold text-ink leading-snug">
                  {entry.title} · {entry.organization}
                </h3>
                <p className="text-[15px] leading-6 text-ink-secondary">
                  {entry.summary}
                </p>
                {entry.link && (
                  <Link
                    href={entry.link.href}
                    className="inline-flex items-center gap-1 min-h-[36px] text-[13px] leading-5 font-medium text-accent hover:underline"
                  >
                    <span>{entry.link.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Certifications */}
      <section className="space-y-4 pt-8 border-t border-hairline">
        <h2 className="font-serif text-[22px] leading-[30px] font-semibold text-ink">
          Certifications
        </h2>
        <ul className="divide-y divide-hairline rounded-card border border-hairline bg-surface">
          {certifications.map((cert) => (
            <li
              key={`${cert.title}-${cert.date}`}
              className="min-h-[56px] px-4 py-3 flex flex-wrap items-center justify-between gap-2"
            >
              <div>
                <div className="text-[15px] font-medium text-ink">
                  {cert.title}
                </div>
                <div className="text-[13px] leading-5 text-ink-secondary">
                  {cert.issuer}
                </div>
              </div>
              <span className="text-[13px] leading-5 text-ink-secondary">
                {cert.date}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Research Credits */}
      <section className="space-y-4 pt-8 border-t border-hairline">
        <h2 className="font-serif text-[22px] leading-[30px] font-semibold text-ink">
          Research credits
        </h2>
        <div className="space-y-3">
          {researchCredits.map((credit) => (
            <Link
              key={credit.workSlug}
              href={
                credit.workKind === "work"
                  ? `/works/${credit.workSlug}`
                  : `/projects/${credit.workSlug}`
              }
              className="block p-4 rounded-card border border-hairline bg-surface hover:border-hairline-strong transition-colors space-y-1"
            >
              <div className="font-serif text-base font-semibold text-ink">
                {credit.workTitle}
              </div>
              <p className="text-[13px] leading-5 text-ink-secondary">
                Supervised by {credit.supervisor} · {credit.department},{" "}
                {credit.institution}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Methodology (folded from /methodology) */}
      <section
        id="how-this-site-works"
        className="space-y-4 pt-8 border-t border-hairline scroll-mt-20"
      >
        <h2 className="font-serif text-[22px] leading-[30px] font-semibold text-ink">
          How this site works
        </h2>
        <div className="space-y-3 text-[15px] leading-6 text-ink-secondary">
          <p>
            GitHub repositories serve as the single, auditable source of truth with zero
            runtime database. A daily automated sync inspects repository metadata,
            normalizes manuscripts and release assets, validates schemas, and commits
            real content updates for static deployment.
          </p>
          <p>
            To maintain academic integrity, the pipeline never fabricates DOIs,
            affiliations, publication dates, or peer-review claims. Missing fields stay
            empty and carry provenance records pointing to{" "}
            <code className="font-mono text-sm">.publication.json</code>,{" "}
            <code className="font-mono text-sm">CITATION.cff</code>,{" "}
            <code className="font-mono text-sm">.zenodo.json</code>, or{" "}
            <code className="font-mono text-sm">README.md</code>.
          </p>
        </div>
      </section>

      {/* Single Contact Component */}
      <GetInTouch />

      {/* Profiles */}
      <section className="space-y-3 pt-6 border-t border-hairline">
        <h2 className="font-serif text-[22px] leading-[30px] font-semibold text-ink">
          Profiles
        </h2>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={siteConfig.links.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses({ variant: "secondary" })}
          >
            <span>Portfolio</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
          </a>
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses({ variant: "secondary" })}
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
          </a>
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses({ variant: "secondary" })}
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
          </a>
        </div>
      </section>
    </div>
  );
}
