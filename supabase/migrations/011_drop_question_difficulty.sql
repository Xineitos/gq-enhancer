-- Questions no longer carry an easy / medium / hard label.
alter table pool_questions drop column if exists difficulty;
