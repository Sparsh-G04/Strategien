/**
 * Builds a Google Maps URL. Prefer explicit coordinates when available,
 * otherwise fall back to a free-text place query.
 */
export function buildGoogleMapsUrl(location: {
  lat?: number;
  lng?: number;
  query?: string;
}): string {
  if (typeof location.lat === "number" && typeof location.lng === "number") {
    return `https://maps.google.com/?q=${location.lat},${location.lng}`;
  }
  const q = encodeURIComponent(location.query ?? "");
  return `https://maps.google.com/?q=${q}`;
}

/** Builds a Google Maps embed URL for an <iframe> from coordinates. */
export function buildGoogleMapsEmbedUrl(lat: number, lng: number): string {
  return `https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`;
}
