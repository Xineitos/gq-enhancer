-- ─────────────────────────────────────────────────────────────────────────────
-- 010 — Question pools
--
-- Topic tests draw 10 random questions from a 50-question pool per topic.
-- Questions are blocked per student once a test is SUBMITTED.
-- Path master tests use a separate pool: 3 fixed variants × 40 questions.
--
-- Students never read these tables directly (they contain correct answers).
-- All access goes through server actions that verify the user first and then
-- use the service role. RLS is enabled with no student policies.
-- ─────────────────────────────────────────────────────────────────────────────

-- The questions themselves — the academy-wide bank and pools.
create table if not exists pool_questions (
  id              text primary key,                    -- permanent ID, e.g. je.syntax.001
  kind            text not null check (kind in ('topic', 'master')),
  subject         text not null,                       -- topic's subject (path id, or javascript / react)
  topic_slug      text not null,                       -- topic the question tests
  path_id         text,                                -- master questions: which path's master test
  master_variant  smallint check (master_variant between 0 and 2),
  status          text not null default 'active'
                  check (status in ('draft', 'active', 'retired')),  -- draft = in the bank, not in a pool
  question        text not null,
  code            text,
  options         jsonb not null,                      -- array of 4 option strings
  correct         smallint not null check (correct between 0 and 3),
  explanation     text not null,
  section         text,                                -- lesson section it covers (for admin / analytics)
  difficulty      text check (difficulty in ('easy', 'medium', 'hard')),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  updated_by      uuid references auth.users(id) on delete set null
);

create index if not exists pool_questions_topic_idx
  on pool_questions (kind, subject, topic_slug, status);
create index if not exists pool_questions_master_idx
  on pool_questions (kind, path_id, master_variant, status);

-- Open / submitted topic tests. One open test per student per topic.
create table if not exists topic_test_sessions (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users(id) on delete cascade,
  subject       text not null,
  topic_slug    text not null,
  question_ids  text[] not null,                      -- the 10 drawn questions, in display order
  option_orders jsonb not null,                       -- per question: original option indexes in shown order
  answers       jsonb not null default '{}'::jsonb,   -- { "questionPosition": shownOptionIndex }
  started_at    timestamptz not null default now(),
  submitted_at  timestamptz,
  score         smallint,
  total         smallint
);

create unique index if not exists topic_test_sessions_one_open
  on topic_test_sessions (user_id, subject, topic_slug)
  where submitted_at is null;
create index if not exists topic_test_sessions_user_idx
  on topic_test_sessions (user_id, started_at desc);

-- Which questions each student has used up (blocked once submitted).
create table if not exists user_question_history (
  user_id         uuid not null references auth.users(id) on delete cascade,
  question_id     text not null references pool_questions(id) on delete cascade,
  subject         text not null,
  topic_slug      text not null,
  session_id      uuid references topic_test_sessions(id) on delete set null,
  correct         boolean,                            -- null when inherited from a replaced question
  inherited_from  text,                               -- set when a replacement inherited this status
  submitted_at    timestamptz not null default now(),
  primary key (user_id, question_id)
);

create index if not exists user_question_history_topic_idx
  on user_question_history (user_id, subject, topic_slug);

-- Per-student pool changes made by an admin.
--   block = this student can't get the question
--   extra = this student can get a question outside the normal pool (e.g. from the bank)
-- (Unblocking a taken question = deleting its history row.)
create table if not exists user_question_overrides (
  user_id     uuid not null references auth.users(id) on delete cascade,
  question_id text not null references pool_questions(id) on delete cascade,
  mode        text not null check (mode in ('block', 'extra')),
  created_by  uuid references auth.users(id) on delete set null,
  created_at  timestamptz not null default now(),
  primary key (user_id, question_id)
);

-- Audit trail of pool resets.
create table if not exists pool_resets (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null references auth.users(id) on delete cascade,
  scope           text not null check (scope in ('topic', 'all', 'question')),
  subject         text,
  topic_slug      text,
  question_id     text,
  questions_freed integer not null default 0,
  reset_by        uuid references auth.users(id) on delete set null,
  reset_at        timestamptz not null default now()
);

-- Audit trail of question edits.
create table if not exists pool_question_edits (
  id          bigserial primary key,
  question_id text not null,
  action      text not null check (action in ('create', 'update', 'activate', 'retire', 'replace')),
  before      jsonb,
  after       jsonb,
  edited_by   uuid references auth.users(id) on delete set null,
  edited_at   timestamptz not null default now()
);

-- Link saved topic results back to the session they came from.
alter table topic_test_results add column if not exists session_id uuid;

-- Path master tests save into master_test_results — allow path ids as subjects.
alter table master_test_results drop constraint if exists master_test_results_subject_check;
alter table master_test_results add constraint master_test_results_subject_check
  check (subject in (
    'javascript', 'react', 'combined',
    'dotnet-engineer', 'construction-safe-housing', 'data-engineer', 'data-engineer-aws',
    'full-stack-engineer', 'java-engineer', 'sdet', 'sql-server-dba',
    'technical-project-manager', 'ui-engineer'
  ));

-- Lock everything down: only the service role (server actions) touches these tables.
alter table pool_questions          enable row level security;
alter table topic_test_sessions     enable row level security;
alter table user_question_history   enable row level security;
alter table user_question_overrides enable row level security;
alter table pool_resets             enable row level security;
alter table pool_question_edits     enable row level security;

grant all on pool_questions, topic_test_sessions, user_question_history,
             user_question_overrides, pool_resets, pool_question_edits to service_role;
grant usage, select on sequence pool_question_edits_id_seq to service_role;
