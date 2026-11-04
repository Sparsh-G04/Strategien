"use client";

import { useState } from "react";
import { SPORT_NAMES } from "@/data/sports";
import { buildWhatsAppLink } from "@/lib/whatsapp";

/**
 * Contact form: Name, Sport (dropdown of the 9 sports), and an enquiry type
 * chosen from 3 fixed options (instead of a free-text message).
 * On submit it builds a wa.me link with the fields pre-filled and redirects
 * the browser to WhatsApp — no backend (project.md §3.7).
 */
/** The 3 enquiry types a user can pick instead of writing a free-text message. */
const ENQUIRY_OPTIONS = [
  "Join Academy",
  "Book a Slot with us",
  "General Query",
] as const;

export default function ContactForm() {
  const [name, setName] = useState("");
  const [sport, setSport] = useState(SPORT_NAMES[0]);
  const [message, setMessage] = useState<string>(ENQUIRY_OPTIONS[0]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const url = buildWhatsAppLink({ name, sport, message });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} className="card p-6 sm:p-8" noValidate>
      <h2 className="text-xl font-bold text-content">Send us a message</h2>
      <p className="mt-1 text-sm text-content-muted">
        Fill this in and we&apos;ll continue the chat on WhatsApp.
      </p>

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-content">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-md border border-border bg-background-alt px-3 py-2.5 text-content placeholder:text-content-faint focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          />
        </div>

        <div>
          <label htmlFor="sport" className="mb-1.5 block text-sm font-medium text-content">
            Sport interested in
          </label>
          <select
            id="sport"
            name="sport"
            value={sport}
            onChange={(e) => setSport(e.target.value)}
            className="w-full rounded-md border border-border bg-background-alt px-3 py-2.5 text-content focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          >
            {SPORT_NAMES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <fieldset>
          <legend className="mb-1.5 block text-sm font-medium text-content">
            How can we help?
          </legend>
          <div className="space-y-2">
            {ENQUIRY_OPTIONS.map((option) => {
              const selected = message === option;
              return (
                <label
                  key={option}
                  className={`flex cursor-pointer items-center gap-3 rounded-md border px-3 py-2.5 text-sm transition-colors ${
                    selected
                      ? "border-accent bg-accent/10 text-content"
                      : "border-border bg-background-alt text-content-muted hover:text-content"
                  }`}
                >
                  <input
                    type="radio"
                    name="message"
                    value={option}
                    checked={selected}
                    onChange={(e) => setMessage(e.target.value)}
                    className="h-4 w-4 accent-accent"
                  />
                  <span>{option}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <button type="submit" className="btn-accent w-full">
          <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2a10 10 0 00-8.6 15l-1.3 4.8 4.9-1.3A10 10 0 1012 2zm5.1 14.3c-.2.6-1.2 1.1-1.7 1.2-.4.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.5-2.6-1.1-4.3-3.8-4.4-4-.1-.2-1-1.4-1-2.6s.6-1.8.9-2.1c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.3 0 .5l-.4.5c-.2.2-.3.4-.1.7.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.2.1.4.1.6-.1l.7-.9c.2-.3.4-.2.6-.1l1.8.9c.3.1.4.2.5.3.1.3.1.7-.1 1.3z" />
          </svg>
          Send via WhatsApp
        </button>
        <p className="text-center text-xs text-content-faint">
          Opens WhatsApp with your details pre-filled.
        </p>
      </div>
    </form>
  );
}
