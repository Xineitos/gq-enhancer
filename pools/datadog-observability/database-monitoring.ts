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
      "options": [
        "Health metrics like connections, cache hit rate and replication lag",
        "Explain plans",
        "Query samples",
        "Wait events per query"
      ],
      "correct": 0,
      "explanation": "Integration level."
    },
    {
      "section": "Concepts",
      "question": "What does DBM add beyond the integration?",
      "options": [
        "Query samples, explain plans, wait events and active sessions",
        "Only CPU",
        "Only disk space",
        "Only uptime"
      ],
      "correct": 0,
      "explanation": "Query level."
    },
    {
      "section": "Concepts",
      "question": "Which Postgres extension does DBM rely on?",
      "options": [
        "postgis",
        "pgcrypto",
        "pg_stat_statements",
        "uuid-ossp"
      ],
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
      "options": [
        "As a read-only datadog user",
        "As the superuser",
        "Through SSH",
        "Anonymously"
      ],
      "correct": 0,
      "explanation": "Least privilege."
    },
    {
      "section": "Concepts",
      "question": "Which tracer setting links SQL queries to traces?",
      "options": [
        "DD_LOGS=off",
        "DD_SITE=eu",
        "DD_PROFILING=false",
        "DD_DBM_PROPAGATION_MODE=full"
      ],
      "correct": 3,
      "explanation": "Trace context in SQL."
    },
    {
      "section": "Concepts",
      "question": "What does propagating trace context into SQL let you do?",
      "options": [
        "Encrypt queries",
        "Skip indexes",
        "Jump from a slow trace to the exact query and back",
        "Delete slow queries"
      ],
      "correct": 2,
      "explanation": "Two-way link."
    },
    {
      "section": "Concepts",
      "question": "Why sort queries by total time instead of average?",
      "options": [
        "Averages are always wrong",
        "A fast query called millions of times can cost more than one slow query",
        "Total time is smaller",
        "It's the default only"
      ],
      "correct": 1,
      "explanation": "Aggregate impact."
    },
    {
      "section": "Concepts",
      "question": "Which signals should you watch in DBM?",
      "options": [
        "Total time, lock waits, pool saturation, rows examined vs returned",
        "Only uptime",
        "Only disk size",
        "Only user count"
      ],
      "correct": 0,
      "explanation": "What to watch."
    },
    {
      "section": "Concepts",
      "question": "Many rows examined but few returned suggests?",
      "options": [
        "A healthy query",
        "Too much cache",
        "A network issue",
        "A missing index or inefficient query"
      ],
      "correct": 3,
      "explanation": "Scan waste."
    },
    {
      "section": "Concepts",
      "question": "What is an explain plan?",
      "options": [
        "A backup",
        "A log level",
        "A dashboard",
        "How the database will execute a query"
      ],
      "correct": 3,
      "explanation": "Execution strategy."
    },
    {
      "section": "Concepts",
      "question": "A sequential scan over 100,000 rows in a plan usually means?",
      "options": [
        "Perfect performance",
        "No usable index for the filter",
        "Cache is full",
        "Replication lag"
      ],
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
      "options": [
        "Scheduled jobs",
        "Alerts",
        "What a query session is waiting on, like locks or I/O",
        "Dashboards"
      ],
      "correct": 2,
      "explanation": "Waiting time."
    },
    {
      "section": "Concepts",
      "question": "Lock waits in DBM indicate?",
      "options": [
        "Fast queries",
        "Idle database",
        "Sessions blocked by other transactions",
        "Healthy cache"
      ],
      "correct": 2,
      "explanation": "Contention."
    },
    {
      "section": "Concepts",
      "question": "Connection pool saturation means?",
      "options": [
        "Too many idle connections",
        "Disk full",
        "Cache hit 100%",
        "The app has no free connections and requests wait"
      ],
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
      "options": [
        "A deleted query",
        "A backup query",
        "A query with literal values replaced so similar queries group together",
        "An encrypted query"
      ],
      "correct": 2,
      "explanation": "Grouping."
    },
    {
      "section": "Agent configuration for Postgres",
      "question": "Where is the Postgres check configured?",
      "options": [
        "/etc/datadog-agent/conf.d/postgres.d/conf.yaml",
        "/etc/postgresql/datadog.conf",
        "datadog.yaml only",
        "/var/log/postgres"
      ],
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
      "options": [
        "env:lab and service:orders-db",
        "prod only",
        "none",
        "owner:root"
      ],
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
      "options": [
        "shared_preload_libraries = 'pg_stat_statements'",
        "max_connections = 1",
        "log_statement = none",
        "fsync = off"
      ],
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
      "options": [
        "Stack Overflow",
        "The Agent log",
        "AWS console",
        "Datadog's Postgres DBM setup page"
      ],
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
      "options": [
        "Open the Host Map colour",
        "sudo datadog-agent status shows postgres OK",
        "Check billing",
        "Run ls"
      ],
      "correct": 1,
      "explanation": "Status."
    },
    {
      "section": "Hands-on lab: find and fix a slow query",
      "question": "Which framework connects order-service to Postgres?",
      "options": [
        "React",
        "Spring Data JPA",
        "Django",
        "Rails"
      ],
      "correct": 1,
      "explanation": "Java ORM."
    },
    {
      "section": "Hands-on lab: find and fix a slow query",
      "question": "What bad query does the lab add?",
      "options": [
        "SELECT 1",
        "LIKE '%x%' on an unindexed column over 100,000 rows",
        "Primary key lookup",
        "COUNT on an empty table"
      ],
      "correct": 1,
      "explanation": "Deliberately slow."
    },
    {
      "section": "Hands-on lab: find and fix a slow query",
      "question": "Where do you find the bad query?",
      "options": [
        "APM > Database Monitoring",
        "Logs > Pipelines",
        "Synthetics",
        "Host Map"
      ],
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
      "options": [
        "Databases are never slow",
        "Only CSS matters",
        "Slow apps are very often slow databases",
        "Networks are always the cause"
      ],
      "correct": 2,
      "explanation": "Common bottleneck."
    },
    {
      "section": "Concepts",
      "question": "A trace shows a 2-second DB span. Next step with DBM?",
      "options": [
        "Jump to the exact SQL and its explain plan",
        "Restart the app",
        "Add CPU",
        "Ignore it"
      ],
      "correct": 0,
      "explanation": "Trace-to-query."
    },
    {
      "section": "Concepts",
      "question": "Why use a read-only monitoring user?",
      "options": [
        "It's faster",
        "Required by Java",
        "No reason",
        "Monitoring must never change data"
      ],
      "correct": 3,
      "explanation": "Safety."
    },
    {
      "section": "Concepts",
      "question": "Replication lag is an example of what?",
      "options": [
        "An integration health metric",
        "An explain plan",
        "A trace",
        "A log pipeline"
      ],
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
      "options": [
        "The Agent runs an explain function with the datadog user",
        "By the app developers manually",
        "From backups",
        "From RUM"
      ],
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
      "options": [
        "One huge query",
        "No queries",
        "A lock",
        "One small query executed many times per request"
      ],
      "correct": 3,
      "explanation": "Call count."
    },
    {
      "section": "Concepts",
      "question": "Why does DBM need trace propagation mode full for linking?",
      "options": [
        "It encrypts SQL",
        "It speeds queries",
        "The trace ID must travel with each SQL statement",
        "It disables logs"
      ],
      "correct": 2,
      "explanation": "Context in SQL comments."
    },
    {
      "section": "Concepts",
      "question": "Which metric would show the app waiting for connections?",
      "options": [
        "Cache hit ratio",
        "Connection pool saturation",
        "Disk free",
        "Row count"
      ],
      "correct": 1,
      "explanation": "Pool metric."
    },
    {
      "section": "Concepts",
      "question": "What is an index for?",
      "options": [
        "Backing up data",
        "Encrypting rows",
        "Finding rows without scanning the whole table",
        "Logging queries"
      ],
      "correct": 2,
      "explanation": "Fast lookup."
    },
    {
      "section": "Agent configuration for Postgres",
      "question": "Where should the datadog user's password come from in real setups?",
      "options": [
        "Public README",
        "Code comments",
        "A secret, not plain text in Git",
        "Dashboard notes"
      ],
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
      "options": [
        "Only CPU",
        "Only memory",
        "Synthetics",
        "Wait events and lock waits"
      ],
      "correct": 3,
      "explanation": "Contention data."
    },
    {
      "section": "Concepts",
      "question": "A query is 5 ms but runs 2 million times a day. Is it worth optimizing?",
      "options": [
        "Never",
        "Only if it errors",
        "Only on Sundays",
        "Possibly yes, its total time may be the largest"
      ],
      "correct": 3,
      "explanation": "Total time."
    },
    {
      "section": "Hands-on lab: find and fix a slow query",
      "question": "After adding an index, what plan change do you expect?",
      "options": [
        "Index scan instead of sequential scan",
        "More sequential scans",
        "No plan",
        "A lock"
      ],
      "correct": 0,
      "explanation": "Plan improvement."
    }
  ]
};
