"use client";

import type { Sport } from "@/data/sports";
import SportIcon from "./SportIcon";

interface SportSidebarProps {
  items: Sport[];
  activeId: string;
  onSelect: (id: string) => void;
  /** Accessible label describing what the sidebar controls. */
  ariaLabel?: string;
}

/**
 * Shared sport category sidebar (project.md §4). Reused by Academies & Events.
 *
 * Left vertical list on ALL breakpoints. It stays pinned in place (sticky under
 * the navbar) while only the content column scrolls. Selecting a sport
 * highlights it and lets the parent decide what happens (scroll-to-section on
 * Academies, section switch on Events).
 *
 * On small screens the rail is narrow: icons always show and labels are hidden
 * below `sm` to save horizontal space; from `sm` up, labels appear too.
 */
export default function SportSidebar({
  items,
  activeId,
  onSelect,
  ariaLabel = "Sports",
}: SportSidebarProps) {
  return (
    <nav aria-label={ariaLabel}>
      <ul className="sticky top-20 space-y-1 pr-1 sm:pr-2">
        {items.map((sport) => {
          const active = sport.id === activeId;
          return (
            <li key={sport.id}>
              <button
                type="button"
                onClick={() => onSelect(sport.id)}
                aria-current={active ? "true" : undefined}
                aria-label={sport.name}
                title={sport.name}
                className={`flex w-full items-center justify-center gap-3 rounded-lg px-2 py-2.5 text-left text-sm font-medium transition-colors sm:justify-start sm:px-3 ${
                  active
                    ? "bg-accent text-white"
                    : "text-content-muted hover:bg-surface hover:text-content"
                }`}
              >
                <SportIcon icon={sport.icon} className="h-5 w-5 shrink-0" />
                <span className="hidden truncate sm:inline">{sport.name}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
