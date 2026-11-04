import Image from "next/image";
import achievers from "@/data/achievers.json";
import SectionHeading from "@/components/shared/SectionHeading";

interface Stat {
  label: string;
  value: string;
}

interface Achiever {
  id: string;
  name: string;
  sport: string;
  club: string;
  photo: string;
  stats: Stat[];
}

/**
 * Home "Top Achievers" section: photo + name + club + a few key stats per
 * player. Responsive grid — 1 column on mobile, 2 on tablet, 4 on desktop.
 */
export default function Achiever() {
  return (
    <section className="container-page py-16">
      <SectionHeading
        title="Our Top Achievers"
        subtitle="Athletes who trained with us and now shine on the biggest stages."
      />

      <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {(achievers as Achiever[]).map((player) => (
          <li key={player.id}>
            <article className="card group flex h-full flex-col overflow-hidden transition-transform hover:-translate-y-1">
              <div className="relative h-64 w-full">
                <Image
                  src={player.photo}
                  alt={`Photo of ${player.name}`}
                  fill
                  sizes="(max-width: 640px) 60vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-accent/90 px-3 py-1 text-xs font-semibold text-white">
                  {player.sport}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-lg font-semibold text-content">{player.name}</h3>
                <p className="text-sm text-content-muted">{player.club}</p>

                <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-4">
                  {player.stats.map((stat) => (
                    <div key={stat.label} className="text-center">
                      <dt className="text-xs uppercase tracking-wide text-content-faint">
                        {stat.label}
                      </dt>
                      <dd className="mt-1 text-base font-bold text-accent-hover">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
