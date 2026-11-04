import Link from "next/link";
import { NAV_ITEMS } from "@/data/nav";
import {
  SITE_NAME,
  CONTACT_PHONE1,
  CONTACT_PHONE2,
  CONTACT_EMAIL,
  SOCIAL_LINKS,
  SITE_TAGLINE1,
} from "@/lib/constants";

const socialIcons: Record<string, JSX.Element> = {
  instagram: (
    <path d="M12 8a4 4 0 100 8 4 4 0 000-8zm5-3a1 1 0 100 2 1 1 0 000-2zM4 8a4 4 0 014-4h8a4 4 0 014 4v8a4 4 0 01-4 4H8a4 4 0 01-4-4V8z" />
  ),
  youtube: <path d="M21 12s0-3-.4-4.3a2.5 2.5 0 00-1.8-1.8C17.5 5.5 12 5.5 12 5.5s-5.5 0-6.8.4A2.5 2.5 0 003.4 7.7C3 9 3 12 3 12s0 3 .4 4.3a2.5 2.5 0 001.8 1.8c1.3.4 6.8.4 6.8.4s5.5 0 6.8-.4a2.5 2.5 0 001.8-1.8C21 15 21 12 21 12zm-11 3V9l5 3-5 3z" />,
};

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-background-alt">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="icon" className="h-10 w-10" />

            <span className="text-lg font-bold text-content">{SITE_NAME}</span>
          </div>
          <p className="mt-3 text-sm text-content-muted">{SITE_TAGLINE1}</p>
        </div>

        {/* Quick links */}
        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-content">
            Quick Links
          </h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block text-sm text-content-muted hover:text-accent-hover"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

        </nav>

        {/* Contact */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-content">
            Contact
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-content-muted">
            <li>
              <a href={`tel:${CONTACT_PHONE1.replace(/[^+\d]/g, "")}`} className="hover:text-accent-hover">
                {CONTACT_PHONE1.trim()}
              </a>
            </li>
            <li>
              <a href={`tel:${CONTACT_PHONE2.replace(/[^+\d]/g, "")}`} className="hover:text-accent-hover">
                {CONTACT_PHONE2.trim()}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-accent-hover">
                {CONTACT_EMAIL}
              </a>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-content">
            Follow Us
          </h2>
          <ul className="mt-3 flex gap-3">
            {Object.entries(SOCIAL_LINKS).map(([key, url]) => (
              <li key={key}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={key}
                  className="grid h-9 w-9 place-items-center rounded-full bg-surface text-content-muted hover:bg-accent hover:text-white"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    {socialIcons[key]}
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border py-4">
        <p className="container-page text-center text-xs text-content-faint">
          © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
