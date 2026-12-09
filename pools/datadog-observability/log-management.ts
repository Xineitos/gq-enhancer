import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "log-management",
  "idPrefix": "dd.logs",
  "questions": [
    {
      "section": "Ingest vs index",
      "question": "Difference between ingesting and indexing a log?",
      "options": [
        "Ingest = received and processed; index = stored and searchable (costs more)",
        "Same thing",
        "Index is cheaper",
        "Ingest is search"
      ],
      "correct": 0,
      "explanation": "Cost model."
    },
    {
      "section": "Ingest vs index",
      "question": "What do exclusion filters do?",
      "options": [
        "Delete logs from servers",
        "Block the Agent",
        "Drop noisy logs from indexing while still allowing metrics from them",
        "Encrypt logs"
      ],
      "correct": 2,
      "explanation": "Index control."
    },
    {
      "section": "Ingest vs index",
      "question": "Which logs are typical exclusion candidates?",
      "options": [
        "Errors",
        "Security events",
        "Payments",
        "Health checks and debug logs"
      ],
      "correct": 3,
      "explanation": "Noise."
    },
    {
      "section": "Ingest vs index",
      "question": "Health checks are 40% of volume. What do you do?",
      "options": [
        "Index them all",
        "Delete the app",
        "Add an exclusion filter",
        "Disable the Agent"
      ],
      "correct": 2,
      "explanation": "Save cost."
    },
    {
      "section": "Pipelines and processors",
      "question": "What does a pipeline match logs by?",
      "options": [
        "A filter such as source:java",
        "Log length",
        "Random",
        "Time of day only"
      ],
      "correct": 0,
      "explanation": "Filtering."
    },
    {
      "section": "Pipelines and processors",
      "question": "Which processor turns a text line into attributes?",
      "options": [
        "Date remapper",
        "Status remapper",
        "URL parser",
        "Grok parser"
      ],
      "correct": 3,
      "explanation": "Parsing."
    },
    {
      "section": "Pipelines and processors",
      "question": "Which processor sets the log's official timestamp?",
      "options": [
        "Grok parser",
        "Category processor",
        "Lookup processor",
        "Date remapper"
      ],
      "correct": 3,
      "explanation": "Timestamp."
    },
    {
      "section": "Pipelines and processors",
      "question": "Which processor sets the log level/status?",
      "options": [
        "URL parser",
        "Date remapper",
        "Lookup processor",
        "Status remapper"
      ],
      "correct": 3,
      "explanation": "Status."
    },
    {
      "section": "Pipelines and processors",
      "question": "Which processor labels logs based on rules like duration > 500?",
      "options": [
        "Category processor",
        "Date remapper",
        "URL parser",
        "Grok parser only"
      ],
      "correct": 0,
      "explanation": "Categorize."
    },
    {
      "section": "Pipelines and processors",
      "question": "Which processor enriches using a reference table?",
      "options": [
        "Status remapper",
        "Date remapper",
        "URL parser",
        "Lookup processor"
      ],
      "correct": 3,
      "explanation": "Enrichment."
    },
    {
      "section": "Pipelines and processors",
      "question": "Which processor renames attributes?",
      "options": [
        "Grok parser",
        "Category processor",
        "URL parser",
        "Attribute remapper"
      ],
      "correct": 3,
      "explanation": "Rename."
    },
    {
      "section": "Pipelines and processors",
      "question": "Why does structured logging win?",
      "options": [
        "JSON logs need almost no parsing",
        "Text is smaller",
        "JSON is required",
        "It hides data"
      ],
      "correct": 0,
      "explanation": "Less work."
    },
    {
      "section": "Pipelines and processors",
      "question": "Which Java setup produces JSON logs?",
      "options": [
        "System.out.println",
        "log4j 1 plain text",
        "printf",
        "Logback with logstash-logback-encoder"
      ],
      "correct": 3,
      "explanation": "Structured."
    },
    {
      "section": "Correlation, access and cost",
      "question": "Which setting adds trace IDs to Java logs?",
      "options": [
        "dd.logs.injection=true",
        "dd.trace=off",
        "logs_enabled: false",
        "-Xlog:gc"
      ],
      "correct": 0,
      "explanation": "Correlation."
    },
    {
      "section": "Correlation, access and cost",
      "question": "Which fields get added to logs for correlation?",
      "options": [
        "user_id and password",
        "host and ip only",
        "dd.trace_id and dd.span_id",
        "none"
      ],
      "correct": 2,
      "explanation": "Trace link."
    },
    {
      "section": "Correlation, access and cost",
      "question": "What do restriction queries and roles control?",
      "options": [
        "Log volume",
        "Agent version",
        "CPU",
        "Who can see which logs"
      ],
      "correct": 3,
      "explanation": "Access control."
    },
    {
      "section": "Correlation, access and cost",
      "question": "What masks card numbers and emails?",
      "options": [
        "Grok parser",
        "Watchdog",
        "Synthetics",
        "Sensitive Data Scanner"
      ],
      "correct": 3,
      "explanation": "PII protection."
    },
    {
      "section": "Correlation, access and cost",
      "question": "Why generate metrics from logs?",
      "options": [
        "To delete logs",
        "To slow queries",
        "Long retention and cheap trends",
        "Required"
      ],
      "correct": 2,
      "explanation": "Logs to metrics."
    },
    {
      "section": "Correlation, access and cost",
      "question": "How long can log-based metrics be kept?",
      "options": [
        "15 minutes",
        "1 day",
        "15 months",
        "Forever free"
      ],
      "correct": 2,
      "explanation": "Retention."
    },
    {
      "section": "Correlation, access and cost",
      "question": "Typical raw log retention in the example?",
      "options": [
        "15 years",
        "1 hour",
        "15 days",
        "No retention"
      ],
      "correct": 2,
      "explanation": "Index retention."
    },
    {
      "section": "Correlation, access and cost",
      "question": "What keeps logs searchable or rehydratable at lower cost?",
      "options": [
        "Indexing everything",
        "Deleting logs",
        "Synthetics",
        "Flex Logs and archives to S3"
      ],
      "correct": 3,
      "explanation": "Cheaper tiers."
    },
    {
      "section": "Correlation, access and cost",
      "question": "Name one way to stop sensitive data appearing in logs.",
      "options": [
        "Indexing more",
        "Disabling traces",
        "Sensitive Data Scanner or restriction queries",
        "Adding tags"
      ],
      "correct": 2,
      "explanation": "Quiz answer."
    },
    {
      "section": "Tailing log files",
      "question": "Where does the lab configure file tailing?",
      "options": [
        "conf.d/java.d/conf.yaml",
        "datadog.yaml only",
        "/etc/logrotate",
        "application.properties"
      ],
      "correct": 0,
      "explanation": "Log config."
    },
    {
      "section": "Tailing log files",
      "question": "Which type is used to tail files?",
      "options": [
        "type: tcp",
        "type: journald",
        "type: http",
        "type: file"
      ],
      "correct": 3,
      "explanation": "File input."
    },
    {
      "section": "Tailing log files",
      "question": "Which path does the lab tail?",
      "options": [
        "/var/log/shop/*.log",
        "/etc/shop",
        "C:\\logs",
        "/tmp/*.png"
      ],
      "correct": 0,
      "explanation": "Log path."
    },
    {
      "section": "Tailing log files",
      "question": "Which user needs read access to the log folder?",
      "options": [
        "root only",
        "nobody",
        "dd-agent",
        "postgres"
      ],
      "correct": 2,
      "explanation": "Agent user."
    },
    {
      "section": "Tailing log files",
      "question": "What source value does the lab use?",
      "options": [
        "python",
        "nginx",
        "java",
        "none"
      ],
      "correct": 2,
      "explanation": "Source tag."
    },
    {
      "section": "A Grok parsing rule",
      "question": "What does %{integer:order_id} do?",
      "options": [
        "Deletes the order",
        "Matches text only",
        "Captures an integer into the order_id attribute",
        "Adds a tag to the host"
      ],
      "correct": 2,
      "explanation": "Grok matcher."
    },
    {
      "section": "A Grok parsing rule",
      "question": "Which attributes does the example rule extract?",
      "options": [
        "user and password",
        "host and ip",
        "none",
        "order_id and duration"
      ],
      "correct": 3,
      "explanation": "Parsing."
    },
    {
      "section": "A Grok parsing rule",
      "question": "What is the rule name in the example?",
      "options": [
        "payment_failed",
        "order_ok",
        "default",
        "rule1"
      ],
      "correct": 0,
      "explanation": "Named rule."
    },
    {
      "section": "Hands-on lab: the full log pipeline",
      "question": "Where do you search for error logs?",
      "options": [
        "APM > Profiles",
        "Logs > Explorer with service:order-service status:error",
        "Host Map",
        "Synthetics"
      ],
      "correct": 1,
      "explanation": "Search."
    },
    {
      "section": "Hands-on lab: the full log pipeline",
      "question": "How do you jump from a log to its trace?",
      "options": [
        "Restart the app",
        "Open the Host Map",
        "Click the log, then View Trace",
        "Export CSV"
      ],
      "correct": 2,
      "explanation": "Correlation."
    },
    {
      "section": "Hands-on lab: the full log pipeline",
      "question": "Which exclusion filter does the lab create?",
      "options": [
        "Drop all errors",
        "Drop payments",
        "Drop everything",
        "Drop GET /actuator/health logs"
      ],
      "correct": 3,
      "explanation": "Health checks."
    },
    {
      "section": "Hands-on lab: the full log pipeline",
      "question": "Which log-based metric does the lab create?",
      "options": [
        "shop.logs.errors counting status:error by service",
        "cpu.total",
        "aws.bill",
        "none"
      ],
      "correct": 0,
      "explanation": "Logs to metrics."
    },
    {
      "section": "Hands-on lab: the full log pipeline",
      "question": "What does the restriction query in the lab do?",
      "options": [
        "Deletes logs",
        "Lets a test role see only env:lab logs",
        "Disables Agent",
        "Shows all logs"
      ],
      "correct": 1,
      "explanation": "Access control."
    },
    {
      "section": "Hands-on lab: the full log pipeline",
      "question": "Which processor labels duration > 500 as slow?",
      "options": [
        "Date remapper",
        "Category processor",
        "URL parser",
        "Lookup processor"
      ],
      "correct": 1,
      "explanation": "Labeling."
    },
    {
      "section": "Why should you know this?",
      "question": "Why can logs be the biggest monitoring cost?",
      "options": [
        "They're free",
        "Logs are tiny",
        "Only traces cost money",
        "Volume at scale, especially when everything is indexed"
      ],
      "correct": 3,
      "explanation": "Cost driver."
    },
    {
      "section": "Why should you know this?",
      "question": "Card numbers appear in a debug log. What masks them?",
      "options": [
        "Watchdog",
        "Grok",
        "Synthetics",
        "Sensitive Data Scanner"
      ],
      "correct": 3,
      "explanation": "PII."
    },
    {
      "section": "Ingest vs index",
      "question": "Can you create metrics from logs that are excluded from indexing?",
      "options": [
        "No",
        "Only errors",
        "Only on weekends",
        "Yes"
      ],
      "correct": 3,
      "explanation": "Exclusion still allows metrics."
    },
    {
      "section": "Pipelines and processors",
      "question": "Why put Grok parsing in a pipeline filtered by source?",
      "options": [
        "Required by law",
        "It's faster for all logs",
        "No reason",
        "So only matching logs are processed by that rule"
      ],
      "correct": 3,
      "explanation": "Targeted parsing."
    },
    {
      "section": "Correlation, access and cost",
      "question": "Who should see service:payment logs per the example?",
      "options": [
        "Everyone",
        "Customers",
        "Nobody",
        "Only the payments team"
      ],
      "correct": 3,
      "explanation": "Restriction."
    },
    {
      "section": "Pipelines and processors",
      "question": "What does the URL parser do?",
      "options": [
        "Shortens links",
        "Blocks URLs",
        "Encrypts URLs",
        "Extracts parts of a URL into attributes"
      ],
      "correct": 3,
      "explanation": "URL attributes."
    },
    {
      "section": "Ingest vs index",
      "question": "Which costs more: ingesting or indexing?",
      "options": [
        "Indexing",
        "Ingesting",
        "Same",
        "Neither costs"
      ],
      "correct": 0,
      "explanation": "Searchable storage."
    },
    {
      "section": "Correlation, access and cost",
      "question": "Archiving logs to S3 helps how?",
      "options": [
        "Faster live search",
        "Deletes logs",
        "Cheap long-term storage you can rehydrate",
        "Increases cost"
      ],
      "correct": 2,
      "explanation": "Archives."
    },
    {
      "section": "Pipelines and processors",
      "question": "A plain-text log needs what to become searchable by fields?",
      "options": [
        "Nothing",
        "A parsing rule such as Grok",
        "A bigger index",
        "A monitor"
      ],
      "correct": 1,
      "explanation": "Parsing."
    },
    {
      "section": "Correlation, access and cost",
      "question": "Log-based metric vs indexed logs for trends?",
      "options": [
        "Metric is cheaper and kept longer",
        "Indexed logs are cheaper",
        "Same",
        "Neither"
      ],
      "correct": 0,
      "explanation": "Trends."
    },
    {
      "section": "Tailing log files",
      "question": "Why give dd-agent read access?",
      "options": [
        "To write logs",
        "The Agent runs as dd-agent and must read the files",
        "To delete logs",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Permissions."
    },
    {
      "section": "Pipelines and processors",
      "question": "Status remapper helps which feature?",
      "options": [
        "DNS",
        "Billing",
        "Tracing only",
        "Filtering and alerting by log level"
      ],
      "correct": 3,
      "explanation": "Levels."
    },
    {
      "section": "Correlation, access and cost",
      "question": "What does trace correlation let you do from a log?",
      "options": [
        "Open the exact trace for that request",
        "Delete the trace",
        "Bill the user",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Navigation."
    },
    {
      "section": "Ingest vs index",
      "question": "Debug logs in production should usually be?",
      "options": [
        "Indexed forever",
        "Emailed",
        "Excluded from indexing or not sent",
        "Doubled"
      ],
      "correct": 2,
      "explanation": "Cost."
    }
  ]
};
