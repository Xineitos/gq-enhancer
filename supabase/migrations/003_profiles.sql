-- profiles: one row per user, role 0 = regular, 1 = admin
drop table if exists profiles cascade;

create table profiles (
  id      uuid primary key references auth.users(id) on delete cascade,
  role    integer not null default 0,
  created_at timestamptz not null default now()
);

-- Backfill existing users with role 0
insert into profiles (id, role)
select id, 0 from auth.users
on conflict (id) do nothing;

-- RLS: users can only read their own profile row
alter table profiles enable row level security;

drop policy if exists "Users can read own profile" on profiles;

create policy "Users can read own profile"
  on profiles for select
  using (auth.uid() = id);

grant select on profiles to authenticated;
grant all on profiles to service_role;

-- Trigger: auto-insert a profile row when a new user signs up
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, role)
  values (new.id, 0)
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
