import type { Metadata } from "next";
import OurStory from "@/components/about/OurStory";
import OurVision from "@/components/about/OurVision";
import OurMission from "@/components/about/OurMission";
import TeamSection from "@/components/about/TeamSection";
import Testimonials from "@/components/about/Testimonials";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Strategien Sports Academy — our story, vision, mission, and the Team behind our athletes.",
};

export default function AboutPage() {
  return (
    <>
      <OurStory />
      <section className="container-page pb-4">
        <div className="grid gap-6 md:grid-cols-2">
          <OurVision />
          <OurMission />
        </div>
      </section>
      <TeamSection />
      <Testimonials />
    </>
  );
}
