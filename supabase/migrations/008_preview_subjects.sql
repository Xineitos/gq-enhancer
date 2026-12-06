-- Allow topic test results for the Preview subjects.
alter table topic_test_results
  drop constraint if exists topic_test_results_subject_check;

alter table topic_test_results
  add constraint topic_test_results_subject_check
  check (subject in ('javascript', 'react', 'data-engineer-aws', 'java', 'sql'));
