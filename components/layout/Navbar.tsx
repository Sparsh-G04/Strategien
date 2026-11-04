"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_ITEMS } from "@/data/nav";
import { SITE_NAME, SITE_TAGLINE1 } from "@/lib/constants";
import MobileMenu from "./MobileMenu";

/**
 * Sticky top navigation. Shows all 7 tabs on tablet+ (md:) and collapses to a
 * hamburger-triggered MobileMenu below that breakpoint.
 */
export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        {/* Brand / logo (placeholder wordmark until real logo arrives) */}
        <Link
          href="/"
          className="flex items-center gap-2"
          aria-label={`${SITE_NAME} home`}
        >
          <img
            src="/logo.png"
            alt={`${SITE_NAME} logo`}
            className="h-12 w-13 rounded-lg"
          />

          <span className="flex flex-col leading-tight">
            <span className="text-lg font-bold text-content">{SITE_NAME}</span>
            <span className="text-[11px] font-medium text-content-muted">
              {SITE_TAGLINE1}
            </span>
          </span>
        </Link>


        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`rounded-md px-3 py-2 text-sm font-medium ${isActive(item.href)
                    ? "text-accent-hover"
                    : "text-content-muted hover:text-content"
                    }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-content hover:bg-surface md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <svg
            className="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      <div id="mobile-menu">
        <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} activePath={pathname} />
      </div>
    </header>
  );
}
