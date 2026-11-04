/**
 * Ordered list of sports — the single source of truth for the shared
 * SportSidebar (used by Academies & Events). Order must stay fixed per
 * project.md §3.3.
 *
 * `icon` is the path to an SVG image file under `/public/sports/`. `emoji` is a
 * lightweight fallback/visual aid used in section headings.
 */
export interface Sport {
  id: string;
  name: string;
  /** Path to the sport's SVG image in /public (e.g. "/sports/cricket.svg"). */
  icon: string;
  emoji: string;
}

export const SPORTS: Sport[] = [
  { id: "badminton", name: "Badminton", icon: "/sports/badminton.svg", emoji: "🏸" },
  { id: "chess", name: "Chess", icon: "/sports/chess.svg", emoji: "♟️" },
  { id: "cricket", name: "Cricket", icon: "/sports/cricket.svg", emoji: "🏏" },
  { id: "football", name: "Football", icon: "/sports/football.svg", emoji: "⚽" },
  { id: "skating", name: "Skating", icon: "/sports/skating.svg", emoji: "🛼" },
  { id: "table-tennis", name: "Table Tennis", icon: "/sports/table-tennis.svg", emoji: "🏓" },
  { id: "volleyball", name: "Volleyball", icon: "/sports/volleyball.svg", emoji: "🏐" },
  { id: "yoga", name: "Yoga", icon: "/sports/yoga.svg", emoji: "🧘" },
  { id: "zumba", name: "Zumba", icon: "/sports/zumba.svg", emoji: "💃" },
];




/** Names only, in order — handy for the contact-form sport dropdown. */
export const SPORT_NAMES = SPORTS.map((s) => s.name);
