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

## Two things that need your decision before this fully matches the brief

1. **Trade categories.** The build plan says "three categories at launch" but never
   names them. I used three placeholders in `src/lib/constants.ts`
   (`TRADE_CATEGORIES`): Art / design services, Skilled trade, Other professional
   service. Replace these with the real categories whenever you're ready, the trades
   form pulls from that file automatically.
2. **Mass email to 1,429 contacts.** You hadn't picked a tool yet. Nothing sends email
   right now, not even the general waitlist's "magic link" (the token and status page
   exist and work, there's just no email delivery wired up). Once you pick a provider
   (Mailchimp, Resend, Postmark, etc.) I can wire up: the launch-day mass email, and
   sending the magic link / position automatically on signup instead of just showing it
   on screen.

Also flagged in the do-not-book migration: Becca Rettenberger and Sara Ramirez are
marked `needs_review` (flagged for admin attention, not auto-blocked) because they
appeared on both your do-not-book list and your confirmed-yes client list. Check those
two rows in the `do_not_book` table when you get a chance.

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
