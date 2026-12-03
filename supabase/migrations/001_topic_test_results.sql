-- Drop and recreate cleanly (safe for first-time setup)
drop table if exists topic_test_results cascade;

create table topic_test_results (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  subject     text not null check (subject in ('javascript', 'react')),
  topic_slug  text not null,
  score       integer not null check (score >= 0),
  total       integer not null check (total > 0),
  created_at  timestamptz not null default now()
);

create index topic_test_results_user_id_idx
  on topic_test_results (user_id, created_at desc);

alter table topic_test_results enable row level security;

create policy "Users can insert their own results"
  on topic_test_results for insert
  with check (auth.uid() = user_id);

create policy "Users can read their own results"
  on topic_test_results for select
  using (auth.uid() = user_id);

grant select, insert on topic_test_results to authenticated;
grant all on topic_test_results to service_role;
