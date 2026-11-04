import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import eventDetails from "@/data/eventDetails.json";
import SectionHeading from "@/components/shared/SectionHeading";
import EventGallery from "@/components/events/EventGallery";
import Leaderboard, { type LeaderboardRow } from "@/components/events/Leaderboard";
import Fixtures, { type Fixture } from "@/components/events/Fixtures";

interface EventDetail {
  title: string;
  sport: string;
  category: string;
  summary: string;
  images: string[];
  leaderboard: LeaderboardRow[];
  fixtures: Fixture[];
}

const DETAILS = eventDetails as Record<string, EventDetail>;

export function generateStaticParams() {
  return Object.keys(DETAILS).map((eventId) => ({ eventId }));
}

export function generateMetadata({
  params,
}: {
  params: { eventId: string };
}): Metadata {
  const detail = DETAILS[params.eventId];
  if (!detail) return { title: "Event not found" };
  return {
    title: detail.title,
    description: detail.summary,
    openGraph: {
      title: detail.title,
      description: detail.summary,
      images: detail.images.slice(0, 1),
    },
  };
}

export default function EventDetailPage({
  params,
}: {
  params: { eventId: string };
}) {
  const detail = DETAILS[params.eventId];
  if (!detail) notFound();

  return (
    <div className="container-page py-8 lg:py-12">
      <Link
        href="/events"
        className="inline-flex items-center gap-1 text-sm text-accent-hover hover:underline"
      >
        ← Back to events
      </Link>

      <header className="mt-4">
        <p className="text-sm font-medium uppercase tracking-wide text-content-muted">
          {detail.sport} · {detail.category}
        </p>
        <h1 className="mt-1 text-3xl font-bold text-content sm:text-4xl">{detail.title}</h1>
        <p className="mt-3 max-w-2xl text-content-muted">{detail.summary}</p>
      </header>

      <section className="mt-10" aria-labelledby="gallery-heading">
        <SectionHeading id="gallery-heading" title="Gallery" align="left" />
        <div className="mt-6">
          <EventGallery images={detail.images} title={detail.title} />
        </div>
      </section>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        {detail.leaderboard.length > 0 && (
          <section aria-labelledby="leaderboard-heading">
            <SectionHeading id="leaderboard-heading" title="Leaderboard" align="left" />
            <div className="mt-6">
              <Leaderboard rows={detail.leaderboard} />
            </div>
          </section>
        )}

        <section aria-labelledby="fixtures-heading">
          <SectionHeading id="fixtures-heading" title="Fixtures & Schedule" align="left" />
          <div className="mt-6">
            <Fixtures fixtures={detail.fixtures} />
          </div>
        </section>
      </div>
    </div>
  );
}
