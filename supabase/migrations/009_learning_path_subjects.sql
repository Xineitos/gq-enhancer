-- Allow topic test results for every GQ Learning Path (replaces the Preview list from 008).
alter table topic_test_results
  drop constraint if exists topic_test_results_subject_check;

alter table topic_test_results
  add constraint topic_test_results_subject_check
  check (subject in (
    'javascript',
    'react',
    'dotnet-engineer',
    'construction-safe-housing',
    'data-engineer',
    'data-engineer-aws',
    'full-stack-engineer',
    'java-engineer',
    'sdet',
    'sql-server-dba',
    'technical-operations-management',
    'technical-project-manager',
    'ui-engineer'
  ));
