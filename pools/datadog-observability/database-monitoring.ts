import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "database-monitoring",
  "idPrefix": "dd.dbm",
  "questions": [
    {
      "section": "Concepts",
      "question": "What does the basic Postgres integration give you?",
      "options": ["Health metrics: connections, cache hits, replication lag", "Explain plans for every slow query the database runs", "Query samples showing the full SQL text of each query", "Wait events broken down for every individual query"],
      "correct": 0,
      "explanation": "Integration level."
    },
    {
      "section": "Concepts",
      "question": "What does DBM add beyond the integration?",
      "options": ["Query samples, explain plans, wait events, sessions", "Only CPU usage on the database host itself", "Only disk space used by each of the databases", "Only uptime and the restart history of the server"],
      "correct": 0,
      "explanation": "Query level."
    },
    {
      "section": "Concepts",
      "question": "Which Postgres extension does DBM rely on?",
      "options": ["postgis, for spatial query stats", "pgcrypto, for encrypted stats", "pg_stat_statements", "uuid-ossp, for query ids"],
      "correct": 2,
      "explanation": "Query stats."
    },
    {
      "section": "Concepts",
      "question": "Which system view shows active sessions?",
      "options": [
        "pg_tables",
        "pg_roles",
        "information_schema.columns",
        "pg_stat_activity"
      ],
      "correct": 3,
      "explanation": "Activity."
    },
    {
      "section": "Concepts",
      "question": "How does the Agent connect to the database?",
      "options": ["As a read-only datadog user", "As the database superuser account", "Through an SSH tunnel to the host", "Anonymously, with no credentials"],
      "correct": 0,
      "explanation": "Least privilege."
    },
    {
      "section": "Concepts",
      "question": "Which tracer setting links SQL queries to traces?",
      "options": ["DD_LOGS_INJECTION=false", "DD_SITE=datadoghq.eu", "DD_PROFILING_ENABLED=false", "DD_DBM_PROPAGATION_MODE=full"],
      "correct": 3,
      "explanation": "Trace context in SQL."
    },
    {
      "section": "Concepts",
      "question": "What does propagating trace context into SQL let you do?",
      "options": ["Encrypt every query the app sends", "Skip indexes on traced queries", "Jump from a slow trace to its exact query", "Delete slow queries automatically"],
      "correct": 2,
      "explanation": "Two-way link."
    },
    {
      "section": "Concepts",
      "question": "Why sort queries by total time instead of average?",
      "options": ["Averages are always wrong for SQL", "A fast query run millions of times can cost the most", "Total time is smaller and easier to read", "It's only the default sort order in DBM"],
      "correct": 1,
      "explanation": "Aggregate impact."
    },
    {
      "section": "Concepts",
      "question": "Which signals should you watch in DBM?",
      "options": ["Total time, lock waits, pool use, rows read vs returned", "Only uptime and restarts of the database server", "Only disk size and how fast it grows over time", "Only the number of users connected at any time"],
      "correct": 0,
      "explanation": "What to watch."
    },
    {
      "section": "Concepts",
      "question": "Many rows examined but few returned suggests?",
      "options": ["A healthy, well-indexed query", "Too much memory given to the cache", "A network issue between app and DB", "A missing index or inefficient query"],
      "correct": 3,
      "explanation": "Scan waste."
    },
    {
      "section": "Concepts",
      "question": "What is an explain plan?",
      "options": ["A backup of the database's tables", "A log level for the database server", "A dashboard of query performance", "How the database will execute a query"],
      "correct": 3,
      "explanation": "Execution strategy."
    },
    {
      "section": "Concepts",
      "question": "A sequential scan over 100,000 rows in a plan usually means?",
      "options": ["Perfect performance for the query", "No usable index for the filter", "The cache is full and must be cleared", "Replication lag on the primary"],
      "correct": 1,
      "explanation": "Full scan."
    },
    {
      "section": "Concepts",
      "question": "Which query pattern defeats a normal B-tree index?",
      "options": [
        "Equality on an indexed column",
        "Primary key lookup",
        "LIMIT 1",
        "LIKE '%x%' with a leading wildcard"
      ],
      "correct": 3,
      "explanation": "Leading wildcard."
    },
    {
      "section": "Concepts",
      "question": "What are wait events?",
      "options": ["Scheduled jobs that run in the database", "Alerts raised when a query is slow", "What a session is waiting on, e.g. locks or I/O", "Dashboards showing queries over time"],
      "correct": 2,
      "explanation": "Waiting time."
    },
    {
      "section": "Concepts",
      "question": "Lock waits in DBM indicate?",
      "options": ["Fast queries that finish instantly", "An idle database with no traffic", "Sessions blocked by other transactions", "A healthy cache with high hit rates"],
      "correct": 2,
      "explanation": "Contention."
    },
    {
      "section": "Concepts",
      "question": "Connection pool saturation means?",
      "options": ["Too many idle connections are open", "The database's disk is full", "The cache hit rate is at 100%", "No free connections, so requests wait"],
      "correct": 3,
      "explanation": "Pool limits."
    },
    {
      "section": "Concepts",
      "question": "Which databases have DBM support mentioned?",
      "options": [
        "Postgres and MySQL",
        "Only Excel",
        "Only Redis",
        "None"
      ],
      "correct": 0,
      "explanation": "Relational DBs."
    },
    {
      "section": "Concepts",
      "question": "What is a normalized query?",
      "options": ["A query that was deleted from the logs", "A backup copy of the query text", "Literals replaced so similar queries group", "An encrypted version of the query"],
      "correct": 2,
      "explanation": "Grouping."
    },
    {
      "section": "Agent configuration for Postgres",
      "question": "Where is the Postgres check configured?",
      "options": ["/etc/datadog-agent/conf.d/postgres.d/conf.yaml", "/etc/postgresql/16/main/datadog.conf", "datadog.yaml only, under a postgres key", "/var/log/postgresql/datadog/check.yaml"],
      "correct": 0,
      "explanation": "Check config."
    },
    {
      "section": "Agent configuration for Postgres",
      "question": "Which setting turns DBM on in the check?",
      "options": [
        "dbm: true",
        "dbm: off",
        "explain: maybe",
        "deep: yes"
      ],
      "correct": 0,
      "explanation": "Enable DBM."
    },
    {
      "section": "Agent configuration for Postgres",
      "question": "Which username does the check use?",
      "options": [
        "postgres",
        "root",
        "datadog",
        "admin"
      ],
      "correct": 2,
      "explanation": "Dedicated user."
    },
    {
      "section": "Agent configuration for Postgres",
      "question": "Which tags does the example add?",
      "options": ["env:lab and service:orders-db", "env:prod only, with no service tag", "None — tags come from the host", "owner:root and team:dba"],
      "correct": 0,
      "explanation": "Tagging."
    },
    {
      "section": "Agent configuration for Postgres",
      "question": "Default Postgres port in the example?",
      "options": [
        "3306",
        "1433",
        "5432",
        "8126"
      ],
      "correct": 2,
      "explanation": "Postgres port."
    },
    {
      "section": "Hands-on lab: find and fix a slow query",
      "question": "Which setting must be added to postgresql.conf?",
      "options": ["shared_preload_libraries = 'pg_stat_statements'", "max_connections = 1 to limit the monitoring load", "log_statement = 'none' to keep query text private", "fsync = off so that writes are noticeably faster"],
      "correct": 0,
      "explanation": "Load the extension."
    },
    {
      "section": "Hands-on lab: find and fix a slow query",
      "question": "What must you do after changing shared_preload_libraries?",
      "options": [
        "Nothing",
        "Restart Postgres",
        "Reboot the laptop only",
        "Reinstall the Agent"
      ],
      "correct": 1,
      "explanation": "Restart required."
    },
    {
      "section": "Hands-on lab: find and fix a slow query",
      "question": "Where do you get the exact SQL for the datadog user?",
      "options": ["A Stack Overflow answer for Postgres", "The Agent log after the first run", "The AWS console's RDS page", "Datadog's Postgres DBM setup page"],
      "correct": 3,
      "explanation": "Official grants."
    },
    {
      "section": "Hands-on lab: find and fix a slow query",
      "question": "Which role is granted to the datadog user?",
      "options": [
        "pg_monitor",
        "superuser",
        "pg_write_all_data",
        "owner"
      ],
      "correct": 0,
      "explanation": "Monitoring role."
    },
    {
      "section": "Hands-on lab: find and fix a slow query",
      "question": "How do you confirm the postgres check works?",
      "options": ["Check the colour on the Host Map", "sudo datadog-agent status shows postgres OK", "Check the billing page for DBM hosts", "Run ls in the conf.d directory"],
      "correct": 1,
      "explanation": "Status."
    },
    {
      "section": "Hands-on lab: find and fix a slow query",
      "question": "Which framework connects order-service to Postgres?",
      "options": ["React, through an API layer", "Spring Data JPA", "Django ORM models", "Rails Active Record"],
      "correct": 1,
      "explanation": "Java ORM."
    },
    {
      "section": "Hands-on lab: find and fix a slow query",
      "question": "What bad query does the lab add?",
      "options": ["SELECT 1 run in a tight loop", "LIKE '%x%' on an unindexed column", "A primary key lookup by order id", "COUNT(*) on an empty table"],
      "correct": 1,
      "explanation": "Deliberately slow."
    },
    {
      "section": "Hands-on lab: find and fix a slow query",
      "question": "Where do you find the bad query?",
      "options": ["APM > Database Monitoring", "Logs > Pipelines", "Synthetics > Tests", "Infrastructure > Host Map"],
      "correct": 0,
      "explanation": "DBM view."
    },
    {
      "section": "Hands-on lab: find and fix a slow query",
      "question": "What fix does the lab apply?",
      "options": [
        "Add an index",
        "Delete the table",
        "Add more Agents",
        "Disable DBM"
      ],
      "correct": 0,
      "explanation": "Index the column."
    },
    {
      "section": "Hands-on lab: find and fix a slow query",
      "question": "What confirms the fix?",
      "options": [
        "CPU rises",
        "More rows scanned",
        "Nothing changes",
        "Query duration drops"
      ],
      "correct": 3,
      "explanation": "Before/after."
    },
    {
      "section": "Why should you know this?",
      "question": "Why focus on databases when apps are slow?",
      "options": ["Databases are never the slow part", "Only CSS rendering matters", "Slow apps are very often slow databases", "Networks are always the cause"],
      "correct": 2,
      "explanation": "Common bottleneck."
    },
    {
      "section": "Concepts",
      "question": "A trace shows a 2-second DB span. Next step with DBM?",
      "options": ["Jump to the exact SQL and its plan", "Restart the app to clear any locks", "Add more CPU to the database host", "Ignore it as a one-off slow request"],
      "correct": 0,
      "explanation": "Trace-to-query."
    },
    {
      "section": "Concepts",
      "question": "Why use a read-only monitoring user?",
      "options": ["It's faster than an admin user", "Java requires a read-only user", "There's no real reason", "Monitoring must never change data"],
      "correct": 3,
      "explanation": "Safety."
    },
    {
      "section": "Concepts",
      "question": "Replication lag is an example of what?",
      "options": ["An integration health metric", "An explain plan for a query", "A trace from the application", "A log pipeline for Postgres"],
      "correct": 0,
      "explanation": "Health metric."
    },
    {
      "section": "Concepts",
      "question": "Cache hit rate low means?",
      "options": [
        "Everything is cached",
        "More reads go to disk",
        "No queries",
        "Faster responses"
      ],
      "correct": 1,
      "explanation": "Disk reads."
    },
    {
      "section": "Concepts",
      "question": "Which DBM view helps see what's running right now?",
      "options": [
        "Billing",
        "Archives",
        "Synthetics",
        "Active sessions"
      ],
      "correct": 3,
      "explanation": "Live activity."
    },
    {
      "section": "Concepts",
      "question": "DBM explain plans are collected how?",
      "options": ["The Agent runs an explain function as datadog", "App developers paste them in manually", "They're read from nightly backups", "They come from RUM browser sessions"],
      "correct": 0,
      "explanation": "Explain function."
    },
    {
      "section": "Hands-on lab: find and fix a slow query",
      "question": "How many rows does the lab table hold?",
      "options": [
        "10",
        "1 billion",
        "0",
        "100,000"
      ],
      "correct": 3,
      "explanation": "Enough to be slow."
    },
    {
      "section": "Concepts",
      "question": "An N+1 query pattern shows up in DBM as?",
      "options": ["One huge query returning every row", "No queries at all for that request", "A lock held by one long transaction", "One small query run many times per request"],
      "correct": 3,
      "explanation": "Call count."
    },
    {
      "section": "Concepts",
      "question": "Why does DBM need trace propagation mode full for linking?",
      "options": ["It encrypts every SQL statement that's sent", "It speeds up each query the app sends to Postgres", "The trace ID must travel with each statement", "It disables query logging so traces stay small"],
      "correct": 2,
      "explanation": "Context in SQL comments."
    },
    {
      "section": "Concepts",
      "question": "Which metric would show the app waiting for connections?",
      "options": ["Cache hit ratio trend", "Connection pool saturation", "Disk free space trend", "Rows returned per query"],
      "correct": 1,
      "explanation": "Pool metric."
    },
    {
      "section": "Concepts",
      "question": "What is an index for?",
      "options": ["Backing up a table's data", "Encrypting the rows in a table", "Finding rows without a full table scan", "Logging every query run"],
      "correct": 2,
      "explanation": "Fast lookup."
    },
    {
      "section": "Agent configuration for Postgres",
      "question": "Where should the datadog user's password come from in real setups?",
      "options": ["A public README in the repo", "Comments in the Agent config", "A secret, not plain text in Git", "Notes on a shared dashboard"],
      "correct": 2,
      "explanation": "Secrets."
    },
    {
      "section": "Concepts",
      "question": "What does 'rows returned' vs 'rows examined' help find?",
      "options": [
        "Disk size",
        "User count",
        "Network latency",
        "Inefficient filtering"
      ],
      "correct": 3,
      "explanation": "Efficiency."
    },
    {
      "section": "Concepts",
      "question": "Which DBM data helps explain a slow lock-heavy period?",
      "options": ["Only CPU usage on the host", "Only memory usage on the host", "Synthetic test results", "Wait events and lock waits"],
      "correct": 3,
      "explanation": "Contention data."
    },
    {
      "section": "Concepts",
      "question": "A query is 5 ms but runs 2 million times a day. Is it worth optimizing?",
      "options": ["Never — 5 ms is already fast", "Only if it starts returning errors", "Only during low-traffic hours", "Possibly — its total time may be the largest"],
      "correct": 3,
      "explanation": "Total time."
    },
    {
      "section": "Hands-on lab: find and fix a slow query",
      "question": "After adding an index, what plan change do you expect?",
      "options": ["Index scan instead of sequential scan", "More sequential scans than before", "No plan at all for the query", "A lock held on the indexed table"],
      "correct": 0,
      "explanation": "Plan improvement."
    }
  ]
};
