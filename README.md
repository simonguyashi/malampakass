# Malampaka Secondary School — Official Website

A digital school office for Malampaka Secondary School (NECTA Centre No. S0826), Malampaka Ward,
Maswa District Council, Simiyu Region, Tanzania.

## Design philosophy

This is a **multi-page portal**, not a single scrolling landing page. Every page answers exactly
one question, has its own permanent URL, and is reachable in one or two clicks from anywhere on
the site (top nav dropdowns, mobile bottom nav, search, or the homepage "I am a..." role selector).

| Page | Question it answers |
|---|---|
| `/` | What school is this? What do I need today? What's new? How do I contact you? |
| `/about` | What kind of school is this (official profile + story)? |
| `/about/leadership` | Who leads and runs the school, and who teaches here? |
| `/academics` | What do I study here? |
| `/academics/results` | How has the school performed, by year (official NECTA record)? |
| `/students` | Where do I find my notes, timetable, papers, results? |
| `/parents` | Announcements, meetings — how do I stay informed? |
| `/michango` | What contributions are currently needed, and what account do I pay into? |
| `/news` + `/news/[slug]` | What's new? |
| `/gallery` | What does the school look like? |
| `/downloads` | Where do I find official documents (searchable)? |
| `/contact` | How do I reach the school? |
| `/admin/michango` | (Staff only, password-gated) add/edit/hide/delete contributions |

The homepage hero is photo-led — real Malampaka campus photography is the largest element on the
page — while the rest of the homepage stays short. Every dropdown in the top navigation and the
mobile "Menu" sheet expose the full information architecture so nothing is hidden behind a guess.

### Photography system
- **Home** — a slow crossfading hero (real campus photos, 7s per slide, no arrows/dots) — ambient
  identity, not a carousel competing for attention. Edit the photo list in `lib/data.ts`
  (`HERO_IMAGES`) — nothing else needs to change to add, remove or reorder photos.
- **Every internal page except Gallery** — a compact photographic band with a dark overlay,
  breadcrumb and title integrated into it.
- **Gallery** — no photographic header, since the gallery itself is the visual experience.
- Most photography (hero, gallery, staff/leadership) is real, sourced from the school's own
  previous site; a few facility/testimonial images are still generic Unsplash placeholders —
  see "Replacing placeholder content" below.

### Loading state
`app/loading.tsx` replaces the default browser/Next.js spinner with a branded screen: the school
logo does a slow "breathing" zoom while two soft rings ping outward behind it (Tailwind's built-in
`animate-ping`, no extra dependency). It shows automatically on page navigation and while a page's
own data is loading (e.g. `/michango`, `/academics/results`) — respects `prefers-reduced-motion`
(see `app/globals.css`).

## Stack
Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide Icons · Swiper ·
React CountUp · React Photo View · React Hook Form + Zod · Cheerio (NECTA HTML parsing) ·
Upstash Redis (contributions + automation data storage)

## Getting started
```bash
npm install
cp .env.example .env.local   # leave storage vars blank for local dev — see AUTOMATION.md
npm run dev
```
Open http://localhost:3000

## Automated data + admin features

Two features need environment variables set (in Vercel, or `.env.local` for local testing) —
full setup steps, including how Upstash Redis and the admin password work, are in
**[AUTOMATION.md](./AUTOMATION.md)**:

1. **Scheduled data pulls** (`vercel.json` cron jobs) — official NECTA results for centre S0826,
   Lake Zone regional mock-result PDFs from a community GitHub repo, and TAMISEMI page-change
   detection (queued for human review, never auto-published).
2. **Michango (contributions)** — `/michango` (public) + `/admin/michango` (password-gated:
   add, edit, hide/show, delete). No redeploy needed to update content.

Without those environment variables set, both features still run locally using JSON files under
`.data/` (gitignored) as a stand-in store — useful for testing, but not for production.

## Replacing placeholder content

Search the codebase for `[Placeholder` / `[PLACEHOLDER]` to find every field that still needs
school-confirmed information: founding year, complete O-Level subject list, unconfirmed A-Level
combinations (CBG/HGL/HGK), boarding status, gender composition, headmaster's message,
testimonials, most of `lib/downloads.ts` (currently `file: null`, shown as "Coming soon" —
set `file` to a real URL once a document exists), and remaining facility photos in `lib/data.ts`.

Everything **not** marked `[PLACEHOLDER]` in `lib/data.ts` is either independently verified
against NECTA's official results, or content the school itself supplied (leadership names/photos,
staff list, contact details, motto) — see the comment block at the top of `lib/data.ts` for
sources.

## Performance notes (built for 3G / older Android)
- No autoplay video, no large hero video background
- Images lazy-load by default (Next.js `<Image>`) except the one above-the-fold identity image
- Each route only loads the libraries it needs (e.g. Swiper is not loaded on `/downloads`)
- Static generation where possible; `/michango` and the cron/admin API routes render dynamically
  since their data can change at any time

## Folder structure
```
app/                  Routes (one folder per URL), layout, sitemap.ts, robots.ts, loading.tsx
  api/cron/            Scheduled data-pull endpoints (necta, lakezone, tamisemi)
  api/admin/           Human-review endpoint for TAMISEMI page changes
  api/michango/        Public + admin CRUD API for contributions
  admin/michango/       Password-gated contributions admin panel (client component)
components/
  layout/             Navbar, Footer, BottomNav, Breadcrumbs, SearchOverlay
  sections/           Reusable page sections (About, Academics, Contact, etc.)
  sections/home/       Homepage-only sections (Hero, PrincipalBrief, QuickAccess...)
  ui/                 Reusable primitives (Button, Container, PageHeader)
lib/                  data.ts (school content), nav.ts (navigation/roles/quick access),
                      search-index.ts, downloads.ts, contributions.ts, store.ts,
                      scrapers/ (necta.ts, lakezone.ts, tamisemi.ts), utils.ts
types/                Shared TypeScript types (results.ts, contributions.ts, index.ts)
```

## Content sourced from
- NECTA official results (centre S0826): https://onlinesys.necta.go.tz
- The school's own previous website: https://mlpss.blogspot.com — logo, leadership/staff photos,
  campus photography, contact details, motto
- TAMISEMI selection/placement records (region/council level — see `lib/scrapers/tamisemi.ts`)
