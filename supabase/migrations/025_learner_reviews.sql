-- Learner reviews: the Academy's feedback forms (team lead / support lead reviews of a learner, and
-- peer reviews between teammates), imported from the form exports with scripts/import-reviews.mjs.
--
-- They fill the admin student page's Foundation profile tab (coach, team, readiness, soft-skill and
-- foundation-skill ratings, development notes). Rows are matched to a student by name (person_key),
-- or by user_id once an admin links them.
--
-- This holds personal feedback (wellbeing, attendance, concerns), so RLS is on with NO policies:
-- only the server (service role) can read or write it. Students never see it.

create table if not exists learner_reviews (
  id text primary key,              -- form entry id + ":" + person_key (one form covers several people)
  kind text not null check (kind in ('lead', 'peer')),
  submitted_at timestamptz not null,
  week_ending date,
  team text,
  reviewer text not null,
  reviewer_role text,               -- lead forms: "Primary Lead" | "Support Lead"
  person text not null,             -- the person reviewed, as written on the form
  person_key text not null,         -- lower-case letters only, for matching to a student's name
  person_role text,                 -- "Student" | "Team lead / coach (peer)" | "Teammate" | "Primary Lead" | "Support Lead"
  user_id uuid references auth.users (id) on delete set null,
  status text,                      -- lead forms: "On track" | "Needs support" | "At risk"
  ratings jsonb not null default '{}'::jsonb,   -- question -> 1..5
  answers jsonb not null default '{}'::jsonb,   -- question -> text (every non-rating answer)
  avg numeric,
  imported_at timestamptz not null default now()
);

create index if not exists learner_reviews_person_key on learner_reviews (person_key);
create index if not exists learner_reviews_user_id on learner_reviews (user_id);

alter table learner_reviews enable row level security;

-- This project doesn't grant new tables to the server role automatically: without this, every read
-- and write fails with "permission denied for table learner_reviews".
grant select, insert, update, delete on learner_reviews to service_role;
