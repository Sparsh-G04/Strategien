"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { NAV_ITEMS } from "@/data/nav";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  activePath: string;
}

/**
 * Slide-down mobile navigation panel. Rendered below the tablet breakpoint.
 * Closes on Escape, on link click, and on backdrop click. Focus moves to the
 * first link when opened for keyboard users.
 */
export default function MobileMenu({ open, onClose, activePath }: MobileMenuProps) {
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    firstLinkRef.current?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="md:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="fixed inset-0 top-16 z-40 bg-black/60"
      />
      <nav className="fixed inset-x-0 top-16 z-50 border-b border-border bg-background-alt shadow-lg animate-slide-up">
        <ul className="container-page flex flex-col py-2">
          {NAV_ITEMS.map((item, i) => {
            const isActive =
              item.href === "/"
                ? activePath === "/"
                : activePath.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={item.href}
                  onClick={onClose}
                  aria-current={isActive ? "page" : undefined}
                  className={`block rounded-md px-3 py-3 text-base font-medium ${
                    isActive
                      ? "bg-surface text-accent-hover"
                      : "text-content hover:bg-surface hover:text-accent-hover"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
