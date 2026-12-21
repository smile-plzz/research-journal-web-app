"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import { Menu, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ThemeToggle } from "./ThemeToggle";
const SearchTrigger = dynamic(
  () =>
    import("@/components/search/SearchOverlay").then((mod) => mod.SearchTrigger),
  { ssr: false, loading: () => <span className="inline-flex min-w-[44px] min-h-[44px] sm:min-h-[40px]" aria-hidden="true" /> }
);
import { BottomSheet } from "@/components/ui/BottomSheet";

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isReadingPage = pathname.startsWith("/works/");

  const isNavItemActive = (href: string) => {
    if (pathname === "/") return false;
    if (href === "/research") {
      return (
        pathname.startsWith("/research") || pathname.startsWith("/works")
      );
    }
    if (href === "/projects") {
      return (
        pathname.startsWith("/projects") || pathname.startsWith("/showcase")
      );
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={`${
          isReadingPage ? "relative" : "sticky top-0"
        } z-40 border-b border-hairline bg-bg/92 backdrop-blur-sm transition-colors duration-150`}
      >
        <div className="max-w-page mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
          {/* Wordmark */}
          <Link
            href="/"
            className="min-h-[44px] inline-flex items-center font-serif text-base sm:text-lg font-semibold tracking-tight text-ink hover:text-accent transition-colors duration-150 truncate"
          >
            {siteConfig.name}
          </Link>

          {/* Desktop Navigation — identical 3 links as mobile */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-1 text-[15px]"
          >
            {siteConfig.nav.map((item) => {
              const active = isNavItemActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`min-h-[40px] px-3 inline-flex items-center rounded-control transition-colors duration-150 ${
                    active
                      ? "font-medium text-accent bg-accent-soft"
                      : "text-ink-secondary hover:text-ink hover:bg-surface-muted"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-1 flex-shrink-0">
            <SearchTrigger />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="md:hidden inline-flex min-w-[44px] min-h-[44px] items-center justify-center rounded-control text-ink-secondary hover:text-ink hover:bg-surface-muted transition-colors duration-150"
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Sheet Navigation — identical 3 links */}
      <BottomSheet
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        title={siteConfig.name}
        subtitle={siteConfig.subtitle}
      >
        <nav aria-label="Mobile navigation" className="space-y-1">
          {siteConfig.nav.map((item) => {
            const active = isNavItemActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`min-h-[48px] px-3 rounded-control flex items-center justify-between text-[15px] transition-colors duration-150 ${
                  active
                    ? "bg-accent-soft font-medium text-accent"
                    : "text-ink-secondary hover:bg-surface-muted hover:text-ink"
                }`}
              >
                <span>{item.label}</span>
              </Link>
            );
          })}

          <div className="pt-3 mt-3 border-t border-hairline space-y-1">
            <a
              href={siteConfig.links.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="min-h-[48px] px-3 rounded-control flex items-center justify-between text-[15px] text-ink-secondary hover:bg-surface-muted hover:text-ink transition-colors duration-150"
            >
              <span>Portfolio</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </a>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="min-h-[48px] px-3 rounded-control flex items-center justify-between text-[15px] text-ink-secondary hover:bg-surface-muted hover:text-ink transition-colors duration-150"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </a>
          </div>
        </nav>
      </BottomSheet>
    </>
  );
}
