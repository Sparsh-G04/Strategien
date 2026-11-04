export interface Fixture {
  date: string;
  time: string;
  teams: string;
  venue: string;
  result: string;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function Fixtures({ fixtures }: { fixtures: Fixture[] }) {
  return (
    <ul className="space-y-3">
      {fixtures.map((f, i) => {
        const decided = f.result && f.result !== "TBD";
        return (
          <li key={i} className="card p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-medium text-content">{f.teams}</span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  decided
                    ? "bg-accent-soft/30 text-accent-hover"
                    : "bg-surface-alt text-content-muted"
                }`}
              >
                {f.result || "TBD"}
              </span>
            </div>
            <p className="mt-1 text-sm text-content-muted">
              {formatDate(f.date)} · {f.time} · {f.venue}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
