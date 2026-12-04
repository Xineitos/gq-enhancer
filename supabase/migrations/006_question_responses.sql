alter table topic_test_results
  add column if not exists question_responses jsonb not null default '[]';

alter table master_test_results
  add column if not exists question_responses jsonb not null default '[]';
