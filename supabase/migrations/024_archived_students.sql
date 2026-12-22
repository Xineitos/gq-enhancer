-- Archived students: an admin can archive a student who is no longer active.
--
-- An archived student keeps their account and every result. They drop out of the admin's day-to-day
-- views (the Students list by default, Overview numbers, Needs attention and its tab count, "students
-- taking it" on Learning paths). The Activity log still shows what they did. Restoring them (clearing
-- archived_at) brings everything back.
--
-- Written only by the server (service role) from the admin student page. Students can read their own
-- profile row (003_profiles.sql) but have no update policy, so they can't archive or restore themselves.

alter table profiles add column if not exists archived_at timestamptz;
