-- Master tests are now one per skill domain (e.g. java-engineer:spring-framework) and drawn
-- from a master pool like topic tests. Record which master test and session a result came from.
alter table master_test_results add column if not exists test_key text;
alter table master_test_results add column if not exists session_id uuid;
create index if not exists master_test_results_test_key_idx on master_test_results (user_id, test_key);
