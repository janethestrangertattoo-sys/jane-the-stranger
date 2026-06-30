-- Jane the Stranger booking system
-- Phase 1: Foundation - profiles, locations, settings
-- ============================================================

create extension if not exists "pgcrypto";

-- ------------------------------------------------------------
-- profiles: one row per auth.users user. Admin = Valerie (full
-- access including financials). Assistant = limited access, no
-- financials (per build plan "Two admin roles").
-- ------------------------------------------------------------
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null,
  role text not null check (role in ('admin', 'assistant')),
  created_at timestamptz not null default now()
);

alter table profiles enable row level security;

create policy "Profiles are viewable by authenticated staff"
  on profiles for select
  using (auth.uid() is not null);

create policy "Users can update their own profile"
  on profiles for update
  using (auth.uid() = id);

-- ------------------------------------------------------------
-- locations: multi-location profiles, date-range based. The
-- settings.current_location_id (or an active date-range match)
-- determines which location populates all outgoing emails.
-- ------------------------------------------------------------
create table if not exists locations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  address text,
  is_private_studio boolean not null default false,
  start_date date,
  end_date date,
  created_at timestamptz not null default now()
);

alter table locations enable row level security;

create policy "Locations are viewable by authenticated staff"
  on locations for select
  using (auth.uid() is not null);

create policy "Locations are editable by admin"
  on locations for all
  using (
    exists (
      select 1 from profiles
      where profiles.id = auth.uid() and profiles.role = 'admin'
    )
  );

-- ------------------------------------------------------------
-- settings: single-row table holding the books open/closed
-- toggle, scheduled open date, review link, and pricing fields.
-- Pricing fields are the single source of truth referenced by
-- forms and (eventually) automated email templates, per the
-- build plan's instruction to use one set of numbers everywhere.
-- ------------------------------------------------------------
create table if not exists settings (
  id boolean primary key default true,
  books_open boolean not null default false,
  books_open_scheduled_at timestamptz,
  review_link text,
  current_location_id uuid references locations(id),

  full_day_rate numeric(10,2) not null default 1800.00,
  half_day_rate numeric(10,2) not null default 950.00,
  flash_minimum numeric(10,2) not null default 450.00,
  deposit_amount numeric(10,2) not null default 250.00,

  upfront_discount_active boolean not null default false,
  upfront_discount_percent numeric(5,2) not null default 20.00,
  upfront_discount_window_start date,
  upfront_discount_window_end date,
  upfront_discount_flash_cap integer not null default 15,
  upfront_discount_custom_cap integer not null default 5,

  flash_waitlist_cap integer not null default 150,
  general_waitlist_cap integer not null default 300,

  constraint settings_singleton check (id)
);

alter table settings enable row level security;

create policy "Settings are viewable by authenticated staff"
  on settings for select
  using (auth.uid() is not null);

create policy "Settings are editable by admin"
  on settings for all
  using (
    exists (
      select 1 from profiles
      where profiles.id = auth.uid() and profiles.role = 'admin'
    )
  );

insert into settings (id) values (true) on conflict (id) do nothing;
