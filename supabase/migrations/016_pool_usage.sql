-- Per-student pool usage in one call. Pages show "tests left" for every pool a student can see;
-- before this they downloaded every question row (thousands, paged 1000 at a time) and counted in
-- the app. This returns one small row per pool instead.
--
-- Same rules as the test engine (lib/pools/engine.ts availableQuestionIds):
--   candidates = active pool questions ∪ the student's non-retired "extra" topic questions
--   total      = candidates not blocked for the student
--   available  = total minus questions the student has already taken
--   active     = active questions in the pool regardless of the student (pool size)
create or replace function pool_usage(p_user uuid)
returns table (
  kind text,
  subject text,
  topic_slug text,
  path_id text,
  active int,
  total int,
  available int
)
language sql
stable
security definer
set search_path = public
as $$
  with ov as (
    select question_id, mode from user_question_overrides where user_id = p_user
  ),
  candidates as (
    select q.id, q.kind, q.subject, q.topic_slug, q.path_id, (q.status = 'active') as is_active
    from pool_questions q
    where q.status = 'active'
    union
    select q.id, q.kind, q.subject, q.topic_slug, q.path_id, (q.status = 'active') as is_active
    from pool_questions q
    join ov on ov.question_id = q.id and ov.mode = 'extra'
    where q.kind = 'topic' and q.status <> 'retired'
  ),
  flagged as (
    select
      c.*,
      exists (select 1 from ov where ov.question_id = c.id and ov.mode = 'block') as blocked,
      exists (select 1 from user_question_history h where h.user_id = p_user and h.question_id = c.id) as taken
    from candidates c
  )
  select
    f.kind,
    f.subject,
    f.topic_slug,
    f.path_id,
    (count(*) filter (where f.is_active))::int as active,
    (count(*) filter (where not f.blocked))::int as total,
    (count(*) filter (where not f.blocked and not f.taken))::int as available
  from flagged f
  group by f.kind, f.subject, f.topic_slug, f.path_id;
$$;

-- Server only: the app calls this with the service role. Students never read pool tables directly.
revoke all on function pool_usage(uuid) from public, anon, authenticated;
grant execute on function pool_usage(uuid) to service_role;

-- Status filter used by the function and the pool counts view.
create index if not exists pool_questions_status_idx on pool_questions (status, kind);
