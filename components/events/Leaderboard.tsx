export interface LeaderboardRow {
  rank: number;
  team: string;
  played: number;
  won: number;
  points: number;
}

export default function Leaderboard({ rows }: { rows: LeaderboardRow[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">Event leaderboard</caption>
        <thead className="bg-surface-alt text-content">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">Rank</th>
            <th scope="col" className="px-4 py-3 font-semibold">Team</th>
            <th scope="col" className="px-4 py-3 text-center font-semibold">P</th>
            <th scope="col" className="px-4 py-3 text-center font-semibold">W</th>
            <th scope="col" className="px-4 py-3 text-center font-semibold">Pts</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((r) => (
            <tr key={r.rank} className="bg-surface">
              <td className="px-4 py-3 font-semibold text-accent-hover">{r.rank}</td>
              <td className="px-4 py-3 font-medium text-content">{r.team}</td>
              <td className="px-4 py-3 text-center text-content-muted">{r.played}</td>
              <td className="px-4 py-3 text-center text-content-muted">{r.won}</td>
              <td className="px-4 py-3 text-center font-semibold text-content">{r.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
