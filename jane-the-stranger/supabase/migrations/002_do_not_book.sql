-- Jane the Stranger booking system
-- Phase 1: Do-not-book list
-- ============================================================
-- Source: jane_dnb_list_final.docx (25 confirmed entries), cross-
-- referenced against jane_screener_seed_final.docx.
--
-- match_type:
--   'email'     - block silently on email match (the doc's default
--                  behavior: "the booking is silently blocked").
--   'name_only' - no email on file. Per the doc's explicit
--                  instruction for Ryan Wilson ("block by name only
--                  and flag for manual review if a match appears"),
--                  name-only entries are NOT auto-blocked. A name
--                  match instead raises a manual review flag in
--                  admin, since name matching alone is unreliable
--                  (common names, no second identifier).
--
-- status:
--   'active'        - enforce the block/flag as normal.
--   'needs_review'  - Becca Rettenberger and Sara Ramirez appear in
--                      BOTH the confirmed-yes client list and this
--                      do-not-book list with only a vague reason
--                      ("Added after appointment"). The screener doc
--                      explicitly calls these two out for Valerie to
--                      confirm before they're treated as a hard
--                      block. Until confirmed, inquiries are flagged
--                      for manual review rather than silently
--                      blocked, so a real client isn't turned away
--                      by mistake.
--
-- Note on Jamey Snow: the screener doc's cross-reference table
-- says the email is still missing, but the primary do-not-book
-- list document already has it (jameysnow@gmail.com). Used here;
-- flag to Valerie that this is already resolved.
--
-- Note on Estefany Estrada: also appears in the confirmed-yes list,
-- but unlike Becca/Sara her do-not-book reason is specific ("Got
-- touch up without disclosing to original artist"), so both her
-- emails are entered as active blocks per the doc's instruction.
-- ============================================================

create table if not exists do_not_book (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text,
  phone text,
  reason text,
  match_type text not null check (match_type in ('email', 'name_only')),
  status text not null default 'active' check (status in ('active', 'needs_review')),
  source text not null default 'seed_2026_06',
  created_at timestamptz not null default now()
);

create unique index if not exists do_not_book_email_idx
  on do_not_book (lower(email))
  where email is not null;

alter table do_not_book enable row level security;

create policy "Do-not-book is viewable by authenticated staff"
  on do_not_book for select
  using (auth.uid() is not null);

create policy "Do-not-book is editable by admin"
  on do_not_book for all
  using (
    exists (
      select 1 from profiles
      where profiles.id = auth.uid() and profiles.role = 'admin'
    )
  );

insert into do_not_book (name, email, phone, reason, match_type, status) values
  ('Taylor Raburn', null, null, 'Never-ever list', 'name_only', 'active'),
  ('Shaylee Larson (listed as Booker)', 'larsonshaylee@gmail.com', '(435) 669-6824', 'Never-ever list', 'email', 'active'),
  ('Melissa Martinez', 'prieta.meli@gmail.com', '(801) 318-5424', 'Got touch up without telling original artist', 'email', 'active'),
  ('Sara LaPray', 'saralou17@gmail.com', '(801) 473-7050', 'Never-ever list', 'email', 'active'),
  ('Alyshondra Meacham (listed as Meecham)', 'alyshondra514@gmail.com', '(801) 357-9866', 'Never-ever list', 'email', 'active'),
  ('Kristena Starr', null, null, 'Never-ever list. Not in Schedulista.', 'name_only', 'active'),
  ('Ashley Tiller', 'ashytilly@icloud.com', '(435) 862-0151', 'Never-ever list', 'email', 'active'),
  ('Alexis Sidlow', 'lexisidlow0420@gmail.com', '(435) 704-7947', 'Never-ever list', 'email', 'active'),
  ('Brianna Hedges', 'brianna.hedges16@gmail.com', '(206) 550-2953', 'Never-ever list', 'email', 'active'),
  ('Sarah Moore', 'smoore526@icloud.com', '(801) 471-5284', 'Never-ever list', 'email', 'active'),
  ('Brooke Madigan', 'madiganbrooke@gmail.com', '(801) 995-8282', 'Never-ever list', 'email', 'active'),
  ('Margaret Lindsay', 'michele84084@yahoo.com', '(801) 232-9689', 'Never-ever list', 'email', 'active'),
  ('Nason Saltsgaver', 'saltsgaver.nason@gmail.com', '(217) 825-4244', 'No call no show (Schedulista note)', 'email', 'active'),
  ('Mitchell Bosse', 'mit.bosse@gmail.com', '(937) 418-8513', 'Came with small budget then bragged about income', 'email', 'active'),
  ('McKay Hamilton', 'mckayhamilton1@gmail.com', '(209) 380-1860', 'Never-ever list', 'email', 'active'),
  ('Jamey Snow', 'jameysnow@gmail.com', '(907) 223-4649', 'Particularly difficult client', 'email', 'active'),
  ('Audrey Cox (listed as Adrey)', 'adreycox@gmail.com', null, 'Schedulista: DONT BOOK AGAIN', 'email', 'active'),
  ('Becca Rettenberger', 'becca.rettenberger@gmail.com', '(801) 678-3577', 'Added after appointment. NEEDS VALERIE CONFIRMATION: also appears in confirmed-yes client records.', 'email', 'needs_review'),
  ('Sara Ramirez', 'siramirez116@gmail.com', '(818) 447-5576', 'Added after appointment. NEEDS VALERIE CONFIRMATION: also appears in confirmed-yes client records.', 'email', 'needs_review'),
  ('Madeline Rhodes', 'rhodeseline@gmail.com', '(801) 557-9769', 'Never-ever list. Had a booked appointment but is blocked.', 'email', 'active'),
  ('Estefany Estrada / Perez', 'fany80111@icloud.com', '(801) 473-3649', 'Two email addresses on file. Got touch up without disclosing to original artist.', 'email', 'active'),
  ('Estefany Estrada / Perez', 'fany801@gmail.com', '(801) 473-3649', 'Two email addresses on file. Got touch up without disclosing to original artist.', 'email', 'active'),
  ('Natalie Hiatt', 'Natalie_3713@yahoo.com', null, 'Cancelled day of for touch up', 'email', 'active'),
  ('Savannah Powell', 'powelsav@gmail.com', null, 'No show for consult', 'email', 'active'),
  ('Madi Johnson', 'Madilynnsigner@gmail.com', null, 'Cancelled last minute, do not reschedule', 'email', 'active'),
  ('Ryan Wilson', null, null, 'Do not contact. No Schedulista record found - may have contacted via email or social only.', 'name_only', 'active');
