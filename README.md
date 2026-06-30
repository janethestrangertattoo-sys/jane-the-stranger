# Jane the Stranger — Booking System

Phase 1 (Foundation) and Phase 2 (Landing Page) of the build plan. Next.js 16 (App
Router) + Supabase (Postgres, Auth, RLS).

## What's built

**Phase 1**
- Supabase auth, two roles: `admin` (full access) and `assistant` (no financials)
- Admin dashboard at `/admin`, settings page at `/admin/settings`
- Books open/closed toggle with scheduled open date
- Singleton `settings` table driving pricing, caps, and location everywhere
- Do-not-book list with email matches (auto-flag) and name-only matches (flag for manual
  review only, never auto-block)

**Phase 2**
- Public landing page (`/`) linking to all four forms, shows live waitlist counts
- Flash waitlist (`/flash-waitlist`): style prefs, body placement SVG selector, FAQ
  acknowledgment, cap enforcement (default 150)
- General waitlist (`/general-waitlist`): signup with a magic-link token and queue
  position; check status at `/waitlist-status/[token]` (cap default 300)
- Apprenticeship application (`/apprenticeship`)
- Trade inquiry (`/trades`)

**Not yet built** (later phases per the build plan): custom inquiry form, AI
pre-screener, scheduling, payments, automated emails, flash book delivery.

## Email setup

- **General waitlist magic link**: wired up via Resend (`src/lib/email.ts`). On
  signup, the person gets an email with their status-page link. If `RESEND_API_KEY`
  or `RESEND_FROM_EMAIL` isn't set, the signup still succeeds, it just skips the
  email and the link still shows on screen as a fallback. To enable: create a Resend
  account, verify a sending domain, add `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and
  `SITE_URL` (your real domain) to `.env.local` / Vercel env vars.
- **Launch-day mass email**: decided to use HubSpot for this. HubSpot's connector
  can read/manage CRM contacts but can't send marketing email itself (by design, to
  prevent accidental sends), so the plan is: contacts live in HubSpot, the actual
  campaign send happens from HubSpot's own UI rather than through this codebase.
  1,021 of the 1,384 source contacts are imported (HubSpot's plan caps the portal at
  1,000 contacts; it let a few extra through before rejecting the rest). The
  remaining contacts, plus 9 with typo'd email domains in the source data, are
  listed in `jane_contacts_hubspot_status.csv` (delivered separately, not part of
  this repo) for manual outreach or once you raise the contact limit.
  Source/last-appointment/appointment-count weren't imported as custom HubSpot
  properties, per your call to skip that for now.

All open decisions from the original handoff are resolved:
- **Trade categories** are set in `src/lib/constants.ts` (`TRADE_CATEGORIES`):
  Woodworking, Silversmithing, Etching, Tailor-made clothing.
- **Becca Rettenberger and Sara Ramirez** were removed entirely from the
  `do_not_book` seed data in `supabase/migrations/002_do_not_book.sql` per your
  instruction not to contact or block either of them.

## Local setup

```bash
npm install
cp .env.local.example .env.local   # fill in your real Supabase project values
npm run dev
```

## Deploying

This was built locally because Vercel/Supabase weren't reachable as live tool
connections in this session, not because that was the original plan. Steps to get it
live:

1. **Supabase**: create a project at supabase.com. In the SQL editor, run the four
   files in `supabase/migrations/` in order (001 through 004). Copy your project URL,
   anon key, and service role key into `.env.local` (and into Vercel's environment
   variables later).
2. **Create your admin user**: in Supabase Auth, add yourself as a user, then insert a
   matching row into `profiles` with `role = 'admin'`.
3. **GitHub**: push this folder to a new repo.
4. **Vercel**: import the repo, add the three environment variables from step 1, deploy.
5. Visit `/admin/login`, sign in, set your books-open date and pricing in
   `/admin/settings`.

## Project structure

- `src/app/` — pages and server actions
- `src/lib/supabase/` — browser, server, and middleware Supabase clients
- `src/lib/dnb.ts` — do-not-book check used by every public form
- `src/lib/constants.ts` — shared form options and fallback pricing
- `src/components/BodyPlacementSelector.tsx` — reusable SVG body diagram (front/back
  toggle, multi-select), used by the flash waitlist form now and the custom inquiry form
  in Phase 3
- `supabase/migrations/` — run these in order against a real Supabase project
