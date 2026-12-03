alter table master_test_results
  add column if not exists missed_topics text[] not null default '{}';
