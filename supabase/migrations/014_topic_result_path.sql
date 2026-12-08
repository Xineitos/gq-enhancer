-- Record which learning path a topic test was taken from, so a path only shows for a student
-- when they've worked on it (shared topics appear in several paths).
-- Older rows stay null and are credited to the topic's home path.
alter table topic_test_results  add column if not exists path_id text;
alter table topic_test_sessions add column if not exists path_id text;
