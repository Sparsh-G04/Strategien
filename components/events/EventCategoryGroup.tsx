import EventCard, { type EventItem } from "./EventCard";

export interface EventCategory {
  label: string;
  events: EventItem[];
}

/** A single age-category group ("Under 15", etc.) with its event cards. */
export default function EventCategoryGroup({ category }: { category: EventCategory }) {
  return (
    <div>
      <h3 className="mb-4 inline-flex items-center rounded-full bg-surface-alt px-4 py-1 text-sm font-semibold text-accent-hover">
        {category.label}
      </h3>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {category.events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
