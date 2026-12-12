import type { MasterPool, MasterSeedQuestion } from "../types";

// 2026-12-12: all 120 original questions retired (kept so ids keep their positions) and replaced by
// harder, lesson-only questions — two thirds code snippets, verified by running them.
const retireFirst = (n: number) => (q: MasterSeedQuestion, i: number): MasterSeedQuestion =>
  i < n ? { ...q, status: "retired" } : q;

// Generated from existing master pools of the linked topics (plus new questions for sql-server-dba's own topics).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "sql-server-dba",
  "domain": "data-architecture",
  "idPrefix": "dba.m.arch",
  "questions": ([
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What should you decide first when designing a fact table?",
      "options": [
        "Colours",
        "The grain",
        "Indexes",
        "Partitions"
      ],
      "correct": 1,
      "explanation": "What one row means.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Which grain is most flexible?",
      "options": [
        "Monthly totals",
        "Atomic transaction lines",
        "Yearly totals",
        "Weekly per region"
      ],
      "correct": 1,
      "explanation": "Aggregate up later.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Which column belongs in a fact table?",
      "options": [
        "Customer name",
        "Revenue amount",
        "Product colour",
        "Store city"
      ],
      "correct": 1,
      "explanation": "Measures.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Which column belongs in a dimension?",
      "options": [
        "Quantity",
        "Product category",
        "Discount",
        "Line total"
      ],
      "correct": 1,
      "explanation": "Attributes.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What is an additive measure?",
      "options": ["Summable across accounts, not time", "Summable across all dimensions", "Summable only within one period", "Never summed, only averaged"],
      "correct": 1,
      "explanation": "e.g. sales amount.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Account balance is which kind of measure?",
      "options": ["Additive — summable over any dimension", "Semi-additive — not summable over time", "Non-additive — never summable at all", "Derived — computed only in reports"],
      "correct": 1,
      "explanation": "Use closing balance.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Margin % is which kind of measure?",
      "options": [
        "Additive",
        "Non-additive",
        "Semi-additive",
        "Degenerate"
      ],
      "correct": 1,
      "explanation": "Recompute from components.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What is a periodic snapshot fact table?",
      "options": ["One row per event as it happens", "One row per entity per period", "One row per process, updated often", "One row per change to an entity"],
      "correct": 1,
      "explanation": "e.g. month-end balances.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What is an accumulating snapshot?",
      "options": ["One row per event, appended hourly", "One row per process updated at milestones", "One row per entity at each month end", "A log of every change to the process"],
      "correct": 1,
      "explanation": "Order → ship → deliver.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What is a factless fact table?",
      "options": ["An empty fact table created before the first load", "Keys with no measures, recording events or coverage", "A dimension that holds only surrogate keys and dates", "A view that drops the measures from an existing fact"],
      "correct": 1,
      "explanation": "Count rows.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What is a surrogate key?",
      "options": ["The business id from the source", "A warehouse-generated meaningless key", "A hashed password for the row", "A hash of all columns, always"],
      "correct": 1,
      "explanation": "Independent of sources.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Why use surrogate keys?",
      "options": ["It's a naming style most teams use", "Support SCD2, multiple sources and source key changes", "SQL engines require integer keys on every table", "They make tables bigger, which improves compression"],
      "correct": 1,
      "explanation": "Plus fast joins.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "SCD Type 1 does what on change?",
      "options": ["Adds a new row", "Overwrites — no history", "Adds a new column", "Ignores the change"],
      "correct": 1,
      "explanation": "Corrections.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "SCD Type 2 does what on change?",
      "options": ["Overwrites the old values in place", "Expires the old row and inserts a new version", "Deletes the old row and inserts the new one", "Adds a column holding the previous value"],
      "correct": 1,
      "explanation": "History kept.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "SCD Type 3 does what?",
      "options": ["Inserts a new row version", "Keeps a previous-value column", "Overwrites, keeping no history", "Deletes and reloads the row"],
      "correct": 1,
      "explanation": "Limited history.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Which columns support SCD2?",
      "options": ["Only the surrogate key column", "effective_from, effective_to, is_current", "created_by, modified_by, modified_at", "row_count, load_id and batch_date"],
      "correct": 1,
      "explanation": "Versioning.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "With SCD2, old sales after a customer moves show which region?",
      "options": ["The new region", "The old region", "Both regions", "No region (blank)"],
      "correct": 1,
      "explanation": "Point-in-time.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "How do fact loads pick the SCD2 key?",
      "options": ["The latest version, always", "The version valid on the fact's date", "Any version with the natural key", "The first version ever loaded"],
      "correct": 1,
      "explanation": "Date-range lookup.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What is a conformed dimension?",
      "options": ["Used by a single fact table", "Shared consistently across fact tables", "Split into a snowflake of tables", "Combining low-cardinality flags"],
      "correct": 1,
      "explanation": "Drill across.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What is the bus matrix?",
      "options": ["A map of the network layout", "Processes vs conformed dimensions grid", "A schedule of nightly table loads", "A list of column data types"],
      "correct": 1,
      "explanation": "Planning tool.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What is a degenerate dimension?",
      "options": ["A dimension no longer maintained", "An identifier like order number stored on the fact", "A date table generated in the warehouse", "A table of miscellaneous flags"],
      "correct": 1,
      "explanation": "No separate table.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What is a junk dimension?",
      "options": ["Unused source columns kept", "Combined low-cardinality flags", "Deleted rows kept for audit", "A table used for testing"],
      "correct": 1,
      "explanation": "Keeps facts narrow.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What is a role-playing dimension?",
      "options": ["A security role limiting rows", "One dimension used in several roles, e.g. order/ship date", "A bridge linking a fact to many dimension rows", "A junk dimension shared by several fact tables"],
      "correct": 1,
      "explanation": "Same table, many meanings.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Star vs snowflake trade-off?",
      "options": ["None — they perform identically", "Snowflake reduces redundancy but adds joins", "Star adds joins but reduces redundancy", "Snowflake removes joins but adds redundancy"],
      "correct": 1,
      "explanation": "Star preferred for BI.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What's an unknown member (-1) for?",
      "options": ["Test rows removed before release", "Facts with missing dimension values", "Dimension rows deleted at source", "Rows hidden for security reasons"],
      "correct": 1,
      "explanation": "Keeps integrity.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "A fact mixes header and line grains. Problem?",
      "options": ["None — mixing grains saves joins", "Double counting of header values", "Too few columns for the header", "Wrong data types on the amounts"],
      "correct": 1,
      "explanation": "One grain per fact.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Two is_current rows for one customer. Effect?",
      "options": ["Fine — the latest is used", "Duplicate joins and inflated facts", "Faster joins on that customer", "Nothing — the duplicates are ignored"],
      "correct": 1,
      "explanation": "Data quality bug.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Late-arriving dimension: fact arrives before customer. Approach?",
      "options": ["Drop the fact until it's resent", "Insert an inferred member, update later", "Fail the load until it arrives", "Use -1 for that fact permanently"],
      "correct": 1,
      "explanation": "Inferred rows.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Why not store customer name in the fact?",
      "options": ["It's allowed and recommended", "Bloat and harder history handling", "It's required for fast reports", "It speeds up every query"],
      "correct": 1,
      "explanation": "Keep in dimension.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Averaging a unit price column across rows gives a wrong figure. Fix?",
      "options": ["Sum the unit price column instead", "Compute revenue ÷ quantity", "Take the max of the unit price", "Round the average to two decimals"],
      "correct": 1,
      "explanation": "Ratios from totals.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Typical Date dimension grain?",
      "options": [
        "Hour",
        "Day",
        "Month",
        "Year"
      ],
      "correct": 1,
      "explanation": "One row per day.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Why integer date keys like 20261207?",
      "options": ["SQL requires integer date keys", "Readable, sortable and efficient", "They store dates in less space", "They hide dates for security"],
      "correct": 1,
      "explanation": "Smart keys.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Multiple salespeople per sale. Model?",
      "options": ["Duplicate the fact per salesperson", "Bridge table with allocation weights", "Ignore all but the first salesperson", "Snowflake the salesperson dimension"],
      "correct": 1,
      "explanation": "Avoid double counting.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Using SCD1 where analysts need historical regions causes?",
      "options": ["Nothing — SCD1 keeps full history", "History rewritten to the new region", "Faster queries, same results", "More storage than SCD2 would use"],
      "correct": 1,
      "explanation": "Use SCD2.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What is an outrigger?",
      "options": ["A fact referenced by a dimension", "A dimension referenced by another dimension", "A bridge between a fact and a dimension", "A junk dimension of related flags"],
      "correct": 1,
      "explanation": "Limited snowflaking.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What's a galaxy schema?",
      "options": ["One fact surrounded by dimensions", "Several facts sharing conformed dimensions", "One flat file with facts and dimensions", "A snowflake with nested dimensions"],
      "correct": 1,
      "explanation": "Fact constellation.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What's a natural key?",
      "options": ["A generated integer key", "The source system identifier", "A hash of the row's columns", "The date the row was loaded"],
      "correct": 1,
      "explanation": "Kept as attribute.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Why keep the natural key in the dimension?",
      "options": ["It isn't needed once a surrogate exists", "To match incoming source records and trace back", "SQL requires it as the dimension's primary key", "It makes fact table lookups run faster"],
      "correct": 1,
      "explanation": "Lookups.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Who popularised star schemas and dimensional modelling?",
      "options": [
        "Codd",
        "Kimball",
        "Berners-Lee",
        "Turing"
      ],
      "correct": 1,
      "explanation": "Kimball methodology.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What's the main goal of dimensional modelling?",
      "options": ["Storage savings over normalised models", "Easy-to-understand, fast analytical queries", "Fast OLTP writes for applications", "Encryption of sensitive attributes"],
      "correct": 1,
      "explanation": "Built for analysis.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Inventory on hand for a quarter should use?",
      "options": ["The sum of every day's balance", "Closing (or average) balance", "The maximum balance in the quarter", "The count of balance snapshots"],
      "correct": 1,
      "explanation": "Semi-additive.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Why avoid dozens of flag columns on a fact?",
      "options": ["Fine — wide facts query fastest", "Wide, confusing facts — use a junk dimension", "Required, since flags can't be in dimensions", "Speed — flags slow down fact loads"],
      "correct": 1,
      "explanation": "Cleaner design.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What is a data warehouse?",
      "options": ["Raw files of any format kept cheaply", "Structured, modelled data for SQL analytics", "A cache in front of operational databases", "A backup copy of production databases"],
      "correct": 1,
      "explanation": "Schema-on-write.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What is a data lake?",
      "options": ["A relational DB with strict schemas", "Low-cost storage of raw data in any format", "A BI tool for exploring raw files", "A queue streaming events between apps"],
      "correct": 1,
      "explanation": "Schema-on-read.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What does a lakehouse add to a lake?",
      "options": ["More CSV exports for business users", "ACID transactions, schema enforcement and time travel", "Nothing — it's only a new name for a data lake", "Email alerts whenever new files arrive in the lake"],
      "correct": 1,
      "explanation": "Table formats.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What's in the Bronze layer?",
      "options": [
        "Aggregates",
        "Raw ingested data",
        "Dashboards",
        "Dimensions"
      ],
      "correct": 1,
      "explanation": "Replayable.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What happens in Silver?",
      "options": ["Nothing — it's a copy of Bronze", "Cleaning, deduplication and conforming", "Raw landing of incoming files", "Visuals for business reports"],
      "correct": 1,
      "explanation": "Trusted data.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What's in Gold?",
      "options": ["Raw files as they landed", "Business-ready models and aggregates", "Pipeline logs and run history", "Backups of the Silver tables"],
      "correct": 1,
      "explanation": "Consumption.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Why keep raw Bronze data?",
      "options": ["Cloud storage is free, so why not", "Reprocess if logic changes or bugs appear", "Regulations require keeping every file", "It makes Gold queries run faster"],
      "correct": 1,
      "explanation": "Replay history.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Which layer should dashboards read?",
      "options": [
        "Bronze",
        "Gold",
        "Landing",
        "Logs"
      ],
      "correct": 1,
      "explanation": "Curated.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Why is Parquet better than CSV for analytics?",
      "options": ["It's human-readable in any editor", "Columnar, compressed and typed", "Row-based, so records read fast", "It has no schema to maintain"],
      "correct": 1,
      "explanation": "Fast scans.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What does Delta add on top of Parquet?",
      "options": ["Nothing — it's just renamed Parquet", "A transaction log for ACID, updates, deletes and time travel", "Support for reading and writing plain CSV files directly", "Encryption of each file, with no change to how writes work"],
      "correct": 1,
      "explanation": "Delta Lake.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What is time travel?",
      "options": ["Scheduling queries for later", "Querying earlier table versions", "Moving files to cheaper storage", "Restoring cross-region backups"],
      "correct": 1,
      "explanation": "VERSION AS OF.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What does partitioning by date enable?",
      "options": ["Encryption of each date's data", "Partition pruning for date-filtered queries", "Sorting rows by date inside each file", "Compression of older dates only"],
      "correct": 1,
      "explanation": "Read less.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Why not partition by customer_id?",
      "options": ["It's fine for any table size", "Too many tiny partitions and files", "Queries would run too fast to measure", "Compression would improve too much"],
      "correct": 1,
      "explanation": "Over-partitioning.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What is the small files problem?",
      "options": ["Disk errors from writing at once", "Many tiny files slow listing and reading", "Too few files to read in parallel", "File names that are too short"],
      "correct": 1,
      "explanation": "Compact.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "How do you compact a Delta table?",
      "options": [
        "Delete files",
        "OPTIMIZE",
        "Convert to CSV",
        "Add partitions"
      ],
      "correct": 1,
      "explanation": "Larger files.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What does Z-ordering help?",
      "options": ["Encrypting frequently filtered columns", "Data skipping for filtered columns", "Deleting rarely read rows", "Partitioning by a unique id"],
      "correct": 1,
      "explanation": "Co-locate values.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What does VACUUM do?",
      "options": ["Compacts small files into bigger ones", "Removes unreferenced old files beyond retention", "Deletes the table and its transaction log", "Adds partitions for upcoming dates"],
      "correct": 1,
      "explanation": "Limits time travel.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Why not VACUUM with zero retention casually?",
      "options": ["It's fine — nothing depends on old files", "Breaks time travel and running readers", "It's slow, rewriting every data file", "It adds files rather than removing them"],
      "correct": 1,
      "explanation": "Keep retention.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What is schema-on-read?",
      "options": [
        "Schema enforced on write",
        "Structure applied at query time",
        "No schema",
        "Only SQL"
      ],
      "correct": 1,
      "explanation": "Lake style.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What becomes of an ungoverned lake?",
      "options": [
        "Warehouse",
        "A data swamp",
        "Faster",
        "Cheaper"
      ],
      "correct": 1,
      "explanation": "Catalogs needed.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Wrapping a partition column in YEAR() in a filter can?",
      "options": ["Speed up the query", "Prevent partition pruning", "Change nothing at all", "Raise a syntax error"],
      "correct": 1,
      "explanation": "Filter directly.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Streaming writes a file every second. Long-term issue?",
      "options": ["None — files are merged on write", "Small files — schedule compaction", "Schema drift with every new file", "Deletes stop working on the table"],
      "correct": 1,
      "explanation": "Optimize.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Concurrent writers to a plain Parquet folder risk?",
      "options": ["None — Parquet locks the folder", "Corruption or partial reads without ACID", "Faster writes from parallel teams", "Lower cost, since no log is kept"],
      "correct": 1,
      "explanation": "Use a table format.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Target Parquet file size in a lake?",
      "options": [
        "1 KB",
        "~100 MB–1 GB",
        "100 GB",
        "1 byte"
      ],
      "correct": 1,
      "explanation": "Balance.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Which open table formats compete with Delta?",
      "options": [
        "CSV/Excel",
        "Iceberg and Hudi",
        "JSON/XML",
        "Avro only"
      ],
      "correct": 1,
      "explanation": "Lakehouse formats.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Is Avro row-based or columnar?",
      "options": [
        "Columnar",
        "Row-based",
        "Neither",
        "Both"
      ],
      "correct": 1,
      "explanation": "Good for streaming.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What does schema enforcement reject?",
      "options": ["Nothing — any write is accepted", "Writes with mismatched columns or types", "All writes until a schema is set", "Reads of columns not in the schema"],
      "correct": 1,
      "explanation": "Schema evolution is opt-in.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Why make Bronze → Silver idempotent?",
      "options": ["It's a style rule for pipelines", "Re-processing a file shouldn't create duplicates", "Delta requires every write to be idempotent", "It makes Silver reads run much faster"],
      "correct": 1,
      "explanation": "MERGE on keys.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Which is cheaper to scale: separated or coupled storage and compute?",
      "options": [
        "Coupled",
        "Separated",
        "Same",
        "Neither"
      ],
      "correct": 1,
      "explanation": "Pay compute when used.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Name a cloud warehouse.",
      "options": ["Amazon S3 or Azure Data Lake Storage", "Snowflake, BigQuery, Redshift or Synapse", "Apache Kafka or Amazon Kinesis Streams", "Git repositories with versioned CSVs"],
      "correct": 1,
      "explanation": "Managed SQL.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Gold rebuilt fully each night is slow. Better?",
      "options": ["More compute, with the same full rebuild", "Incremental processing with MERGE", "Delete Bronze so less data is scanned", "Write Gold as CSV for faster loads"],
      "correct": 1,
      "explanation": "Process deltas.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What does predicate pushdown use in Parquet?",
      "options": ["Nothing — every file is read in full", "Row-group min/max statistics to skip data", "Only indexes stored next to each file", "Encryption keys stored per row group"],
      "correct": 1,
      "explanation": "Data skipping.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Is a lakehouse always better than a warehouse?",
      "options": ["Yes — it replaces warehouses in all cases", "No — depends on workloads, skills and governance", "Never — warehouses are always the better choice", "Only on AWS, where lakehouses are fully supported"],
      "correct": 1,
      "explanation": "Trade-offs.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Which format suits a raw changing API dump?",
      "options": [
        "Gold Delta",
        "JSON in Bronze",
        "Excel",
        "CSV in Gold"
      ],
      "correct": 1,
      "explanation": "Keep raw first.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Hive-style partition folder naming looks like?",
      "options": [
        "2026/12/07 only",
        "date=2026-12-07",
        "part1",
        "random ids"
      ],
      "correct": 1,
      "explanation": "key=value folders.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Why model Gold for consumers?",
      "options": ["It's a style convention for naming", "Simple consistent datasets answer business questions", "BI tools require star schemas to connect", "It makes ingestion into Bronze run faster"],
      "correct": 1,
      "explanation": "Star schemas.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What's a landing zone?",
      "options": ["A Gold table that users query", "Where files arrive before processing", "A dashboard listing arrived files", "An archive of expired files"],
      "correct": 1,
      "explanation": "Raw entry point.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Where are most quality rules applied in medallion?",
      "options": [
        "Gold only",
        "Bronze → Silver",
        "Never",
        "Dashboards"
      ],
      "correct": 1,
      "explanation": "Silver is trusted.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What does ACID stand for in lakehouse tables?",
      "options": ["Access, Control, Index, Data", "Atomicity, Consistency, Isolation, Durability", "Availability, Compression, Integrity, Delivery", "Atomicity, Concurrency, Indexing, Distribution"],
      "correct": 1,
      "explanation": "Reliable transactions.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is data governance?",
      "options": ["A database engine with strict, role-based access controls", "Policies, roles and processes ensuring trusted, proper data use", "A backup plan that keeps copies across several Azure regions", "A BI tool for sharing approved dashboards across the company"],
      "correct": 1,
      "explanation": "People + process + tech.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What does a data owner do?",
      "options": ["Writes the SQL for the domain's pipelines", "Is accountable for a domain's access and quality decisions", "Fixes the servers the domain's data runs on", "Builds the dashboards and reports for the domain"],
      "correct": 1,
      "explanation": "Business accountability.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What does a data steward do?",
      "options": ["Owns the budget for the data platform", "Maintains definitions, metadata and quality day to day", "Deletes data that is past its retention period", "Runs backups and restores for the domain's data"],
      "correct": 1,
      "explanation": "Operational.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is a business glossary?",
      "options": ["A list of team slang and acronyms", "Agreed definitions for business terms", "A backup of report definitions", "An index of frequently used tables"],
      "correct": 1,
      "explanation": "One meaning per term.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is data classification?",
      "options": ["Sorting rows for reporting", "Labelling data by sensitivity", "Partitioning tables by date", "Indexing filtered columns"],
      "correct": 1,
      "explanation": "Drives protection.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is a data catalog?",
      "options": ["A backup of every dataset", "Searchable inventory of datasets with metadata", "A database engine that stores the datasets", "A dashboard of dataset usage over time"],
      "correct": 1,
      "explanation": "Find and trust data.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is technical metadata?",
      "options": ["Definitions and glossary terms", "Schemas, types, locations, refresh times", "Owners and stewards for each dataset", "Access and retention policies"],
      "correct": 1,
      "explanation": "System facts.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is business metadata?",
      "options": ["Column types and table schemas", "Definitions, owners and usage notes", "File sizes and storage locations", "Partition layouts and row counts"],
      "correct": 1,
      "explanation": "Human context.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "Name a catalog tool in Azure.",
      "options": [
        "Power Query",
        "Microsoft Purview",
        "Excel",
        "Bastion"
      ],
      "correct": 1,
      "explanation": "Unity Catalog / Glue elsewhere.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is data lineage?",
      "options": ["A column type for audit timestamps", "Where data came from, how it changed and where it flows", "A backup policy applied to each dataset in the catalog", "A query plan showing how each query is executed"],
      "correct": 1,
      "explanation": "Origin to report.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "How does lineage help impact analysis?",
      "options": ["It doesn't — it only helps after failures", "Shows downstream assets affected by a change", "It speeds up queries on the changed column", "It splits the bill between downstream teams"],
      "correct": 1,
      "explanation": "Before changing columns.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "How does lineage help root cause analysis?",
      "options": ["It doesn't — it only helps before changes", "Trace a bad number upstream step by step", "It encrypts data moving between steps", "It makes the broken report run faster"],
      "correct": 1,
      "explanation": "Follow it back.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is column-level lineage?",
      "options": ["Tracking which tables feed which tables", "How each target column derives from source columns", "Counting rows flowing through each column", "Listing indexes defined on each column"],
      "correct": 1,
      "explanation": "Fine-grained.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What does OpenLineage provide?",
      "options": ["A database for lineage graphs", "An open standard for lineage events", "A BI tool for lineage diagrams", "A file format for lake tables"],
      "correct": 1,
      "explanation": "Tool-agnostic.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "Why does dbt produce lineage easily?",
      "options": ["It scans query logs automatically", "ref() makes model dependencies explicit", "Engineers draw it by hand in YAML", "It copies lineage from the database"],
      "correct": 1,
      "explanation": "Code-defined DAG.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is PII?",
      "options": ["Public info from the website", "Personally identifiable information", "Pipeline information like run ids", "Product information like SKUs"],
      "correct": 1,
      "explanation": "Protect it.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is data masking?",
      "options": ["Encrypting data at rest on disk", "Hiding sensitive values from unauthorised users", "Deleting sensitive values from the tables", "Compressing sensitive columns to save space"],
      "correct": 1,
      "explanation": "e.g. ****1234.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is pseudonymisation?",
      "options": ["Deleting identifiers from the data permanently", "Replacing identifiers with tokens re-identifiable with a key", "Encrypting data in transit between systems with TLS", "Backing personal data up to a secure location"],
      "correct": 1,
      "explanation": "Still personal data.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "How does anonymisation differ?",
      "options": ["It's the same as pseudonymisation", "Can't be re-identified", "It's reversible with a key", "It's simply encrypted data"],
      "correct": 1,
      "explanation": "Outside GDPR scope.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is data minimisation?",
      "options": ["Compressing data to save space", "Collect and keep only what's needed", "Partitioning data to scan less", "Deleting old logs regularly"],
      "correct": 1,
      "explanation": "Less risk.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is a retention policy?",
      "options": ["How often backups are taken and where to", "How long data is kept before deletion/archiving", "Who may access each dataset, and how they ask", "Which columns get indexed, and when to rebuild"],
      "correct": 1,
      "explanation": "Legal/business.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is the right to be forgotten?",
      "options": ["Deleting application logs after a period", "An individual's right to erasure of personal data", "Archiving old data to cheaper storage tiers", "Encrypting personal data so nobody can read it"],
      "correct": 1,
      "explanation": "GDPR.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "Production PII copied to dev. Risk?",
      "options": ["None — dev is internal only", "Exposure in a less secure environment", "Tests run faster on real data", "It's required for realistic tests"],
      "correct": 1,
      "explanation": "Mask or synthesise.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "Masking only in the BI layer leaves what gap?",
      "options": ["None — BI masking covers all access", "SQL users can still see raw data", "Reports run faster with masking", "It's cheaper than masking in SQL"],
      "correct": 1,
      "explanation": "Mask at data layer.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "Why log access to sensitive datasets?",
      "options": ["It saves storage on unused data", "Auditing and detecting misuse", "It makes sensitive queries faster", "It's used to bill teams for reads"],
      "correct": 1,
      "explanation": "Compliance.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "A metric is defined differently by two teams. Fix?",
      "options": ["Ignore it — both numbers are valid", "Agree an owner and glossary definition or name them distinctly", "Average the two definitions into a single company number", "Hide the metric from every report until the teams agree"],
      "correct": 1,
      "explanation": "One version of truth.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What does row-level security enforce?",
      "options": ["Encryption of each row's values", "Users see only permitted rows", "Faster queries through row filtering", "Backups of each user's rows"],
      "correct": 1,
      "explanation": "Least privilege.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What does 'certified dataset' signal?",
      "options": ["It's encrypted at rest", "Reviewed and approved as an official source", "It's deprecated and due for removal", "It's raw data straight from source"],
      "correct": 1,
      "explanation": "Trust signal.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "Why automate metadata scanning?",
      "options": ["It isn't needed once built", "Manual catalogs go stale", "It makes the catalog faster", "Cloud providers require it"],
      "correct": 1,
      "explanation": "Keep current.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "Is governance only a tool?",
      "options": ["Yes — install a catalog and it's done", "No — roles, processes and policies matter most", "Only Microsoft Purview provides real governance", "Only on AWS, where it's built into each service"],
      "correct": 1,
      "explanation": "People and process.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "Which regulation covers EU personal data?",
      "options": [
        "HIPAA",
        "GDPR",
        "PCI DSS",
        "SOX"
      ],
      "correct": 1,
      "explanation": "General Data Protection Regulation.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "Which standard covers payment card data?",
      "options": [
        "GDPR",
        "PCI DSS",
        "HIPAA",
        "ISO 9001"
      ],
      "correct": 1,
      "explanation": "Card security.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "Data past its retention period should be?",
      "options": ["Kept forever in case it's needed", "Deleted or archived per policy", "Moved to Gold for reporting", "Copied to dev for testing"],
      "correct": 1,
      "explanation": "Enforce retention.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "A user erasure request is applied in the app only. Problem?",
      "options": ["None — the app is the system of record", "Copies in the lake and warehouse still hold the data", "The lake runs faster once the user's data is gone", "It's cheaper to leave the analytics copies alone"],
      "correct": 1,
      "explanation": "Propagate deletes.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "Who is a data custodian?",
      "options": ["The business owner accountable for the domain", "The technical team operating and securing the platform", "An auditor checking data use against policy", "An analyst certifying reports built from the data"],
      "correct": 1,
      "explanation": "Implements controls.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "Why should every key dataset have a named owner?",
      "options": ["It lets the cloud bill be split by owner", "Accountability for access, quality and questions", "Cloud platforms require one to create datasets", "It makes queries on the dataset run faster"],
      "correct": 1,
      "explanation": "No orphans.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is operational metadata?",
      "options": ["Glossary terms and definitions", "Job runs, row counts and load times", "Owners and stewards per dataset", "Classification labels per dataset"],
      "correct": 1,
      "explanation": "Pipeline facts.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is a data dictionary?",
      "options": ["A list of the team's slang terms", "Table/column descriptions, types and allowed values", "A backup of the schema taken at each release", "An index of the most frequently queried tables"],
      "correct": 1,
      "explanation": "Column docs.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "Lineage covering tables but not reports misses?",
      "options": ["Nothing — all impact lands on tables", "Impact on dashboards and their users", "Query speed on the source tables", "Storage cost of downstream reports"],
      "correct": 1,
      "explanation": "End-to-end.",
      "subject": "data-engineer"
    },

    // 2026-12-12: replacement set.
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"Two different jobs load this fact table. What does the query return?","options":["orders 2, revenue 125","orders 5, revenue 250","orders 2, revenue 250","orders 2, revenue 150"],"correct":2,"explanation":"Header rows and line rows sit in one table, so every order's value is counted twice (250 instead of 125). Mixing grains in one fact table causes double counting.","code":"CREATE TABLE fact_sales (order_no TEXT, line_no INT, amount INT);\nINSERT INTO fact_sales VALUES\n  ('A1', 1, 40), ('A1', 2, 60),\n  ('A1', NULL, 100),          -- order header row written by a second job\n  ('B7', 1, 25),\n  ('B7', NULL, 25);\nSELECT COUNT(DISTINCT order_no) AS orders,\n       SUM(amount)              AS revenue\nFROM fact_sales;"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"The fact table stores surrogate keys of an SCD Type 2 customer dimension. What does the query return?","options":["Lisbon 150, Porto 100","Lisbon 150, Porto 70","Porto 250 only","Lisbon 220, Porto 30"],"correct":0,"explanation":"Each fact row points at the dimension version that was valid at the time, so C42's first two sales stay in Lisbon and the later one plus C77's go to Porto.","code":"CREATE TABLE dim_customer (customer_key INT, customer_id TEXT, city TEXT, is_current INT);\nINSERT INTO dim_customer VALUES (1001,'C42','Lisbon',0), (1187,'C42','Porto',1),\n                                (1002,'C77','Porto',1);\nCREATE TABLE fact_sales (date_key INT, customer_key INT, amount INT);\nINSERT INTO fact_sales VALUES (20260115,1001,100), (20260520,1001,50),\n                              (20260810,1187,70),  (20260901,1002,30);\nSELECT c.city, SUM(f.amount) AS revenue\nFROM fact_sales f\nJOIN dim_customer c ON c.customer_key = f.customer_key\nGROUP BY c.city ORDER BY c.city;"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"This fact table stores the source's natural customer id instead of a surrogate key. What does the regional report return?","options":["Faro 30, Lisbon 150, Porto 70","Faro 30, Lisbon 220","Faro 30, Lisbon 150, Porto 220","Faro 30, Porto 220"],"correct":3,"explanation":"With only the natural key, the fact can't point to a version, so the join to the current row moves all of C42's history to Porto. Natural keys in facts make Type 2 history impossible.","code":"CREATE TABLE dim_customer (customer_key INT, customer_id TEXT, city TEXT, is_current INT);\nINSERT INTO dim_customer VALUES (1001,'C42','Lisbon',0), (1187,'C42','Porto',1),\n                                (1002,'C77','Faro',1);\nCREATE TABLE fact_sales (sale_year INT, customer_id TEXT, amount INT);\nINSERT INTO fact_sales VALUES (2025,'C42',100), (2025,'C42',50),\n                              (2026,'C42',70),  (2026,'C77',30);\nSELECT c.city, SUM(f.amount) AS revenue\nFROM fact_sales f\nJOIN dim_customer c ON c.customer_id = f.customer_id AND c.is_current = 1\nGROUP BY c.city ORDER BY c.city;"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"A developer \"fixes\" a natural-key fact join by dropping the is_current filter. What total does this query now return?","options":["250","470","220","500"],"correct":1,"explanation":"Each C42 fact matches both versions of C42 (2 rows), so 220 is counted twice: 440 + 30 = 470. Only a surrogate key lets each fact match exactly one version.","code":"CREATE TABLE dim_customer (customer_key INT, customer_id TEXT, city TEXT, is_current INT);\nINSERT INTO dim_customer VALUES\n  (1001,'C42','Lisbon',0), (1187,'C42','Porto',1),\n  (1002,'C77','Faro',1);\nCREATE TABLE fact_sales (customer_id TEXT, amount INT);\nINSERT INTO fact_sales VALUES ('C42',100), ('C42',50), ('C42',70), ('C77',30);\nSELECT SUM(f.amount) AS total\nFROM fact_sales f\nJOIN dim_customer c ON c.customer_id = f.customer_id;"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"Finance wants the total balance held at the end of Q1. What does this query return, and is it the right figure?","options":["460, and it is the right quarter-end figure","150, and it is the right quarter-end figure","150, but balances should be summed over months","153, the average balance across the quarter"],"correct":1,"explanation":"Balance is semi-additive: you can sum across accounts but must take the last (or average) value over time. The query sums only the March rows: 90 + 60 = 150.","code":"CREATE TABLE fact_balance (month TEXT, account TEXT, balance INT);\nINSERT INTO fact_balance VALUES\n  ('2026-01','A',100), ('2026-01','B',50),\n  ('2026-02','A',120), ('2026-02','B',40),\n  ('2026-03','A', 90), ('2026-03','B',60);\nSELECT SUM(balance) AS q1_balance\nFROM fact_balance\nWHERE month = (SELECT MAX(month) FROM fact_balance);"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"What does this query return, and what is wrong with it?","options":["A 90, B 60 — correct closing balances","A 310, B 150 — correct, balances are additive","A 103, B 50 — the query averages over time","A 310, B 150 — balances were summed over time"],"correct":3,"explanation":"Summing a semi-additive balance over months produces a meaningless number (310 for an account that never held more than 120). Take the last or average value over time instead.","code":"CREATE TABLE fact_balance (month TEXT, account TEXT, balance INT);\nINSERT INTO fact_balance VALUES\n  ('2026-01','A',100), ('2026-01','B',50),\n  ('2026-02','A',120), ('2026-02','B',40),\n  ('2026-03','A', 90), ('2026-03','B',60);\nSELECT account, SUM(balance) AS q1_balance\nFROM fact_balance\nGROUP BY account ORDER BY account;"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"The fact table stores revenue, profit and a precomputed margin %. What does the query return, and which value is the true overall margin?","options":["23.33 and 12.0 — the true margin is 12.0","12.0 and 12.0 — both values are equally valid","30.0 and 12.0 — the true margin is 30.0","23.33 and 12.0 — the true margin is 23.33"],"correct":0,"explanation":"Margin % is non-additive, so averaging it lets the tiny store S2 skew the result. Store the numerator and denominator and recompute: 240 / 2000 = 12%.","code":"CREATE TABLE fact_sales (store TEXT, revenue INT, profit INT, margin_pct REAL);\nINSERT INTO fact_sales VALUES\n  ('S1', 1000, 100, 10.0),\n  ('S2',  100,  50, 50.0),\n  ('S3',  900,  90, 10.0);\nSELECT ROUND(AVG(margin_pct), 2)                AS avg_of_pct,\n       ROUND(100.0 * SUM(profit) / SUM(revenue), 2) AS pct_of_sums\nFROM fact_sales;"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"Some sales reference products that aren't in the dimension. What does the query return?","options":["fact_total 630, report_total 630","fact_total 550, report_total 530","fact_total 630, report_total 530","fact_total 630, report_total 550"],"correct":2,"explanation":"The inner join silently drops both the NULL row (80) and the key 9 row (20), so the report shows 530. An \"Unknown\" dimension row (e.g. key -1) keeps those facts visible.","code":"CREATE TABLE dim_product (product_key INT, name TEXT);\nINSERT INTO dim_product VALUES (1,'Helmet'), (2,'Bike');\nCREATE TABLE fact_sales (product_key INT, amount INT);\n-- 9 = product not loaded yet; NULL = reference missing in the source\nINSERT INTO fact_sales VALUES (1, 30), (2, 500), (NULL, 80), (9, 20);\nSELECT (SELECT SUM(amount) FROM fact_sales)                       AS fact_total,\n       (SELECT SUM(f.amount) FROM fact_sales f\n          JOIN dim_product p ON p.product_key = f.product_key)   AS report_total;"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"The fact load maps source product codes to surrogate keys. What does the query return?","options":["Bike 500, Helmet 30","Bike 580, Helmet 30","Bike 500, Unknown 80, Helmet 30","Bike 500, Helmet 30, Unknown 0"],"correct":2,"explanation":"The unmatched code X gets key -1 through COALESCE, so its 80 shows up under the Unknown row instead of disappearing from the report.","code":"CREATE TABLE dim_product (product_key INT, name TEXT);\nINSERT INTO dim_product VALUES (-1,'Unknown'), (1,'Helmet'), (2,'Bike');\nCREATE TABLE stg_sales (product_code TEXT, amount INT);\nINSERT INTO stg_sales VALUES ('H',30), ('B',500), ('X',80);\nCREATE TABLE key_map (product_code TEXT, product_key INT);\nINSERT INTO key_map VALUES ('H',1), ('B',2);\nSELECT p.name, SUM(s.amount) AS revenue\nFROM stg_sales s\nLEFT JOIN key_map m ON m.product_code = s.product_code\nJOIN dim_product p ON p.product_key = COALESCE(m.product_key, -1)\nGROUP BY p.name ORDER BY revenue DESC;"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"In July 2026 customer C42 relocates and the dimension is maintained as Type 1. Analysts then rerun the 2025 regional report. What do they get?","options":["South 140 only","North 160, South 40","North 100, South 40","South 200 only"],"correct":0,"explanation":"Type 1 overwrites the attribute, so last year's sales now report under the new region (100 + 40 = 140 in South). Historical reporting needs Type 2.","code":"CREATE TABLE dim_customer (customer_key INT, customer_id TEXT, region TEXT);\nINSERT INTO dim_customer VALUES (1,'C42','North'), (2,'C77','South');\nCREATE TABLE fact_sales (sale_year INT, customer_key INT, amount INT);\nINSERT INTO fact_sales VALUES (2025,1,100), (2025,2,40), (2026,1,60);\nUPDATE dim_customer SET region = 'South' WHERE customer_id = 'C42';\nSELECT c.region, SUM(f.amount) AS sales_2025\nFROM fact_sales f\nJOIN dim_customer c ON c.customer_key = f.customer_key\nWHERE f.sale_year = 2025\nGROUP BY c.region;"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"Customer C42 moves twice and each move is handled as SCD Type 3. What does the final SELECT return?","options":["1001, Faro, Lisbon","1001, Faro, Faro","1003, Faro, Porto","1001, Faro, Porto"],"correct":3,"explanation":"Type 3 keeps one row and a single \"previous\" column, so after the second move it holds Porto and Lisbon is lost. The surrogate key never changes.","code":"CREATE TABLE dim_customer (customer_key INT, customer_id TEXT,\n                           current_city TEXT, previous_city TEXT);\nINSERT INTO dim_customer VALUES (1001, 'C42', 'Lisbon', NULL);\nUPDATE dim_customer\n   SET previous_city = current_city, current_city = 'Porto'\n WHERE customer_id = 'C42';\nUPDATE dim_customer\n   SET previous_city = current_city, current_city = 'Faro'\n WHERE customer_id = 'C42';\nSELECT customer_key, current_city, previous_city FROM dim_customer;"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"An SCD Type 2 load without any change detection is accidentally run twice for the same change. What does the last query return?","options":["versions 2, current_rows 1","versions 3, current_rows 1","versions 3, current_rows 2","versions 2, current_rows 2"],"correct":1,"explanation":"The second run closes the first Porto row and inserts another one, leaving three versions (one current). Without comparing attributes first, a rerun creates a bogus extra version.","code":"CREATE TABLE dim_customer (customer_key INT, customer_id TEXT, city TEXT,\n                           valid_from TEXT, valid_to TEXT, is_current INT);\nINSERT INTO dim_customer VALUES (1001,'C42','Lisbon','2023-01-01','9999-12-31',1);\n-- load step for \"C42 now lives in Porto\" (executed twice)\nUPDATE dim_customer SET valid_to = '2026-06-30', is_current = 0\n WHERE customer_id = 'C42' AND is_current = 1;\nINSERT INTO dim_customer SELECT MAX(customer_key) + 1, 'C42', 'Porto',\n       '2026-07-01', '9999-12-31', 1 FROM dim_customer;\nUPDATE dim_customer SET valid_to = '2026-06-30', is_current = 0\n WHERE customer_id = 'C42' AND is_current = 1;\nINSERT INTO dim_customer SELECT MAX(customer_key) + 1, 'C42', 'Porto',\n       '2026-07-01', '9999-12-31', 1 FROM dim_customer;\nSELECT COUNT(*) AS versions, SUM(is_current) AS current_rows\nFROM dim_customer WHERE customer_id = 'C42';"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"The fact load looks up the customer's surrogate key by order date. What does the lookup return?","options":["O1→1187, O2→1187, and O3 is dropped","O1→1001, O2→1187, and O3 is dropped","O1→1001, O2→1187, O3→1001","O1→1001, O2→1187, O3→-1"],"correct":1,"explanation":"BETWEEN is inclusive, so 30 June still matches the Lisbon version. O3 predates every version and the inner join drops it — the load needs an Unknown-row fallback.","code":"CREATE TABLE dim_customer (customer_key INT, customer_id TEXT, city TEXT,\n                           valid_from TEXT, valid_to TEXT);\nINSERT INTO dim_customer VALUES\n  (1001,'C42','Lisbon','2023-01-01','2026-06-30'),\n  (1187,'C42','Porto', '2026-07-01','9999-12-31');\nCREATE TABLE stg_orders (order_id TEXT, customer_id TEXT, order_date TEXT);\nINSERT INTO stg_orders VALUES ('O1','C42','2026-06-30'), ('O2','C42','2026-07-01'),\n                              ('O3','C42','2022-11-15');\nSELECT s.order_id, d.customer_key\nFROM stg_orders s\nJOIN dim_customer d\n  ON  d.customer_id = s.customer_id\n  AND s.order_date BETWEEN d.valid_from AND d.valid_to\nORDER BY s.order_id;"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"Sales and inventory are each reported from their own product dimension. What does this drill-across query show for bikes?","options":["Bikes 900 with 35 units of stock","Bikes with no revenue and 35 units","No Bikes row is returned at all","Bikes 900 with no stock units (NULL)"],"correct":3,"explanation":"The two dimensions aren't conformed ('Bikes' vs 'Bicycles'), so the categories never match. One shared dim_product with the same keys and labels makes cross-process reports agree.","code":"CREATE TABLE sales_by_cat (category TEXT, revenue INT);  -- from dim_product\nINSERT INTO sales_by_cat VALUES ('Bikes', 900), ('Helmets', 120), ('Lights', 40);\nCREATE TABLE stock_by_cat (category TEXT, units INT);    -- from inv_product\nINSERT INTO stock_by_cat VALUES ('Bicycles', 35), ('Helmets', 80), ('Lights', 60);\nSELECT s.category, s.revenue, i.units\nFROM sales_by_cat s\nLEFT JOIN stock_by_cat i ON i.category = s.category\nORDER BY s.category;"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"This snowflaked model reports revenue by category. What does the query return?","options":["Accessories 15, Bikes 800","Accessories 65, Bikes 800","Accessories 40, Bikes 800","Accessories 15, Bikes 800, NULL 50"],"correct":0,"explanation":"The pump has no category, so the extra snowflake join drops its 50. Every additional join is another chance to lose rows; a star keeps category in dim_product.","code":"CREATE TABLE dim_category (category_key INT, category TEXT);\nINSERT INTO dim_category VALUES (1,'Bikes'), (2,'Accessories');\nCREATE TABLE dim_product (product_key INT, name TEXT, category_key INT);\nINSERT INTO dim_product VALUES (10,'Road bike',1), (11,'Bell',2), (12,'Pump',NULL);\nCREATE TABLE fact_sales (product_key INT, amount INT);\nINSERT INTO fact_sales VALUES (10,800), (11,15), (12,25), (12,25);\nSELECT c.category, SUM(f.amount) AS revenue\nFROM fact_sales f\nJOIN dim_product  p ON p.product_key  = f.product_key\nJOIN dim_category c ON c.category_key = p.category_key\nGROUP BY c.category ORDER BY c.category;"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"A daily inventory snapshot is queried for the first three days of December. Which column is the meaningful stock level, and what is it for Helmet?","options":["Column a, with 105 helmets","Column b, with 40 helmets","Column b, with 30 helmets","Column a, with 35 helmets"],"correct":2,"explanation":"On-hand stock in a periodic snapshot is semi-additive: summing three days gives 105, which never existed. The last value in the period (30) is the stock level.","code":"CREATE TABLE fact_inventory_daily (snapshot_date TEXT, product TEXT, on_hand INT);\nINSERT INTO fact_inventory_daily VALUES\n  ('2026-12-01','Helmet',40), ('2026-12-02','Helmet',35), ('2026-12-03','Helmet',30),\n  ('2026-12-01','Lock',  10), ('2026-12-02','Lock',  10), ('2026-12-03','Lock',  12);\nSELECT product,\n       SUM(on_hand) AS a,\n       (SELECT on_hand FROM fact_inventory_daily i2\n         WHERE i2.product = i.product\n         ORDER BY snapshot_date DESC LIMIT 1) AS b\nFROM fact_inventory_daily i\nGROUP BY product ORDER BY product;"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"An accumulating snapshot tracks orders through their milestones. What does the final query return?","options":["5 orders, 1 delivered, 5 days","2 orders, 2 delivered, 5 days","2 orders, 1 delivered, 5 days","2 orders, 1 delivered, 3 days"],"correct":2,"explanation":"An accumulating snapshot has one row per process instance that is updated as milestones happen, so there are still 2 rows. Only A1 is delivered, 5 days after ordering.","code":"CREATE TABLE fact_order_pipeline (order_id TEXT, ordered TEXT, shipped TEXT, delivered TEXT);\nINSERT INTO fact_order_pipeline VALUES ('A1','2026-12-01',NULL,NULL);\nINSERT INTO fact_order_pipeline VALUES ('B2','2026-12-02',NULL,NULL);\nUPDATE fact_order_pipeline SET shipped   = '2026-12-03' WHERE order_id = 'A1';\nUPDATE fact_order_pipeline SET shipped   = '2026-12-04' WHERE order_id = 'B2';\nUPDATE fact_order_pipeline SET delivered = '2026-12-06' WHERE order_id = 'A1';\nSELECT COUNT(*)         AS orders,\n       COUNT(delivered) AS delivered,\n       MAX(julianday(delivered) - julianday(ordered)) AS days_to_deliver\nFROM fact_order_pipeline;"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"The grain is one row per order line. What does the query return, and which figure is wrong?","options":["2, 910, 50 — the shipping total is too high","2, 910, 20 — all three figures are right","4, 910, 50 — the order count is too high","2, 910, 50 — the sales total is too high"],"correct":0,"explanation":"The shipping fee belongs to the order, not the line, so repeating it on every line breaks the grain and SUM gives 50 instead of 20. order_number as a degenerate dimension counts orders correctly.","code":"CREATE TABLE fact_sales (order_number TEXT, line INT, product TEXT,\n                         sales_amount INT, order_shipping_fee INT);\nINSERT INTO fact_sales VALUES\n  ('SO-1', 1, 'Bike',   800, 15),\n  ('SO-1', 2, 'Helmet',  60, 15),\n  ('SO-1', 3, 'Light',   20, 15),\n  ('SO-2', 1, 'Lock',    30,  5);\nSELECT COUNT(DISTINCT order_number) AS orders,\n       SUM(sales_amount)            AS sales,\n       SUM(order_shipping_fee)      AS shipping\nFROM fact_sales;"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"Two source systems both use customer id 42 for different people, and the warehouse uses that id as the key. What does the report show?","options":["Ana Silva 100, Tom Berg 70","An error about the duplicate key 42","Ana Silva 170 and no Tom Berg row","Ana Silva 170, Tom Berg 170"],"correct":3,"explanation":"Both facts match both customers, so each person gets 170. Warehouse-generated surrogate keys keep the two sources' customers apart.","code":"-- crm.customers:     id 42 = 'Ana Silva'\n-- webshop.customers: id 42 = 'Tom Berg'\nCREATE TABLE dim_customer (customer_id INT, name TEXT);\nINSERT INTO dim_customer VALUES (42,'Ana Silva'), (42,'Tom Berg');\nCREATE TABLE fact_sales (customer_id INT, source TEXT, amount INT);\nINSERT INTO fact_sales VALUES (42,'crm',100), (42,'webshop',70);\nSELECT d.name, SUM(f.amount) AS revenue\nFROM fact_sales f\nJOIN dim_customer d ON d.customer_id = f.customer_id\nGROUP BY d.name ORDER BY d.name;"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"An SCD Type 2 load glitched and left two current rows for C10. What does this \"restate history under today's segment\" report return?","options":["Business 150, Retail 30","Business 300, Retail 30","Business 50, Retail 130","Business 200, Retail 30"],"correct":1,"explanation":"Each C10 fact finds two \"current\" rows, so C10's 150 is counted twice (300). A healthy Type 2 dimension has exactly one current row per natural key.","code":"CREATE TABLE dim_customer (customer_key INT, customer_id TEXT, segment TEXT, is_current INT);\nINSERT INTO dim_customer VALUES\n  (501,'C10','Retail',0), (733,'C10','Business',1), (734,'C10','Business',1),\n  (502,'C11','Retail',1);\nCREATE TABLE fact_sales (customer_key INT, amount INT);\nINSERT INTO fact_sales VALUES (501, 100), (733, 50), (502, 30);\nSELECT cur.segment, SUM(f.amount) AS revenue\nFROM fact_sales f\nJOIN dim_customer v   ON v.customer_key = f.customer_key\nJOIN dim_customer cur ON cur.customer_id = v.customer_id AND cur.is_current = 1\nGROUP BY cur.segment ORDER BY cur.segment;"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"In this dimension city is tracked as Type 2 and email as Type 1. A typo fix for C42's email arrives. What does the dimension hold afterwards?","options":["3 rows, only the new one has the fix","2 rows, both have the fixed email","2 rows, only key 1001 has the fix","2 rows, only key 1187 has the fix"],"correct":1,"explanation":"A Type 1 change overwrites the value without adding a version; filtering on the natural key fixes every version of C42, which suits a correction.","code":"CREATE TABLE dim_customer (customer_key INT, customer_id TEXT, city TEXT,\n                           email TEXT, is_current INT);\nINSERT INTO dim_customer VALUES\n  (1001,'C42','Lisbon','ana@exmple.pt',0),\n  (1187,'C42','Porto', 'ana@exmple.pt',1);\n-- correction: the address was mistyped at sign-up\nUPDATE dim_customer SET email = 'ana@example.pt'\nWHERE customer_id = 'C42';\nSELECT COUNT(*), SUM(email = 'ana@example.pt') FROM dim_customer;"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"Which statement about these three results is true?","options":["260 is the Q1 balance; the 90 close is wrong","All three are meaningful, since each is a sum","90 is wrong because amounts are summed over time","90 and 90 are meaningful; the 260 is not"],"correct":3,"explanation":"Transaction amounts are additive, so summing them over time is fine (net flow 90). The month-end balance is semi-additive: 260 is meaningless and the closing value is 90.","code":"-- account A opened on 1 January with a zero balance\nCREATE TABLE fact_txn (txn_date TEXT, account TEXT, amount INT);    -- transaction fact\nINSERT INTO fact_txn VALUES ('01-05','A',100), ('02-10','A',-30), ('03-02','A',20);\nCREATE TABLE fact_bal (month_end TEXT, account TEXT, balance INT);  -- periodic snapshot\nINSERT INTO fact_bal VALUES ('01-31','A',100), ('02-28','A',70), ('03-31','A',90);\nSELECT (SELECT SUM(amount)  FROM fact_txn) AS q1_net_flow,\n       (SELECT SUM(balance) FROM fact_bal) AS q1_balance_sum,\n       (SELECT balance FROM fact_bal ORDER BY month_end DESC LIMIT 1) AS q1_close;"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"Read this bus matrix. Which analysis can be built across processes using only shared conformed dimensions?","options":["Units sold vs on hand by store and product","Returns by supplier and product","Stock on hand by customer and date","Purchases vs sales by store and month"],"correct":0,"explanation":"Sales and inventory share Date, Product and Store, so they can be compared on those. Inventory has no Customer, returns no Supplier and purchasing no Store.","code":"Bus matrix — X = the process uses that conformed dimension\nBusiness process   | Date | Product | Customer | Store | Supplier\n-------------------+------+---------+----------+-------+---------\nSales              |  X   |    X    |    X     |   X   |\nReturns            |  X   |    X    |    X     |   X   |\nInventory snapshot |  X   |    X    |          |   X   |\nPurchasing         |  X   |    X    |          |       |    X\nWeb sessions       |  X   |         |    X     |       |"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"Daily sales are joined to monthly targets to show progress. What does the query return?","options":["S1, sales 600, target 500","S1, sales 200, target 500","S1, sales 600, target 1500","S1, sales 1800, target 1500"],"correct":2,"explanation":"The two facts have different grains, so the single monthly target repeats on each of the three daily rows (1500). Aggregate each fact to a common grain before combining them.","code":"CREATE TABLE fact_sales (month TEXT, store TEXT, day INT, amount INT);\nINSERT INTO fact_sales VALUES ('2026-11','S1',1,200), ('2026-11','S1',2,300),\n                              ('2026-11','S1',3,100);\nCREATE TABLE fact_target (month TEXT, store TEXT, target INT);  -- one row per store per month\nINSERT INTO fact_target VALUES ('2026-11','S1',500);\nSELECT s.store, SUM(s.amount) AS sales, SUM(t.target) AS target\nFROM fact_sales s\nJOIN fact_target t ON t.month = s.month AND t.store = s.store\nGROUP BY s.store;"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"The fact table has no order dimension, only the order_number column. What does the query return?","options":["2.0 lines per order, average order value 573","1.33 lines per order, average order value 573","2.0 lines per order, average order value 835","1.67 lines per order, average order value 835"],"correct":2,"explanation":"The filter keeps 4 lines from 2 orders (SO-1 and SO-3): 4 / 2 = 2.0 lines and 1670 / 2 = 835. order_number is a degenerate dimension, usable for grouping without a table of its own.","code":"CREATE TABLE fact_sales (order_number TEXT, line INT, product_key INT, amount INT);\nINSERT INTO fact_sales VALUES\n  ('SO-1', 1, 10, 800), ('SO-1', 2, 11, 60), ('SO-1', 3, 12, 20),\n  ('SO-2', 1, 13, 30),\n  ('SO-3', 1, 10, 750), ('SO-3', 2, 11, 60);\nSELECT COUNT(*) * 1.0 / COUNT(DISTINCT order_number) AS lines_per_order,\n       SUM(amount) / COUNT(DISTINCT order_number)    AS avg_order_value\nFROM fact_sales\nWHERE product_key IN (10, 11);"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"Which cities does this SCD Type 2 dimension report for the customer base as of 31 December 2025?","options":["Lisbon 1, Porto 1","Faro 1, Lisbon 1","Faro 2, Porto 2","Faro 1, Lisbon 1, Porto 1"],"correct":0,"explanation":"On 31 Dec 2025 C42 was in Lisbon and C77's Porto row was still valid (valid_to is inclusive); C90 didn't exist yet. Effective dates let you rebuild any past state.","code":"CREATE TABLE dim_customer (customer_key INT, customer_id TEXT, city TEXT,\n                           valid_from TEXT, valid_to TEXT);\nINSERT INTO dim_customer VALUES\n  (1001,'C42','Lisbon','2023-01-01','2026-06-30'),\n  (1187,'C42','Porto', '2026-07-01','9999-12-31'),\n  (1050,'C77','Porto', '2024-03-01','2025-12-31'),\n  (1260,'C77','Faro',  '2026-01-01','9999-12-31'),\n  (1301,'C90','Faro',  '2026-02-01','9999-12-31');\nSELECT city, COUNT(*) AS customers\nFROM dim_customer\nWHERE '2025-12-31' BETWEEN valid_from AND valid_to\nGROUP BY city ORDER BY city;"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"The order-lifecycle fact was meant to be an accumulating snapshot, but the loader inserts a new row at every milestone. What does the dashboard query return?","options":["2 orders, 2 shipped orders","5 orders, 2 shipped orders","2 orders, 3 shipped orders","5 orders, 3 shipped orders"],"correct":3,"explanation":"Inserting per milestone gives 5 rows for 2 orders, and A1 counts as shipped twice. An accumulating snapshot updates one row per order instead.","code":"CREATE TABLE fact_order_pipeline (order_id TEXT, ordered TEXT, shipped TEXT, delivered TEXT);\nINSERT INTO fact_order_pipeline VALUES ('A1','2026-12-01',NULL,NULL);\nINSERT INTO fact_order_pipeline VALUES ('A1','2026-12-01','2026-12-03',NULL);\nINSERT INTO fact_order_pipeline VALUES ('A1','2026-12-01','2026-12-03','2026-12-06');\nINSERT INTO fact_order_pipeline VALUES ('B2','2026-12-02',NULL,NULL);\nINSERT INTO fact_order_pipeline VALUES ('B2','2026-12-02','2026-12-04',NULL);\nSELECT COUNT(*)       AS orders,\n       COUNT(shipped) AS shipped_orders\nFROM fact_order_pipeline;"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"The team added an \"Unknown\" store row, yet revenue still doesn't match the fact total of 225. What does this report return?","options":["Lisbon 100, Porto 60, Unknown 65","Lisbon 100, Porto 60, Unknown 25","Lisbon 100, Porto 60","Lisbon 100, Porto 60, NULL 40, Unknown 25"],"correct":1,"explanation":"The Unknown row only helps if the loader actually writes -1; the NULL row (40) still fails the inner join. The fact load must map missing references to the Unknown key.","code":"CREATE TABLE dim_store (store_key INT, store_name TEXT);\nINSERT INTO dim_store VALUES (-1,'Unknown'), (1,'Lisbon'), (2,'Porto');\nCREATE TABLE fact_sales (store_key INT, amount INT);\n-- the loader writes NULL when it can't find the store code\nINSERT INTO fact_sales VALUES (1,100), (2,60), (NULL,40), (-1,25);\nSELECT s.store_name, SUM(f.amount) AS revenue\nFROM fact_sales f\nJOIN dim_store s ON s.store_key = f.store_key\nGROUP BY s.store_name ORDER BY revenue DESC;"},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"A product manager wants a daily revenue dashboard now and says basket analysis \"might come next year\". Which grain should the sales fact table use?","options":["One row per day and store, which is what the dashboard needs","One row per order line, aggregated up for the dashboard","One row per order, with line details kept in a text column","One row per month and product, to keep the table small"],"correct":1,"explanation":"Atomic grain (order line) can always be rolled up to daily totals, but a daily aggregate can never be broken back down for basket analysis."},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"Which statement about slowly changing dimensions is false?","options":["Type 1 overwrites the value, so no history is kept","Type 2 adds a new row with a new surrogate key","Type 2 rows carry effective dates and a current flag","Type 3 keeps the full history of every change"],"correct":3,"explanation":"Type 3 adds a column for the previous value, so it only remembers the last change. Full history needs Type 2."},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"A product's name was loaded as \"Moutain Bike\" because of a typo in the source. Which way of applying the fix is best?","options":["Type 1, overwriting the name because it's a correction","Type 2, so reports keep showing the typo for old sales","Type 3, storing the typo in a previous_name column","Add a new fact row that reverses the misnamed sales"],"correct":0,"explanation":"Type 1 (overwrite, no history) is fine for corrections. Preserving a typo as history (Type 2 or 3) adds no business value."},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"Sales must be reported by the sales territory the customer was in when each sale happened, across many reassignments. Which design delivers that?","options":["Type 1 territory column, refreshed nightly from the CRM","Type 3 with current_territory and previous_territory","Type 2 dimension and facts keyed on its surrogate key","Store the territory name as text in every fact row only"],"correct":2,"explanation":"Type 2 keeps every version, and each fact points at the version valid at sale time. Type 1 rewrites history and Type 3 only remembers one previous value."},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"After a one-off territory reorganisation, sales leaders want every report shown under both the new and the old territory, and nothing further back. Which SCD type fits best?","options":["Type 1, because only the new territory matters","Type 2, because every change must be versioned","Type 3, with current and previous territory columns","No SCD; build a separate dimension for the old map"],"correct":2,"explanation":"Type 3 keeps exactly one previous value in an extra column, which is what \"new vs old territory\" needs — limited history, no extra rows."},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"Why do business users usually find a star schema easier and faster to query than a snowflake?","options":["Each dimension is one table, so queries need fewer joins","Snowflakes can't hold descriptive attributes at all","Stars store the measures inside the dimension tables","Stars avoid surrogate keys, so joins are on readable text"],"correct":0,"explanation":"A star keeps each dimension denormalised in one table; a snowflake splits it into normalised sub-tables, adding joins and complexity."},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"Why can't a Type 2 dimension work with the source's natural key as its primary key?","options":["Natural keys are text, and fact tables can only store integers","Natural keys change daily, so every load would add new rows","Natural keys make the dimension too wide to join efficiently","Each version repeats the natural key, so facts can't pick one"],"correct":3,"explanation":"All versions of C42 share the natural key; only a warehouse-generated surrogate key per version lets a fact row point at the version valid at the time."},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"Sales and returns reports disagree on \"Bikes\" revenue because each team built its own product table with different keys and category labels. What fixes it?","options":["Snowflake each product table into category sub-tables","One conformed dim_product used by both fact tables","Convert both product tables to Type 2 dimensions","Copy the category text into both fact tables directly"],"correct":1,"explanation":"A conformed dimension is shared, with the same keys and meaning, across facts — the bus-matrix idea that makes cross-process reporting consistent."},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"A modeller wants to store \"conversion rate %\" per row in a web-sessions fact table. What's the better design?","options":["Store it, and average the column in every report","Store visits and orders, and compute the rate from sums","Store it, but only allow SUM in the BI tool","Move the rate into the date dimension as an attribute"],"correct":1,"explanation":"Ratios are non-additive: average-of-ratios gives wrong totals. Storing numerator and denominator lets any level recompute the right rate."},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"In a fact table with the grain \"one row per order line\", someone proposes adding the order's total value as an extra column. Why is that a problem?","options":["Fact tables can only hold foreign keys, never measures","Every measure in a fact table must be semi-additive","Order totals belong in the customer dimension instead","It's an order-level measure, so summing lines inflates it"],"correct":3,"explanation":"Every measure must be true at the declared grain. An order-level value repeated on each line is double counted whenever lines are summed."},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"Why load facts with a missing dimension reference against an \"Unknown\" row (e.g. key -1) instead of leaving the key NULL?","options":["Inner joins drop NULL-key facts; the Unknown row keeps them","Key -1 tells the BI tool to hide those rows from users","NULL keys make the fact table load fail in every database","The Unknown row lets the loader skip the dimension lookup"],"correct":0,"explanation":"Without an Unknown member, facts with missing references silently disappear from every inner-joined report, so totals don't reconcile."},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"Match the fact table type to the need: daily stock per warehouse, and a loan application moving through submitted → approved → funded.","options":["Transaction fact for stock; periodic snapshot for loans","Accumulating snapshot for stock; transaction fact for loans","Periodic snapshot for stock; accumulating snapshot for loans","Periodic snapshot for both, taken once a day for each"],"correct":2,"explanation":"A periodic snapshot records state at regular intervals; an accumulating snapshot has one row per process instance updated at each milestone."},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"A fact table holds date_key, product_key, store_key, receipt_number, quantity and amount. Which statement about receipt_number is true?","options":["It's a measure, because it is stored in the fact table","It must move to a dim_receipt table before it can be used","It's a degenerate dimension: a key with no table of its own","It's a surrogate key and should replace the date_key"],"correct":2,"explanation":"Like order_number in the lesson, a transaction id kept in the fact without its own table is a degenerate dimension, useful for grouping lines."},
    {"topic":"dimensional-modeling","subject":"data-engineer","section":"Dimensional Modeling","question":"Which statement about measures is false?","options":["A daily stock level can be summed across days for a weekly level","An account balance can be summed across accounts on one date","A margin % should be recomputed from its stored components","Sales amount can be summed across every dimension"],"correct":0,"explanation":"Stock on hand is semi-additive: summing it over days multiplies the stock. Use the last or average value over time."},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"Three months later a bug is found in Job 2's cleaning logic. Why can't the team rebuild silver from bronze?","options":["Delta tables in bronze can only be read once","Appending to silver locks the bronze table for edits","dropDuplicates also deleted the raw rows in bronze","Overwrite left bronze with just the last night's data"],"correct":3,"explanation":"Bronze must be immutable and append-only so everything can be reprocessed. Writing it with mode(\"overwrite\") throws away every earlier night.","code":"# Job 1 — runs nightly\nraw = spark.read.json(\"/landing/orders/today/\")\nraw.write.format(\"delta\").mode(\"overwrite\").save(\"/lake/bronze/sales/orders\")\n\n# Job 2 — runs after Job 1\nbronze = spark.read.format(\"delta\").load(\"/lake/bronze/sales/orders\")\nclean = bronze.dropDuplicates([\"order_id\"]).filter(\"order_id IS NOT NULL\")\nclean.write.format(\"delta\").mode(\"append\").save(\"/lake/silver/sales/orders\")"},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"What does the last line print?","options":["4 6","3 6","3 3","5 6"],"correct":1,"explanation":"Deduplicating on order_id leaves 1, 2, 3 and the null id; the filter then drops the null, giving 3. raw is untouched and still has 6 rows — bronze keeps everything.","code":"# /lake/bronze/sales/orders/ingest_date=2026-12-07/ holds these 6 records:\n#   {\"order_id\": 1,    \"amount\": \"10.50\"}\n#   {\"order_id\": 2,    \"amount\": \"7.00\"}\n#   {\"order_id\": 1,    \"amount\": \"10.50\"}   <- re-sent by the source\n#   {\"order_id\": 3,    \"amount\": \"4.25\"}\n#   {\"order_id\": null, \"amount\": \"9.99\"}\n#   {\"order_id\": 2,    \"amount\": \"7.00\"}\nraw = spark.read.json(\"/lake/bronze/sales/orders/\")\nclean = (raw.dropDuplicates([\"order_id\"])\n            .filter(\"order_id IS NOT NULL\"))\nprint(clean.count(), raw.count())"},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"Someone ran a DELETE by mistake. Which query reads the table exactly as it was just before that delete?","options":["SELECT * FROM silver.orders VERSION AS OF 14","SELECT * FROM silver.orders VERSION AS OF 13","SELECT * FROM silver.orders VERSION AS OF 12","SELECT * FROM silver.orders VERSION AS OF 15"],"correct":1,"explanation":"Version 14 is the delete itself, so the last state that still had the EU rows is version 13 (which also includes the MERGE). Delta's transaction log makes that time travel possible.","code":"-- DESCRIBE HISTORY silver.orders  (newest first)\n-- version | timestamp           | operation | notes\n-- 15      | 2026-12-08 09:12    | WRITE     | nightly append\n-- 14      | 2026-12-07 16:40    | DELETE    | WHERE region = 'EU' (mistake)\n-- 13      | 2026-12-07 02:05    | MERGE     | 120 rows updated, 40 inserted\n-- 12      | 2026-12-06 02:04    | WRITE     | nightly append\n-- 11      | 2026-12-05 23:30    | OPTIMIZE  | compacted 900 files into 6\n--\n-- Goal: recover the EU rows that existed before the mistake"},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"What does silver.orders hold after the MERGE?","options":["3 rows: 1 NEW, 2 SHIPPED, 3 DELIVERED","4 rows: 1 NEW, 2 NEW, 3 SHIPPED, 5 NEW","6 rows: the three originals plus three updates","4 rows: 1 NEW, 2 SHIPPED, 3 DELIVERED, 5 NEW"],"correct":3,"explanation":"Matched ids 2 and 3 are updated in place, id 5 is inserted and id 1 is untouched — an upsert, not an append.","code":"-- silver.orders (target)      -- updates (source)\n-- order_id | status           -- order_id | status\n-- 1        | NEW              -- 2        | SHIPPED\n-- 2        | NEW              -- 3        | DELIVERED\n-- 3        | SHIPPED          -- 5        | NEW\n\nMERGE INTO silver.orders t\nUSING updates s ON t.order_id = s.order_id\nWHEN MATCHED THEN UPDATE SET *\nWHEN NOT MATCHED THEN INSERT *;"},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"silver.orders has 1,000 rows. The updates batch has 50 rows: 30 existing order ids and 20 new ones. How many rows does silver.orders have afterwards?","options":["1,000 rows","1,050 rows","1,020 rows","980 rows"],"correct":0,"explanation":"With no WHEN NOT MATCHED THEN INSERT clause, the 20 new orders are silently ignored; only the 30 matches are updated.","code":"-- nightly upsert of changed orders into silver\nMERGE INTO silver.orders t\nUSING updates s\n  ON t.order_id = s.order_id\nWHEN MATCHED THEN\n  UPDATE SET *;\n\n-- the job reports success every night\n-- (no other statements touch silver.orders)"},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"This monitoring report comes from a silver table stored as plain Parquet files. What happened, and what would have stopped it?","options":["dropDuplicates removed the amounts; deduplicate in gold instead","Parquet compression dropped the values; store silver as CSV instead","A renamed upstream column; Delta schema enforcement would block it","Partition pruning hid the values; remove the date partitioning"],"correct":2,"explanation":"The source renamed amount to total_amount, so the old column silently became NULL. A table format with schema enforcement (e.g. Delta) rejects the mismatched write instead.","code":"Silver daily row counts and NULL rate for column amount\ndate         rows     amount_null_pct\n2026-12-04   51,200   0.0%\n2026-12-05   50,870   0.0%\n2026-12-06   52,010   100.0%\n2026-12-07   49,950   100.0%\n\nBronze sample from 2026-12-06:  {\"order_id\": 9001, \"total_amount\": \"18.40\"}\nSilver write: plain Parquet folder, mode(\"append\"), no table format"},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"Queries on this table are slow and listing it takes minutes. Which change fixes it?","options":["Keep customer_id and add order_date as a second level","Store the table as CSV so folders aren't needed","Partition by order_date and compact to large files","Partition by order_id so each file holds one order"],"correct":2,"explanation":"customer_id is high-cardinality, creating millions of tiny files, while queries filter on date. Partition by a low-to-medium cardinality filter column such as order_date and compact files towards hundreds of MB.","code":"df.write.format(\"delta\").partitionBy(\"customer_id\").save(\"/lake/silver/orders\")\n\n/lake/silver/orders/customer_id=C0000001/part-0000.parquet   14 KB\n/lake/silver/orders/customer_id=C0000002/part-0000.parquet    9 KB\n/lake/silver/orders/customer_id=C0000003/part-0000.parquet   11 KB\n...\n-- 2,300,000 folders, median file size 11 KB\n-- most queries: WHERE order_date >= '2026-12-01'"},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"The table is partitioned by order_date and holds 730 days. Which query can skip partitions, and how many folders does it read?","options":["Query A, reading 7 folders","Query A, reading 6 folders","Query B, reading 1 folder","Queries A and C, reading 7 folders each"],"correct":0,"explanation":"Only a filter on the partition column lets the engine skip folders; A needs the 7 days 1–7 December (BETWEEN is inclusive). B and C must scan all 730 partitions.","code":"df.write.format(\"delta\").partitionBy(\"order_date\").save(\"/lake/silver/orders\")\n\n-- Query A\nSELECT SUM(amount) FROM silver.orders\nWHERE order_date BETWEEN '2026-12-01' AND '2026-12-07';\n-- Query B\nSELECT SUM(amount) FROM silver.orders WHERE customer_id = 'C42';\n-- Query C\nSELECT SUM(amount) FROM silver.orders WHERE amount > 100;"},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"Which row groups and columns must the engine read for this query?","options":["Row group 3 only; columns order_id and amount","Row groups 1 and 3; all 40 columns","All four row groups; columns order_id and amount","Row groups 1 and 3; columns order_id and amount"],"correct":3,"explanation":"Parquet is columnar, so only the two selected columns are read, and min/max statistics skip groups 0 and 2 (max ≤ 500). Group 1 may hold values up to 950, so it can't be skipped.","code":"-- sales.parquet: 40 columns, 4 row groups; statistics for column amount\n-- row group | rows    | min(amount) | max(amount)\n-- 0         | 100,000 |        1.00 |      480.00\n-- 1         | 100,000 |      120.00 |      950.00\n-- 2         | 100,000 |        5.00 |      310.00\n-- 3         | 100,000 |      600.00 |    2,400.00\n\nSELECT order_id, amount\nFROM sales\nWHERE amount > 500;"},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"Which command best addresses both problems described here?","options":["OPTIMIZE silver.clicks ZORDER BY (event_date)","OPTIMIZE silver.clicks ZORDER BY (user_id)","Rewrite the table partitioned by user_id instead","Convert silver.clicks from Delta to plain JSON files"],"correct":1,"explanation":"OPTIMIZE compacts the many small files; Z-ORDER by user_id co-locates each user's rows inside the date partitions the query already prunes. Partitioning by user_id would explode the folder count.","code":"DESCRIBE DETAIL silver.clicks\n-- numFiles:     412,000\n-- sizeInBytes:  41 GB          (about 100 KB per file)\n-- partitionBy:  event_date\n-- writer:       streaming job committing every 10 seconds\n\n-- Most frequent query:\nSELECT * FROM silver.clicks\nWHERE event_date = '2026-12-07' AND user_id = 'U-77';"},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"Which line in this zone configuration breaks a medallion-architecture rule from the lesson?","options":["bronze readers limited to platform engineers","bronze allows files to be overwritten and deleted","gold readable by every analyst and the BI service","silver writable only by the silver pipelines"],"correct":1,"explanation":"Bronze must stay immutable and append-only so data can always be reprocessed. Few readers for bronze and many for gold is exactly the intended access pattern.","code":"zones:\n  bronze:\n    readers: [platform-engineers]\n    writers: [ingestion-service]\n    allow_overwrite_and_delete: true\n  silver:\n    readers: [platform-engineers, data-scientists]\n    writers: [silver-pipelines]\n  gold:\n    readers: [all-analysts, bi-service]\n    writers: [gold-pipelines]"},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"What's the main design problem with these gold tables?","options":["Gold tables must never contain aggregated data","CAST to DECIMAL is not allowed in Delta tables","Region should be a partition column in bronze first","Each report cleans raw data itself instead of using silver"],"correct":3,"explanation":"Building gold straight from bronze duplicates cleaning logic in every report (and here skips deduplication). Clean once into silver and build gold on top of it.","code":"CREATE OR REPLACE TABLE gold.daily_revenue_by_region AS\nSELECT region,\n       CAST(order_ts AS DATE)              AS day,\n       SUM(CAST(amount AS DECIMAL(12,2))) AS revenue\nFROM bronze.orders_raw\nWHERE order_id IS NOT NULL\nGROUP BY region, CAST(order_ts AS DATE);\n\n-- gold.top_customers and gold.weekly_kpis also read bronze.orders_raw\n-- and each repeats its own casting and NULL filters"},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"What does the final query return?","options":["eu_bronze 28.0, eu_silver 17.5","eu_bronze 17.5, eu_silver 17.5","eu_bronze 28.0, eu_silver 28.0","eu_bronze 17.5, eu_silver 10.5"],"correct":0,"explanation":"Bronze still holds the re-sent order 1, so summing it gives 28.0. Silver is deduplicated and typed, giving the true 17.5 — which is why gold should read silver.","code":"CREATE TABLE bronze_orders (order_id INT, region TEXT, amount TEXT);\nINSERT INTO bronze_orders VALUES (1,'EU','10.50'), (2,'EU','7.00'),\n  (1,'EU','10.50'), (3,'US','4.25'), (NULL,'US','9.99');\nCREATE TABLE silver_orders AS\n  SELECT DISTINCT order_id, region, CAST(amount AS REAL) AS amount\n  FROM bronze_orders\n  WHERE order_id IS NOT NULL;\nSELECT (SELECT SUM(amount) FROM bronze_orders WHERE region = 'EU') AS eu_bronze,\n       (SELECT SUM(amount) FROM silver_orders WHERE region = 'EU') AS eu_silver;"},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"What can you conclude from this folder listing?","options":["It's plain Parquet; the JSON files are raw bronze copies","It's a CSV table; the JSON files describe the column headers","It's a Delta table: Parquet files plus a transaction log","It's an unmanaged folder that can't support MERGE or DELETE"],"correct":2,"explanation":"Delta Lake is Parquet data files plus the _delta_log transaction log, which is what adds ACID transactions, MERGE/UPDATE/DELETE and time travel.","code":"/lake/silver/orders/\n  _delta_log/\n    00000000000000000000.json\n    00000000000000000001.json\n    ...\n    00000000000000000017.json\n  part-00000-8f1c.snappy.parquet\n  part-00001-2b9e.snappy.parquet\n  ..."},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"Which version does this query read?","options":["Version 12, committed during 6 December","Version 13, the latest version of the table","Version 11, the last commit before midnight","Version 10, the first commit on 5 December"],"correct":2,"explanation":"Time travel returns the table as it was at that moment. At midnight on the 6th the newest commit was version 11 (23:00 on the 5th); version 12 came two hours later.","code":"-- DESCRIBE HISTORY gold.daily_revenue  (newest first)\n-- version | commit time\n-- 13      | 2026-12-07 02:00\n-- 12      | 2026-12-06 02:00\n-- 11      | 2026-12-05 23:00\n-- 10      | 2026-12-05 02:00\n\nSELECT * FROM gold.daily_revenue TIMESTAMP AS OF '2026-12-06';\n-- '2026-12-06' means midnight at the start of that day"},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"A nightly append to silver fails with this error. What does it mean, and what's the right next step?","options":["The source renamed a column; map it to amount, then write","Delta is corrupted; delete _delta_log and write again","The bronze files are damaged; overwrite bronze with silver","Switch to plain Parquet so the write can always succeed"],"correct":0,"explanation":"This is schema enforcement doing its job: the renamed column is blocked instead of turning amount into NULLs. Map total_amount to amount in the bronze → silver step.","code":"df = spark.read.json(\"/lake/bronze/sales/orders/ingest_date=2026-12-07/\")\ndf.write.format(\"delta\").mode(\"append\").save(\"/lake/silver/orders\")\n\nAnalysisException: A schema mismatch detected when writing to the Delta table.\nTable schema:\n  order_id: long, amount: decimal(12,2), region: string\nData schema:\n  order_id: long, total_amount: decimal(12,2), region: string\n\n# the source system released a new API version yesterday"},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"How many partition folders does this write create?","options":["3 folders, one per region","21 folders, one per date and region","85,000 folders, one per customer","7 folders, one per order_date"],"correct":3,"explanation":"partitionBy creates one folder per distinct value of the partition column — 7 dates. Region and customer_id stay as ordinary columns inside the files.","code":"df = spark.read.format(\"delta\").load(\"/lake/staging/orders\")\n# df: 1,000,000 orders\n#   order_date: every day from 2026-12-01 to 2026-12-07\n#   region:     'EU', 'US', 'APAC' (all three appear on every day)\n#   customer_id: 85,000 distinct values\n(df.write\n   .format(\"delta\")\n   .partitionBy(\"order_date\")\n   .save(\"/lake/silver/orders\"))"},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"Which path does this write produce for EU orders on 7 December?","options":["/lake/silver/orders/order_date=2026-12-07/region=EU/","/lake/silver/orders/region=EU/order_date=2026-12-07/","/lake/silver/orders/EU/2026-12-07/","/lake/silver/orders/region=EU_order_date=2026-12-07/"],"correct":1,"explanation":"Partition folders are nested in the order the columns are listed, using column=value names (like ingest_date=2026-12-07 in the lesson's bronze layout).","code":"df = spark.read.format(\"delta\").load(\"/lake/staging/orders\")\n# df has columns order_id, amount, region, order_date\n(df.write\n   .format(\"delta\")\n   .partitionBy(\"region\", \"order_date\")\n   .save(\"/lake/silver/orders\"))\n\n# sample rows\n#   (1001, 18.40, 'EU', '2026-12-07')\n#   (1002,  7.00, 'US', '2026-12-07')"},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"A bug in the silver job corrupted silver from 3 to 7 December; it's now fixed. What's the right recovery?","options":["Patch the bronze files for those days, then rerun silver","Rerun the fixed job on bronze for 3–7 December","Ask the source system to resend five days of orders","Repair silver by hand with UPDATE statements per row"],"correct":1,"explanation":"Bronze holds the data exactly as received and is immutable, so silver can simply be rebuilt from those ingest dates with the corrected logic — the reason bronze exists.","code":"/lake/bronze/sales/orders/ingest_date=2026-12-02/part-0001.json\n/lake/bronze/sales/orders/ingest_date=2026-12-03/part-0001.json\n/lake/bronze/sales/orders/ingest_date=2026-12-04/part-0001.json\n/lake/bronze/sales/orders/ingest_date=2026-12-05/part-0001.json\n/lake/bronze/sales/orders/ingest_date=2026-12-06/part-0001.json\n/lake/bronze/sales/orders/ingest_date=2026-12-07/part-0001.json\nBronze: append-only, untouched since ingestion\nSilver: Delta table built by the (now fixed) bronze → silver job"},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"Which change addresses the problems in this incident report?","options":["Point the dashboard at bronze JSON instead of CSV","Add a CSV header row so new columns can't shift","Partition the CSV files by store to speed up refresh","Feed it from a gold Delta table built from silver"],"correct":3,"explanation":"Analysts shouldn't query raw CSV: it's untyped, slow and fragile. Clean and type the data in silver, then build a business-ready gold table in a columnar, schema-enforced format.","code":"Incident: \"Daily Sales\" dashboard broken again\nData source:   /lake/bronze/pos/*.csv   (2,100 files, 380 GB)\nRefresh time:  47 minutes\nCause:         a vendor added a column; CSV columns shifted and 3 visuals broke\nOther notes:   amounts arrive as text; duplicated receipts appear after resends\nConsumers:     finance, store managers, executives\nStorage:       raw files are also the only copy of the POS history\nRequest:       \"make it fast and stop it breaking\""},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"Which statement about this OPTIMIZE result is true?","options":["It compacted files to about 250 MB each, keeping all rows","It deleted duplicate rows, which is why there are fewer files","It partitioned the table by customer_id into 52 folders","It made each file about 700 KB, the recommended size"],"correct":0,"explanation":"OPTIMIZE rewrites many small files into fewer large ones (13 GB / 52 ≈ 250 MB, in the \"hundreds of MB\" range) and Z-ORDER co-locates customer_id values. The data itself doesn't change.","code":"OPTIMIZE silver.orders ZORDER BY (customer_id);\n\n-- metrics returned:\n--   numFilesRemoved:   18,400\n--   numFilesAdded:         52\n--   totalSize before:  13.0 GB\n--   totalSize after:   13.0 GB\n--   rows before/after: 96,200,000 / 96,200,000"},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"silver.orders had 10,000 rows at version 12. What does the query return?","options":["10,040","10,240","10,540","10,500"],"correct":2,"explanation":"Version 13 adds 40 inserts (updates don't change the count) and version 14 appends 500: 10,000 + 40 + 500 = 10,540. The delete only happens in version 15.","code":"-- DESCRIBE HISTORY silver.orders  (newest first)\n-- version | operation | metrics\n-- 15      | DELETE    | 300 rows deleted\n-- 14      | WRITE     | 500 rows appended\n-- 13      | MERGE     | 120 rows updated, 40 inserted\n-- 12      | WRITE     | 1,000 rows appended\n\nSELECT COUNT(*) FROM silver.orders VERSION AS OF 14;"},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"The silver job appends each nightly batch of changed orders. How many rows does this report count for order 7, and what fixes it?","options":["1 row; nothing needs fixing","3 rows; switch to mode(\"overwrite\") on silver","3 rows; MERGE the batch on order_id instead","1 row; dropDuplicates in gold is already enough"],"correct":2,"explanation":"Appending every change keeps three versions of order 7, so gold counts it three times. MERGE on order_id updates the existing row and inserts only new orders.","code":"-- night 1 batch: order 7, status NEW\n-- night 2 batch: order 7, status SHIPPED\n-- night 3 batch: order 7, status DELIVERED\n-- silver.orders is a Delta table keyed by order_id\nbatch.write.format(\"delta\").mode(\"append\").save(\"/lake/silver/orders\")\n\nSELECT COUNT(*) FROM silver.orders WHERE order_id = 7;\n-- downstream: gold.order_counts = COUNT(*) GROUP BY status"},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"What does this lake most clearly lack?","options":["Zones of increasing quality plus a transactional table format","More storage capacity so old versions can be kept","A switch from Parquet to CSV for every dataset","Partitioning of every file by customer_id"],"correct":0,"explanation":"Without zones, schema enforcement or transactions, a lake turns into a \"data swamp\". Medallion zones plus a table format like Delta (ACID, enforcement) restore order.","code":"/lake/data/sales_final.csv\n/lake/data/sales_final_v2.csv\n/lake/data/sales_final_v2_FIXED.csv\n/lake/data/customers_export_2025.json\n/lake/data/customers_export_2025 (1).json\n/lake/data/tmp_ml_features.parquet\nNotes: no table format, no zones; two jobs sometimes write the same file at once\nAnalysts disagree on which sales file is \"the real one\""},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"What does this storage lifecycle rule break?","options":["Nothing; bronze is a temporary landing area","It stops gold tables from being time travelled","It will compact bronze files to the optimal size","Raw history older than 30 days can't be reprocessed"],"correct":3,"explanation":"Bronze keeps data exactly as received so it can always be reprocessed. Deleting it after 30 days means silver and gold can never be rebuilt from older raw data.","code":"{\n  \"rules\": [{\n    \"name\": \"cleanup-old-files\",\n    \"filters\": { \"prefixMatch\": [\"lake/bronze/\", \"lake/tmp/\"] },\n    \"actions\": {\n      \"baseBlob\": { \"delete\": { \"daysAfterModificationGreaterThan\": 30 } }\n    }\n  }]\n}"},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"Two jobs write to the same plain Parquet folder at once, and a dashboard reads it mid-write. Which log line describes the risk Delta would prevent?","options":["Job B's files are slower to read than Job A's files","The dashboard read a mix of partial writes from both jobs","Job A's failure deleted all 35 of Job B's files","The folder now has too few files for good query speed"],"correct":1,"explanation":"Without transactions, readers see half-written results and failed jobs leave partial files behind. A table format's ACID commits make each write all-or-nothing.","code":"02:00:01 job_a  writing 40 files to /lake/silver/orders/\n02:00:03 job_b  writing 35 files to /lake/silver/orders/\n02:00:04 dash   read /lake/silver/orders/ -> 52 files found\n02:00:09 job_a  failed after 22 files (out of memory)\n02:00:12 job_b  completed 35 files\n02:00:13 dash   showing revenue from 52 files\nNotes: plain Parquet, so files become visible as soon as they are written\nRetry: job_a runs again at 02:30 and writes its 40 files again"},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"Which statement about warehouses, lakes and lakehouses is false?","options":["A warehouse offers strong SQL performance and ACID guarantees","A data lake on its own enforces schemas and supports transactions","A lakehouse adds a table format such as Delta or Iceberg to a lake","A lake stores any data cheaply in object storage like ADLS or S3"],"correct":1,"explanation":"A plain data lake lacks transactions and schema enforcement, which is why it can become a swamp. The table format is what adds those."},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"A team must store raw clickstream JSON, product images and curated sales tables, keep costs low, and still run reliable SQL with updates on the curated data. Which platform fits best?","options":["A data warehouse only, loading images into table columns","A plain data lake of CSV files with no table format","Separate CSV exports for each team on a shared drive","A lakehouse: lake storage plus a table format like Delta"],"correct":3,"explanation":"A lakehouse keeps the lake's cheap storage for any data type while the table format adds ACID transactions, schema enforcement and warehouse-like SQL."},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"A table has 60 columns and most queries read 3 of them. Why is Parquet much cheaper to query than CSV here?","options":["Parquet is columnar, so only the 3 needed columns are read","Parquet stores each row as compressed JSON objects","Parquet files are smaller because they drop NULL columns","Parquet keeps a transaction log that caches query results"],"correct":0,"explanation":"CSV is row-based text, so every query reads whole rows. Columnar, compressed Parquet reads only the needed columns (and skips row groups via statistics)."},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"A customer exercises the right to erasure, and their rows sit in a lake table. Why is this far easier when the table is Delta rather than plain Parquet?","options":["Delta files are encrypted, so deleted rows can't be read anyway","Plain Parquet doesn't allow files to be deleted at all","Delta supports DELETE, rewriting the affected files atomically","Delta keeps customer data in bronze only, out of reach"],"correct":2,"explanation":"Delta adds UPDATE/DELETE/MERGE with ACID transactions on top of Parquet. With plain Parquet you'd hand-rewrite files and risk half-finished changes."},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"Which column is the best partitioning choice for a 5-year orders table queried mostly by date range?","options":["customer_id (2.3 million distinct values)","order_id (one value per order)","order_date (about 1,800 distinct values)","amount (a continuous decimal value)"],"correct":2,"explanation":"Partition by a low-to-medium cardinality column used in filters — usually a date. High-cardinality columns create millions of tiny folders."},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"Where should deduplication, type casting and conforming of raw orders happen in a medallion design?","options":["In silver, producing cleaned and typed tables","In bronze, rewriting the raw files in place","In gold, separately inside each report table","In the BI tool, using a query per dashboard"],"correct":0,"explanation":"Bronze stays exactly as received; silver is where data is cleaned, deduplicated, typed and conformed once, so every gold table can reuse it."},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"Why does a table with hundreds of thousands of tiny files query slowly even when the total data is small?","options":["Each tiny file is stored in a separate partition folder","Query engines refuse to read files under 1 MB","Small files can't use Parquet compression at all","Each file adds open and metadata overhead to every query"],"correct":3,"explanation":"The per-file overhead dominates when files are tiny. Compacting (e.g. OPTIMIZE) into files of hundreds of megabytes fixes it."},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"Which statement about Delta Lake time travel is true?","options":["It needs a separate full backup of the table each day","It reads an earlier version recorded in the transaction log","It only works on bronze tables written in append mode","It restores plain CSV files to their previous contents"],"correct":1,"explanation":"The _delta_log records every version, so VERSION AS OF or TIMESTAMP AS OF can read the table as it was at an earlier point."},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"The finance team wants a daily revenue-by-region table for its dashboard, while data scientists want cleaned order-level records. Which zones should serve each?","options":["Both from bronze, so neither team waits for cleaning","Finance from gold, data scientists from silver","Finance from silver, data scientists from gold","Both from gold, with one aggregate for each team"],"correct":1,"explanation":"Silver holds cleaned, deduplicated records at the detailed level; gold holds business-level aggregates built for specific reports and teams."},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"A team plans to let analysts query raw bronze JSON directly \"to save time\", skipping silver. Which consequence is most likely?","options":["Bronze files are rewritten by the analysts' queries","Schema enforcement starts rejecting the analysts' queries","Gold tables become faster because they hold less data","Each report re-implements cleaning, and results diverge"],"correct":3,"explanation":"Raw data is untyped and full of duplicates, so every team cleans it differently and numbers stop agreeing. Clean once in silver and serve gold."},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"An upstream team intentionally adds a new discount column to the orders feed. How should a Delta silver table handle it?","options":["Evolve the schema deliberately to add the new column","Ignore it, because Delta can never change a table's schema","Turn off the transaction log so new columns are accepted","Store the new column in a separate CSV next to the table"],"correct":0,"explanation":"Delta supports schema enforcement (blocking accidental mismatches) and schema evolution (accepting deliberate, approved changes like a new column)."},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"After nightly OPTIMIZE runs, a platform lead proposes compacting each table into one single file \"for maximum speed\". What's the best response?","options":["Agree; one file per table is the recommended target","Agree, but only for tables partitioned by customer_id","Disagree; aim for files of hundreds of megabytes each","Disagree; tiny files of a few kilobytes are faster"],"correct":2,"explanation":"The lesson's target is files in the hundreds of megabytes: big enough to avoid small-file overhead, while still letting the engine skip data and read in parallel."},
    {"topic":"lakehouse-and-warehouse-patterns","subject":"data-engineer","section":"Lakehouse & Warehouse Patterns","question":"A Delta silver table is overwritten in full every night from bronze, which now takes four hours as history grows. Only a few thousand orders change each day. What's the better pattern?","options":["Switch silver to CSV so each nightly write is faster","Append each night's changes to silver without matching","MERGE each night's changed orders into silver by order_id","Delete bronze history older than a week to shrink the load"],"correct":2,"explanation":"MERGE upserts only the changed rows (update matches, insert new ones), avoiding a full rewrite and the duplicates a blind append would create; bronze history must stay."},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"The ERP team will change the data type of erp.orders.discount. Using this column-level lineage, which reports must be checked?","options":["Revenue Dashboard only","Revenue Dashboard and Customer Report","Customer Report only","None, since discount is only in silver"],"correct":0,"explanation":"discount feeds gold.fact_sales.net_amount, which feeds only the Revenue Dashboard. The Customer Report depends on segment, not on the orders columns.","code":"erp.orders.amount ────► silver.orders.amount ───┐\n                                                ├─► gold.fact_sales.net_amount ─► Revenue Dashboard\nerp.orders.discount ──► silver.orders.discount ─┘\nerp.orders.channel ───► silver.orders.channel        (not used downstream)\n\ncrm.customers.segment ─► silver.customers.segment ─► gold.dim_customer.segment ─┬─► Customer Report\n                                                                                └─► Revenue Dashboard\ncrm.customers.email ───► silver.customers.email      (not used downstream)"},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"The Revenue Dashboard shows zero EU revenue since Tuesday. Using the lineage and run log, where does the root cause lie?","options":["In the ERP source, which stopped sending EU orders","In the Power BI measure, which filters EU out","In fact_sales, which loaded only 30,820 rows","In clean_orders, whose new lowercase filter drops 'EU'"],"correct":3,"explanation":"Walking upstream, EU rows still arrive in bronze (17,300) but vanish in clean_orders right after Monday's filter change (48,120 − 30,820 = 17,300). fact_sales just inherits the gap.","code":"Lineage (captured automatically)\n  erp.orders → [ADF copy_orders] → bronze.orders → [Spark clean_orders] → silver.orders\n  silver.orders → [dbt fact_sales] → gold.fact_sales → Power BI: Revenue Dashboard\nRun log, Tuesday 2026-12-08:\n  copy_orders    02:00  Succeeded  rows=48,120 (EU 17,300)\n  clean_orders   02:20  Succeeded  rows_in=48,120 rows_out=30,820\n                        change deployed Monday: filter region IN ('eu','us','apac')\n  fact_sales     03:00  Succeeded  rows=30,820 (EU 0)\n  Power BI       04:00  Refresh succeeded"},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"Table-level lineage says gold.fact_sales depends on silver.customers. Can the CRM team drop crm.customers.phone without affecting gold.fact_sales?","options":["No; table-level lineage shows fact_sales depends on it","Yes; only silver.customers.phone uses that column","No; every gold table must be rebuilt when silver changes","Yes; but only because gold.dim_customer has no phone"],"correct":1,"explanation":"Table-level lineage is too coarse here; column-level lineage shows phone only reaches silver.customers.phone, which nothing downstream reads.","code":"Table-level lineage\n  crm.customers ─► silver.customers ─► gold.fact_sales\n                                   └─► gold.dim_customer\n\nColumn-level lineage for crm.customers.phone\n  crm.customers.phone ─► silver.customers.phone\n  (no downstream consumers of silver.customers.phone)\n\ngold.fact_sales uses from silver.customers: customer_id, segment"},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"Which fields of this catalog entry are operational metadata?","options":["schema, location, queries_last_30d","last_refreshed, quality_score, queries_last_30d","description, glossary_terms, owner, location","location, last_refreshed, owner"],"correct":1,"explanation":"Operational metadata describes freshness, quality and usage. Schema and location are technical; description, glossary terms and owner are business metadata.","code":"asset:            gold.fact_sales\nschema:           order_id BIGINT, date_key INT, sales_amount DECIMAL(12,2)\nlocation:         abfss://lake@corp.dfs.core.windows.net/gold/fact_sales\ndescription:      \"One row per order line; revenue net of discounts\"\nglossary_terms:   [\"Net Revenue\"]\nowner:            Head of Finance\nlast_refreshed:   2026-12-07 03:10\nquality_score:    97%\nqueries_last_30d: 1,240"},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"An analyst queries dbo.Customers without UNMASK permission. What is shown for Jane's email?","options":["jXXX@XXXX.contoso.com","jane.doe@XXXX.com","XXXX@contoso.com","jXXX@XXXX.com"],"correct":3,"explanation":"The email() mask keeps only the first letter and shows the rest as XXX@XXXX.com, as in the lesson's aXXX@XXXX.com. The stored value isn't changed.","code":"ALTER TABLE dbo.Customers\nALTER COLUMN Email ADD MASKED WITH (FUNCTION = 'email()');\n\n-- dbo.Customers\n-- Name | Email\n-- Jane | jane.doe@contoso.com\n-- Raj  | raj@fabrikam.io\n\nSELECT Name, Email FROM dbo.Customers;   -- run by the analyst"},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"Analysts have SELECT on the masked warehouse table. What does this notebook show, and why?","options":["Real email addresses; the mask only applies in the warehouse","An access error, because masking blocks reading the files","Masked values, because the warehouse mask follows the data","Empty values, because masked columns aren't written to Parquet"],"correct":0,"explanation":"Dynamic masking works at query time in the warehouse; the lake files underneath still hold clear values. Masking the warehouse but leaving the lake readable is a classic gap.","code":"Warehouse:  dbo.Customers.Email   MASKED WITH email()\n            analysts: SELECT, no UNMASK\nLake:       /lake/silver/customers/*.parquet  (source of dbo.Customers)\n            ACL: analysts = Read\n\n# notebook run by an analyst\ndf = spark.read.parquet(\"/lake/silver/customers\")\ndf.select(\"email\").show(2)"},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"Which statement about erasure request #771 is true?","options":["It's complete, because gold is the zone people read","It's complete once the dev copy is next refreshed","It's incomplete: copies remain in other zones and backups","It's incomplete only because bronze still holds the data"],"correct":2,"explanation":"Deleting from one table while copies remain in bronze, silver, dev and backups doesn't satisfy the request. Classification and lineage are how you find every copy.","code":"Erasure request #771 — customer C42 (GDPR)\n  DELETE FROM gold.dim_customer WHERE customer_id = 'C42';   -- done, ticket closed\n\nCatalog search for C42's PII:\n  bronze.crm_customers_raw   JSON files, append-only\n  silver.customers           Delta table\n  gold.dim_customer          Delta table\n  dev.customers_copy         refreshed from production monthly\n  Backups                    nightly, 35-day retention"},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"The retention job ran on 2026-12-12. Which dataset is out of policy?","options":["web_logs, because 90 days is too short","invoices, because 7 years of data is kept","support_tickets, which holds rows over 5 years old","None; every dataset has a retention policy"],"correct":2,"explanation":"A policy only helps if it's enforced: support_tickets should keep 2 years but still holds rows from 2021. The other two jobs deleted data exactly at their limits.","code":"retention_policies:\n  web_logs:        { classification: internal,     keep: 90 days }\n  invoices:        { classification: confidential, keep: 7 years }\n  support_tickets: { classification: confidential, keep: 2 years }\n\nRetention job output, 2026-12-12\n  web_logs         deleted rows older than 2026-09-13\n  invoices         deleted rows older than 2019-12-12\n  support_tickets  skipped (job disabled since 2023-01-09)\n  oldest row in support_tickets: 2021-04-02"},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"Who accessed the PII dataset without an approved request?","options":["li","ana and li","raj","raj and li"],"correct":0,"explanation":"Only li touched the PII dataset without a matching approval (ana is approved but never read it). Audit logs of who accessed what make such checks possible.","code":"CREATE TABLE access_log (user_name TEXT, dataset TEXT, action TEXT, ts TEXT);\nINSERT INTO access_log VALUES\n  ('ana','gold.fact_sales','SELECT','2026-12-01'),\n  ('raj','silver.customers_pii','SELECT','2026-12-02'),\n  ('raj','silver.customers_pii','SELECT','2026-12-05'),\n  ('li', 'silver.customers_pii','EXPORT','2026-12-06');\nCREATE TABLE approvals (user_name TEXT, dataset TEXT);\nINSERT INTO approvals VALUES ('raj','silver.customers_pii'), ('ana','silver.customers_pii');\nSELECT DISTINCT l.user_name\nFROM access_log l\nLEFT JOIN approvals a ON a.user_name = l.user_name AND a.dataset = l.dataset\nWHERE l.dataset LIKE '%pii%' AND a.user_name IS NULL;"},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"Which entry most clearly violates the classification standard?","options":["customers.customer_id as internal","orders.amount as confidential","products.list_price as public","customers.email as public"],"correct":3,"explanation":"An email address is personal data (PII), so labelling it public lets it flow anywhere. The other labels are consistent with the standard.","code":"Levels, least to most sensitive: public, internal, confidential, restricted\n  (personal data is confidential or restricted)\n\ncolumn                       | classification\n-----------------------------+---------------\ncustomers.customer_id        | internal\ncustomers.email              | public\ncustomers.date_of_birth      | restricted\nproducts.list_price          | public\norders.amount                | confidential"},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"What is the main problem with this weekly job, and the best fix?","options":["It runs too rarely; refresh dev from production every night","It copies production PII to dev; mask or tokenise it first","TRUNCATE loses history; append to dev.customers instead","Contractors need UNMASK as well to test properly"],"correct":1,"explanation":"Copying production PII into development spreads personal data to wide audiences. Mask or tokenise sensitive columns (or use synthetic data) before it leaves production.","code":"-- refresh_dev.sql — runs every Monday\nTRUNCATE TABLE dev.customers;\nINSERT INTO dev.customers\nSELECT customer_id, full_name, email, phone, date_of_birth, segment\nFROM prod.customers;\n\nGRANT SELECT ON dev.customers TO contractors_team;\nGRANT SELECT ON dev.customers TO all_developers;"},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"The view below implements row-level security. What does the final query return for raj?","options":["70","100","150","250"],"correct":1,"explanation":"raj is mapped to US and APAC, so the view returns only those rows: 70 + 30 = 100. Row-level security filters rows per user.","code":"CREATE TABLE sales (region TEXT, amount INT);\nINSERT INTO sales VALUES ('EU',100), ('EU',50), ('US',70), ('APAC',30);\nCREATE TABLE user_region (user_name TEXT, region TEXT);\nINSERT INTO user_region VALUES ('ana','EU'), ('raj','US'), ('raj','APAC');\nCREATE TABLE session_user (name TEXT);\nINSERT INTO session_user VALUES ('raj');\nCREATE VIEW sales_secure AS\nSELECT s.* FROM sales s\nJOIN user_region u ON u.region = s.region\nWHERE u.user_name = (SELECT name FROM session_user);\nSELECT SUM(amount) AS visible_total FROM sales_secure;"},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"An analyst searches the catalog for \"net revenue\". Which statement is true?","options":["Result 2 is safer to use because it is in a sandbox","Both are equivalent; the catalog only lists schemas","Result 2 is newer because its name ends in v3","Result 1 has an owner, definition and fresh data"],"correct":3,"explanation":"Business metadata (owner, glossary definition) and operational metadata (freshness, quality) show result 1 is the trusted asset; result 2 has no owner and is months stale.","code":"Search: \"net revenue\"\n\n1) gold.finance_net_revenue\n   owner: Head of Finance      steward: R. Iyer\n   glossary: Net Revenue (certified definition)\n   refreshed: 2026-12-12 03:05     quality score: 99%\n2) sandbox.jb_net_rev_v3\n   owner: —                    steward: —\n   glossary: —\n   refreshed: 2026-08-19           quality score: —"},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"A Spark job emits this OpenLineage event. What does the lineage tool add to its graph?","options":["silver.orders and silver.customers → gold.fact_sales","silver.orders → silver.customers → gold.fact_sales","gold.fact_sales → silver.orders and silver.customers","build_fact_sales → silver.orders only"],"correct":0,"explanation":"OpenLineage events list a job's inputs and outputs, so the tool records both silver tables feeding gold.fact_sales through build_fact_sales. Data flows from inputs to outputs.","code":"{\n  \"eventType\": \"COMPLETE\",\n  \"job\":     { \"namespace\": \"spark\", \"name\": \"build_fact_sales\" },\n  \"inputs\":  [ { \"namespace\": \"lake\", \"name\": \"silver.orders\" },\n               { \"namespace\": \"lake\", \"name\": \"silver.customers\" } ],\n  \"outputs\": [ { \"namespace\": \"lake\", \"name\": \"gold.fact_sales\" } ],\n  \"run\":     { \"runId\": \"7f3c-…\" }\n}"},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"Who should handle each of these tickets about gold.dim_customer?","options":["Steward 101; owner 102 and 103","Platform team 101; steward 102; owner 103","Owner 101; steward 102 and 103","Owner 101, 102 and 103; steward none"],"correct":2,"explanation":"Owners are accountable and approve access. Stewards manage quality, definitions and metadata day to day.","code":"Ticket 101: \"Grant the marketing team read access to gold.dim_customer\"\nTicket 102: \"The glossary definition of Active Customer is out of date\"\nTicket 103: \"4% of customer emails failed validation this week\"\n\nRoles for gold.dim_customer\n  Data owner:    Head of Sales (accountable, business leader)\n  Data steward:  M. Okafor (quality, definitions, metadata)\n  Custodian:     platform team (runs the storage and pipelines)"},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"Why is this documentation producing wrong answers, and what fixes it?","options":["The table is broken; restore the wiki's column names","Analysts should read the Parquet files to learn the schema","It was a one-off write-up; scan metadata automatically","Add an editor to update the wiki once a year"],"correct":2,"explanation":"Catalogs go stale unless metadata is captured automatically. Tools like Purview, Unity Catalog or DataHub scan sources to keep schemas current.","code":"Wiki page \"Sales tables\" — last edited 2024-03-11\n  gold.fact_sales columns: order_id, cust_id, amount, region\n\nActual schema scanned today:\n  gold.fact_sales columns: order_id, customer_key, sales_amount, date_key\n\nAnalyst ticket: \"Query from the wiki fails: column cust_id not found\"\nWiki owner: left the company in 2024; nobody updates the page"},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"Net Revenue looks too high since 1 December. Using this column lineage, what's the root cause?","options":["erp.orders.discount changed meaning to a percentage","erp.orders.amount changed and now includes the discount","gold.fact_sales is joined to the wrong customer rows","The Power BI measure should use AVG instead of SUM"],"correct":0,"explanation":"Tracing the field upstream shows the discount is now 10% (20.00) but is still subtracted as money (10.00), overstating net_amount. Column-level lineage pinpoints the source column.","code":"Column lineage for Power BI measure \"Net Revenue\"\n  NetRevenue                  = SUM(gold.fact_sales.net_amount)\n  gold.fact_sales.net_amount  = silver.orders.amount - silver.orders.discount\n  silver.orders.discount     <- erp.orders.discount\n  silver.orders.amount       <- erp.orders.amount\n\nOrder 9001, after the ERP upgrade on 2026-12-01\n  erp.orders:      amount = 200.00   discount = 10   (now a percentage, was money)\n  gold.fact_sales: net_amount = 190.00               (expected 180.00)"},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"How many assets does this catalog query list for the erasure process?","options":["5","3","6","4"],"correct":3,"explanation":"Five PII columns live in four distinct assets (silver.customers has two). Automated classification is what makes this search possible.","code":"CREATE TABLE catalog_columns (asset TEXT, column_name TEXT, classification TEXT);\nINSERT INTO catalog_columns VALUES\n  ('bronze.crm_raw',     'email',        'PII'),\n  ('silver.customers',   'email',        'PII'),\n  ('silver.customers',   'phone',        'PII'),\n  ('silver.customers',   'segment',      'internal'),\n  ('gold.dim_customer',  'email_masked', 'PII'),\n  ('gold.fact_sales',    'customer_key', 'internal'),\n  ('dev.customers_copy', 'email',        'PII');\nSELECT COUNT(DISTINCT asset) AS assets_with_pii\nFROM catalog_columns\nWHERE classification = 'PII';"},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"A new dataset request is checked against the data standard. How many of the four standards does it break?","options":["2","3","4","1"],"correct":1,"explanation":"The name ignores the naming rule, classification is blank and no quality checks are declared; only retention (3 years) is set. Standards cover naming, classification, retention and quality.","code":"Data standard v1.2\n  Naming:         <zone>.<domain>_<entity>, snake_case\n  Classification: public | internal | confidential | restricted\n  Retention:      every dataset declares keep_for\n  Quality:        every gold table declares freshness and completeness checks\n\nNew dataset request\n  name: Gold.CustomerChurnFINAL     classification: (blank)\n  keep_for: 3 years                 checks: none"},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"What's wrong with how this access request was handled?","options":["Nothing; stewards approve access to restricted data","The data owner, not the steward, should approve access","The platform team should have approved it instead","Restricted data can never be shared with any team"],"correct":1,"explanation":"The data owner is accountable for the dataset and approves access; the steward manages quality, definitions and metadata.","code":"Request #5521: read access to silver.customers_pii for the marketing team\n  Classification:  restricted\n  Data owner:      Chief Customer Officer\n  Data steward:    M. Okafor\n\nHistory\n  09:02  submitted by marketing lead\n  09:40  approved by M. Okafor (steward)\n  09:41  access granted by platform team"},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"silver.orders will be rebuilt with a new schema. How many non-table consumers (reports, decks, models) are affected?","options":["2","5","4","3"],"correct":3,"explanation":"silver.orders reaches the Revenue Dashboard and Margin Report via gold.fact_sales and the Exec KPI Deck via gold.daily_revenue. The Churn Model depends only on customers.","code":"silver.orders      -> gold.fact_sales\nsilver.orders      -> gold.daily_revenue\nsilver.customers   -> gold.dim_customer\ngold.fact_sales    -> Revenue Dashboard\ngold.fact_sales    -> Margin Report\ngold.dim_customer  -> Revenue Dashboard\ngold.daily_revenue -> Exec KPI Deck\ngold.dim_customer  -> Churn Model"},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"Impact analysis for erp.orders shows no downstream reports, yet the Finance Pack broke after a change to erp.orders. Why?","options":["The ad-hoc script emits no lineage, so the path is missing","The Revenue Dashboard secretly feeds the Finance Pack","Lineage tools can't track Excel files at any level","Column-level lineage is only needed for gold tables"],"correct":0,"explanation":"Lineage is only captured from instrumented tools (or emitted via standards like OpenLineage). An unmanaged script leaves a hole, so impact analysis misses its consumers.","code":"Lineage captured automatically (Data Factory, Spark, dbt, Power BI):\n  erp.orders ─► bronze.orders ─► silver.orders ─► gold.fact_sales ─► Revenue Dashboard\n\nFinance Pack (Excel) reads gold.finance_extract\ngold.finance_extract — built nightly by jb_extract.py on a laptop via cron\n  lineage: (none recorded)\n\njb_extract.py reads: silver.orders"},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"Given these grants, who sees jane.doe@contoso.com in clear text?","options":["analyst, support and auditor","analyst and auditor","support only","nobody, because the column is masked"],"correct":2,"explanation":"Only users with UNMASK see the real value; everyone else with SELECT sees the masked form (jXXX@XXXX.com).","code":"ALTER TABLE dbo.Customers\nALTER COLUMN Email ADD MASKED WITH (FUNCTION = 'email()');\n\nGRANT SELECT ON dbo.Customers TO analyst;\nGRANT SELECT ON dbo.Customers TO support;\nGRANT SELECT ON dbo.Customers TO auditor;\nGRANT UNMASK TO support;\n-- no other permissions exist for these users"},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"Which control is missing from this PII checklist, given the incident below?","options":["Row-level security by region","Encryption of the data at rest","Audit logs of who accessed what","Automated PII classification"],"correct":2,"explanation":"Only audit logs answer \"who accessed or exported what, and when\". The other controls are already in place and don't record access.","code":"Controls for silver.customers (contains PII)\n  [x] Automated PII classification in the catalog\n  [x] Email masked for non-privileged users\n  [x] Row-level security by region\n  [x] Encryption at rest and in transit\n  [ ] Audit logging of reads and exports\nIncident: a customer list was exported last month; nobody can tell\nwho ran the export or when."},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"Lineage below was captured automatically. A report field shows a wrong number. Which use of lineage is this, and where do you look first?","options":["Root-cause analysis; the silver last_order_date step","Impact analysis; check which reports use is_active","An audit; list who viewed the Customer Report","Impact analysis; the Power BI refresh schedule"],"correct":0,"explanation":"Tracing a wrong number upstream is root-cause analysis. The first point where data looks wrong is silver.customers.last_order_date, so the silver step is the place to investigate.","code":"Power BI \"Customer Report\".ActiveCustomers\n  <- gold.dim_customer.is_active\n  <- silver.customers.last_order_date   (rule: order within 90 days)\n  <- erp.orders.order_date\n\nReport value: 0 active customers (yesterday: 18,240)\nsilver.customers.last_order_date: NULL for every row since last night's run\nerp.orders.order_date: populated as usual for yesterday's orders"},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"The company buys a catalog tool, documents every table once, and then disbands the project team. Which outcome is most likely a year later?","options":["The catalog stays accurate because schemas rarely change","Data owners automatically take over the documentation","Lineage improves because the tool documents itself","Metadata goes stale and people stop trusting the catalog"],"correct":3,"explanation":"Treating governance as a one-off documentation project is a classic trap; catalogs go stale unless metadata is captured continuously and roles keep it current."},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"Which statement about data owners and stewards is false?","options":["The owner is usually a business leader who is accountable","The steward is accountable for the dataset and approves access","The steward manages quality, definitions and metadata","The owner approves who may access the dataset"],"correct":1,"explanation":"Accountability and access approval belong to the data owner; the steward handles quality, definitions and metadata day to day."},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"An analyst spends two weeks rebuilding \"Net Revenue\" from raw tables, and the number differs from Finance's. What would have prevented this?","options":["Giving the analyst direct access to the bronze zone","A catalog entry with the official table, definition and owner","Masking the revenue columns for all non-finance users","Partitioning the revenue tables by month in the lake"],"correct":1,"explanation":"A data catalog with business metadata (glossary definition, owner) lets people find and reuse the official, trusted asset instead of rebuilding it."},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"A source team plans to rename crm.customers.email. Why is column-level lineage more useful here than table-level lineage?","options":["Table-level lineage can't show reports at all","It removes the need to notify downstream owners","It's the only lineage that tools capture automatically","It shows exactly which downstream fields use email"],"correct":3,"explanation":"Table-level lineage says which datasets feed which; column-level lineage shows exactly which source columns produce each report field, narrowing the impact."},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"Developers need realistic customer data to test a new app feature. Which approach best follows the lesson's privacy guidance?","options":["Give dev masked or tokenised data instead of real PII","Copy production weekly and restrict dev to senior staff","Copy production but delete it again after each sprint","Copy production and encrypt the dev disks at rest"],"correct":0,"explanation":"Copying production PII into development is a named trap. Masking or tokenising sensitive values keeps the data useful without exposing personal data."},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"Which statement about encryption at rest is true in the context of PII controls?","options":["It stops authorised analysts from seeing email addresses","It replaces the need for masking and row-level security","It protects stored data but not what permitted users query","It records who accessed each table for audits"],"correct":2,"explanation":"Encryption at rest protects the stored files and disks; users who are allowed to query still see the data, so masking, row/column security and audit logs are still needed."},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"A team keeps all customer records \"forever, just in case\". Which privacy principle from the lesson does this break?","options":["The right to have data classified as public","Encrypting data in transit between services","Keeping personal data only as long as necessary","Recording lineage from source to report"],"correct":2,"explanation":"GDPR-style rules require keeping personal data only as long as necessary; retention policies should delete old data."},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"Which of these is business metadata rather than technical or operational metadata?","options":["The glossary term \"Active Customer\"","The table's last refresh time","The column data type DECIMAL(12,2)","The folder path of the table's files"],"correct":0,"explanation":"Business metadata covers descriptions, glossary terms and owners. Types and locations are technical; freshness is operational."},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"Why do catalogs such as Purview or Unity Catalog scan sources automatically instead of relying on manual entry?","options":["Manual entry isn't allowed for technical metadata","Automatic scans make the source tables query faster","Scans replace the need for data owners and stewards","Scans keep schemas current and detect sensitive data"],"correct":3,"explanation":"Automated scanning populates schemas and detects sensitive data, so the catalog stays current — manually maintained metadata goes stale."},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"Which use of lineage is NOT one described in the lesson?","options":["Impact analysis before changing a source column","Speeding up queries by caching upstream tables","Evidence for audits of where data came from","Root-cause analysis when a number looks wrong"],"correct":1,"explanation":"Lineage is used for impact analysis, root-cause analysis and audits. It describes how data flows; it doesn't cache or speed up queries."},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"A customer asks to be forgotten. Why are classification and lineage both needed to handle it properly?","options":["Classification deletes the data; lineage confirms the email","Classification finds PII columns; lineage traces every copy","Lineage masks the data while classification deletes it","Both are needed only for data held in the gold zone"],"correct":1,"explanation":"Classification tags where personal data lives and lineage shows where it flows, so the team can find every copy across zones before deleting."},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"Email is masked with email(), but the team grants UNMASK to every analyst \"to stop the access tickets\". What is the effect?","options":["Masking still protects the emails in all analyst queries","The masked column becomes encrypted at rest instead","Analysts see masked emails but can export the real ones","Every analyst now sees real emails; masking protects nothing"],"correct":3,"explanation":"Users with UNMASK see clear values, so granting it to everyone undoes the control. Limiting who can see sensitive values is the point of masking."},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"A key dataset has no named owner. Which problem is most likely to follow?","options":["Nobody can approve access or answer questions about it","Lineage for the dataset stops being captured","The dataset's PII is automatically made public","The catalog refuses to list the dataset at all"],"correct":0,"explanation":"Without a clear owner, nobody is accountable to approve access or settle questions about meaning and quality — a common governance trap."},
    {"topic":"data-governance-and-lineage","subject":"data-engineer","section":"Data Governance & Lineage","question":"What should the data steward do with this catalog scan result?","options":["Nothing; free-text columns can't hold personal data","Reclassify ticket_id as restricted and leave notes","Reclassify notes as PII and mask or restrict it","Delete the scan result, since labels are set by hand"],"correct":2,"explanation":"Automated scanning found PII hidden in free text. The column's classification should be raised and controls such as masking or column-level security applied before analysts keep reading it.","code":"Catalog scan — silver.support_tickets (2026-12-12)\ncolumn        | type      | detected                     | current label\n--------------+-----------+------------------------------+--------------\nticket_id     | bigint    | —                            | internal\ncustomer_key  | int       | —                            | internal\nnotes         | string    | email address (62% of rows)  | internal\n              |           | phone number (18% of rows)   |\ncreated_at    | timestamp | —                            | internal\nReaders: all_analysts (SELECT on every column)"},
  ] as MasterSeedQuestion[]).map(retireFirst(120)),
};
