import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Facts, Dimensions and Grain";
const B = "Types of Measures and Fact Tables";
const C = "Surrogate Keys and Slowly Changing Dimensions";
const D = "Conformed Dimensions, Star vs Snowflake";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "data-engineer",
  topicSlug: "dimensional-modeling",
  idPrefix: "de.dim",
  questions: [
    q(A, "What is the grain of a fact table?", ["Its size", "What one row represents, e.g. one order line per product per order", "Its index", "Its number of columns"], 1, "Declare the grain first."),
    q(A, "Why should you declare the grain before choosing columns?", ["Paperwork", "Every measure and dimension must be true at that grain, or totals go wrong", "Speed", "Required by SQL"], 1, "Mixed grains cause double counting."),
    q(A, "Which is the finer grain?", ["Daily sales per store", "Each individual sales transaction line", "Monthly sales per region", "Yearly totals"], 1, "Atomic grain is most flexible."),
    q(A, "Why prefer the most atomic grain available?", ["Smaller tables", "You can always aggregate up, but you can't break aggregates down", "Faster always", "Required"], 1, "Flexibility for future questions."),
    q(A, "What does a dimension provide?", ["Measures", "Context to filter and group facts: who, what, where, when", "Keys only", "Logs"], 1, "Product, Customer, Date..."),
    q(A, "Which column belongs in a fact table?", ["Customer name", "Sales amount", "Product colour", "Store address"], 1, "Numeric measures."),
    q(A, "Which column belongs in a dimension table?", ["Quantity sold", "Product category", "Discount amount", "Line total"], 1, "Descriptive attributes."),
    q(A, "What connects facts to dimensions?", ["Descriptions", "Foreign keys in the fact referencing dimension keys", "Measures", "Indexes only"], 1, "Many-to-one."),
    q(A, "Who created the dimensional modelling methodology commonly used today?", ["Codd", "Ralph Kimball", "Inmon only", "Berners-Lee"], 1, "Kimball's star schema approach."),
    q(A, "What is a degenerate dimension?", ["A broken dimension", "A dimension attribute stored in the fact with no separate table, e.g. order number", "A date table", "A junk table"], 1, "Useful for grouping lines by order."),

    q(B, "What is an additive measure?", ["One that can't be summed", "One that can be summed across all dimensions, e.g. sales amount", "A ratio", "A balance"], 1, "Most flexible."),
    q(B, "What is a semi-additive measure?", ["Always additive", "Summable across some dimensions but not time, e.g. account balance", "Never summable", "A text field"], 1, "Use last value over time."),
    q(B, "What is a non-additive measure?", ["Sales amount", "One that can't be summed meaningfully, e.g. a percentage or unit price", "Quantity", "Count"], 1, "Store components, calculate ratios."),
    q(B, "Why store numerator and denominator instead of a pre-computed margin %?", ["Storage", "Ratios must be recomputed from summed components to be correct at any level", "Speed", "Required"], 1, "Averages of percentages mislead."),
    q(B, "What is a transaction fact table?", ["A snapshot", "One row per event at a point in time, e.g. each sale", "A summary", "A bridge"], 1, "The most common type."),
    q(B, "What is a periodic snapshot fact table?", ["Events", "One row per entity per period, e.g. each account's balance at month end", "A dimension", "A log"], 1, "Regular intervals."),
    q(B, "What is an accumulating snapshot fact table?", ["Hourly events", "One row per process instance, updated as milestones occur (ordered, shipped, delivered)", "A dimension", "A bridge"], 1, "Tracks pipelines of steps."),
    q(B, "What is a factless fact table?", ["An empty table", "A fact table with keys but no measures, recording events like attendance", "A dimension", "A view"], 1, "Count rows to analyse."),
    q(B, "Inventory on hand is semi-additive. How do you report it for a quarter?", ["Sum all days", "Take the closing (last) balance or an average, not a sum over days", "Ignore it", "Multiply"], 1, "Summing balances over time is wrong."),

    q(C, "What is a surrogate key?", ["The business id", "A meaningless integer key generated in the warehouse for a dimension row", "A password", "A foreign key in the source"], 1, "Independent of source systems."),
    q(C, "Why use surrogate keys instead of source natural keys?", ["Style", "Handle multiple sources, track history (SCD2) and insulate from source key changes", "Required by SQL", "Smaller text"], 1, "Also faster integer joins."),
    q(C, "What is a natural (business) key?", ["A generated integer", "The identifier from the source system, e.g. customer number", "A hash", "A date"], 1, "Kept as an attribute."),
    q(C, "What does SCD Type 1 do when an attribute changes?", ["Adds a new row", "Overwrites the old value — no history kept", "Adds a column", "Ignores it"], 1, "Good for corrections."),
    q(C, "What does SCD Type 2 do when an attribute changes?", ["Overwrites", "Inserts a new row version with effective dates and marks the old one expired", "Deletes the row", "Adds a column only"], 1, "Full history."),
    q(C, "What does SCD Type 3 do?", ["New row", "Adds a column to hold the previous value (limited history)", "Overwrites", "Deletes"], 1, "e.g. previous_region."),
    q(C, "Which columns typically support SCD Type 2?", ["Only the key", "effective_from, effective_to and an is_current flag", "created_by", "row_count"], 1, "Time-bound versions."),
    q(C, "A customer moves from London to Paris. With SCD2, which region do their old sales show?", ["Paris", "London — old facts point to the old version's surrogate key", "Both", "Blank"], 1, "History is preserved."),
    q(C, "How does a fact load find the right SCD2 surrogate key?", ["Any matching key", "Look up the dimension version whose effective date range contains the fact's date", "The latest always", "Random"], 1, "Point-in-time lookup."),
    q(C, "What is an 'unknown' member (e.g. key -1) used for?", ["Testing", "Facts whose dimension value is missing or not yet arrived, so they aren't lost", "Deleted rows", "Security"], 1, "Keeps referential integrity."),

    q(D, "What is a conformed dimension?", ["A dimension used once", "A dimension shared consistently across multiple fact tables (same keys and meanings)", "A snowflake", "A junk dimension"], 1, "e.g. one Date and Customer for all."),
    q(D, "Why are conformed dimensions important?", ["Paperwork", "They let you compare and combine facts from different processes reliably", "Speed", "Smaller files"], 1, "Drill across."),
    q(D, "What is the bus matrix?", ["A network diagram", "A grid of business processes (facts) vs the conformed dimensions they use", "A schedule", "A data type"], 1, "Kimball planning tool."),
    q(D, "What's the main trade-off of a snowflake schema?", ["None", "Less redundancy but more joins and complexity for queries", "More redundancy", "No dimensions"], 1, "Star is usually preferred for BI."),
    q(D, "Which schema has dimension tables joined directly to the fact?", ["Snowflake", "Star", "Galaxy only", "3NF"], 1, "One join per dimension."),
    q(D, "What is a junk dimension?", ["Unused data", "A dimension combining several low-cardinality flags into one table", "Deleted rows", "A test table"], 1, "Keeps the fact narrow."),
    q(D, "What is a role-playing dimension?", ["A security role", "One dimension used several times with different meanings, e.g. Date as order date and ship date", "A junk dimension", "A bridge"], 1, "Same table, different roles."),
    q(D, "What is a 'galaxy' (fact constellation) schema?", ["One fact", "Multiple fact tables sharing conformed dimensions", "A snowflake", "A flat file"], 1, "Common in real warehouses."),

    q(E, "A fact table mixes order header totals and line amounts in the same rows. What's the problem?", ["None", "Mixed grain — header totals repeat per line and get double counted", "Too few columns", "Wrong type"], 1, "One grain per fact table."),
    q(E, "Why not store customer name in the fact table?", ["It's allowed", "It bloats the fact and makes updates and history hard — keep it in the dimension", "Required", "Speed"], 1, "Facts hold keys and measures."),
    q(E, "Average unit price is summed in a report and looks wrong. Why?", ["Bug", "Unit price is non-additive; compute revenue ÷ quantity instead", "Rounding", "Wrong grain"], 1, "Ratios from components."),
    q(E, "A source system reuses customer ids after deletion. Why do surrogate keys help?", ["They don't", "The warehouse key stays unique even if source ids are recycled", "Speed", "Required"], 1, "Insulation from sources."),
    q(E, "SCD2 dimension has two rows marked is_current = 1 for one customer. Result?", ["Fine", "Fact lookups and joins can duplicate data — a data quality defect", "Faster", "Nothing"], 1, "Exactly one current version."),
    q(E, "Using SCD Type 1 for a customer's region when analysts need historical regional sales. Problem?", ["None", "Past sales move to the new region, rewriting history", "Faster", "More storage"], 1, "Use Type 2 for tracked attributes."),
    q(E, "A fact arrives before its customer exists in the dimension (late-arriving dimension). What should happen?", ["Drop the fact", "Insert an inferred (placeholder) dimension row and update it when details arrive", "Fail forever", "Use -1 forever"], 1, "Inferred members."),
    q(E, "Why avoid a fact table with dozens of yes/no flag columns?", ["Fine", "Hard to use and wide; group flags into a junk dimension", "Required", "Speed"], 1, "Cleaner model."),
    q(E, "What is the Date dimension's grain usually?", ["One row per hour", "One row per calendar day", "One row per month", "One row per year"], 1, "Time-of-day is often a separate dimension."),
    q(E, "Why use integer keys like 20261207 for a Date dimension?", ["Required", "Readable, sortable and efficient for joins and partitioning", "Smaller dates", "Security"], 1, "Smart date keys are a common exception to meaningless keys."),
    q(E, "Many-to-many between sales and multiple salespeople per sale. Typical solution?", ["Duplicate facts", "A bridge table with allocation weights", "Ignore extra salespeople", "Snowflake"], 1, "Avoid double counting."),
    q(B, "Which measure is fully additive?", ["Account balance", "Quantity sold", "Unit price", "Margin %"], 1, "Sums correctly across every dimension."),
    q(D, "What is an outrigger dimension?", ["A fact", "A dimension referenced by another dimension (a limited snowflake)", "A bridge", "A junk dimension"], 1, "Use sparingly."),
  ],
};
