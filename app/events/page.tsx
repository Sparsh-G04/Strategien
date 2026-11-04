import type { Metadata } from "next";
import EventsView from "@/components/events/EventsView";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Explore Strategien Sports events and tournaments by sport and age category.",
};

export default function EventsPage() {
  return <EventsView />;
}
