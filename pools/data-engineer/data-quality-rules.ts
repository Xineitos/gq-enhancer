import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "The Quality Dimensions";
const B = "Writing Rules as Checks";
const C = "Business Rules and Anomaly Detection";
const D = "Acting on Failures: Fail, Warn or Quarantine";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "data-engineer",
  topicSlug: "data-quality-rules",
  idPrefix: "de.dq",
  questions: [
    q(A, "What does the completeness dimension measure?", ["Speed", "Whether required values are present (not null or missing)", "Uniqueness", "Correct formats"], 1, "e.g. every order has a customer_id."),
    q(A, "What does uniqueness measure?", ["Formats", "That records or keys aren't duplicated", "Freshness", "Ranges"], 1, "One row per order_id."),
    q(A, "What does validity measure?", ["Speed", "Values conform to formats, types and allowed ranges", "Duplicates", "Freshness"], 1, "e.g. email format, status in a list."),
    q(A, "What does accuracy measure?", ["Formats", "How well data reflects the real-world truth", "Row counts", "Freshness"], 1, "Often checked against a trusted source."),
    q(A, "What does consistency measure?", ["Speed", "Data agrees across systems and related fields", "Null counts", "Formats only"], 1, "e.g. totals match line items."),
    q(A, "What does timeliness (freshness) measure?", ["Accuracy", "Whether data is available and up to date when needed", "Duplicates", "Formats"], 1, "e.g. loaded by 6 AM."),
    q(A, "An order_date of 2099-01-01 is in a valid date format. Which dimension does it fail?", ["Completeness", "Validity/accuracy — it's outside a plausible range", "Uniqueness", "Timeliness"], 1, "Format alone isn't enough."),
    q(A, "Two rows share the same customer_id with different names. Which dimension is affected?", ["Timeliness", "Uniqueness (and consistency)", "Completeness", "Validity"], 1, "Duplicate keys."),
    q(A, "Yesterday's sales haven't arrived by 9 AM. Which dimension fails?", ["Accuracy", "Timeliness", "Uniqueness", "Validity"], 1, "Freshness checks catch this."),
    q(A, "Why define data quality dimensions explicitly?", ["Paperwork", "To agree on what 'good data' means and measure it consistently", "Required by SQL", "Speed"], 1, "Shared vocabulary."),

    q(B, "Which SQL counts violations of 'email must not be null'?", ["SELECT COUNT(*) FROM t", "SELECT COUNT(*) FROM t WHERE email IS NULL", "SELECT email FROM t", "COUNT(email IS NULL)"], 1, "Count failing rows."),
    q(B, "Which SQL finds duplicate order_ids?", ["SELECT DISTINCT order_id", "SELECT order_id, COUNT(*) FROM t GROUP BY order_id HAVING COUNT(*) > 1", "SELECT * WHERE order_id = order_id", "ORDER BY order_id"], 1, "GROUP BY ... HAVING."),
    q(B, "How do you check status is one of 'NEW','PAID','SHIPPED'?", ["LIKE", "WHERE status NOT IN ('NEW','PAID','SHIPPED') should return 0 rows", "COUNT(status)", "ORDER BY status"], 1, "Accepted values check."),
    q(B, "Which check validates referential integrity?", ["Null count", "Every fact foreign key exists in the dimension (anti-join returns 0 rows)", "Sum check", "Format check"], 1, "Orphan detection."),
    q(B, "What does a range check look like?", ["IS NULL", "WHERE quantity < 0 OR quantity > 10000 returns 0 rows", "GROUP BY", "LIKE '%x%'"], 1, "Plausible bounds."),
    q(B, "Why express rules as queries that return failing rows?", ["Style", "Zero rows means pass, and failing rows are immediately visible for debugging", "Faster", "Required"], 1, "Same convention as dbt tests."),
    q(B, "What does dbt's built-in 'unique' test check?", ["Nulls", "A column has no duplicate values", "Freshness", "Formats"], 1, "Plus not_null, accepted_values, relationships."),
    q(B, "How do you check an email format in SQL?", ["IS NULL", "A pattern/regex match such as LIKE '%_@_%._%' or REGEXP", "SUM(email)", "COUNT(DISTINCT email)"], 1, "Approximate but useful."),
    q(B, "What's a freshness check?", ["COUNT(*)", "MAX(loaded_at) is within the expected window, e.g. the last 24 hours", "Null check", "Range check"], 1, "Detects stale data."),
    q(B, "Why version-control data quality rules?", ["Paperwork", "Rules change; history, review and deployment matter like code", "Required", "Speed"], 1, "Rules as code."),

    q(C, "What is a business rule check?", ["A format check", "A check encoding domain logic, e.g. ship_date >= order_date", "A uniqueness check", "A schema check"], 1, "Cross-field logic."),
    q(C, "Which is a cross-column consistency rule?", ["email not null", "order_total = SUM(line_amounts) for each order", "id is unique", "status in list"], 1, "Totals must reconcile."),
    q(C, "What is anomaly detection in data quality?", ["Fixed rules only", "Flagging unusual changes, e.g. today's row count 70% lower than normal", "Deleting outliers", "Encryption"], 1, "Statistical checks."),
    q(C, "Why are volume checks (row count vs history) useful?", ["Style", "They catch partial loads or upstream outages that rules can't see", "Speed", "Required"], 1, "e.g. ±30% of the 7-day average."),
    q(C, "Revenue suddenly doubles overnight with no business reason. What should a check do?", ["Ignore it", "Flag it as an anomaly for investigation", "Delete it", "Halve it"], 1, "Could be duplication."),
    q(C, "Why base anomaly thresholds on historical patterns (e.g. weekday vs weekend)?", ["Style", "Seasonality would otherwise cause false alerts", "Required", "Speed"], 1, "Context-aware thresholds."),
    q(C, "What is distribution drift?", ["A network issue", "A shift in the statistical distribution of a column over time", "Duplicate rows", "A schema change"], 1, "e.g. null rate creeping up."),
    q(C, "Which check detects an upstream system silently sending all prices as 0?", ["Uniqueness", "A range/distribution check on price (e.g. share of zero values)", "Not null", "Freshness"], 1, "Zeros aren't nulls."),
    q(C, "What's a schema check?", ["A value check", "Verifying expected columns and types exist before processing", "A count", "A business rule"], 1, "Catches upstream schema changes."),

    q(D, "When should a quality failure stop (fail) the pipeline?", ["Never", "When loading the data would cause serious downstream harm, e.g. duplicate primary keys", "Always", "Only on weekends"], 1, "Critical rules block."),
    q(D, "When is a warning more appropriate than failing?", ["Never", "For minor or non-critical issues — load the data and alert", "Always", "For duplicates"], 1, "Keep data flowing when safe."),
    q(D, "What does quarantining bad records mean?", ["Deleting them", "Routing failing rows to a separate table for review while good rows load", "Encrypting them", "Loading them anyway"], 1, "Also called a dead-letter or error table."),
    q(D, "What should a quarantine table store with each rejected row?", ["Nothing else", "The failing rule, timestamp, source and batch id", "Only the key", "A screenshot"], 1, "Makes reprocessing possible."),
    q(D, "What should happen after quarantined rows are fixed?", ["Nothing", "Reprocess them into the target through the normal pipeline", "Delete them", "Email them"], 1, "Close the loop."),
    q(D, "Who should be alerted when a business rule fails?", ["Nobody", "The data owner/steward and the pipeline team", "Every user", "Only finance"], 1, "Ownership matters."),
    q(D, "Why use severity levels for rules?", ["Paperwork", "To decide automatically between fail, warn and quarantine", "Speed", "Required by SQL"], 1, "Consistent responses."),
    q(D, "Why does a 'circuit breaker' help in pipelines?", ["Speed", "Stops bad data propagating to downstream tables and dashboards", "Saves storage", "Encrypts"], 1, "Fail fast."),
    q(D, "What should dashboards show when today's data failed a critical check?", ["Partial data silently", "Last good data with a clear freshness/quality notice", "Nothing ever", "Random data"], 1, "Be transparent."),

    q(E, "Why is 'not null' alone not enough for a status column?", ["It is", "Values could still be invalid like 'UNKOWN' — add an accepted-values check", "Nulls are fine", "Speed"], 1, "Layer checks."),
    q(E, "A rule fails every day and everyone ignores the alert. What's the problem?", ["None", "Alert fatigue — fix the rule, the data, or adjust severity", "Too few alerts", "Wrong colour"], 1, "Noisy checks get ignored."),
    q(E, "Why shouldn't pipelines silently drop rows that fail checks?", ["Saves space", "Data disappears with no trace; counts won't reconcile", "Required", "Faster"], 1, "Quarantine and log."),
    q(E, "Checks run only in production after loading. What's better?", ["Nothing", "Also check early (on arrival/staging) to stop bad data sooner", "Never check", "Check yearly"], 1, "Shift left."),
    q(E, "A uniqueness check passes on a table loaded with SELECT DISTINCT. Is the data unique by business key?", ["Yes", "Not necessarily — DISTINCT removes identical rows, not rows sharing a key with different values", "Always", "Only for facts"], 1, "Check the key itself."),
    q(E, "Why measure quality over time (scorecards)?", ["Paperwork", "Trends show whether quality is improving and where to invest", "Required", "Speed"], 1, "Track metrics."),
    q(E, "Who should define business rule thresholds?", ["Only engineers", "Business owners together with data engineers", "Nobody", "Vendors"], 1, "Domain knowledge needed."),
    q(E, "A check compares today's count with yesterday's, but Mondays always fail. Fix?", ["Remove it", "Compare against the same weekday or a seasonal baseline", "Ignore Mondays", "Double thresholds"], 1, "Seasonality."),
    q(E, "Is fixing bad data in the target manually a good long-term solution?", ["Yes", "No — fix the source or pipeline, or the problem returns", "Always", "Only on Fridays"], 1, "Root cause."),
    q(E, "What's wrong with checking quality only on a sample of 100 rows from a 10M-row load?", ["Nothing", "Rare issues are easily missed; run set-based checks over the full data", "Too slow", "Required"], 1, "SQL checks scale."),
    q(E, "Why record which pipeline run produced each row (batch id)?", ["Storage", "To trace and roll back bad loads", "Speed", "Required"], 1, "Lineage at row level."),
    q(E, "Which is the best order of checks for a new file?", ["Business rules first", "Schema → completeness/validity → uniqueness/integrity → business rules", "Random", "Only counts"], 1, "Cheap structural checks first."),
  ],
};
