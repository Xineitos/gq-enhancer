import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Full vs Incremental Loads";
const B = "Watermark-Based Incremental Loads";
const C = "Updates, Deletes and MERGE";
const D = "Change Data Capture (CDC)";
const E = "Idempotency and How to Test Incremental Loads";
const F = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "data-engineer",
  topicSlug: "incremental-loads-and-cdc",
  idPrefix: "de.cdc",
  questions: [
    q(A, "What is a full load?", ["Loading only new rows", "Reloading the entire dataset every run", "Loading deletes only", "Streaming"], 1, "Simple but costly for big tables."),
    q(A, "What is an incremental load?", ["Reloading everything", "Loading only rows that are new or changed since the last run", "Deleting the target", "A backup"], 1, "Faster and cheaper."),
    q(A, "When is a full load still a sensible choice?", ["Never", "Small tables, or when the source has no reliable way to detect changes", "Always for facts", "For streaming"], 1, "Simplicity wins for small data."),
    q(A, "What's the main benefit of incremental loads?", ["Simpler code", "Less data moved, shorter load windows, lower cost", "No testing needed", "Handles deletes automatically"], 1, "Trade-off: more complexity."),
    q(A, "What does an incremental load need from the source?", ["Nothing", "A way to identify changes: timestamps, increasing ids, or a change log", "A view", "A backup"], 1, "Change detection."),
    q(A, "What's a downside of incremental loads?", ["None", "More complex logic for updates, deletes, late data and recovery", "Slower", "More data moved"], 1, "Requires careful testing."),
    q(A, "What is a full refresh 'truncate and load'?", ["An incremental pattern", "Empty the target then insert all source rows", "A merge", "A CDC method"], 1, "Brief window where the table may be empty."),
    q(A, "How can you avoid an empty table during truncate-and-load?", ["You can't", "Load into a staging table, then swap/rename in one step", "Load slower", "Use deletes"], 1, "Atomic swap."),

    q(B, "What is a watermark?", ["A logo", "The highest change value (e.g. last modified_at or id) already loaded", "A backup", "An index"], 1, "Stored between runs."),
    q(B, "Which query extracts rows changed since the last run?", ["SELECT * FROM src", "SELECT * FROM src WHERE modified_at > @last_watermark", "SELECT TOP 100 *", "SELECT DISTINCT *"], 1, "Filter by the watermark."),
    q(B, "When should the watermark be updated?", ["Before extracting", "Only after the load has succeeded", "Never", "Every hour regardless"], 1, "Otherwise failed runs lose data."),
    q(B, "What should the new watermark value be?", ["The current server time always", "The maximum change value actually extracted in this run", "Zero", "Yesterday"], 1, "Avoids gaps."),
    q(B, "Why use > rather than >= with a timestamp watermark, and what's the risk?", ["No risk", "> avoids reloading the last rows but can miss rows with the same timestamp committed late", ">= is invalid", "Both identical"], 1, "Many use >= plus dedup, or a small overlap."),
    q(B, "Why do many pipelines use a small overlap window (e.g. last 10 minutes again)?", ["Waste", "To catch rows committed late or with equal timestamps, then dedupe/merge", "Required", "Speed"], 1, "Requires idempotent loads."),
    q(B, "Where should the watermark be stored?", ["In memory", "In a durable control table or pipeline state", "In a log file only", "In the source table"], 1, "Survives restarts."),
    q(B, "Which column makes a poor watermark?", ["modified_at maintained by the database", "A column the application doesn't update on every change", "An identity id for insert-only tables", "rowversion"], 1, "Unreliable timestamps miss changes."),
    q(B, "An insert-only log table has an increasing id. Is it a good watermark?", ["No", "Yes — new rows always have higher ids", "Only with dates", "Never for logs"], 1, "Works when rows aren't updated."),

    q(C, "What does a MERGE (upsert) statement do?", ["Only inserts", "Inserts new rows and updates existing rows matched by key", "Only deletes", "Truncates"], 1, "WHEN MATCHED / WHEN NOT MATCHED."),
    q(C, "Why can't a timestamp watermark alone detect hard deletes in the source?", ["It can", "Deleted rows no longer exist to be selected", "Deletes update timestamps", "Watermarks are for deletes"], 1, "Needs CDC, soft deletes or full key comparison."),
    q(C, "What is a soft delete?", ["Removing the row", "Marking a row deleted (e.g. is_deleted = 1) instead of removing it", "Archiving logs", "Truncating"], 1, "Changes become visible to incremental loads."),
    q(C, "How can deletes be detected without CDC?", ["They can't", "Periodically compare the full set of source keys with target keys", "Count rows only", "Use MAX(id)"], 1, "Anti-join on keys."),
    q(C, "What does WHEN NOT MATCHED BY SOURCE THEN DELETE do in a MERGE?", ["Inserts rows", "Deletes target rows that no longer exist in the source set", "Updates rows", "Nothing"], 1, "Only safe if the source set is complete."),
    q(C, "Why is WHEN NOT MATCHED BY SOURCE dangerous with an incremental extract?", ["It isn't", "The extract only contains changed rows, so everything else would be deleted", "It's slow", "It inserts duplicates"], 1, "Use it only with full key sets."),
    q(C, "What must be true about the MERGE source for it to work correctly?", ["Nothing", "No duplicate keys — otherwise MERGE errors or updates unpredictably", "It must be sorted", "It must be small"], 1, "Deduplicate first."),
    q(C, "Which approach handles an update to a customer address in a dimension while keeping history?", ["MERGE overwrite", "SCD Type 2 — expire the old row and insert a new version", "Delete and insert", "Ignore it"], 1, "History preserved."),

    q(D, "What is Change Data Capture (CDC)?", ["A backup", "Capturing row-level inserts, updates and deletes from the source, often from the transaction log", "A dashboard", "A full load"], 1, "Includes deletes."),
    q(D, "Why is log-based CDC low impact on the source?", ["It isn't", "It reads the transaction log instead of querying tables repeatedly", "It copies the database", "It locks tables"], 1, "No extra query load."),
    q(D, "Which change types does CDC capture that watermarks often miss?", ["Inserts", "Deletes (and every intermediate update)", "Nothing", "Schema"], 1, "Full change history."),
    q(D, "What does a CDC record typically include?", ["Only the new value", "The operation type (I/U/D), key, changed values and a sequence/LSN", "Only the key", "A screenshot"], 1, "Ordering matters."),
    q(D, "Why must CDC changes be applied in order?", ["They don't", "Applying an update before its insert (or out of sequence) gives wrong results", "Speed", "Billing"], 1, "Use the log sequence number."),
    q(D, "Name a common CDC tool or feature.", ["Excel", "SQL Server CDC, Debezium, AWS DMS or Azure Data Factory CDC", "PowerPoint", "Notepad"], 1, "Many options."),
    q(D, "Several updates to one row arrive in a batch. What should the load apply?", ["The first", "The latest change by sequence (or every change in order for history)", "A random one", "None"], 1, "Collapse correctly."),
    q(D, "What's the difference between CDC and a modified_at watermark?", ["None", "CDC captures every change including deletes from the log; watermarks query current rows by timestamp", "Watermarks catch deletes", "CDC is a full load"], 1, "Different reliability."),

    q(E, "What does idempotent mean for a load?", ["It's fast", "Running it again with the same input gives the same result — no duplicates", "It never fails", "It loads once ever"], 1, "Safe re-runs."),
    q(E, "Which pattern is idempotent?", ["INSERT every run", "MERGE on a business key, or delete-and-reload the affected partition", "Append without checks", "Random sampling"], 1, "Re-runs converge to the same state."),
    q(E, "How do you test that an incremental load handles updates?", ["Count rows", "Change a source row, run the load, and verify the target row is updated (not duplicated)", "Truncate", "Check indexes"], 1, "Scenario tests."),
    q(E, "How do you test idempotency?", ["Run once", "Run the same load twice and check counts and values are unchanged", "Check logs", "Restart the server"], 1, "Re-run test."),
    q(E, "What should you test for late-arriving data?", ["Nothing", "Rows with older timestamps arriving after the watermark moved are still captured", "Speed", "Indexes"], 1, "Overlap windows or CDC."),
    q(E, "How do you test delete handling?", ["Ignore it", "Delete a source row and verify the target reflects it as designed (removed or soft-deleted)", "Count rows only", "Check the watermark"], 1, "Often forgotten."),
    q(E, "After an incremental load, how can you verify nothing was missed?", ["Trust it", "Periodically reconcile counts/keys against a full extract", "Check CPU", "Nothing"], 1, "Belt and braces."),
    q(E, "What's a backfill?", ["A UI feature", "Reprocessing historical data, e.g. after fixing a bug", "A full table scan", "A watermark"], 1, "Parameterise loads by date range."),

    q(F, "The watermark is updated before the load finishes, then the load fails. What happens next run?", ["Nothing", "The failed batch's rows are skipped and lost", "Duplicates", "It retries automatically"], 1, "Update after success."),
    q(F, "The watermark uses the ETL server's clock rather than the source's. What's the risk?", ["None", "Clock differences can skip or duplicate rows", "Faster", "Required"], 1, "Use source-side values."),
    q(F, "An incremental fact load inserts duplicates on every re-run. Why?", ["Bug in SQL", "Plain INSERT isn't idempotent — use MERGE or partition overwrite", "Too many indexes", "Watermark too old"], 1, "Design for re-runs."),
    q(F, "Source rows are updated without changing modified_at. What happens?", ["Captured", "The incremental load misses those updates", "Duplicated", "Deleted"], 1, "Unreliable change markers."),
    q(F, "Time zones differ between the watermark and the source column. Effect?", ["None", "Rows can be skipped or reloaded around the offset", "Faster", "Deletes captured"], 1, "Standardise on UTC."),
    q(F, "Why is it risky to rely on row counts to validate incremental loads?", ["It isn't", "Updates don't change counts, so missed updates go unnoticed", "Counts are slow", "Counts lie"], 1, "Check values too."),
    q(F, "A MERGE fails with 'attempted to update the same row more than once'. Cause?", ["Indexes", "Duplicate keys in the source batch", "Watermark", "Permissions"], 1, "Deduplicate the batch."),
    q(F, "What should happen to the watermark if a run extracts zero rows?", ["Reset it", "Keep it unchanged", "Set it to now", "Delete it"], 1, "No new changes."),
    q(D, "Which AWS service is commonly used for CDC replication from databases?", ["S3", "AWS Database Migration Service (DMS)", "Lambda", "CloudFront"], 1, "Ongoing replication mode."),
  ],
};
