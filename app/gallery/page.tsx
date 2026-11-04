import type { Metadata } from "next";
import SectionHeading from "@/components/shared/SectionHeading";
import ImageGrid from "@/components/gallery/ImageGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Moments from Strategien Sports academies, events, and training sessions.",
};

export default function GalleryPage() {
  return (
    <div className="container-page py-8 lg:py-12">
      <SectionHeading
        title="Gallery"
        subtitle="A look at life across our academies — training, competing, and celebrating."
        as="h1"
      />
      <div className="mt-10">
        <ImageGrid />
      </div>
    </div>
  );
}
