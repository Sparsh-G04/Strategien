import mentors from "@/data/mentors.json";
import SectionHeading from "@/components/shared/SectionHeading";
import ProfileCard, { type Profile } from "@/components/shared/ProfileCard";

/** Grid of mentor profile cards — same layout as TrainersSection on the Home page. */
export default function HomeMentorsSection() {
  return (
    <section className="container-page py-16">
      <SectionHeading
        title="Our Mentors"
        subtitle="The specialists who shape our athletes' journeys and guide our coaches."
      />
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {(mentors as Profile[]).map((mentor) => (
          <ProfileCard key={mentor.id} profile={mentor} shape="oval" />
        ))}
      </div>
    </section>
  );
}
