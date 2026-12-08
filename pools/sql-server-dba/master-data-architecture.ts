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
      "options": [
        "A ratio",
        "Summable across all dimensions",
        "A balance",
        "Text"
      ],
      "correct": 1,
      "explanation": "e.g. sales amount.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Account balance is which kind of measure?",
      "options": [
        "Additive",
        "Semi-additive — not summable over time",
        "Non-additive",
        "Text"
      ],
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
      "options": [
        "Events",
        "One row per entity per period",
        "A dimension",
        "A bridge"
      ],
      "correct": 1,
      "explanation": "e.g. month-end balances.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What is an accumulating snapshot?",
      "options": [
        "Hourly events",
        "One row per process updated at milestones",
        "A dimension",
        "A log"
      ],
      "correct": 1,
      "explanation": "Order → ship → deliver.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What is a factless fact table?",
      "options": [
        "Empty table",
        "Keys with no measures, recording events or coverage",
        "A dimension",
        "A view"
      ],
      "correct": 1,
      "explanation": "Count rows.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What is a surrogate key?",
      "options": [
        "Business id",
        "A warehouse-generated meaningless key",
        "A password",
        "A hash of all columns always"
      ],
      "correct": 1,
      "explanation": "Independent of sources.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Why use surrogate keys?",
      "options": [
        "Style",
        "Support SCD2, multiple sources and source key changes",
        "Required",
        "Bigger tables"
      ],
      "correct": 1,
      "explanation": "Plus fast joins.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "SCD Type 1 does what on change?",
      "options": [
        "New row",
        "Overwrites — no history",
        "New column",
        "Ignores"
      ],
      "correct": 1,
      "explanation": "Corrections.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "SCD Type 2 does what on change?",
      "options": [
        "Overwrites",
        "Expires the old row and inserts a new version",
        "Deletes",
        "Adds a column"
      ],
      "correct": 1,
      "explanation": "History kept.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "SCD Type 3 does what?",
      "options": [
        "New row",
        "Keeps a previous-value column",
        "Overwrites",
        "Deletes"
      ],
      "correct": 1,
      "explanation": "Limited history.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Which columns support SCD2?",
      "options": [
        "Only key",
        "effective_from, effective_to, is_current",
        "created_by",
        "row_count"
      ],
      "correct": 1,
      "explanation": "Versioning.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "With SCD2, old sales after a customer moves show which region?",
      "options": [
        "New",
        "The old region",
        "Both",
        "Blank"
      ],
      "correct": 1,
      "explanation": "Point-in-time.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "How do fact loads pick the SCD2 key?",
      "options": [
        "Latest always",
        "The version valid on the fact's date",
        "Random",
        "First"
      ],
      "correct": 1,
      "explanation": "Date-range lookup.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What is a conformed dimension?",
      "options": [
        "Used once",
        "Shared consistently across fact tables",
        "A snowflake",
        "A junk dimension"
      ],
      "correct": 1,
      "explanation": "Drill across.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What is the bus matrix?",
      "options": [
        "Network map",
        "Processes vs conformed dimensions grid",
        "Schedule",
        "Type list"
      ],
      "correct": 1,
      "explanation": "Planning tool.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What is a degenerate dimension?",
      "options": [
        "Broken",
        "An identifier like order number stored on the fact",
        "A date table",
        "A junk table"
      ],
      "correct": 1,
      "explanation": "No separate table.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What is a junk dimension?",
      "options": [
        "Unused data",
        "Combined low-cardinality flags",
        "Deleted rows",
        "Test table"
      ],
      "correct": 1,
      "explanation": "Keeps facts narrow.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What is a role-playing dimension?",
      "options": [
        "Security role",
        "One dimension used in several roles, e.g. order/ship date",
        "Bridge",
        "Junk"
      ],
      "correct": 1,
      "explanation": "Same table, many meanings.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Star vs snowflake trade-off?",
      "options": [
        "None",
        "Snowflake reduces redundancy but adds joins",
        "Star adds joins",
        "Same"
      ],
      "correct": 1,
      "explanation": "Star preferred for BI.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What's an unknown member (-1) for?",
      "options": [
        "Tests",
        "Facts with missing dimension values",
        "Deleted rows",
        "Security"
      ],
      "correct": 1,
      "explanation": "Keeps integrity.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "A fact mixes header and line grains. Problem?",
      "options": [
        "None",
        "Double counting of header values",
        "Too few columns",
        "Types"
      ],
      "correct": 1,
      "explanation": "One grain per fact.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Two is_current rows for one customer. Effect?",
      "options": [
        "Fine",
        "Duplicate joins and inflated facts",
        "Faster",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Data quality bug.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Late-arriving dimension: fact arrives before customer. Approach?",
      "options": [
        "Drop the fact",
        "Insert an inferred member, update later",
        "Fail forever",
        "-1 forever"
      ],
      "correct": 1,
      "explanation": "Inferred rows.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Why not store customer name in the fact?",
      "options": [
        "Allowed",
        "Bloat and harder history handling",
        "Required",
        "Speed"
      ],
      "correct": 1,
      "explanation": "Keep in dimension.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Averaging a unit price column across rows gives a wrong figure. Fix?",
      "options": [
        "Sum it",
        "Compute revenue ÷ quantity",
        "Max it",
        "Round it"
      ],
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
      "options": [
        "Required",
        "Readable, sortable and efficient",
        "Smaller dates",
        "Security"
      ],
      "correct": 1,
      "explanation": "Smart keys.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Multiple salespeople per sale. Model?",
      "options": [
        "Duplicate facts",
        "Bridge table with allocation weights",
        "Ignore",
        "Snowflake"
      ],
      "correct": 1,
      "explanation": "Avoid double counting.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Using SCD1 where analysts need historical regions causes?",
      "options": [
        "Nothing",
        "History rewritten to the new region",
        "Faster",
        "More storage"
      ],
      "correct": 1,
      "explanation": "Use SCD2.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What is an outrigger?",
      "options": [
        "A fact",
        "A dimension referenced by another dimension",
        "A bridge",
        "Junk"
      ],
      "correct": 1,
      "explanation": "Limited snowflaking.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What's a galaxy schema?",
      "options": [
        "One fact",
        "Several facts sharing conformed dimensions",
        "Flat file",
        "Snowflake"
      ],
      "correct": 1,
      "explanation": "Fact constellation.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "What's a natural key?",
      "options": [
        "Generated integer",
        "The source system identifier",
        "Hash",
        "Date"
      ],
      "correct": 1,
      "explanation": "Kept as attribute.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Why keep the natural key in the dimension?",
      "options": [
        "Not needed",
        "To match incoming source records and trace back",
        "Required by SQL",
        "Speed"
      ],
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
      "options": [
        "Storage savings",
        "Easy-to-understand, fast analytical queries",
        "OLTP writes",
        "Encryption"
      ],
      "correct": 1,
      "explanation": "Built for analysis.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Inventory on hand for a quarter should use?",
      "options": [
        "Sum of days",
        "Closing (or average) balance",
        "Max",
        "Count"
      ],
      "correct": 1,
      "explanation": "Semi-additive.",
      "subject": "data-engineer"
    },
    {
      "topic": "dimensional-modeling",
      "section": "Dimensional Modeling",
      "question": "Why avoid dozens of flag columns on a fact?",
      "options": [
        "Fine",
        "Wide, confusing facts — use a junk dimension",
        "Required",
        "Speed"
      ],
      "correct": 1,
      "explanation": "Cleaner design.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What is a data warehouse?",
      "options": [
        "Raw files",
        "Structured, modelled data for SQL analytics",
        "Cache",
        "Backup"
      ],
      "correct": 1,
      "explanation": "Schema-on-write.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What is a data lake?",
      "options": [
        "Relational DB",
        "Low-cost storage of raw data in any format",
        "BI tool",
        "Queue"
      ],
      "correct": 1,
      "explanation": "Schema-on-read.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What does a lakehouse add to a lake?",
      "options": [
        "More CSVs",
        "ACID transactions, schema enforcement and time travel",
        "Nothing",
        "Email"
      ],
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
      "options": [
        "Nothing",
        "Cleaning, deduplication and conforming",
        "Raw landing",
        "Visuals"
      ],
      "correct": 1,
      "explanation": "Trusted data.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What's in Gold?",
      "options": [
        "Raw",
        "Business-ready models and aggregates",
        "Logs",
        "Backups"
      ],
      "correct": 1,
      "explanation": "Consumption.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Why keep raw Bronze data?",
      "options": [
        "Free storage",
        "Reprocess if logic changes or bugs appear",
        "Required",
        "Speed"
      ],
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
      "options": [
        "Readable",
        "Columnar, compressed and typed",
        "Row-based",
        "No schema"
      ],
      "correct": 1,
      "explanation": "Fast scans.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What does Delta add on top of Parquet?",
      "options": [
        "Nothing",
        "A transaction log for ACID, updates, deletes and time travel",
        "CSV",
        "Encryption"
      ],
      "correct": 1,
      "explanation": "Delta Lake.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What is time travel?",
      "options": [
        "Scheduling",
        "Querying earlier table versions",
        "Moving files",
        "Backups"
      ],
      "correct": 1,
      "explanation": "VERSION AS OF.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What does partitioning by date enable?",
      "options": [
        "Encryption",
        "Partition pruning for date-filtered queries",
        "Sorting",
        "Compression only"
      ],
      "correct": 1,
      "explanation": "Read less.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Why not partition by customer_id?",
      "options": [
        "Fine",
        "Too many tiny partitions and files",
        "Faster",
        "Better compression"
      ],
      "correct": 1,
      "explanation": "Over-partitioning.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What is the small files problem?",
      "options": [
        "Disk errors",
        "Many tiny files slow listing and reading",
        "Too few files",
        "Names"
      ],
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
      "options": [
        "Encryption",
        "Data skipping for filtered columns",
        "Deletes",
        "Partitioning"
      ],
      "correct": 1,
      "explanation": "Co-locate values.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What does VACUUM do?",
      "options": [
        "Compacts",
        "Removes unreferenced old files beyond retention",
        "Deletes table",
        "Adds partitions"
      ],
      "correct": 1,
      "explanation": "Limits time travel.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Why not VACUUM with zero retention casually?",
      "options": [
        "Fine",
        "Breaks time travel and running readers",
        "Slow",
        "Adds files"
      ],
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
      "options": [
        "Speed up",
        "Prevent partition pruning",
        "Nothing",
        "Error"
      ],
      "correct": 1,
      "explanation": "Filter directly.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Streaming writes a file every second. Long-term issue?",
      "options": [
        "None",
        "Small files — schedule compaction",
        "Schema drift",
        "Deletes"
      ],
      "correct": 1,
      "explanation": "Optimize.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Concurrent writers to a plain Parquet folder risk?",
      "options": [
        "None",
        "Corruption or partial reads without ACID",
        "Faster",
        "Cheaper"
      ],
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
      "options": [
        "Nothing",
        "Writes with mismatched columns or types",
        "All writes",
        "Reads"
      ],
      "correct": 1,
      "explanation": "Schema evolution is opt-in.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Why make Bronze → Silver idempotent?",
      "options": [
        "Style",
        "Re-processing a file shouldn't create duplicates",
        "Required",
        "Speed"
      ],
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
      "options": [
        "S3",
        "Snowflake, BigQuery, Redshift or Synapse",
        "Kafka",
        "Git"
      ],
      "correct": 1,
      "explanation": "Managed SQL.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Gold rebuilt fully each night is slow. Better?",
      "options": [
        "More compute only",
        "Incremental processing with MERGE",
        "Delete Bronze",
        "CSV"
      ],
      "correct": 1,
      "explanation": "Process deltas.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What does predicate pushdown use in Parquet?",
      "options": [
        "Nothing",
        "Row-group min/max statistics to skip data",
        "Indexes only",
        "Encryption"
      ],
      "correct": 1,
      "explanation": "Data skipping.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "Is a lakehouse always better than a warehouse?",
      "options": [
        "Yes",
        "No — depends on workloads, skills and governance",
        "Never",
        "Only on AWS"
      ],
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
      "options": [
        "Style",
        "Simple consistent datasets answer business questions",
        "Required",
        "Faster ingestion"
      ],
      "correct": 1,
      "explanation": "Star schemas.",
      "subject": "data-engineer"
    },
    {
      "topic": "lakehouse-and-warehouse-patterns",
      "section": "Lakehouse & Warehouse Patterns",
      "question": "What's a landing zone?",
      "options": [
        "Gold table",
        "Where files arrive before processing",
        "Dashboard",
        "Archive"
      ],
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
      "options": [
        "Access, Control, Index, Data",
        "Atomicity, Consistency, Isolation, Durability",
        "Avro, CSV, Iceberg, Delta",
        "None"
      ],
      "correct": 1,
      "explanation": "Reliable transactions.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is data governance?",
      "options": [
        "Database engine",
        "Policies, roles and processes ensuring trusted, proper data use",
        "Backup",
        "BI tool"
      ],
      "correct": 1,
      "explanation": "People + process + tech.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What does a data owner do?",
      "options": [
        "Writes SQL",
        "Is accountable for a domain's access and quality decisions",
        "Fixes servers",
        "Builds dashboards"
      ],
      "correct": 1,
      "explanation": "Business accountability.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What does a data steward do?",
      "options": [
        "Owns budget",
        "Maintains definitions, metadata and quality day to day",
        "Deletes data",
        "Runs backups"
      ],
      "correct": 1,
      "explanation": "Operational.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is a business glossary?",
      "options": [
        "Slang list",
        "Agreed definitions for business terms",
        "Backup",
        "Index"
      ],
      "correct": 1,
      "explanation": "One meaning per term.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is data classification?",
      "options": [
        "Sorting",
        "Labelling data by sensitivity",
        "Partitioning",
        "Indexing"
      ],
      "correct": 1,
      "explanation": "Drives protection.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is a data catalog?",
      "options": [
        "Backup",
        "Searchable inventory of datasets with metadata",
        "Database",
        "Dashboard"
      ],
      "correct": 1,
      "explanation": "Find and trust data.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is technical metadata?",
      "options": [
        "Definitions",
        "Schemas, types, locations, refresh times",
        "Owners",
        "Policies"
      ],
      "correct": 1,
      "explanation": "System facts.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is business metadata?",
      "options": [
        "Types",
        "Definitions, owners and usage notes",
        "Sizes",
        "Partitions"
      ],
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
      "options": [
        "Data type",
        "Where data came from, how it changed and where it flows",
        "Backup",
        "Plan"
      ],
      "correct": 1,
      "explanation": "Origin to report.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "How does lineage help impact analysis?",
      "options": [
        "It doesn't",
        "Shows downstream assets affected by a change",
        "Speed",
        "Billing"
      ],
      "correct": 1,
      "explanation": "Before changing columns.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "How does lineage help root cause analysis?",
      "options": [
        "It doesn't",
        "Trace a bad number upstream step by step",
        "Security",
        "Speed"
      ],
      "correct": 1,
      "explanation": "Follow it back.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is column-level lineage?",
      "options": [
        "Tables only",
        "How each target column derives from source columns",
        "Counts",
        "Indexes"
      ],
      "correct": 1,
      "explanation": "Fine-grained.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What does OpenLineage provide?",
      "options": [
        "A DB",
        "An open standard for lineage events",
        "BI tool",
        "File format"
      ],
      "correct": 1,
      "explanation": "Tool-agnostic.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "Why does dbt produce lineage easily?",
      "options": [
        "Magic",
        "ref() makes model dependencies explicit",
        "Logs",
        "Manual"
      ],
      "correct": 1,
      "explanation": "Code-defined DAG.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is PII?",
      "options": [
        "Public info",
        "Personally identifiable information",
        "Pipeline info",
        "Product info"
      ],
      "correct": 1,
      "explanation": "Protect it.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is data masking?",
      "options": [
        "Encryption at rest",
        "Hiding sensitive values from unauthorised users",
        "Deleting",
        "Compression"
      ],
      "correct": 1,
      "explanation": "e.g. ****1234.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is pseudonymisation?",
      "options": [
        "Deletion",
        "Replacing identifiers with tokens re-identifiable with a key",
        "TLS",
        "Backup"
      ],
      "correct": 1,
      "explanation": "Still personal data.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "How does anonymisation differ?",
      "options": [
        "Same",
        "Can't be re-identified",
        "Reversible",
        "Encrypted"
      ],
      "correct": 1,
      "explanation": "Outside GDPR scope.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is data minimisation?",
      "options": [
        "Compression",
        "Collect and keep only what's needed",
        "Partitioning",
        "Deleting logs"
      ],
      "correct": 1,
      "explanation": "Less risk.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is a retention policy?",
      "options": [
        "Backups",
        "How long data is kept before deletion/archiving",
        "Access policy",
        "Index plan"
      ],
      "correct": 1,
      "explanation": "Legal/business.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is the right to be forgotten?",
      "options": [
        "Deleting logs",
        "An individual's right to erasure of personal data",
        "Archiving",
        "Encryption"
      ],
      "correct": 1,
      "explanation": "GDPR.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "Production PII copied to dev. Risk?",
      "options": [
        "None",
        "Exposure in a less secure environment",
        "Faster tests",
        "Required"
      ],
      "correct": 1,
      "explanation": "Mask or synthesise.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "Masking only in the BI layer leaves what gap?",
      "options": [
        "None",
        "SQL users can still see raw data",
        "Faster",
        "Cheaper"
      ],
      "correct": 1,
      "explanation": "Mask at data layer.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "Why log access to sensitive datasets?",
      "options": [
        "Storage",
        "Auditing and detecting misuse",
        "Speed",
        "Billing"
      ],
      "correct": 1,
      "explanation": "Compliance.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "A metric is defined differently by two teams. Fix?",
      "options": [
        "Ignore",
        "Agree an owner and glossary definition or name them distinctly",
        "Average",
        "Hide"
      ],
      "correct": 1,
      "explanation": "One version of truth.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What does row-level security enforce?",
      "options": [
        "Encryption",
        "Users see only permitted rows",
        "Speed",
        "Backups"
      ],
      "correct": 1,
      "explanation": "Least privilege.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What does 'certified dataset' signal?",
      "options": [
        "Encrypted",
        "Reviewed and approved as an official source",
        "Deprecated",
        "Raw"
      ],
      "correct": 1,
      "explanation": "Trust signal.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "Why automate metadata scanning?",
      "options": [
        "Not needed",
        "Manual catalogs go stale",
        "Speed",
        "Required"
      ],
      "correct": 1,
      "explanation": "Keep current.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "Is governance only a tool?",
      "options": [
        "Yes",
        "No — roles, processes and policies matter most",
        "Only Purview",
        "Only AWS"
      ],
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
      "options": [
        "Kept forever",
        "Deleted or archived per policy",
        "Moved to Gold",
        "Copied to dev"
      ],
      "correct": 1,
      "explanation": "Enforce retention.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "A user erasure request is applied in the app only. Problem?",
      "options": [
        "None",
        "Copies in the lake and warehouse still hold the data",
        "Faster",
        "Cheaper"
      ],
      "correct": 1,
      "explanation": "Propagate deletes.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "Who is a data custodian?",
      "options": [
        "Business owner",
        "The technical team operating and securing the platform",
        "Auditor",
        "Analyst"
      ],
      "correct": 1,
      "explanation": "Implements controls.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "Why should every key dataset have a named owner?",
      "options": [
        "Billing",
        "Accountability for access, quality and questions",
        "Required by cloud",
        "Speed"
      ],
      "correct": 1,
      "explanation": "No orphans.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is operational metadata?",
      "options": [
        "Glossary",
        "Job runs, row counts and load times",
        "Owners",
        "Classification"
      ],
      "correct": 1,
      "explanation": "Pipeline facts.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "What is a data dictionary?",
      "options": [
        "Slang",
        "Table/column descriptions, types and allowed values",
        "Backup",
        "Index"
      ],
      "correct": 1,
      "explanation": "Column docs.",
      "subject": "data-engineer"
    },
    {
      "topic": "data-governance-and-lineage",
      "section": "Data Governance & Lineage",
      "question": "Lineage covering tables but not reports misses?",
      "options": [
        "Nothing",
        "Impact on dashboards and their users",
        "Speed",
        "Cost"
      ],
      "correct": 1,
      "explanation": "End-to-end.",
      "subject": "data-engineer"
    }
  ]
};
