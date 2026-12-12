-- Let the server read the pool_question_counts summary view.
--
-- Migration 013 created the view and revoked it from anon/authenticated, but never granted it to
-- service_role (the role the server uses). Every read failed with "permission denied for view
-- pool_question_counts", so lib/pools/counts.ts fell back to paging through every row of
-- pool_questions (~34,000) and counting them in Node — about 3.7 s on each load of the Question Bank,
-- a student's Question Pool tab and the custom master path editor. With this grant they read ~1,000
-- summary rows in one ~0.2 s request.
--
-- Students still can't read it (013's revoke stays in place).

grant select on pool_question_counts to service_role;
