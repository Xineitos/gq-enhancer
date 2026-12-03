drop table if exists master_test_results cascade;

create table master_test_results (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users(id) on delete cascade,
  subject       text not null check (subject in ('javascript', 'react', 'combined')),
  variant_index integer not null check (variant_index >= 0 and variant_index < 5),
  score         integer not null check (score >= 0),
  total         integer not null check (total > 0),
  created_at    timestamptz not null default now()
);

create index master_test_results_user_id_idx
  on master_test_results (user_id, created_at desc);

alter table master_test_results enable row level security;

create policy "Users can insert their own master results"
  on master_test_results for insert
  with check (auth.uid() = user_id);

create policy "Users can read their own master results"
  on master_test_results for select
  using (auth.uid() = user_id);

grant select, insert on master_test_results to authenticated;
grant all on master_test_results to service_role;
