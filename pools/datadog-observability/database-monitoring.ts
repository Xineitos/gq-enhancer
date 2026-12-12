import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "database-monitoring",
  "idPrefix": "dd.dbm",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"Which query does this return?","options":["order_by_id, 2000000","monthly_report, 4000","customer_by_email, 750000","monthly_report, 120000"],"correct":0,"explanation":"1,000,000 x 2 = 2,000,000 ms beats 750,000 and 120,000: the cheap query called a million times costs the most in total.","code":"-- query_stats:  query_name | calls   | mean_ms\n--   order_by_id             | 1000000 | 2\n--   monthly_report          | 30      | 4000\n--   customer_by_email       | 50000   | 15\nSELECT query_name, calls * mean_ms AS total_ms\nFROM query_stats\nORDER BY total_ms DESC\nLIMIT 1;"},
    {"section":"Why should you know this?","question":"Sorted by mean time instead of total, which query comes first, and why is that misleading?","options":["order_by_id; it is called the most often","customer_by_email; it sits in the middle","monthly_report; it costs the least in total","monthly_report; it also has the most total time"],"correct":2,"explanation":"The report has the highest per-call time (4000 ms) but only 120,000 ms in total; sort by total time to find the real cost.","code":"-- query_stats:  query_name | calls   | mean_ms\n--   order_by_id             | 1000000 | 2\n--   monthly_report          | 30      | 4000\n--   customer_by_email       | 50000   | 15\nSELECT query_name, mean_ms\nFROM query_stats\nORDER BY mean_ms DESC\nLIMIT 1;"},
    {"section":"Why should you know this?","question":"What is the next step the lesson describes for this trace?","options":["Restart Postgres to clear the slow span","Jump to the exact SQL in DBM and open its explain plan","Add a @Trace annotation to the repository","Raise the connection pool size and redeploy"],"correct":1,"explanation":"Use case 2: a trace shows a 2-second span and you jump straight to the exact SQL and its explain plan.","code":"GET /order                 order-service   2150 ms\n  OrderRepository.search   order-service   2100 ms\n    postgres.query         orders-db       2050 ms\n      sql: SELECT * FROM orders WHERE note LIKE ?\n(DD_DBM_PROPAGATION_MODE=full is set)"},
    {"section":"Why should you know this?","question":"Which costs more database time per day?","options":["A: 300 s a day vs 40 s for B","They are equal at 300 s a day","A, because each run takes 7,500 times longer","B: 4,000 s a day vs 300 s for A"],"correct":3,"explanation":"4 ms x 1,000,000 = 4,000 s versus 30 s x 10 = 300 s; the frequent query costs more, which is why you sort by total time.","code":"Ticket A: \"The monthly report is slow!\"\n  30 s per run, run 10 times a day\nTicket B: (nobody complains)\n  product lookup, 4 ms per call, 1,000,000 calls a day\nWhich one should be optimized first?"},
    {"section":"Why should you know this?","question":"What does Database Monitoring show that the lesson highlights?","options":["Whether the server is up, and its uptime and restarts","The disk size of each table and database over time","The slow queries, their plans and which service sent them","The users who logged in, and from which hosts"],"correct":2,"explanation":"DBM shows the actual slow queries, their explain plans and which service sent them."},
    {"section":"Why should you know this?","question":"In the lesson's third use case, what fixes the slow LIKE query?","options":["Adding an index so it stops scanning every row","Raising the cache hit rate","Sorting the query list by total time","Turning on DD_DBM_PROPAGATION_MODE=full"],"correct":0,"explanation":"An unindexed LIKE query does a sequential scan over 100,000 rows until you add an index."},
    {"section":"Concepts","question":"Which items in this list need DBM, not just the basic integration?","options":["1, 3 and 5","1, 2 and 4","All six come with the basic integration","2, 4 and 6"],"correct":3,"explanation":"The integration gives health metrics (connections, cache hit rate, replication lag); DBM adds query samples, explain plans, wait events and active sessions.","code":"1. number of connections\n2. normalized query samples\n3. cache hit rate\n4. explain plans\n5. replication lag\n6. wait events and active sessions"},
    {"section":"Concepts","question":"What does the first line add for this service?","options":["It turns on DBM inside the Postgres check","SQL queries carry the trace ID","It sends every SQL statement to the logs","It makes the Agent connect as the datadog user"],"correct":1,"explanation":"With DD_DBM_PROPAGATION_MODE=full on the Java tracer, each SQL query carries the trace ID, so you can jump between trace and query.","code":"export DD_DBM_PROPAGATION_MODE=full\njava -javaagent:./dd-java-agent.jar \\\n  -Ddd.service=order-service -Ddd.env=lab \\\n  -Ddd.version=1.0.0 \\\n  -jar order-service.jar"},
    {"section":"Concepts","question":"Which query does this return, and what does it point to?","options":["by_note; it reads far more rows than it returns","by_id; it returns the most rows","by_customer; half its rows are wasted","by_note; it returns the fewest rows, so it is fast"],"correct":0,"explanation":"by_note examines 100,000 rows to return 12; a big gap between rows examined and returned is a sign of a missing index.","code":"-- stats: query_name | rows_examined | rows_returned\n--   by_id            | 1000          | 1000\n--   by_note          | 100000        | 12\n--   by_customer      | 5000          | 2500\nSELECT query_name\nFROM stats\nORDER BY rows_examined * 1.0 / rows_returned DESC\nLIMIT 1;"},
    {"section":"Concepts","question":"Into how many normalized queries do these statements group?","options":["5","4","3","2"],"correct":3,"explanation":"Normalizing replaces the literal values, leaving WHERE id = ? and WHERE customer = ?.","code":"SELECT * FROM orders WHERE id = 17;\nSELECT * FROM orders WHERE id = 942;\nSELECT * FROM orders WHERE customer = 'ana';\nSELECT * FROM orders WHERE id = 5;\nSELECT * FROM orders WHERE customer = 'bo';"},
    {"section":"Concepts","question":"What does this excerpt from pg_stat_activity show?","options":["A healthy database with no waiting","Lock waits: sessions blocked by another transaction","A missing index causing a sequential scan","Replication lag on a read replica"],"correct":1,"explanation":"DBM shows wait events and active sessions from pg_stat_activity; here three sessions wait on a lock.","code":"pid   state    wait_event_type  wait_event     query\n4101  active   Lock             transactionid  UPDATE orders SET ...\n4102  active   Lock             transactionid  UPDATE orders SET ...\n4103  active   Lock             transactionid  UPDATE orders SET ...\n4099  idle in transaction                      UPDATE orders SET ..."},
    {"section":"Concepts","question":"Which signal from the lesson does this app log point to?","options":["Low cache hit rate","Replication lag","Rows examined vs rows returned","Connection pool saturation"],"correct":3,"explanation":"All connections are busy and requests wait for one; connection pool saturation is on the lesson's what-to-watch list.","code":"HikariPool-1 - Pool stats (total=10, active=10, idle=0, waiting=37)\nHikariPool-1 - Connection is not available, request timed out\nHikariPool-1 - Pool stats (total=10, active=10, idle=0, waiting=41)\nHikariPool-1 - Connection is not available, request timed out\nGET /order 500 after 30012 ms"},
    {"section":"Concepts","question":"What does this explain plan show?","options":["An index scan using the note index","A lock wait on the orders table","A full scan of every row to find a few","A query that returned 100,000 rows"],"correct":2,"explanation":"Seq Scan reads all 100,000 rows and the filter throws almost all away: the unindexed LIKE '%x%' from the lesson.","code":"Seq Scan on orders  (rows=100000)\n  Filter: (note ~~ '%x%'::text)\n  Rows Removed by Filter: 99988\nPlanning Time: 0.1 ms\nExecution Time: 412.7 ms"},
    {"section":"Concepts","question":"Which item on this DBM checklist is not something the lesson tells you to watch?","options":["Per-call time only","Lock waits","Connection pool saturation","Rows examined vs rows returned"],"correct":0,"explanation":"The lesson says to watch queries by total time, not just per-call time.","code":"[ ] queries by total time\n[ ] lock waits\n[ ] connection pool saturation\n[ ] rows examined vs rows returned\n[ ] per-call time only, ignoring how often a query runs"},
    {"section":"Concepts","question":"Which statement is false?","options":["The basic integration gives connections, cache hit rate and replication lag","DBM adds normalized query samples and explain plans","DBM shows wait events and active sessions","The basic integration already includes explain plans"],"correct":3,"explanation":"Explain plans are query-level data that only DBM adds."},
    {"section":"Concepts","question":"Where is DD_DBM_PROPAGATION_MODE=full set?","options":["In conf.d/postgres.d/conf.yaml, next to dbm: true","On the Java tracer of the application","In postgresql.conf, next to shared_preload_libraries","In datadog.yaml, under logs_enabled"],"correct":1,"explanation":"The setting goes on the Java tracer, so each SQL query the app sends carries the trace ID."},
    {"section":"Concepts","question":"Which two system views does the lesson say the Agent reads?","options":["pg_stat_statements and pg_stat_activity","pg_tables and pg_roles","pg_settings and pg_indexes","information_schema.tables and pg_class"],"correct":0,"explanation":"The Agent connects as a read-only datadog user and reads system views such as pg_stat_statements and pg_stat_activity."},
    {"section":"Concepts","question":"A team has only the basic Postgres integration and wants to know which service sent a slow query. What do they need?","options":["A higher cache hit rate on the database","More replication lag metrics from the integration","DBM, ideally with trace propagation from the app","A second Agent installed on the database host"],"correct":2,"explanation":"The integration only gives health metrics; DBM shows the slow queries and which service sent them, and propagation links them to traces."},
    {"section":"Concepts","question":"Which of these is not query-level data that DBM adds?","options":["Normalized query samples","Replication lag","Explain plans","Wait events"],"correct":1,"explanation":"Replication lag is a health metric from the basic integration; DBM adds samples, explain plans, wait events and active sessions."},
    {"section":"Agent configuration for Postgres","question":"Connections and cache hit rate show up, but no query samples or explain plans. What is missing?","options":["port: 5433","username: postgres","logs_enabled: true","dbm: true"],"correct":3,"explanation":"Without dbm: true the check only gives integration health metrics; DBM adds the query-level data.","code":"init_config:\ninstances:\n  - host: localhost\n    port: 5432\n    username: datadog\n    password: <password>\n    tags: [env:lab, service:orders-db]"},
    {"section":"Agent configuration for Postgres","question":"This config works, but how does it differ from the lesson?","options":["dbm: true should be dbm: full","port 5432 is the MySQL port","It logs in as the superuser","init_config must not be empty"],"correct":2,"explanation":"The Agent should connect as a read-only datadog user, created with the grants from Datadog's setup page.","code":"init_config:\ninstances:\n  - host: localhost\n    port: 5432\n    username: postgres\n    password: <superuser password>\n    dbm: true"},
    {"section":"Agent configuration for Postgres","question":"The Agent reports the postgres check as broken after this edit. What is wrong?","options":["username is indented differently from the other keys","init_config must be indented under instances","host must not start with a dash","dbm: true must be the first key"],"correct":0,"explanation":"YAML depends on indentation; username is one space off, so the instance is broken.","code":"init_config:\ninstances:\n  - host: localhost\n    port: 5432\n   username: datadog\n    password: <password>\n    dbm: true"},
    {"section":"Agent configuration for Postgres","question":"A colleague put the Postgres check here. Where does it belong?","options":["/etc/postgresql/postgresql.conf","/etc/datadog-agent/conf.d/postgres.yaml","/var/lib/postgresql/datadog.yaml","/etc/datadog-agent/conf.d/postgres.d/conf.yaml"],"correct":3,"explanation":"The Postgres check with DBM goes in /etc/datadog-agent/conf.d/postgres.d/conf.yaml.","code":"# /etc/datadog-agent/datadog.yaml\napi_key: <key>\npostgres:\n  instances:\n    - host: localhost\n      dbm: true"},
    {"section":"Agent configuration for Postgres","question":"Which tags will the postgres check's data carry?","options":["env:lab only","env:lab and service:orders-db","service:datadog and env:lab","No tags; tags only go in datadog.yaml"],"correct":1,"explanation":"The tags list on the instance adds env:lab and service:orders-db.","code":"init_config:\ninstances:\n  - host: localhost\n    port: 5432\n    username: datadog\n    password: <password>\n    dbm: true\n    tags: [env:lab, service:orders-db]"},
    {"section":"Agent configuration for Postgres","question":"The check keeps failing to connect. Based on this output, which line must change?","options":["port: 5433 to port: 5432","host: localhost to host: 0.0.0.0","username: datadog to username: postgres","dbm: true to dbm: false"],"correct":0,"explanation":"Postgres listens on 5432, the port in the lesson's config; the check points at 5433.","code":"$ ss -ltn | grep 543\nLISTEN 0 244 127.0.0.1:5432 0.0.0.0:*\n$ grep port /etc/datadog-agent/conf.d/postgres.d/conf.yaml\n    port: 5433\n$ sudo datadog-agent status | grep -A1 postgres"},
    {"section":"Agent configuration for Postgres","question":"How many Postgres instances does this check monitor?","options":["1, because only the first has dbm: true","4, one per host and port pair","2, one per list item under instances","0, because init_config is empty"],"correct":2,"explanation":"Each \"- host:\" item under instances is one database the check connects to.","code":"init_config:\ninstances:\n  - host: localhost\n    port: 5432\n    username: datadog\n    dbm: true\n  - host: 10.0.1.25\n    port: 5432\n    username: datadog"},
    {"section":"Agent configuration for Postgres","question":"The student edited the config and then ran these commands. Why is the check still not running with DBM?","options":["Postgres must be restarted twice","They restarted Postgres, not the Agent","dbm: true only works after a reboot","conf.yaml changes need a flare first"],"correct":1,"explanation":"Lab step 4: restart the Agent and confirm the postgres check is OK; restarting Postgres does not reload the Agent's config.","code":"sudo vi /etc/datadog-agent/conf.d/postgres.d/conf.yaml\n# added: dbm: true\nsudo systemctl restart postgresql\nsudo datadog-agent status | grep -A2 postgres\n# postgres check still shows the old config"},
    {"section":"Agent configuration for Postgres","question":"In the lesson's Postgres check, which value tells it which user to log in as?","options":["tags","dbm","init_config","username"],"correct":3,"explanation":"username: datadog is the read-only monitoring user the Agent connects as."},
    {"section":"Agent configuration for Postgres","question":"Which file and value turn DBM on for Postgres?","options":["datadog.yaml, with dbm_enabled: true","postgresql.conf, with dbm = on","conf.d/postgres.d/conf.yaml, with dbm: true","conf.d/dbm.d/conf.yaml, with postgres: true"],"correct":2,"explanation":"The Postgres check with DBM turned on lives in /etc/datadog-agent/conf.d/postgres.d/conf.yaml and uses dbm: true."},
    {"section":"Hands-on lab: find and fix a slow query","question":"DBM has no query stats after this postgresql.conf edit. Why?","options":["pg_stat_statements is commented out","port must be 5433 for DBM","listen_addresses must be '*'","max_connections must be 1"],"correct":0,"explanation":"Lab step 1 sets shared_preload_libraries = 'pg_stat_statements' (and restarts Postgres); here it is commented out.","code":"# postgresql.conf\nlisten_addresses = 'localhost'\nport = 5432\n#shared_preload_libraries = 'pg_stat_statements'\nmax_connections = 100"},
    {"section":"Hands-on lab: find and fix a slow query","question":"The student ran only these lines from the setup page. Which part is still missing?","options":["The CREATE USER datadog statement","The GRANT pg_monitor TO datadog statement","A second user named datadog_admin","The explain-plan function"],"correct":3,"explanation":"The setup page gives CREATE USER datadog, GRANT pg_monitor TO datadog and an explain-plan function.","code":"CREATE USER datadog WITH password '<password>';\nGRANT pg_monitor TO datadog;\n-- the rest of the setup page was skipped\nSELECT rolname FROM pg_roles\nWHERE rolname = 'datadog';"},
    {"section":"Hands-on lab: find and fix a slow query","question":"How many rows does this query examine, and how many does it return?","options":["Examines 2, returns 2","Examines 8, returns 2","Examines 8, returns 8","Examines 1, returns 1"],"correct":1,"explanation":"With no index and a leading wildcard, every row is scanned (8), and only 'xy' and 'zx' match (2): the lab's bad query in miniature.","code":"-- orders(id, note) holds 8 rows; notes:\n--   'a', 'xy', 'b', 'c', 'zx', 'd', 'e', 'f'\n-- no index on note\nSELECT id, note\nFROM orders\nWHERE note LIKE '%x%';"},
    {"section":"Hands-on lab: find and fix a slow query","question":"Why is this repository method the lab's \"deliberately bad\" query?","options":["A LIKE '%x%' on an unindexed column scans all rows","It uses Spring Data JPA instead of plain JDBC","@Query hides the SQL from Database Monitoring","It returns a List instead of a single Order"],"correct":0,"explanation":"Lab step 5 adds a LIKE '%x%' on an unindexed column over 100,000 rows, which forces a sequential scan.","code":"public interface OrderRepository extends JpaRepository<Order, Long> {\n    @Query(\"SELECT o FROM Order o WHERE o.note LIKE %:x%\")\n    List<Order> search(@Param(\"x\") String x);\n}\n// orders has 100,000 rows; note has no index"},
    {"section":"Hands-on lab: find and fix a slow query","question":"What should this status excerpt show before you move on?","options":["The check failed, so Postgres must be reinstalled","DBM is off, because the status shows no plans","The postgres check is OK, so step 4 is done","The Agent must be flared to support first"],"correct":2,"explanation":"Lab step 4: restart the Agent and confirm the postgres check is OK in sudo datadog-agent status.","code":"$ sudo datadog-agent status\n  postgres (15.x)\n  ---------------\n    Instance ID: postgres:abc123 [OK]\n    Total Runs: 12"},
    {"section":"Hands-on lab: find and fix a slow query","question":"What is the right order for these lab steps?","options":["a, b, c, d, e","b, c, a, d, e","c, b, a, d, e","b, a, d, c, e"],"correct":1,"explanation":"Load pg_stat_statements, create the user, configure the check, restart the Agent, then find the query.","code":"a) configure conf.d/postgres.d/conf.yaml with dbm: true\nb) set shared_preload_libraries and restart Postgres\nc) create the datadog user and grants\nd) restart the Agent and check status\ne) find the bad query in APM > Database Monitoring"},
    {"section":"Hands-on lab: find and fix a slow query","question":"Which shell step must follow this edit?","options":["sudo datadog-agent flare","sudo datadog-agent configcheck","Nothing; Postgres reads it on the next query","sudo systemctl restart postgresql"],"correct":3,"explanation":"Lab step 1: set shared_preload_libraries in postgresql.conf and restart Postgres.","code":"sudo sed -i \\\n  \"s/^#shared_preload_libraries.*/shared_preload_libraries = 'pg_stat_statements'/\" \\\n  /etc/postgresql/16/main/postgresql.conf\ngrep shared_preload /etc/postgresql/16/main/postgresql.conf\n# next step?"},
    {"section":"Hands-on lab: find and fix a slow query","question":"In the lab, where do you find the bad query and its explain plan?","options":["Logs > Explorer, searching for SELECT","Infrastructure > Processes, under postgres","APM > Database Monitoring","APM > Service Map, on the orders-db node"],"correct":2,"explanation":"Lab step 6: in APM > Database Monitoring, find the bad query and open its explain plan."},
    {"section":"Hands-on lab: find and fix a slow query","question":"What does the explain plan of the lab's bad query show before the fix?","options":["A sequential scan","An index scan on the note column","A lock wait on orders","A replication delay"],"correct":0,"explanation":"Lab step 6: open the explain plan and see the sequential scan, then add an index."},
    {"section":"Hands-on lab: find and fix a slow query","question":"After adding the index in the lab, how do you know it worked?","options":["The Agent status turns from OK to WARNING","The query disappears from Database Monitoring","pg_stat_statements is no longer needed","The query's duration drops in DBM"],"correct":3,"explanation":"Lab step 6 ends with adding an index and watching the duration drop."},
    {"section":"Hands-on lab: find and fix a slow query","question":"Which framework does the lab use to point order-service at Postgres?","options":["Hibernate Envers only","Spring Data JPA","MyBatis with XML mappers","Plain JDBC with no framework"],"correct":1,"explanation":"Lab step 5: point order-service at Postgres with Spring Data JPA."},
  ] as SeedQuestion[]).map(retireAt([17,20,23,25,32,33,34,36,38,39,41,42,45,46,47])),
};
