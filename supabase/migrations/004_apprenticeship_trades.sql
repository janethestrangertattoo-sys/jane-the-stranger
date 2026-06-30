-- Jane the Stranger booking system
-- Phase 2: Apprenticeship application + trades inquiry
-- ============================================================

create table if not exists apprenticeship_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text,
  portfolio_link text,
  experience_level text,
  why_apprentice text,
  availability text,
  status text not null default 'new' check (status in ('new', 'zoom_scheduled', 'selected', 'declined')),
  created_at timestamptz not null default now()
);

alter table apprenticeship_applications enable row level security;

create policy "Anyone can submit an apprenticeship application"
  on apprenticeship_applications for insert
  with check (true);

create policy "Apprenticeship applications are viewable by authenticated staff"
  on apprenticeship_applications for select
  using (auth.uid() is not null);

-- ------------------------------------------------------------
-- Trades: separate track from paid inquiries, hour-for-hour,
-- three categories at launch.
-- ------------------------------------------------------------
create table if not exists trades_inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text,
  trade_category text not null,
  trade_offer text not null,
  notes text,
  status text not null default 'new' check (status in ('new', 'yes', 'no', 'maybe')),
  do_not_book_flag boolean not null default false,
  created_at timestamptz not null default now()
);

alter table trades_inquiries enable row level security;

create policy "Anyone can submit a trades inquiry"
  on trades_inquiries for insert
  with check (true);

create policy "Trades inquiries are viewable by authenticated staff"
  on trades_inquiries for select
  using (auth.uid() is not null);
