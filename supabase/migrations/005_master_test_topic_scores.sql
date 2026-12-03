alter table master_test_results
  add column if not exists topic_scores jsonb not null default '{}';
