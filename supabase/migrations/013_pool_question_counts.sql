-- Question counts per pool, computed in the database so admin pages fetch a few hundred summary rows
-- in one request instead of paging through every question.
-- security_invoker keeps RLS in force (students have no access to pool_questions), and the grants
-- below leave the view readable only by the service role used on the server.
create or replace view pool_question_counts
with (security_invoker = true) as
select kind, subject, topic_slug, path_id, status, count(*)::int as n
from pool_questions
group by kind, subject, topic_slug, path_id, status;

revoke all on pool_question_counts from anon, authenticated;
