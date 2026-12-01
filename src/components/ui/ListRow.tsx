import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface ListRowProps {
  title: string;
  meta: string;
  href: string;
  external?: boolean;
  badge?: string;
}

/**
 * Minimum 56px list row with title, one metadata line, and trailing chevron.
 * Used for Recently worked on, editions, and secondary downloads.
 */
export function ListRow({
  title,
  meta,
  href,
  external = false,
  badge,
}: ListRowProps) {
  const content = (
    <>
      <div className="min-w-0 flex-1 space-y-0.5">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-serif text-base font-semibold text-ink truncate">
            {title}
          </span>
          {badge && (
            <span className="flex-shrink-0 text-[13px] leading-5 text-ink-secondary">
              · {badge}
            </span>
          )}
        </div>
        <p className="text-[13px] leading-5 text-ink-secondary truncate">
          {meta}
        </p>
      </div>
      <ChevronRight
        className="w-4 h-4 text-ink-secondary flex-shrink-0"
        strokeWidth={1.5}
        aria-hidden="true"
      />
    </>
  );

  const rowClass =
    "min-h-[56px] px-4 sm:px-5 py-3 flex items-center justify-between gap-4 hover:bg-surface-muted/60 transition-colors duration-150 ease-out";

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={rowClass}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={rowClass}>
      {content}
    </Link>
  );
}
