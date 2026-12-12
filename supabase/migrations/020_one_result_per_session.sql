-- One saved result per pool test session.
--
-- Submitting a pool test closes the session first (the attempt is used), then saves the result.
-- If that save fails, pressing Submit again finishes it (lib/pools/actions.ts): it checks for a
-- result with this session_id and inserts one only when none exists. Without a unique index a
-- retry that overlaps a still-running first save could insert a second copy; with it the second
-- insert fails with unique_violation (23505), which the server action treats as "already saved".
-- The code works without this migration; it only closes that small race.
--
-- Rows from the fixed (non-pool) tests have no session_id, so the indexes are partial.

-- Drop accidental duplicates first (keep the earliest row per session), or the index can't build.
delete from topic_test_results r
using topic_test_results k
where r.session_id is not null
  and r.session_id = k.session_id
  and (r.created_at, r.id) > (k.created_at, k.id);

delete from master_test_results r
using master_test_results k
where r.session_id is not null
  and r.session_id = k.session_id
  and (r.created_at, r.id) > (k.created_at, k.id);

create unique index if not exists topic_test_results_session_uniq
  on topic_test_results (session_id) where session_id is not null;

create unique index if not exists master_test_results_session_uniq
  on master_test_results (session_id) where session_id is not null;
