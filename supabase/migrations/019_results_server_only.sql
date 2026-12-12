-- Test results are written by the server only.
--
-- 001 and 002 let any signed-in student INSERT their own rows into topic_test_results and
-- master_test_results, so a student could insert a fake result (e.g. 10/10) from the browser
-- Supabase client and show as having mastered a topic. Every test is now graded on the server
-- (lib/pools/actions.ts for pool tests, lib/tests/actions.ts for the fixed tests), which saves
-- the result with the service-role client — that bypasses RLS and needs no policy.
--
-- Students keep their SELECT policies so they can still read their own results.

drop policy if exists "Users can insert their own results" on topic_test_results;
drop policy if exists "Users can insert their own master results" on master_test_results;

revoke insert on topic_test_results from authenticated;
revoke insert on master_test_results from authenticated;
