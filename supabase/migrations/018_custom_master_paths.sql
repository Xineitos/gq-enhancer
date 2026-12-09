-- 1) Custom master paths: an admin-named collection of existing domain master tests
--    (e.g. "Backend Final" = Java Engineer › Java + Java Engineer › Spring Framework + SQL Server DBA › …),
--    shown to the students the admin picks as its own entry on the Learning Paths page.
--    The master tests themselves are unchanged: same pool, 40 questions, 3 attempts, shared progress.
--
-- 2) Results subjects: drop the hard-coded subject allowlists on the results tables. Every new learning
--    path or custom course (jmeter-performance, datadog-observability, messaging-queues, …) was being
--    rejected on submit. The app validates subjects itself.

alter table topic_test_results  drop constraint if exists topic_test_results_subject_check;
alter table master_test_results drop constraint if exists master_test_results_subject_check;

create table if not exists custom_master_paths (
  id           uuid primary key default gen_random_uuid(),
  name         text not null check (length(trim(name)) > 0),
  description  text,
  -- ordered list of master tests: [{ "pathId": "java-engineer", "domainSlug": "spring-framework" }, …]
  tests        jsonb not null default '[]'::jsonb,
  created_by   uuid references auth.users(id) on delete set null,
  created_at   timestamptz not null default now(),
  updated_by   uuid references auth.users(id) on delete set null,
  updated_at   timestamptz not null default now()
);

create table if not exists custom_master_path_students (
  custom_path_id  uuid not null references custom_master_paths(id) on delete cascade,
  user_id         uuid not null references auth.users(id) on delete cascade,
  added_by        uuid references auth.users(id) on delete set null,
  added_at        timestamptz not null default now(),
  primary key (custom_path_id, user_id)
);

create index if not exists custom_master_path_students_user_idx on custom_master_path_students (user_id);

alter table custom_master_paths         enable row level security;
alter table custom_master_path_students enable row level security;
revoke all on custom_master_paths, custom_master_path_students from anon, authenticated;
grant all on custom_master_paths, custom_master_path_students to service_role;
