# Automated data pull — NECTA / LAKE-ZONE / TAMISEMI

This adds a small backend to the site that periodically fetches:

1. **NECTA exam results** for centre `S0826` (Malampaka Secondary School) —
   ACSEE, CSEE and FTNA, for every recent year.
2. **Lake Zone regional mock results** — Malampaka PDFs from the
   community-maintained [`LAKE-ZONE`](https://github.com/captainj3pic/LAKE-ZONE)
   GitHub repo.
3. **TAMISEMI page changes** — watched for changes only, never auto-parsed
   (see "Why TAMISEMI is different" below).

## How it runs

Three scheduled jobs, configured in `vercel.json`:

| Job | Schedule | Route |
|---|---|---|
| NECTA results | daily, 06:00 UTC | `/api/cron/necta` |
| LAKE-ZONE PDFs | daily, 07:00 UTC | `/api/cron/lakezone` |
| TAMISEMI watch | daily, 08:00 UTC | `/api/cron/tamisemi` |

Vercel Cron calls these automatically once deployed — nothing to run
manually in production. **Vercel's free Hobby plan only allows cron jobs
to run once per day** — a schedule like `0 */6 * * *` (every 6 hours)
will be rejected at deploy time with "Hobby accounts are limited to
daily cron jobs." All three jobs above are already once-daily for that
reason. If you upgrade to a Pro plan later, TAMISEMI can safely run more
often (e.g. `0 */6 * * *`) since page changes are only queued for
review, never auto-published.

## One-time setup

1. **Storage** — Vercel dashboard → your project → Storage →
   Marketplace → **Upstash** → Redis → Connect to Project. (Vercel KV
   itself was deprecated in favour of Upstash Redis — this is the
   current path.) This injects `UPSTASH_REDIS_REST_URL` /
   `UPSTASH_REDIS_REST_TOKEN` automatically. Without this, data pulled
   by the cron jobs won't persist between runs in production.
2. **Secrets** — in Project Settings → Environment Variables, set:
   - `CRON_SECRET` — any long random string (e.g. `openssl rand -hex 32`).
     Vercel sends this automatically as a Bearer token when it triggers
     your cron routes, once set.
   - `ADMIN_SECRET` — a *different* long random string, used only by you
     to call `/api/admin/tamisemi-review`.
   - `GITHUB_TOKEN` — optional, raises the LAKE-ZONE pull's GitHub API
     rate limit. Not needed for a once-a-day check.
3. Copy `.env.example` to `.env.local` for local development — leave
   `UPSTASH_REDIS_REST_*` blank locally; the app falls back to JSON
   files in `.data/` (gitignored) so you can test without any external
   service.

## Testing locally

```bash
npm install
npm run dev
# in another terminal:
curl http://localhost:3000/api/cron/necta
curl http://localhost:3000/api/cron/lakezone
curl http://localhost:3000/api/results
```

If `CRON_SECRET` is unset, the cron routes are open (fine for local dev
only — **always set it before deploying**).

## Reading the pulled data from the frontend

- `GET /api/results` — every stored NECTA result.
- `GET /api/results?exam=acsee&year=2025` — one specific result.
- `GET /api/results/lakezone` — discovered Lake Zone PDFs for Malampaka.

These aren't wired into any page yet — the Matokeo/Results section of the
site still needs to be built to read from these endpoints instead of
(or alongside) manually-maintained links, once the frontend restructuring
happens.

## Why TAMISEMI is different

NECTA and GitHub both have predictable-enough URL patterns / a real API
to parse safely. TAMISEMI does not: pages are organised by region,
council and selection round, are republished at new locations each
admission cycle, and (per the earlier research pass) even locating the
correct current page for Malampaka wasn't fully reliable.

Auto-*parsing* that into structured "who got selected" data risks
publishing wrong information under the school's name. So instead:

- `/api/cron/tamisemi` only **snapshots text and detects change** —
  it never publishes anything by itself.
- Changes land in a review queue (`tamisemi:review_queue` in storage).
- `GET /api/admin/tamisemi-review` (with `ADMIN_SECRET`) lists pending
  changes; `POST` with `{ id, decision: "approved" | "rejected" }`
  records a human decision.

Update `TAMISEMI_WATCH_LIST` in `lib/scrapers/tamisemi.ts` once the
school confirms the exact current TAMISEMI page(s) to watch (e.g. the
"MALAMPAKA JOINING INSTRUCTION" page mentioned in the research report).

## Known limitations to revisit

- **NECTA parser** was written against the current page structure
  (verified against the live ACSEE 2025 page) but wasn't run against a
  live NECTA fetch from this environment — test it against a real
  deploy and adjust `lib/scrapers/necta.ts` if NECTA's markup differs
  from what's assumed.
- **LAKE-ZONE** assumes a flat `SIMIYU/*.pdf` structure in that repo; if
  it gets reorganised into subfolders, `fetchLakeZoneDocuments` needs a
  recursive walk instead of a single-folder listing.
- No frontend yet consumes any of this — see the main project plan for
  the multi-page restructuring phase.

## Michango (contributions) — public page + admin panel

Separate from the three scrapers above, but built on the same storage
layer (`lib/store.ts`), is a small contributions feature:

- `/michango` — public page listing active contributions (title,
  amount, account number, payment method, deadline).
- `/admin/michango` — password-gated panel (enter `ADMIN_SECRET`) to
  add, edit, hide/show, or delete contributions. Changes appear on
  `/michango` immediately — no redeploy needed.
- `app/api/michango/route.ts` + `app/api/michango/[id]/route.ts` —
  the underlying API (GET is public for active items; POST/PUT/DELETE
  require `Authorization: Bearer <ADMIN_SECRET>`).

This reuses `ADMIN_SECRET` from the TAMISEMI review setup above — no
extra env var needed. Security note: this is a single shared password,
not per-user accounts — fine for a small school site, but treat it like
a key (change it if it's ever shared beyond trusted staff) and never
commit it to the repo.

