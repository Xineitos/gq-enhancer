-- Dark mode is opt-in per user: admins grant access from the admin user page, and only users
-- with access see the dark mode toggle in the navbar. The chosen theme itself is kept in a cookie.
alter table profiles add column if not exists dark_mode_access boolean not null default false;
