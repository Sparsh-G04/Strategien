"use client";

import { useEffect, useRef, useState } from "react";
import { SPORTS } from "@/data/sports";
import academiesData from "@/data/academies.json";
import SportSidebar from "@/components/shared/SportSidebar";
import SectionHeading from "@/components/shared/SectionHeading";
import AcademyTable, { type Academy } from "./AcademyTable";

interface SportAcademies {
  sport: string;
  academies: Academy[];
}

const DATA = academiesData as SportAcademies[];

/**
 * Academies page: shared SportSidebar + IntersectionObserver scroll-spy.
 * Clicking a sport smooth-scrolls to its section; the active sidebar item
 * highlights based on which section is in view.
 */
export default function AcademiesView() {
  const [activeId, setActiveId] = useState(SPORTS[0].id);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  // Guard so programmatic scrolls don't fight the observer.
  const clickScrollingTo = useRef<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry closest to the top that is intersecting.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const id = visible[0].target.id.replace("sport-", "");
          if (clickScrollingTo.current && clickScrollingTo.current !== id) return;
          clickScrollingTo.current = null;
          setActiveId(id);
        }
      },
      // Bias the "active" band to the upper portion of the viewport, below navbar.
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );

    Object.values(sectionRefs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSelect = (id: string) => {
    setActiveId(id);
    clickScrollingTo.current = id;
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="container-page py-8 lg:py-12">
      <SectionHeading
        title="Our Academies"
        subtitle="Find a Strategien academy near you. Tap a location for directions or a number to call."
        as="h1"
      />

      <div className="mt-8 grid grid-cols-[auto_1fr] gap-4 sm:grid-cols-[220px_1fr] sm:gap-8">
        {/* Sidebar — pinned below the navbar; stays put while content scrolls,
            then releases when the footer arrives (Option A). */}
        <aside className="sticky top-16 self-start pt-2">
          <SportSidebar
            items={SPORTS}
            activeId={activeId}
            onSelect={handleSelect}
            ariaLabel="Sports — jump to academy section"
          />
        </aside>

        {/* Sections */}
        <div className="min-w-0 space-y-12">
          {SPORTS.map((sport) => {
            const entry = DATA.find((d) => d.sport === sport.id);
            const academies = entry?.academies ?? [];
            return (
              <section
                key={sport.id}
                id={`sport-${sport.id}`}
                ref={(el) => {
                  sectionRefs.current[sport.id] = el;
                }}
                aria-labelledby={`heading-${sport.id}`}
                className="scroll-mt-28"
              >
                <h2
                  id={`heading-${sport.id}`}
                  className="mb-4 flex items-center gap-2 text-xl font-bold text-content"
                >
                  <span aria-hidden="true">{sport.emoji}</span>
                  {sport.name}
                </h2>
                {academies.length > 0 ? (
                  <AcademyTable academies={academies} />
                ) : (
                  <p className="text-content-muted">Academies coming soon.</p>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
