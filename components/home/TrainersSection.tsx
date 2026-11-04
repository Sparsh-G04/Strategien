import trainers from "@/data/trainers.json";
import SectionHeading from "@/components/shared/SectionHeading";
import ProfileCard, { type Profile } from "@/components/shared/ProfileCard";

/** Grid of trainer profile cards. */
export default function TrainersSection() {
  return (
    <section className="container-page py-16">
      <SectionHeading
        title="Our Trainers"
        subtitle="Meet the experienced coaches who guide our athletes every day."
      />
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {(trainers as Profile[]).map((trainer) => (
          <ProfileCard key={trainer.id} profile={trainer} shape="oval" />
        ))}
      </div>
    </section>
  );
}
