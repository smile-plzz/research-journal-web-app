import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-hairline mt-16 py-8 text-[15px] text-ink-secondary">
      <div className="max-w-page mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link
            href="/research"
            className="inline-flex items-center min-h-[44px] hover:text-ink transition-colors duration-150"
          >
            Research
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center min-h-[44px] hover:text-ink transition-colors duration-150"
          >
            Projects
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center min-h-[44px] hover:text-ink transition-colors duration-150"
          >
            About
          </Link>
          <a
            href={siteConfig.links.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] hover:text-ink transition-colors duration-150"
          >
            Portfolio
          </a>
          <a
            href="/feed-all.xml"
            className="inline-flex items-center min-h-[44px] hover:text-ink transition-colors duration-150"
          >
            RSS
          </a>
        </nav>

        <p className="text-[13px] leading-5 text-ink-secondary">
          © {new Date().getFullYear()} {siteConfig.author.name}
        </p>
      </div>
    </footer>
  );
}
