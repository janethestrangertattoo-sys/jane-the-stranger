-- Jane the Stranger booking system
-- Phase 2: Flash waitlist + general waitlist
-- ============================================================

create table if not exists flash_waitlist (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  style_prefs text[] not null default '{}',
  body_regions text[] not null default '{}',
  faq_ack boolean not null default false,
  notes text,
  upfront_discount_requested boolean not null default false,
  do_not_book_flag boolean not null default false,
  created_at timestamptz not null default now()
);

create unique index if not exists flash_waitlist_email_idx
  on flash_waitlist (lower(email));

alter table flash_waitlist enable row level security;

create policy "Anyone can join the flash waitlist"
  on flash_waitlist for insert
  with check (faq_ack = true);

create policy "Flash waitlist is viewable by authenticated staff"
  on flash_waitlist for select
  using (auth.uid() is not null);

-- ------------------------------------------------------------
create table if not exists general_waitlist (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text,
  magic_link_token uuid not null default gen_random_uuid(),
  position integer,
  do_not_book_flag boolean not null default false,
  created_at timestamptz not null default now()
);

create unique index if not exists general_waitlist_email_idx
  on general_waitlist (lower(email));

alter table general_waitlist enable row level security;

create policy "Anyone can join the general waitlist"
  on general_waitlist for insert
  with check (true);

create policy "General waitlist is viewable by authenticated staff"
  on general_waitlist for select
  using (auth.uid() is not null);

-- Assigns position = current row count + 1 on insert, so the client
-- can be shown "you are #N on the list" immediately after signup.
create or replace function set_general_waitlist_position()
returns trigger as $$
begin
  new.position := (select count(*) from general_waitlist) + 1;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists trg_general_waitlist_position on general_waitlist;
create trigger trg_general_waitlist_position
  before insert on general_waitlist
  for each row execute function set_general_waitlist_position();
