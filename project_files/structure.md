# Repository Structure — Sports Academy Website

Next.js (App Router) + Tailwind CSS. Content lives in static JSON/JS files under `/data` — no backend.

```
strategien/
├── app/
│   ├── layout.tsx                 # Root layout: <Navbar/> + <Footer/> wrap all pages
│   ├── globals.css                # Tailwind directives + base styles
│   ├── page.tsx                   # Home ("/")
│   │
│   ├── about/
│   │   └── page.tsx                # About Us ("/about")
│   │
│   ├── academies/
│   │   └── page.tsx                # Academies ("/academies") — sidebar + scroll-spy tables
│   │
│   ├── events/
│   │   ├── page.tsx                # Events ("/events") — sidebar + category sections
│   │   └── [eventId]/
│   │       └── page.tsx            # Event detail ("/events/[eventId]") — gallery, leaderboard, fixtures
│   │
│   ├── gallery/
│   │   └── page.tsx                # Gallery ("/gallery")
│   │
│   ├── deals/
│   │   └── page.tsx                # Deals In ("/deals") — Equipment / Merchandise / Facility Construction tabs
│   │
│   ├── contact/
│   │   └── page.tsx                # Contact Us ("/contact") — form + map
│   │
│   └── not-found.tsx               # Themed 404 page
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx               # Top nav, collapses to mobile menu
│   │   ├── MobileMenu.tsx
│   │   └── Footer.tsx
│   │
│   ├── home/
│   │   ├── BannerCarousel.tsx       # 6-image rotating hero (from /public/Banner) + JOIN US button
│   │   ├── JoinUsButton.tsx
│   │   ├── Collaborations.tsx       # Single-row logo marquee
│   │   ├── Achiever.tsx             # "Our Top Achievers" — photo, name, club, stats
│   │   └── TrainersSection.tsx
│   │
│   ├── about/
│   │   ├── OurStory.tsx
│   │   ├── OurVision.tsx
│   │   ├── OurMission.tsx
│   │   ├── MentorsSection.tsx
│   │   └── Testimonials.tsx         # Customer testimonials marquee
│   │
│   ├── shared/
│   │   ├── SportSidebar.tsx         # Pinned vertical rail, reused by Academies & Events
│   │   ├── SportIcon.tsx            # Renders /public/sports/*.svg via currentColor CSS mask
│   │   ├── ProfileCard.tsx          # Trainer/Mentor card (supports shape="oval")
│   │   └── SectionHeading.tsx
│   │
│   ├── academies/
│   │   └── AcademyTable.tsx         # Serial No. | Academy | Location (maps link) | Contact (tel link)
│   │
│   ├── events/
│   │   ├── EventCategoryGroup.tsx   # "Under 15", "Under 17", etc.
│   │   ├── EventCard.tsx            # thumbnail(s) + description + share
│   │   ├── EventGallery.tsx
│   │   ├── Leaderboard.tsx
│   │   └── Fixtures.tsx
│   │
│   ├── gallery/
│   │   ├── ImageGrid.tsx            # Responsive grid
│   │   └── Lightbox.tsx             # Full-size overlay viewer, next/prev + close
│   │
│   ├── deals/
│   │   ├── DealsSidebar.tsx         # Equipment / Merchandise / Facility Construction tabs (SVG icons)
│   │   ├── DealsView.tsx            # Client view: sidebar tab swaps the product grid
│   │   └── ProductGrid.tsx          # Priced cards → "Buy"; facility cards (no price) → "Get Quotation"
│   │
│   └── contact/
│       ├── ContactForm.tsx          # Name, Sport, enquiry type (3 radio options) → builds wa.me link on submit
│       └── OfficeMap.tsx            # Embedded Google Map
│
├── data/
│   ├── sports.ts                   # Ordered list of sports + SVG icon paths (shared by Academies/Events sidebars)
│   ├── nav.ts                      # The 7 primary nav items
│   ├── hero.json                   # 6 banner images (/Banner/*.jpeg)
│   ├── academies.json              # { sport, academies: [{ id, name, location, lat, lng, phone, phone2 }] }
│   ├── events.json                 # { sport, categories: [{ label, events: [{ id, title, date, desc, thumbnails }] }] }
│   ├── eventDetails.json           # per-eventId: images[], leaderboard[], fixtures[] (all 10 events)
│   ├── trainers.json
│   ├── mentors.json
│   ├── achievers.json              # Top achievers: name, club, sport, stats[]
│   ├── collaborations.json
│   ├── testimonials.json           # Customer testimonials (About page marquee)
│   ├── gallery.json                # list of image paths/alt text
│   └── deals.json                  # { equipment: [...], merchandise: [...], facilities: [...] }
│
├── lib/
│   ├── whatsapp.ts                  # buildWhatsAppLink / buildProductWhatsAppLink / buildQuotationWhatsAppLink
│   ├── mapLink.ts                   # buildGoogleMapsUrl + buildGoogleMapsEmbedUrl
│   └── constants.ts                 # CONTACT_PHONE1/2, WHATSAPP_NUMBER, office address, SITE_TAGLINE(1), SOCIAL_LINKS
│
├── public/
│   ├── logo.png                     # Site logo (navbar)
│   ├── ourstory.jpeg                # About "Our Story" image
│   ├── Banner/                      # 6 hero banner images (banner1–6.jpeg)
│   ├── sports/                      # per-sport SVG icons (sidebar, currentColor mask)
│   ├── deals/                       # deals tab SVG icons
│   ├── collaborations/              # partner logos
│   └── gallery/                     # gallery images
│
├── tailwind.config.ts               # Dark blue theme tokens: background/surface navy, accent blue, text colors (see project.md §4)
├── postcss.config.js
├── next.config.js
├── tsconfig.json
├── package.json
├── AGENTS.md                        # Agent persona, workflow, and rules for working on this repo
└── project_files/
    ├── project.md                   # Product spec — page-by-page requirements, cross-cutting rules
    ├── structure.md                 # This file — repo layout reference
    └── logs.md                      # Session log: one dated entry per work session
```

## Notes
- **Academies vs Events sidebar:** both reuse `SportSidebar.tsx`; pass different `items`/`onSelect` behavior (scroll-spy on Academies, section-switch on Events) via props.
- **Scroll-spy:** implement with `IntersectionObserver` inside `app/academies/page.tsx`, mapping sport section refs to sidebar highlight state.
- **Event share:** `EventCard.tsx` calls `navigator.share({ url: '/events/[eventId]' })` (Web Share API only, no fallback) so recipients land directly on that event's detail page.
- **Event detail routing:** `[eventId]` folder gives each event a shareable URL (`/events/e123`), matching the "share as a link" requirement.
- **WhatsApp redirect:** `lib/whatsapp.ts` URL-encodes form fields into a prefilled message and redirects to `https://wa.me/<number>?text=...` on form submit — no server needed.
- **Data updates:** editing content (new academy, new event, new product) only requires editing the relevant file in `/data`, no component changes.
