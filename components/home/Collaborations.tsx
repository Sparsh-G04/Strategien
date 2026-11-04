import Image from "next/image";
import collaborations from "@/data/collaborations.json";
import SectionHeading from "@/components/shared/SectionHeading";

/**
 * Single-row marquee of partner & collaborator brand logos.
 *
 * The logo list is rendered twice inside one flex "track"; the track scrolls
 * left by 50% (one full copy) on an infinite loop, so it appears continuous.
 * Pauses on hover, and respects prefers-reduced-motion (no animation).
 */
export default function Collaborations() {
  return (
    <section className="py-16">
      <div className="container-page">
        <SectionHeading
          title="Our Collaborations"
          subtitle="Trusted by partners and brands who share our passion for sport."
        />
      </div>

      {/* Full-bleed marquee with soft fade edges */}
      <div
        className="marquee-container relative mt-10 overflow-hidden
          [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      >
        <ul className="marquee-track flex w-max items-center gap-6">
          {[...collaborations, ...collaborations].map((c, i) => (
            <li
              key={`${c.id}-${i}`}
              aria-hidden={i >= collaborations.length ? true : undefined}
              className="flex h-24 w-40 shrink-0 items-center justify-center rounded-xl bg-slate-400 p-4 shadow-sm"
            >
              <Image
                src={c.logo}
                alt={`${c.name} logo`}
                width={160}
                height={80}
                className="h-14 w-auto object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>

  );
}
