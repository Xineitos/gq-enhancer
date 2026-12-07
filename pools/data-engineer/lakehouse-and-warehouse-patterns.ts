import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Warehouse, Lake and Lakehouse";
const B = "Lake Zones and the Medallion Architecture";
const C = "File Formats: CSV/JSON vs Parquet vs Delta";
const D = "Partitioning and the Small Files Problem";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "data-engineer",
  topicSlug: "lakehouse-and-warehouse-patterns",
  idPrefix: "de.lake",
  questions: [
    q(A, "What is a data warehouse?", ["Raw file storage", "A structured store of cleaned, modelled data optimised for SQL analytics", "A NoSQL cache", "A backup"], 1, "Schema-on-write."),
    q(A, "What is a data lake?", ["A relational database", "Low-cost storage holding raw data of any format (files)", "A BI tool", "A queue"], 1, "Schema-on-read."),
    q(A, "What is a lakehouse?", ["A warehouse in a lake", "A lake storage layer with table formats adding ACID transactions, schema and SQL performance", "A dashboard", "A NoSQL store"], 1, "e.g. Delta Lake, Iceberg."),
    q(A, "What does schema-on-write mean?", ["Schema applied when reading", "Data must fit a defined schema before it's stored", "No schema", "Schema in logs"], 1, "Typical of warehouses."),
    q(A, "What does schema-on-read mean?", ["Schema enforced on insert", "Structure is applied when data is queried", "Schema never used", "Only for SQL"], 1, "Typical of lakes."),
    q(A, "What's a key advantage of a data lake?", ["Strong transactions", "Cheap, scalable storage for all data types, including semi-structured and unstructured", "Built-in BI", "No governance needed"], 1, "Store first, model later."),
    q(A, "What problem does a lake without governance become?", ["A warehouse", "A 'data swamp' — data nobody can find or trust", "Faster", "Cheaper"], 1, "Catalog and quality matter."),
    q(A, "What does a lakehouse add over a plain lake?", ["More CSVs", "ACID transactions, schema enforcement, time travel and efficient SQL", "Nothing", "Email alerts"], 1, "Table formats."),
    q(A, "Which suits machine learning on raw images and logs alongside BI tables?", ["Only a warehouse", "A lake or lakehouse", "Excel", "A spreadsheet"], 1, "Supports varied data."),
    q(A, "Name an example of a cloud warehouse.", ["S3", "Snowflake, Synapse dedicated pools, BigQuery or Redshift", "Kafka", "Git"], 1, "Managed SQL engines."),

    q(B, "What is the medallion architecture?", ["A security model", "Layering data as Bronze (raw), Silver (cleaned), Gold (business-ready)", "A file format", "A BI tool"], 1, "Progressive refinement."),
    q(B, "What lives in the Bronze layer?", ["Aggregates", "Raw data as ingested, with minimal changes", "Dashboards", "Only dimensions"], 1, "Keeps a replayable history."),
    q(B, "What happens in the Silver layer?", ["Nothing", "Cleaning, deduplication, conforming types and joining into reliable entities", "Raw landing", "Visualisation"], 1, "Trusted, queryable data."),
    q(B, "What lives in the Gold layer?", ["Raw files", "Business-level aggregates and models (e.g. star schemas) for reporting", "Logs", "Backups"], 1, "Consumption-ready."),
    q(B, "Why keep raw data in Bronze even after it's processed?", ["Storage is free", "You can reprocess history if logic changes or bugs are found", "Required", "Speed"], 1, "Replayability."),
    q(B, "Which layer should BI dashboards usually read from?", ["Bronze", "Gold", "Landing", "Raw logs"], 1, "Curated and modelled."),
    q(B, "What is a landing (raw) zone?", ["A Gold table", "Where files first arrive before being registered or processed", "A dashboard", "An archive"], 1, "Sometimes part of Bronze."),
    q(B, "Should Bronze be heavily transformed?", ["Yes", "No — keep it close to the source", "Only aggregated", "Only filtered"], 1, "Transform in Silver."),
    q(B, "Where are data quality rules mostly applied in medallion?", ["Gold only", "Moving from Bronze to Silver (and checked again for Gold)", "Never", "In dashboards"], 1, "Silver is the trusted layer."),

    q(C, "Why is Parquet better than CSV for analytics?", ["It's human-readable", "Columnar storage with compression and types — read only the columns you need", "It's row-based", "No schema"], 1, "Much faster scans."),
    q(C, "What does 'columnar' mean?", ["Stored row by row", "Values of each column are stored together", "Only one column", "Sorted rows"], 1, "Great compression and column pruning."),
    q(C, "What does Delta Lake add on top of Parquet files?", ["Nothing", "A transaction log enabling ACID, updates/deletes, schema enforcement and time travel", "CSV support", "Encryption only"], 1, "Delta = Parquet + log."),
    q(C, "What is time travel in Delta tables?", ["Scheduling", "Querying a table as it was at an earlier version or time", "Moving files", "Backups only"], 1, "VERSION AS OF / TIMESTAMP AS OF."),
    q(C, "Which format is best for a raw API dump that changes shape often?", ["Delta Gold table", "JSON in Bronze", "CSV in Gold", "Excel"], 1, "Keep raw, then structure."),
    q(C, "What's a weakness of CSV?", ["Too fast", "No types or schema, ambiguous quoting, no compression by default", "Columnar", "ACID"], 1, "Fine for exchange, poor for analytics."),
    q(C, "What does predicate pushdown with Parquet allow?", ["Nothing", "Skipping row groups using min/max statistics so less data is read", "Writing faster", "Encryption"], 1, "Filter at the file level."),
    q(C, "What does schema enforcement in Delta do?", ["Ignores types", "Rejects writes whose columns or types don't match the table", "Deletes columns", "Converts CSV"], 1, "Schema evolution can be enabled explicitly."),
    q(C, "Which open table formats compete with Delta Lake?", ["Excel and CSV", "Apache Iceberg and Apache Hudi", "JSON and XML", "Avro only"], 1, "All add transactions to lakes."),

    q(D, "What does partitioning a table by date do?", ["Encrypts it", "Stores data in folders per date so queries filtering by date read less", "Sorts rows", "Compresses only"], 1, "Partition pruning."),
    q(D, "Which column usually makes a good partition key?", ["A unique id", "A low-to-moderate cardinality column used in filters, like date", "A free-text column", "A random number"], 1, "Avoid too many partitions."),
    q(D, "What happens if you partition by a high-cardinality column like customer_id?", ["Faster", "Millions of tiny partitions and files — slow and costly", "Nothing", "Better compression"], 1, "Over-partitioning."),
    q(D, "What is the small files problem?", ["Disk errors", "Many tiny files cause high overhead in listing and opening, slowing queries", "Too few files", "File names"], 1, "Aim for ~100 MB–1 GB files."),
    q(D, "What commonly causes small files?", ["Large batches", "Frequent tiny writes (streaming or micro-batches) and over-partitioning", "Compression", "Parquet"], 1, "Compact regularly."),
    q(D, "How do you fix small files in a Delta table?", ["Delete them", "Run compaction (e.g. OPTIMIZE) to combine them into larger files", "Convert to CSV", "Add partitions"], 1, "Also auto-optimize settings."),
    q(D, "What does Z-ordering (or clustering) help with?", ["Encryption", "Co-locating related values so filters on those columns skip more data", "Deleting", "Partitioning by id"], 1, "Data skipping."),
    q(D, "What does partition pruning mean?", ["Deleting partitions", "The engine reads only partitions that match the query filter", "Merging partitions", "Sorting"], 1, "Requires filtering on the partition column."),
    q(D, "What does VACUUM do on a Delta table?", ["Compacts files", "Removes old data files no longer referenced, beyond the retention period", "Deletes the table", "Adds partitions"], 1, "Limits time travel range."),

    q(E, "Analysts query Bronze directly for reports. What's the risk?", ["None", "Raw, uncleaned data gives inconsistent and wrong numbers", "Faster", "Cheaper"], 1, "Serve Gold."),
    q(E, "A query on a date-partitioned table filters on YEAR(event_date) = 2026 and reads everything. Why?", ["Bug", "Wrapping the partition column in a function can prevent pruning", "Parquet", "Small files"], 1, "Filter the column directly."),
    q(E, "A streaming job writes a file every second. What problem appears over time?", ["None", "Small files — schedule compaction", "Schema drift", "Time travel"], 1, "Optimize regularly."),
    q(E, "Why not run VACUUM with zero retention casually?", ["It's fine", "It deletes files needed for time travel and running readers", "It's slow", "It adds files"], 1, "Keep a safe retention."),
    q(E, "Gold tables are rebuilt from scratch nightly and grow slow. Better approach?", ["More compute only", "Incremental processing (MERGE) of changed data", "Delete Bronze", "CSV"], 1, "Process deltas."),
    q(E, "Two teams write to the same Parquet folder without a table format. Risk?", ["None", "Concurrent writes can corrupt or produce partial results — no ACID", "Faster", "Cheaper"], 1, "Use Delta/Iceberg."),
    q(E, "Is a lakehouse always better than a warehouse?", ["Yes", "No — choose based on workloads, skills, governance and cost", "Never", "Only on AWS"], 1, "Trade-offs."),
    q(E, "Why store partition values in a consistent format (e.g. date=2026-12-07)?", ["Style", "Engines rely on consistent folder naming for partition discovery and pruning", "Required by SQL", "Security"], 1, "Hive-style partitions."),
    q(E, "A Silver table has duplicates because the same Bronze file was processed twice. Fix?", ["Ignore", "Make Bronze → Silver idempotent (MERGE on keys, track processed files)", "Delete Bronze", "Use CSV"], 1, "Idempotent pipelines."),
    q(E, "What's a sensible target file size for Parquet in a lake?", ["1 KB", "Roughly 100 MB to 1 GB", "100 GB", "1 byte"], 1, "Balance parallelism and overhead."),
    q(E, "Why should Gold be modelled for the consumers' questions?", ["Style", "Business users need simple, consistent, well-named datasets", "Required", "Faster ingestion"], 1, "e.g. star schemas."),
    q(A, "Which approach separates storage and compute so each can scale independently?", ["On-prem single server", "Modern cloud warehouses and lakehouses", "CSV files", "Spreadsheets"], 1, "Pay for compute only when querying."),
    q(C, "Is Avro row-based or columnar?", ["Columnar", "Row-based — often used for streaming and ingestion", "Neither", "Both"], 1, "Parquet is columnar."),
  ],
};
