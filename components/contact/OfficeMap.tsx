import { OFFICE } from "@/lib/constants";
import { buildGoogleMapsEmbedUrl, buildGoogleMapsUrl } from "@/lib/mapLink";

/** Embedded Google Map of the company's main office. */
export default function OfficeMap() {
  return (
    <div className="card flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] w-full lg:aspect-auto lg:flex-1">
        <iframe
          title="Map to our main office"
          src={buildGoogleMapsEmbedUrl(OFFICE.lat, OFFICE.lng)}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
      <div className="p-5">
        <h2 className="text-lg font-semibold text-content">Visit our office</h2>
        <p className="mt-1 text-sm text-content-muted">{OFFICE.address}</p>
        <a
          href={buildGoogleMapsUrl({ lat: OFFICE.lat, lng: OFFICE.lng })}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent-hover hover:underline"
        >
          Get directions →
        </a>
      </div>
    </div>
  );
}
