-- Admin control over which learning paths (and their lessons, topic tests and master tests) students
-- can see. Two levels:
--   learning_path_settings: a global on/off per path. No row = on.
--   user_path_access:       a per-student override that wins over the global setting
--                           (visible = true shows the path, false hides it). No row = follow global.
-- Admins always see every path. Only the server (service role) reads or writes these tables.

create table if not exists learning_path_settings (
  path_id     text primary key,
  enabled     boolean not null default true,
  updated_by  uuid references auth.users(id) on delete set null,
  updated_at  timestamptz not null default now()
);

create table if not exists user_path_access (
  user_id     uuid not null references auth.users(id) on delete cascade,
  path_id     text not null,
  visible     boolean not null,
  updated_by  uuid references auth.users(id) on delete set null,
  updated_at  timestamptz not null default now(),
  primary key (user_id, path_id)
);

alter table learning_path_settings enable row level security;
alter table user_path_access enable row level security;
revoke all on learning_path_settings from anon, authenticated;
revoke all on user_path_access from anon, authenticated;
grant all on learning_path_settings to service_role;
grant all on user_path_access to service_role;
