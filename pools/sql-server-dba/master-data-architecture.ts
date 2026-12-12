import type { MasterPool } from "../types";

// Generated from existing master pools of the linked topics (plus new questions for sql-server-dba's own topics).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "sql-server-dba",
  "domain": "data-architecture",
  "idPrefix": "dba.m.arch",
  "questions": [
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
    }
  ]
};
