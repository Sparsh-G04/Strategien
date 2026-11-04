import Link from "next/link";

/**
 * Small rectangular "JOIN US" CTA. Routes to the Contact page (the conversion
 * path). Kept as its own component so it can be reused/restyled centrally.
 */
export default function JoinUsButton({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/contact"
      className={`inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-lg transition-colors hover:bg-accent-hover focus-visible:ring-2 focus-visible:ring-accent-hover ${className}`}
    >
      Join Us
    </Link>
  );
}
