"use client";

import { useState } from "react";
import { SPORTS } from "@/data/sports";
import eventsData from "@/data/events.json";
import SportSidebar from "@/components/shared/SportSidebar";
import SectionHeading from "@/components/shared/SectionHeading";
import EventCategoryGroup, { type EventCategory } from "./EventCategoryGroup";

interface SportEvents {
  sport: string;
  categories: EventCategory[];
}

const DATA = eventsData as SportEvents[];

/**
 * Events page: shares the SportSidebar pattern with Academies, but here
 * selecting a sport SWITCHES the displayed section (not scroll-spy). Events are
 * grouped into age categories per the selected sport.
 */
export default function EventsView() {
  const [activeId, setActiveId] = useState(SPORTS[0].id);

  const activeSport = SPORTS.find((s) => s.id === activeId)!;
  const entry = DATA.find((d) => d.sport === activeId);
  const categories = entry?.categories ?? [];

  return (
    <div className="container-page py-8 lg:py-12">
      <SectionHeading
        title="Events"
        subtitle="Tournaments and meets across every sport, grouped by age category."
        as="h1"
      />

      <div className="mt-8 grid grid-cols-[auto_1fr] gap-4 sm:grid-cols-[220px_1fr] sm:gap-8">
        <aside className="sticky top-16 self-start pt-2">
          <SportSidebar
            items={SPORTS}
            activeId={activeId}
            onSelect={setActiveId}
            ariaLabel="Sports — switch events section"
          />
        </aside>

        <div className="min-w-0">
          <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-content">
            <span aria-hidden="true">{activeSport.emoji}</span>
            {activeSport.name} Events
          </h2>

          {categories.length > 0 ? (
            <div className="space-y-10">
              {categories.map((category) => (
                <EventCategoryGroup key={category.label} category={category} />
              ))}
            </div>
          ) : (
            <p className="text-content-muted">No events scheduled yet. Check back soon.</p>
          )}
        </div>
      </div>
    </div>
  );
}
