/**
 * Central place for company-wide constants.
 *
 * PLACEHOLDER VALUES — swap these for the client's real details later.
 * Nothing else in the codebase should hardcode these; always import from here.
 */

export const SITE_NAME = "STRATEGIEN";
/** Short tagline shown under the company name in the navbar. */
export const SITE_TAGLINE1 = "Spinning Ideas Through Sports";
/** Hero/marketing tagline. */
export const SITE_TAGLINE = "Train. Compete. Belong.";
export const SITE_DESCRIPTION =
  "Multi-sport academies across the country — coaching, events, and community for athletes of every age.";

/** WhatsApp business number in international format WITHOUT '+' or spaces (wa.me format). Placeholder. */
export const WHATSAPP_NUMBER = "9811922193";

/** Primary contact phone (used in tel: links / footer). Placeholder. */
export const CONTACT_PHONE1 = "+918368662575";
export const CONTACT_PHONE2 = "+919811922193";
export const CONTACT_EMAIL = "strategiena@gmail.com";

/** Main office — placeholder address + coordinates for the embedded map. */
export const OFFICE = {
  address: "strategien sports complex",
  lat: 28.479320854203547,
  lng: 77.4125363,
};

/** Social links — placeholders. */
export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/strategien_cricket_academy?stkn=MWliaDVqMDh4d3Z1cw%3D%3D&utm_source=qr",
  youtube: "https://youtube.com/@strategiena?si=K-YhbLUEedJrhII2",
} as const;
