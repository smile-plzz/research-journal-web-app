import { ArrowUpRight, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buttonClasses } from "@/components/ui/Button";

interface GetInTouchProps {
  subject?: string;
  heading?: string;
  description?: string;
}

/**
 * Single reusable contact section across About and Project pages.
 */
export function GetInTouch({
  subject = "Inquiry from Research and Projects",
  heading = "Get in touch",
  description = "Questions, feedback, custom builds, or research collaboration? Send an email directly.",
}: GetInTouchProps) {
  const mailHref = `mailto:${siteConfig.author.email}?subject=${encodeURIComponent(subject)}`;

  return (
    <section className="rounded-card border border-hairline bg-surface p-4 sm:p-6 space-y-4">
      <div className="space-y-1.5">
        <h2 className="font-serif text-[22px] leading-[30px] font-semibold text-ink">
          {heading}
        </h2>
        <p className="text-[15px] leading-6 text-ink-secondary">
          {description}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <a href={mailHref} className={buttonClasses({ variant: "primary" })}>
          <Mail className="w-4 h-4" strokeWidth={1.5} />
          <span>Email {siteConfig.author.email}</span>
        </a>
        <a
          href={siteConfig.links.portfolio}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses({ variant: "secondary" })}
        >
          <span>Visit portfolio</span>
          <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
        </a>
      </div>
    </section>
  );
}
