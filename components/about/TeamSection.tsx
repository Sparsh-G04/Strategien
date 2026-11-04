import mentors from "@/data/team.json";
import SectionHeading from "@/components/shared/SectionHeading";
import ProfileCard, { type Profile } from "@/components/shared/ProfileCard";

export default function TeamSection() {
  return (
    <section className="container-page py-16">
      <SectionHeading
        title="Our Team"
        subtitle="The specialists who guide our coaches and shape our athletes' journeys."
      />
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {(mentors as Profile[]).map((mentor) => (
          <ProfileCard key={mentor.id} profile={mentor} shape="oval" />
        ))}
      </div>
    </section>
  );
}
