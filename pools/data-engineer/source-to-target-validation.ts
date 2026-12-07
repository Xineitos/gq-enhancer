import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Level 1: Row Count Reconciliation";
const B = "Level 2: Aggregate and Checksum Comparison";
const C = "Level 3: Column-Level and Row-Level Comparison";
const D = "Verifying Transformations";
const E = "Reconciling Discrepancies and Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "data-engineer",
  topicSlug: "source-to-target-validation",
  idPrefix: "de.s2t",
  questions: [
    q(A, "What is source-to-target validation?", ["Testing the UI", "Checking that data loaded into the target matches the source after ETL", "Backing up data", "Tuning queries"], 1, "Did everything arrive, correctly?"),
    q(A, "What is the simplest first check after a load?", ["A full row diff", "Comparing row counts between source and target", "Checking colours", "Rebuilding indexes"], 1, "Cheap and catches gross failures."),
    q(A, "Row counts match. Does that prove the data is correct?", ["Yes", "No — values could still be wrong, duplicated or swapped", "Only for small tables", "Only for facts"], 1, "Counts are necessary, not sufficient."),
    q(A, "The source has 10,000 rows and the target 9,950. What should you check?", ["Nothing", "Rejected/filtered rows and error logs to account for the 50", "Colours", "Indexes"], 1, "Expected filters vs real losses."),
    q(A, "The target has more rows than the source. Common cause?", ["Compression", "Duplicates from a join fan-out or a re-run without idempotency", "Fewer columns", "Indexes"], 1, "Investigate duplicates."),
    q(A, "Why compare counts per partition (e.g. per load date) rather than only in total?", ["Style", "Totals can hide offsetting errors; per-group counts localise problems", "Required", "Faster"], 1, "Find which day broke."),
    q(A, "Which SQL gives a quick count per day in the target?", ["SELECT * FROM t", "SELECT load_date, COUNT(*) FROM t GROUP BY load_date", "SELECT DISTINCT * FROM t", "COUNT(t)"], 1, "Group by the partition column."),
    q(A, "What should a count check account for when a transformation intentionally filters rows?", ["Nothing", "Expected target count = source count − filtered rows", "Double the count", "Ignore filters"], 1, "Document the expected difference."),
    q(A, "What does a reconciliation report typically show?", ["Only errors", "Source count, target count, rejected count and the difference", "Only the target", "CPU usage"], 1, "Everything must add up."),

    q(B, "Why compare SUM(amount) between source and target?", ["Style", "Catches value changes that row counts miss", "It's faster than counts", "Required by SQL"], 1, "Aggregate checks."),
    q(B, "Which aggregates are useful for reconciliation?", ["Only COUNT", "SUM, MIN, MAX, COUNT DISTINCT and null counts", "Only AVG", "Only MAX"], 1, "Several angles."),
    q(B, "What is a checksum or hash comparison?", ["Encryption", "Computing a hash per row (or over columns) to detect differences efficiently", "A backup", "An index"], 1, "e.g. MD5 of concatenated columns."),
    q(B, "Why must columns be concatenated with a delimiter before hashing?", ["Style", "'ab'+'c' and 'a'+'bc' would otherwise hash the same", "Speed", "Required by MD5"], 1, "Avoid collisions from concatenation."),
    q(B, "Why normalise values (trim, case, format) before hashing across systems?", ["It isn't needed", "Different systems may format the same value differently, causing false mismatches", "Security", "Speed"], 1, "e.g. trailing spaces or date formats."),
    q(B, "How are NULLs a trap when hashing concatenated columns?", ["They aren't", "Concatenating NULL can produce NULL; replace with a placeholder first", "They speed it up", "They're ignored"], 1, "COALESCE before hashing."),
    q(B, "Sum of amounts differs by exactly the value of one row. What does that suggest?", ["Rounding", "A single row is missing or duplicated", "A type change", "Nothing"], 1, "Narrow down by key."),
    q(B, "Why compare COUNT(DISTINCT customer_id) too?", ["Style", "Detects lost or duplicated entities even when totals match", "It's cheaper", "Required"], 1, "Different failure modes."),
    q(B, "Totals differ by tiny amounts like 0.0001. Likely cause?", ["Data loss", "Floating-point vs decimal types or rounding differences", "Duplicates", "Wrong keys"], 1, "Agree tolerances and use DECIMAL."),

    q(C, "What does a row-level comparison do?", ["Counts rows", "Matches rows by key and compares column values", "Sums columns", "Checks indexes"], 1, "The most thorough level."),
    q(C, "Which SQL finds rows in the source that are missing from the target?", ["INNER JOIN", "LEFT JOIN target ... WHERE target.key IS NULL (or EXCEPT)", "CROSS JOIN", "UNION ALL"], 1, "Anti-join."),
    q(C, "What does source EXCEPT target return?", ["Matching rows", "Rows in the source that don't exactly exist in the target", "All rows", "Target-only rows"], 1, "Run both directions."),
    q(C, "Why run EXCEPT in both directions?", ["Style", "One direction finds missing rows, the other finds extra or changed rows in the target", "Speed", "Required"], 1, "Full picture."),
    q(C, "Why is full row-level comparison often done on a sample or by partition?", ["It isn't", "Comparing every row of huge tables can be very expensive", "Required", "Legal reasons"], 1, "Balance cost and coverage."),
    q(C, "What must exist to compare rows reliably?", ["An index", "A stable business key to match source and target rows", "A view", "A trigger"], 1, "Without a key you can't align rows."),
    q(C, "What does a column-level profile compare?", ["Only names", "Statistics per column: nulls, distinct counts, min/max, lengths", "Indexes", "Users"], 1, "Spots systemic issues."),
    q(C, "Tools like Great Expectations or dbt tests help by...", ["Building visuals", "Automating repeatable data checks in pipelines", "Storing data", "Replacing SQL"], 1, "Tests as code."),
    q(C, "A row matches on key but one column differs. What's the next step?", ["Ignore it", "Trace the transformation logic for that column", "Delete the row", "Reload everything"], 1, "Root cause analysis."),

    q(D, "What does verifying a transformation mean?", ["Counting rows", "Checking that business rules (mappings, derivations, lookups) were applied correctly", "Speed testing", "Backups"], 1, "Expected output for known inputs."),
    q(D, "What is a mapping document (source-to-target mapping)?", ["A network diagram", "A spec of how each target column is derived from source columns", "A schema backup", "A dashboard"], 1, "The basis for test cases."),
    q(D, "How do you test a rule like full_name = first + ' ' + last?", ["Count rows", "Recompute the expected value from the source and compare with the target", "Check indexes", "Look at a chart"], 1, "Re-derive and compare."),
    q(D, "How do you test a currency conversion step?", ["Visually", "Join to the rate table for the date and compare expected converted amounts", "Count rows", "Skip it"], 1, "Recompute independently."),
    q(D, "Why include edge cases (nulls, empty strings, extreme values) in transformation tests?", ["Not needed", "Transformations often break on unusual inputs", "Speed", "Legal"], 1, "Test boundaries."),
    q(D, "What should happen to a lookup that finds no match (e.g. unknown product code)?", ["Silently drop", "Follow the agreed rule — e.g. map to an 'Unknown' member and log it", "Crash always", "Duplicate"], 1, "Defined behaviour, tested."),
    q(D, "Why test data type conversions?", ["They never fail", "Truncation, overflow and lost precision can corrupt values", "Speed", "Style"], 1, "e.g. VARCHAR(50) cut-off."),
    q(D, "What's a 'golden dataset' in ETL testing?", ["Production data", "A small, known input with hand-verified expected outputs", "A backup", "A view"], 1, "Regression testing."),
    q(D, "How do you test a deduplication rule?", ["Count all rows only", "Check no duplicate business keys remain and that the right record was kept", "Sum amounts", "Skip"], 1, "Survivorship rules."),

    q(E, "Counts and sums match but users report wrong values for some customers. What's missing?", ["Nothing", "Row/column-level comparison and transformation checks", "More counts", "Indexes"], 1, "Aggregates can hide offsets."),
    q(E, "Why can comparing a live source to the target give false differences?", ["It can't", "The source keeps changing after extraction — compare against the same snapshot or cutoff", "Network", "Indexes"], 1, "Use consistent time windows."),
    q(E, "Text compares unequal though they look identical. Common cause?", ["Bug", "Trailing spaces, different case, encoding or collation", "Indexes", "Row counts"], 1, "Normalise before comparing."),
    q(E, "Dates are off by one day in the target. Likely cause?", ["Duplicates", "Time zone conversion (e.g. UTC vs local) truncating to date", "Indexes", "Hashing"], 1, "Check time zone handling."),
    q(E, "Why should validation run automatically after every load?", ["It shouldn't", "Catches failures before users see bad data", "Required by SQL", "Faster loads"], 1, "Build checks into pipelines."),
    q(E, "A mismatch is found. What should a good reconciliation process produce?", ["Silence", "The affected keys/rows, the difference and a root cause", "A reload only", "A new table"], 1, "Actionable output."),
    q(E, "Why keep counts of rejected rows with reasons?", ["Storage", "To prove where every source row went (loaded, rejected, filtered)", "Speed", "Required"], 1, "Full accountability."),
    q(E, "NULLs in source become empty strings in the target. Is that a defect?", ["Never", "It depends on the spec — but it must be intentional and documented", "Always fine", "It's a performance fix"], 1, "Follow the mapping."),
    q(E, "Which comparison is cheapest to run on every load?", ["Full row diff", "Row counts and key aggregates", "Manual review", "Hashing every column"], 1, "Tier your checks."),
    q(E, "Why compare decimal amounts using the same precision on both sides?", ["Style", "Different scales cause false mismatches", "Speed", "Legal"], 1, "Round consistently."),
    q(E, "What's the risk of validating only with the same SQL used to build the target?", ["None", "Bugs in the logic are repeated in the test, so it can't catch them", "Speed", "Cost"], 1, "Test independently."),
    q(E, "A nightly job ran twice and the target doubled. Which check catches it fastest?", ["Visual review", "Row count vs source and duplicate key check", "Hashing", "Schema compare"], 1, "Counts and uniqueness."),
    q(A, "Why should row counts be captured at extraction time too?", ["Storage", "So you know exactly how many rows the pipeline received to reconcile against", "Speed", "Required"], 1, "Count at each hop."),
    q(C, "Which join type shows rows that differ in either table in one query?", ["INNER JOIN", "FULL OUTER JOIN filtered where either side is null or values differ", "CROSS JOIN", "SELF JOIN"], 1, "One diff query for both directions."),
  ],
};
