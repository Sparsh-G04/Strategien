# Sports Academy Website — Project Overview

## 1. Summary
A frontend-focused, mobile-first, fully responsive marketing/informational website for a Sports Company that runs sports academies across multiple locations (Cricket, Skating, Chess, Zumba, Yoga, Table Tennis, Badminton, Volleyball, Football).

- **Stack:** Next.js (App Router) + Tailwind CSS
- **Content:** Hardcoded JS/JSON data files — no backend/database for v1
- **Design approach:** Mobile-first responsive; layouts adapt from single-column (mobile) to multi-column (tablet/desktop)
- **Visual theme:** Dark blue — deep navy/indigo backgrounds and surfaces with a lighter blue accent for CTAs, links, and highlights (see Section 4 for the palette)
- **Primary goals:** Showcase academies/locations, promote events, sell merchandise/equipment awareness, drive WhatsApp/phone/map contact actions, and support a "JOIN US" conversion path

## 2. Navigation
Top navbar with 7 tabs, each a route:

| # | Tab | Route |
|---|-----|-------|
| 1 | Home | `/` |
| 2 | About us | `/about` |
| 3 | Academies | `/academies` |
| 4 | Events | `/events` |
| 5 | Gallery | `/gallery` |
| 6 | Deals In | `/deals` |
| 7 | Contact us | `/contact` |

Navbar collapses to a mobile menu (hamburger) below the tablet breakpoint.

## 3. Page-by-Page Requirements

### 3.1 Home (`/`)
- **Hero / Banner** — auto-rotating carousel of 5 images (moving banner), overlaid with a small rectangular **"JOIN US"** CTA button.
- **Collaborations** — logo strip / grid of partner & collaborator brands.
- **Our Trainers** — grid/carousel of trainer profile cards (photo, name, sport, short bio).
- **Footer** — company info, quick links, social icons, contact snippet (present on every page, defined once in the root layout).

### 3.2 About Us (`/about`)
- Our Story
- Our Vision
- Our Mission
- Our Mentors (profile cards, similar pattern to Trainers)

### 3.3 Academies (`/academies`)
- **Layout:** left sidebar (desktop) listing sports in fixed order: Cricket, Skating, Chess, Zumba, Yoga, Table Tennis, Badminton, Volleyball, Football.
  - On mobile, sidebar collapses to a horizontal/vertical icon-only bar (sport icons instead of text labels).
- **Behavior:** clicking a sport in the sidebar smooth-scrolls the main content to that sport's section (single-page scroll-spy pattern, not separate routes).
- **Per-sport section:** a table of academies for that sport with columns:
  1. Serial Number
  2. Name of Academy
  3. Location — clicking opens Google Maps (link to coordinates/place)
  4. Contact — clicking initiates a phone call (`tel:` link)
- Active sidebar item highlights based on scroll position (scroll-spy).

### 3.4 Events (`/events`)
- Same left sidebar pattern as Academies (shared component), but content is event listings for the selected sport.
- Events grouped into **age categories** (Under 15, Under 17, etc.) as sub-sections per sport.
- Each event is a **card/container**: 1–2 thumbnail images, short description, and a share button. Share uses the **Web Share API only** (`navigator.share`) to share that event's detail page URL (`/events/[eventId]`); opening the shared link takes the recipient directly to that specific event's page. No fallback social icons.
- Clicking an event card navigates to a **dedicated event detail page** (`/events/[eventId]`) showing: full image gallery, leaderboard, and fixtures/schedule.

### 3.5 Gallery (`/gallery`)
- Responsive image grid (masonry or CSS grid), column count adapts by breakpoint (e.g., 2 cols mobile → 3 tablet → 4–5 desktop).
- Clicking a thumbnail opens a **lightbox**: full-size image in an overlay with next/prev navigation (swipe on mobile, arrows/keyboard on desktop) and a close action (X, click-outside, or Esc).

### 3.6 Deals In (`/deals`)
- Left sidebar with 2 tabs: **Sports Equipment** and **Merchandise**.
- Selecting a tab swaps the displayed content/product grid (client-side tab state, no page reload).
- Same mobile pattern as Academies/Events sidebar (icons or compact tabs on small screens).

### 3.7 Contact Us (`/contact`)
- **Layout:** 2-column on desktop → stacks to 2 rows (single column) on mobile/tablet.
  - Column/Row 1: Contact form
  - Column/Row 2: Embedded map of the company's main office
- **Form fields:** Name, Sport interested in (dropdown/select from the 9 sports), Message.
- **Submit behavior:** on submit, redirect user to the company's WhatsApp (via `wa.me` link) with the form data pre-filled into the WhatsApp message text (no backend email/send required for v1).

## 4. Cross-Cutting Requirements
- **Mobile-first responsive:** build base styles for mobile, layer up with Tailwind breakpoints (`sm`, `md`, `lg`, `xl`).
- **Visual theme — Dark blue:** the site uses a dark blue color scheme throughout.
  - Base/background: deep navy (e.g. `#0B1220`–`#0F172A` range)
  - Surface/cards: a slightly lighter navy/slate (e.g. `#111C33`–`#1E293B`)
  - Accent (CTAs, links, active states, "JOIN US" button): a brighter blue (e.g. `#3B82F6`–`#60A5FA`)
  - Text: near-white for primary text, muted blue-gray for secondary text, checked against background for accessible contrast
  - Define these as Tailwind theme tokens/colors in `tailwind.config.ts` so the palette can be adjusted centrally once real branding is provided (see Section 5)
- **Shared sidebar component:** Academies, Events, and Deals all reuse one "sport/category sidebar" component with different data and mobile icon behavior.
- **Data-driven content:** all lists (academies, events, trainers, mentors, gallery images, deals/products, collaborations) come from static JSON/JS files under `/data`, so content can be updated without touching component code.
- **Accessibility:** semantic HTML, alt text on all images, keyboard-navigable nav/sidebar, sufficient color contrast.
- **Performance:** use Next.js `<Image>` for optimized images; lazy-load gallery and below-the-fold sections.
- **SEO:** per-page metadata (title/description) via Next.js metadata API.

## 5. Placeholder / Mock Data Strategy
For v1, the following will use **placeholders or mock data** and be swapped in directly in code later (no separate handoff step needed):
- Company branding: logo, color palette, fonts.
- Real content: academy list per location, trainer/mentor bios & photos, event details, gallery images, product catalog for Deals In.
- WhatsApp business number and main office map coordinates/address.

All of the above live in `/data` (JSON/JS) and `lib/constants.ts` (see `structure.md`), so replacing placeholders later is a matter of editing those files — no component changes required.

## 6. Open Items / To Confirm Later
- **Event detail data coverage:** `data/events.json` lists more events than `data/eventDetails.json` currently details (only `cri-u15-summer-cup`, `cri-u17-league`, and `foo-u15-league` have full detail pages with gallery/leaderboard/fixtures). Event cards for the remaining events navigate to a 404 until matching entries are added to `eventDetails.json`. Confirm whether every listed event needs a full detail page for v1, or whether the current subset is acceptable placeholder coverage. (Added 25 Sep 2026.)
- **JOIN US target:** the JOIN US CTA currently routes to `/contact` (the stated conversion path). Confirm this is the intended destination. (Added 25 Sep 2026.)
