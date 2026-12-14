import { getSupervisorForWork } from "@/config/profile";
import type { Work } from "./schema";

export type CitationFormat = "bibtex" | "apa" | "ieee" | "chicago";

export function formatWorkCitation(work: Work, format: CitationFormat): string {
  const authorNames = work.authors.map((a) => a.name).join(", ");
  const year = work.publishedAt
    ? new Date(work.publishedAt).getFullYear()
    : "2026";
  const repoUrl = `https://github.com/smile-plzz/${
    work.editions[0]?.repoName || work.slug
  }`;
  const supervisor = getSupervisorForWork(work.slug);
  const supervisorNote = supervisor
    ? ` Supervised by ${supervisor.supervisor} (${supervisor.institution}).`
    : "";

  switch (format) {
    case "bibtex": {
      const base = work.bibtexCitation || "";
      if (supervisor && base && !base.includes(supervisor.supervisor)) {
        return base.replace(
          /\}$/,
          `,\n  note = {Supervised by ${supervisor.supervisor}, ${supervisor.department}, ${supervisor.institution}}\n}`
        );
      }
      return base;
    }
    case "apa":
      return `${authorNames} (${year}). ${work.title}${
        work.subtitle ? `: ${work.subtitle}` : ""
      }. Research and Projects Archive.${supervisorNote} ${repoUrl}`;
    case "ieee":
      return `${work.authors
        .map((a) => {
          const parts = a.name.split(" ");
          return parts.length > 1
            ? `${parts[0][0]}. ${parts.slice(1).join(" ")}`
            : a.name;
        })
        .join(", ")}, "${work.title}," Research and Projects Archive, ${year}.${supervisorNote} [Online]. Available: ${repoUrl}`;
    case "chicago":
      return `${authorNames}. ${year}. "${work.title}." Research and Projects Archive.${supervisorNote} ${repoUrl}.`;
  }
}
