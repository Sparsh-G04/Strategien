"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export interface EventItem {
  id: string;
  title: string;
  desc: string;
  thumbnails: string[];
  /** Event month in "YYYY-MM" form (e.g. "2026-07"). Shown as "Month YYYY". */
  date?: string;
}

/** Formats a "YYYY-MM" string as "July 2026". Returns null if unparseable. */
function formatMonthYear(date?: string): string | null {
  if (!date) return null;
  const [year, month] = date.split("-").map(Number);
  if (!year || !month || month < 1 || month > 12) return null;
  const d = new Date(year, month - 1, 1);
  return d.toLocaleDateString(undefined, { month: "long", year: "numeric" });
}

/**
 * Event card: thumbnail(s) + description + a share button.
 * Sharing uses the Web Share API ONLY (project.md §3.4) to share the event's
 * detail page URL. No fallback share UI — if navigator.share is unavailable,
 * the button is hidden.
 */
export default function EventCard({ event }: { event: EventItem }) {
  const monthYear = formatMonthYear(event.date);

  // undefined = not yet checked (SSR); true/false after mount.
  const [canShare, setCanShare] = useState<boolean | undefined>(undefined);

  // Determine share support on the client only.
  if (canShare === undefined && typeof navigator !== "undefined") {
    setCanShare(typeof navigator.share === "function");
  }

  const handleShare = async () => {
    const url = `${window.location.origin}/events/${event.id}`;
    try {
      await navigator.share({
        title: event.title,
        text: event.desc,
        url,
      });
    } catch {
      // User cancelled or share failed — nothing to do (no fallback per spec).
    }
  };

  return (
    <article className="card flex flex-col overflow-hidden">
      <Link href={`/events/${event.id}`} className="group block">
        <div className="flex gap-1">
          {event.thumbnails.slice(0, 2).map((src, i) => (
            <div key={i} className="relative aspect-[3/2] flex-1">
              <Image
                src={src}
                alt={`${event.title} photo ${i + 1}`}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition-transform group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <h4 className="text-lg font-semibold text-content">
          <Link href={`/events/${event.id}`} className="hover:text-accent-hover">
            {event.title}
          </Link>
        </h4>

        {monthYear && (
          <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-accent-hover">
            <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
              <rect x="3" y="4.5" width="18" height="16" rx="2" />
              <path strokeLinecap="round" d="M3 9h18M8 3v3M16 3v3" />
            </svg>
            {monthYear}
          </p>
        )}

        <p className="mt-2 flex-1 text-sm text-content-muted">{event.desc}</p>

        <div className="mt-4 flex items-center justify-between">
          <Link
            href={`/events/${event.id}`}
            className="text-sm font-medium text-accent-hover hover:underline"
          >
            View details →
          </Link>

          {canShare && (
            <button
              type="button"
              onClick={handleShare}
              aria-label={`Share ${event.title}`}
              className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-sm text-content-muted hover:border-accent hover:text-content"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                <circle cx="18" cy="5" r="2.5" />
                <circle cx="6" cy="12" r="2.5" />
                <circle cx="18" cy="19" r="2.5" />
                <path strokeLinecap="round" d="M8.2 10.8l7.6-4.6M8.2 13.2l7.6 4.6" />
              </svg>
              Share
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
