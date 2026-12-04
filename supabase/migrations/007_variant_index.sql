alter table topic_test_results
  add column if not exists variant_index smallint;

alter table master_test_results
  add column if not exists variant_index smallint;
