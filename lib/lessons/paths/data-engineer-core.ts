import type { Lesson } from "../types";

// Data Engineer — ETL Testing & Data Architecture.
// Written cloud-neutral: the Data Engineer - AWS path links to these lessons too.
export const dataEngineerCoreLessons: Lesson[] = [
  // ── ETL Testing & Validation ────────────────────────────────────────────
  {
    slug: "source-to-target-validation",
    title: "Source-to-Target Validation",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "A pipeline that runs without errors can still lose rows, duplicate them or transform them wrongly. Source-to-target validation proves the data that arrived matches the data that left. Use case 1: After a nightly load from the orders database into the warehouse, confirming the row counts and total revenue match before the finance dashboard refreshes. Use case 2: During a migration from an on-premises database to the cloud, proving every table was copied completely and accurately. Use case 3: Checking that a currency conversion transformation was applied correctly to every row. The GQ tests reconciliation techniques — counts, aggregates, column comparisons and finding the rows that differ.",
      },
      {
        heading: "Level 1: Row Count Reconciliation",
        content:
          "The fastest check: count rows in the source and target for the same scope (same date range or batch). A mismatch tells you something was lost or duplicated, but matching counts don't prove correctness — one dropped row plus one duplicated row still gives the same count. Always compare counts for the same filter, and account for rows intentionally rejected by the pipeline.",
        code: `-- Source
SELECT COUNT(*) FROM src.orders WHERE order_date = '2026-12-06';
-- Target
SELECT COUNT(*) FROM dw.fact_orders WHERE order_date = '2026-12-06';

-- Expected: target_count = source_count - rejected_count`,
      },
      {
        heading: "Level 2: Aggregate and Checksum Comparison",
        content:
          "Compare totals of key numeric columns (SUM of amounts, MIN/MAX of dates, COUNT DISTINCT of keys) between source and target. These catch wrong values and duplicates that counts miss. Hash-based checksums go further: compute a hash per row (or per partition) from the relevant columns and compare the results. A changed value in any hashed column changes the hash, even in a text column no SUM would notice, and comparing one hash per day is far cheaper than comparing every row.",
        code: `SELECT COUNT(*)                AS row_count,
       SUM(amount)             AS total_amount,
       COUNT(DISTINCT order_id) AS distinct_orders,
       MIN(order_date), MAX(order_date)
FROM dw.fact_orders
WHERE order_date = '2026-12-06';
-- Run the same query on the source and compare every column`,
      },
      {
        heading: "Level 3: Column-Level and Row-Level Comparison",
        content:
          "To find exactly which rows differ, compare the full rows. EXCEPT (MINUS in Oracle) returns rows in one set that aren't in the other — run it in both directions, because source EXCEPT target can't see rows that exist only in the target. EXCEPT also removes duplicates, so a row loaded twice passes; pair it with the Level 2 COUNT DISTINCT check. Or FULL OUTER JOIN on the business key and compare each column, which also shows rows missing from either side.",
        code: `-- Rows in source but missing or different in target
SELECT order_id, customer_id, amount FROM src.orders
EXCEPT
SELECT order_id, customer_id, amount FROM dw.fact_orders;

-- Missing on either side, or mismatched values
SELECT COALESCE(s.order_id, t.order_id) AS order_id,
       s.amount AS src_amount, t.amount AS tgt_amount
FROM src.orders s
FULL OUTER JOIN dw.fact_orders t ON s.order_id = t.order_id
WHERE s.order_id IS NULL OR t.order_id IS NULL OR s.amount <> t.amount
   OR (s.amount IS NULL AND t.amount IS NOT NULL)  -- <> never matches NULL,
   OR (s.amount IS NOT NULL AND t.amount IS NULL); -- so check those too`,
      },
      {
        heading: "Verifying Transformations",
        content:
          "When the target isn't a straight copy, re-apply the business rule to the source independently and compare with the target: derived columns (amount_usd = amount × rate), lookups (country code → country name), type conversions, trimming and default values. Test edge cases deliberately: NULLs, empty strings, very large values, special characters and time-zone boundaries — that's where rules break (a value that overflows its column, a time near midnight landing on the wrong day). Watch what the check itself hides: its inner JOIN skips orders with no matching rate, and a NULL amount_usd makes <> unknown, so neither shows up as a failure.",
        code: `-- Independently recompute the converted amount and compare
SELECT s.order_id
FROM src.orders s
JOIN ref.fx_rates r ON r.currency = s.currency AND r.rate_date = s.order_date
JOIN dw.fact_orders t ON t.order_id = s.order_id
WHERE ROUND(s.amount * r.rate_to_usd, 2) <> t.amount_usd;   -- should return 0 rows`,
      },
      {
        heading: "Reconciling Discrepancies and Common Traps",
        content:
          "When numbers don't match, narrow down: compare by partition (per day or per region) to find where the gap is, then compare rows inside that slice, then trace one row through each pipeline stage. Record every reconciliation result so trends are visible: a gap of a few rows that grows every night points to a slow leak no single run would flag. Traps: comparing at different times while the source is still changing (use a snapshot or watermark), NULL comparisons (NULL <> NULL is unknown, not true, so a WHERE filter silently skips the row — use IS DISTINCT FROM or COALESCE), rounding and floating-point differences, and time-zone conversions shifting rows into the next day.",
      },
    ],
  },
  {
    slug: "data-quality-rules",
    title: "Data Quality Rules",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Bad data spreads: a NULL customer ID in a fact table becomes a wrong report, which becomes a wrong decision. Data quality rules catch problems automatically, before anyone downstream sees them. Use case 1: Stopping a load when more than 1% of orders have no customer ID. Use case 2: Detecting that today's file has 40% fewer rows than usual, meaning an upstream export failed halfway. Use case 3: Ensuring every order references a product that exists (referential integrity) in a lake where the database can't enforce foreign keys. The GQ tests quality dimensions, how to express rules and how to act on failures.",
      },
      {
        heading: "The Quality Dimensions",
        content:
          "Completeness — required values are present (no unexpected NULLs or missing records). Accuracy — values reflect reality (a price matches the source system). Consistency — the same fact agrees across systems and tables. Validity — values follow the rules (an email has an @, a date is a real date, a status is one of the allowed values). Uniqueness — no duplicate keys. Timeliness — data arrives when expected (freshness).",
      },
      {
        heading: "Writing Rules as Checks",
        content:
          "Most rules can be written as a query that returns the bad rows (expect zero) or a metric compared with a threshold. Typical checks: NULL checks on required columns, uniqueness of business keys, allowed values, ranges, formats and referential integrity via a LEFT JOIN that finds orphans.",
        code: `-- Completeness: required column
SELECT COUNT(*) FROM staging.orders WHERE customer_id IS NULL;

-- Uniqueness: duplicate business keys
SELECT order_id, COUNT(*) FROM staging.orders GROUP BY order_id HAVING COUNT(*) > 1;

-- Validity: allowed values and ranges
-- (a NULL status or quantity slips past both tests: NOT IN and <= are unknown for NULL)
SELECT * FROM staging.orders
WHERE status NOT IN ('PENDING', 'PAID', 'SHIPPED') OR quantity <= 0;

-- Referential integrity: orders pointing at products that don't exist
SELECT o.order_id FROM staging.orders o
LEFT JOIN dw.dim_product p ON p.product_id = o.product_id
WHERE p.product_id IS NULL;`,
      },
      {
        heading: "Business Rules and Anomaly Detection",
        content:
          "Business rules encode domain logic: ship_date must be on or after order_date, a refund can't exceed the original payment. Anomaly detection catches problems no fixed rule describes by comparing a metric with its history: row count, total value, NULL rate or distinct customers compared with the average of recent loads (for example, flag anything more than 3 standard deviations away, or a change of more than 30%).",
        code: `-- Business rule
SELECT * FROM staging.orders WHERE ship_date < order_date;

-- Volume anomaly: today's rows vs the last 14 days
WITH daily AS (
  SELECT load_date, COUNT(*) AS n FROM staging.orders
  WHERE load_date >= CURRENT_DATE - 14 GROUP BY load_date
)
SELECT n AS today,
       (SELECT AVG(n) FROM daily WHERE load_date < CURRENT_DATE) AS avg_14d
FROM daily WHERE load_date = CURRENT_DATE;`,
      },
      {
        heading: "Acting on Failures: Fail, Warn or Quarantine",
        content:
          "Decide per rule what a failure does. Critical rules (duplicate keys in a fact table) should stop the pipeline before bad data is published. Warning rules log and alert but let the load continue — for problems that don't make the data wrong to use, such as a badly formatted phone number no report reads. Row-level problems can be quarantined: send bad rows to an errors table with the reason and load the good ones. Record a result for every rule on every run so you can report quality metrics and trends over time. Tools such as Great Expectations, dbt tests, Deequ and AWS Glue Data Quality automate this.",
        code: `# dbt example: declare tests next to the model
models:
  - name: fact_orders
    columns:
      - name: order_id
        tests: [unique, not_null]
      - name: product_id
        tests:
          - relationships: { to: ref('dim_product'), field: product_id }`,
      },
      {
        heading: "Common Traps",
        content:
          "Checking quality only after publishing, so consumers see bad data first. Hard-coded thresholds that don't account for weekends or seasonality, so they fire on normal quiet days until the team starts ignoring the alerts — including the real ones. Silently dropping invalid rows instead of quarantining them: totals come out too low and nobody knows data is missing, or which rows to fix. Forgetting that NULL fails most comparisons, so a rule like amount > 0 quietly skips NULL amounts — check NULLs explicitly.",
      },
    ],
  },
  {
    slug: "incremental-loads-and-cdc",
    title: "Incremental Loads & CDC",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Reloading an entire table every night stops working once tables reach hundreds of millions of rows. Incremental loads move only what changed — but they're also where subtle bugs hide: missed updates, lost deletes and duplicates after a rerun. Use case 1: Loading only orders modified since the last run using a last_modified watermark. Use case 2: Capturing inserts, updates and deletes from an operational database in near real time with change data capture. Use case 3: Rerunning a failed load safely without creating duplicate rows (idempotency). The GQ tests watermarks, CDC, handling updates and deletes, and idempotency.",
      },
      {
        heading: "Full vs Incremental Loads",
        content:
          "A full load truncates and reloads everything — simple and self-correcting, but slow and expensive at scale. An incremental (delta) load processes only new or changed rows since the last successful run. Many teams use incremental loads daily and a periodic full reload or reconciliation to catch any drift.",
      },
      {
        heading: "Watermark-Based Incremental Loads",
        content:
          "A watermark is the highest value of a change-tracking column (such as last_modified or an ever-increasing ID) that was successfully loaded. Each run reads rows above the stored watermark, loads them, and only then updates the watermark. Store the watermark in a control table, and update it in the same transaction as (or only after) a successful load — if it moves first and the load then fails, the next run starts past rows that were never loaded.",
        code: `-- 1. Read the previous high watermark
SELECT last_value FROM etl.watermarks WHERE table_name = 'orders';   -- '2026-12-06 23:59:58'

-- 2. Extract changed rows (use >, and cap the window at the run's start time)
SELECT * FROM src.orders
WHERE last_modified > '2026-12-06 23:59:58'
  AND last_modified <= :run_started_at;      -- upper bound avoids racing with in-flight writes:
                                             -- rows written after the run starts wait for the next run

-- 3. After a successful load, store the new watermark
UPDATE etl.watermarks SET last_value = :run_started_at WHERE table_name = 'orders';`,
      },
      {
        heading: "Updates, Deletes and MERGE",
        content:
          "Incremental rows can be new or updated versions of existing rows, so plain INSERT creates duplicates. Use MERGE (upsert) on the business key: update when matched, insert when not. Watermarks can't see hard deletes — the row is simply gone. Handle deletes with soft-delete flags in the source (is_deleted), with CDC, or with a periodic key comparison against the source.",
        code: `MERGE INTO dw.dim_customer AS t
USING staging.customer_changes AS s
  ON t.customer_id = s.customer_id
WHEN MATCHED AND s.is_deleted = 1 THEN DELETE
WHEN MATCHED THEN UPDATE SET name = s.name, email = s.email, updated_at = s.last_modified
WHEN NOT MATCHED THEN INSERT (customer_id, name, email, updated_at)
                      VALUES (s.customer_id, s.name, s.email, s.last_modified);`,
      },
      {
        heading: "Change Data Capture (CDC)",
        content:
          "CDC captures every insert, update and delete from the source, usually by reading the database's transaction log (SQL Server CDC, PostgreSQL logical replication, MySQL binlog via Debezium, AWS DMS, Azure Data Factory CDC). Each change record carries an operation type (I/U/D), the row values and an ordering value such as an LSN or timestamp. It captures deletes and intermediate updates that a watermark would miss, with little load on the source, because it reads the log instead of querying the tables. Changes must be applied in order — otherwise an older update can overwrite a newer one.",
      },
      {
        heading: "Idempotency and How to Test Incremental Loads",
        content:
          "An idempotent load gives the same result whether it runs once or five times. Achieve it with MERGE on keys, delete-then-insert of a whole partition (e.g. a day), and watermarks that only move after success. Test it explicitly: run the same batch twice and confirm no duplicates; update a source row and confirm the target changes; delete a source row and confirm it's handled; insert rows exactly at the watermark boundary; kill a run halfway and confirm a rerun recovers.",
        code: `-- Duplicate check after running the same batch twice (expect 0 rows)
SELECT customer_id, COUNT(*) FROM dw.dim_customer
GROUP BY customer_id HAVING COUNT(*) > 1;`,
      },
      {
        heading: "Common Traps",
        content:
          "Using >= on the watermark reloads boundary rows every run (duplicates without MERGE); using > with a low-precision timestamp can skip rows that share the boundary value. Updating the watermark before the load succeeds loses data on failure. Source clocks or late-arriving transactions can commit a row with an older last_modified after you've passed it — use a small overlap window plus MERGE. last_modified columns that aren't updated by every code path silently miss changes — a bulk UPDATE script that doesn't set last_modified changes rows the watermark never sees.",
      },
    ],
  },

  // ── Data Architecture ───────────────────────────────────────────────────
  {
    slug: "dimensional-modeling",
    title: "Dimensional Modeling",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Dimensional modeling (the Kimball method) is how analytics data is organised so it's fast to query and easy for business users to understand. Use case 1: A sales warehouse where analysts slice revenue by date, product, store and customer without writing complex joins. Use case 2: Keeping a customer's history so last year's sales still report under the region they lived in last year (slowly changing dimension Type 2). Use case 3: Sharing one conformed Date and Product dimension across sales and inventory so both reports agree. The GQ tests facts vs dimensions, grain, SCD types and conformed dimensions.",
      },
      {
        heading: "Facts, Dimensions and Grain",
        content:
          "A fact table records business events or measurements (sales lines, page views, payments) with numeric measures and foreign keys to dimensions. A dimension table holds the descriptive context used to filter and group (who, what, where, when). The grain is exactly what one fact row represents — \"one row per order line\" — and it must be declared first, because every measure and dimension has to match it.",
        code: `CREATE TABLE fact_sales (
    date_key      INT,          -- FK → dim_date
    product_key   INT,          -- FK → dim_product
    customer_key  INT,          -- FK → dim_customer
    store_key     INT,          -- FK → dim_store
    order_number  VARCHAR(20),  -- degenerate dimension (no table of its own)
    quantity      INT,          -- additive measure
    sales_amount  DECIMAL(12,2) -- additive measure
);
-- Grain: one row per order line`,
      },
      {
        heading: "Types of Measures and Fact Tables",
        content:
          "Additive measures can be summed across every dimension (sales amount). Semi-additive measures can be summed across some dimensions but not time (an account balance — sum across accounts, but take the last or average value over time). Non-additive measures can't be summed at all (ratios and percentages — store the numerator and denominator instead, so the ratio can be recomputed correctly for any total: averaging 1/10 and 90/100 gives 50%, but the real rate is 91/110 ≈ 83%). Fact table types: transaction (one row per event), periodic snapshot (state at regular intervals, such as daily inventory) and accumulating snapshot (one row per process instance updated as it moves through milestones, such as an order's lifecycle).",
      },
      {
        heading: "Surrogate Keys and Slowly Changing Dimensions",
        content:
          "Dimensions use surrogate keys (warehouse-generated integers) rather than the source's natural keys, so one customer can have several history rows, each with its own key, and a source that changes or reuses its IDs doesn't break the warehouse. Slowly changing dimensions handle attribute changes: Type 1 overwrites the old value (no history — fine for corrections). Type 2 adds a new row with a new surrogate key, effective dates and a current flag (full history). Type 3 adds a column holding the previous value (limited history — just the last change).",
        code: `-- SCD Type 2: customer 'C42' moves from Lisbon to Porto
customer_key | customer_id | city   | valid_from | valid_to   | is_current
-------------+-------------+--------+------------+------------+-----------
1001         | C42         | Lisbon | 2023-01-01 | 2026-06-30 | 0
1187         | C42         | Porto  | 2026-07-01 | 9999-12-31 | 1

-- Sales before July 2026 keep pointing at key 1001 (Lisbon),
-- new sales use key 1187 (Porto)`,
      },
      {
        heading: "Conformed Dimensions, Star vs Snowflake",
        content:
          "A conformed dimension is shared, with the same keys and meaning, across several fact tables — for example one dim_date and one dim_product used by sales, returns and inventory. It's what makes cross-process reporting consistent (the \"bus matrix\" in Kimball). A star schema keeps each dimension denormalised in a single table; a snowflake splits dimensions into normalised sub-tables. Stars mean fewer joins and simpler queries — faster to run and easier for business users to write — which is why they're preferred for analytics.",
      },
      {
        heading: "Common Traps",
        content:
          "Mixing grains in one fact table (order headers and order lines together) causes double counting. Using natural keys in facts makes Type 2 history impossible: a fact holding C42 can't say whether it belongs to the Lisbon row or the Porto row, so it joins to both and is counted twice. Summing a semi-additive measure such as a balance over time (a steady £100 balance summed over 30 days reports £3,000). Forgetting an \"Unknown\" dimension row (e.g. key -1), so facts with missing references get dropped by inner joins. Overwriting attributes with Type 1 when the business needs historical reporting.",
      },
    ],
  },
  {
    slug: "lakehouse-and-warehouse-patterns",
    title: "Lakehouse & Warehouse Patterns",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Modern data platforms combine cheap, scalable lake storage with warehouse-style reliability. Knowing how to lay out the zones and choose file formats decides whether the platform stays fast and trustworthy as it grows. Use case 1: Landing raw JSON events untouched in a bronze zone so they can always be reprocessed. Use case 2: Cleaning and deduplicating them into silver tables, then building business-ready gold aggregates for dashboards. Use case 3: Choosing Delta Lake over plain CSV so updates, deletes and time travel are possible on lake data. The GQ tests lake zones, the medallion architecture and file formats.",
      },
      {
        heading: "Warehouse, Lake and Lakehouse",
        content:
          "A data warehouse stores structured, modelled data with strong SQL performance and ACID guarantees, but is costlier and less flexible with raw or semi-structured data. A data lake stores any data (CSV, JSON, images, Parquet) cheaply in object storage (ADLS Gen2, Amazon S3), but on its own lacks transactions (a job that fails halfway leaves readers seeing half a load) and schema enforcement (a malformed file is stored anyway) — it can turn into a \"data swamp\". A lakehouse adds a table format (Delta Lake, Apache Iceberg, Apache Hudi) on top of the lake to give it ACID transactions, schema enforcement and warehouse-like performance.",
      },
      {
        heading: "Lake Zones and the Medallion Architecture",
        content:
          "Data moves through zones of increasing quality. Raw / landing / bronze: data exactly as received, immutable and append-only, so you can always reprocess. Curated / silver: cleaned, deduplicated, typed, conformed and joined. Consumption / gold: business-level aggregates and dimensional models built for specific reports and teams. Each zone usually has its own access rules — few people read bronze, which holds raw and possibly sensitive data such as unmasked emails, while many read gold.",
        code: `/lake
  /bronze/sales/orders/ingest_date=2026-12-07/part-0001.json   # as received
  /silver/sales/orders/                                         # Delta table: cleaned, deduped
  /gold/finance/daily_revenue_by_region/                        # Delta table: aggregated

# PySpark: bronze → silver
raw = spark.read.json("/lake/bronze/sales/orders/")
clean = (raw.dropDuplicates(["order_id"])
            .filter("order_id IS NOT NULL")
            .withColumn("amount", raw.amount.cast("decimal(12,2)")))
clean.write.format("delta").mode("overwrite").save("/lake/silver/sales/orders")`,
      },
      {
        heading: "File Formats: CSV/JSON vs Parquet vs Delta",
        content:
          "CSV and JSON are row-based text — easy to read, but large, untyped and slow to query. Parquet is a columnar, compressed binary format: queries read only the columns they need and skip row groups using min/max statistics (predicate pushdown), often cutting storage and scan costs dramatically. Delta Lake is Parquet files plus a transaction log (_delta_log) that adds ACID transactions, MERGE/UPDATE/DELETE, schema enforcement and evolution, and time travel to previous versions.",
        code: `-- Delta time travel and upserts
SELECT * FROM silver.orders VERSION AS OF 12;
SELECT * FROM silver.orders TIMESTAMP AS OF '2026-12-06';

MERGE INTO silver.orders t
USING updates s ON t.order_id = s.order_id
WHEN MATCHED THEN UPDATE SET *
WHEN NOT MATCHED THEN INSERT *;`,
      },
      {
        heading: "Partitioning and the Small Files Problem",
        content:
          "Partitioning splits a table into folders by a column used in filters (usually a date), so queries skip partitions they don't need. Choose low-to-medium cardinality partition columns — partitioning by customer_id creates millions of tiny folders. Many small files slow down every query, because each file has to be listed and opened, so time goes on overhead rather than reading data; compact them regularly (Delta OPTIMIZE, with Z-ORDER to co-locate related values) and aim for files in the hundreds of megabytes.",
        code: `df.write.format("delta").partitionBy("order_date").save("/lake/silver/orders")

OPTIMIZE silver.orders ZORDER BY (customer_id);   -- compact files + co-locate data`,
      },
      {
        heading: "Common Traps",
        content:
          "Modifying or deleting files in the bronze zone, losing the ability to reprocess. Letting raw CSV/JSON be the format analysts query directly — it's slow to scan, untyped and uncleaned, so each analyst cleans it differently and their numbers disagree. Over-partitioning by high-cardinality columns. Skipping schema enforcement so a renamed upstream column silently becomes NULLs. Building gold tables directly from bronze, which duplicates cleaning logic in every report.",
      },
    ],
  },
  {
    slug: "data-governance-and-lineage",
    title: "Data Governance & Lineage",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "As more teams rely on the data platform, people need to know what data exists, what it means, whether they can trust it, where it came from and who's allowed to see it. Governance answers those questions; lineage shows how data flows. Use case 1: An analyst finds the official \"Net Revenue\" table in the catalog, with its definition and owner, instead of rebuilding it. Use case 2: Before changing a source column, an engineer checks lineage to see which reports will break. Use case 3: A customer asks to be forgotten under GDPR, and the team uses classification and lineage to find every copy of their personal data. The GQ tests governance roles, catalogs and metadata, lineage and privacy compliance.",
      },
      {
        heading: "Governance Policies, Ownership and Stewardship",
        content:
          "Governance is the set of policies, standards and roles that make data trustworthy and safely usable. Data owners are accountable for a dataset (usually a business leader) and approve access. Data stewards manage its quality, definitions and metadata day to day. Standards cover naming, classification levels (public, internal, confidential, restricted), retention periods and quality expectations.",
      },
      {
        heading: "Data Catalog and Metadata Management",
        content:
          "A data catalog is a searchable inventory of data assets. It holds technical metadata (schemas, columns, types, location), business metadata (descriptions, glossary terms like \"Active Customer\", owners) and operational metadata (freshness, quality scores, usage). Catalogs such as Microsoft Purview, AWS Glue Data Catalog, Unity Catalog and DataHub scan sources automatically to populate schemas and detect sensitive data, so the catalog stays current without anyone typing it in.",
      },
      {
        heading: "Data Lineage",
        content:
          "Lineage traces data from its sources through every transformation to the reports that use it. Table-level lineage shows which datasets feed which; column-level lineage shows exactly which source columns produce a report field. It's used for impact analysis (what breaks if I change this?), root-cause analysis (why is this number wrong?) and audits. Lineage is captured automatically from tools such as Data Factory, Spark, dbt and Power BI, or emitted with standards like OpenLineage.",
        code: `crm.customers.email ─┐
                     ├─► silver.customers ─► gold.dim_customer ─► Power BI: Customer Report
erp.orders ──────────┘          │
                                └─► gold.fact_sales ─► Power BI: Revenue Dashboard

Impact analysis: renaming crm.customers.email affects both gold tables and both reports.`,
      },
      {
        heading: "Privacy and Compliance",
        content:
          "Regulations such as GDPR and CCPA require knowing where personal data (PII) lives, limiting who can see it, keeping it only as long as necessary and deleting it on request. Practical controls: automated classification of PII columns, masking or tokenising sensitive values for most users, row- and column-level security, encryption at rest and in transit, retention policies that delete old data, and audit logs of who accessed what.",
        code: `-- Column masking example (SQL Server / Azure SQL Dynamic Data Masking)
ALTER TABLE dbo.Customers
ALTER COLUMN Email ADD MASKED WITH (FUNCTION = 'email()');
-- Users without UNMASK permission see aXXX@XXXX.com`,
      },
      {
        heading: "Common Traps",
        content:
          "Treating governance as a one-off documentation project — catalogs go stale unless metadata is captured automatically. No clear owner, so nobody can approve access or answer questions. Copying production PII into development environments, where far more people have access and security is looser. Masking data in the warehouse but leaving it unmasked in the lake files underneath, so anyone who can read the lake sees the raw values. Deleting a customer from one table while copies remain in other zones and backups.",
      },
    ],
  },
];
