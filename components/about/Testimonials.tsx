import Image from "next/image";
import testimonials from "@/data/testimonials.json";
import SectionHeading from "@/components/shared/SectionHeading";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
}

const DATA = testimonials as Testimonial[];

/**
 * Customer testimonials as a continuous single-row marquee (same technique as
 * the Collaborations section: the list is rendered twice inside one track that
 * scrolls by -50% on an infinite loop). Reuses the shared .marquee-container /
 * .marquee-track CSS in globals.css — pauses on hover, respects
 * prefers-reduced-motion.
 */
export default function Testimonials() {
  return (
    <section className="py-16">
      <div className="container-page">
        <SectionHeading
          title="What Our Community Says"
          subtitle="Hear from the parents, students, and athletes who train with us."
        />
      </div>

      {/* Full-bleed marquee with soft fade edges */}
      <div
        className="marquee-container relative mt-10 overflow-hidden
          [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
      >
        <ul className="marquee-track flex w-max items-stretch gap-6 px-3">
          {[...DATA, ...DATA].map((t, i) => (
            <li
              key={`${t.id}-${i}`}
              aria-hidden={i >= DATA.length ? true : undefined}
              className="card flex w-80 shrink-0 flex-col p-6"
            >
              {/* Quote mark */}
              <svg
                className="h-8 w-8 text-accent/60"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M7.5 7A4.5 4.5 0 003 11.5V17h5.5v-5.5H6A1.5 1.5 0 017.5 10V7zm9 0A4.5 4.5 0 0012 11.5V17h5.5v-5.5H15A1.5 1.5 0 0116.5 10V7z" />
              </svg>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-content-muted">
                {t.quote}
              </p>

              <div className="mt-5 flex items-center gap-3">
                <div>
                  <p className="text-sm font-semibold text-content">{t.name}</p>
                  <p className="text-xs text-content-faint">{t.role}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
