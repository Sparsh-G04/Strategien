import Image from "next/image";
import about from "@/data/about.json";
import SectionHeading from "@/components/shared/SectionHeading";

export default function OurStory() {
  const { heading, body } = about.story;
  return (
    <section className="container-page py-16">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl">
          <Image
            src="/ourstory.jpeg"
            alt="Athletes training at a Strategien academy"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <SectionHeading title={heading} align="left" as="h1" />
          <div className="mt-4 space-y-4 text-content-muted">
            {body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
