import about from "@/data/about.json";
import SectionHeading from "@/components/shared/SectionHeading";

export default function OurVision() {
  const { heading, body } = about.vision;
  return (
    <div className="card p-8">
      <SectionHeading title={heading} align="left" />
      <p className="mt-4 text-content-muted">{body}</p>
    </div>
  );
}
