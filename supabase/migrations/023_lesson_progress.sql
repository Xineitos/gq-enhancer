-- Lesson progress and daily review.
--
-- lesson_check_answers: one row per student per Quick check question (lesson key "<subject>/<slug>",
--   concept = lesson section index, question = index in that concept's quick check). `picked` is their
--   latest choice (null after "Try again", while the review schedule is kept). `box` / `due_at` drive the
--   daily review (Leitner spaced repetition: a miss goes back to box 0 and is due at once; each correct
--   review moves it up a box and pushes it further out — see lib/lessons/progress.ts).
-- lesson_challenge_solves: one row per student per "Challenge me" exercise they fixed.
--
-- Written and read only by the server (service role) — no student policies, like the test results.

create table if not exists lesson_check_answers (
  user_id      uuid not null references auth.users(id) on delete cascade,
  lesson_key   text not null,
  concept      smallint not null,
  question     smallint not null,
  picked       smallint,
  correct      boolean not null,
  answered_at  timestamptz not null default now(),
  box          smallint not null default 0,
  due_at       timestamptz not null default now(),
  reviews      integer not null default 0,
  primary key (user_id, lesson_key, concept, question)
);

create index if not exists lesson_check_answers_due_idx
  on lesson_check_answers (user_id, due_at);

create table if not exists lesson_challenge_solves (
  user_id      uuid not null references auth.users(id) on delete cascade,
  lesson_key   text not null,
  concept      smallint not null,
  challenge    smallint not null,
  solved_at    timestamptz not null default now(),
  primary key (user_id, lesson_key, concept, challenge)
);

alter table lesson_check_answers    enable row level security;
alter table lesson_challenge_solves enable row level security;

-- The server reads and writes with the service role (see 021: grant it explicitly); students get nothing.
grant all on lesson_check_answers, lesson_challenge_solves to service_role;
revoke all on lesson_check_answers, lesson_challenge_solves from anon, authenticated;
