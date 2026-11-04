import { buildGoogleMapsUrl } from "@/lib/mapLink";

export interface Academy {
  id: string;
  name: string;
  location: string;
  lat?: number;
  lng?: number;
  phone: string;
  /** Optional second contact number shown alongside the first. */
  phone2?: string;
}

/** A single phone number rendered as a tel: link with an icon. */
function PhoneLink({ phone }: { phone: string }) {
  return (
    <a
      href={`tel:${phone.replace(/[^+\d]/g, "")}`}
      className="inline-flex items-center gap-1 text-accent-hover hover:underline"
    >
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 5c0 8.3 6.7 15 15 15v-3.5l-4-1.5-2 2a12 12 0 01-6-6l2-2L7.5 5H4z" />
      </svg>
      {phone}
    </a>
  );
}

/**
 * Per-sport academy table: Serial No. | Academy | Location (maps link) |
 * Contact (tel link). Renders as a real <table> on sm+ for semantics, and
 * stacked cards on the smallest screens for readability.
 */
export default function AcademyTable({ academies }: { academies: Academy[] }) {
  return (
    <>
      {/* Table view (sm and up) */}
      <div className="hidden overflow-hidden rounded-xl border border-border sm:block">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">List of academies</caption>
          <thead className="bg-surface-alt text-content">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">#</th>
              <th scope="col" className="px-4 py-3 font-semibold">Academy</th>
              <th scope="col" className="px-4 py-3 font-semibold">Location</th>
              <th scope="col" className="px-4 py-3 font-semibold">Contact</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {academies.map((a, i) => (
              <tr key={a.id} className="bg-surface hover:bg-surface-alt">
                <td className="px-4 py-3 text-content-muted">{i + 1}</td>
                <td className="px-4 py-3 font-medium text-content">{a.name}</td>
                <td className="px-4 py-3">
                  <a
                    href={buildGoogleMapsUrl({ lat: a.lat, lng: a.lng, query: a.location })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-accent-hover hover:underline"
                  >
                    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.3-6-10a6 6 0 1112 0c0 4.7-6 10-6 10z" />
                      <circle cx="12" cy="11" r="2" />
                    </svg>
                    {a.location}
                  </a>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-col gap-1">
                    <PhoneLink phone={a.phone} />
                    {a.phone2 && <PhoneLink phone={a.phone2} />}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Stacked cards (below sm) */}
      <ul className="space-y-3 sm:hidden">
        {academies.map((a, i) => (
          <li key={a.id} className="card p-4">
            <div className="flex items-start justify-between gap-3">
              <h4 className="font-semibold text-content">
                <span className="mr-2 text-content-faint">{i + 1}.</span>
                {a.name}
              </h4>
            </div>
            <div className="mt-2 flex flex-col gap-1 text-sm">
              <a
                href={buildGoogleMapsUrl({ lat: a.lat, lng: a.lng, query: a.location })}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-hover hover:underline"
              >
                📍 {a.location}
              </a>
              <a
                href={`tel:${a.phone.replace(/[^+\d]/g, "")}`}
                className="text-accent-hover hover:underline"
              >
                📞 {a.phone}
              </a>
              {a.phone2 && (
                <a
                  href={`tel:${a.phone2.replace(/[^+\d]/g, "")}`}
                  className="text-accent-hover hover:underline"
                >
                  📞 {a.phone2}
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
