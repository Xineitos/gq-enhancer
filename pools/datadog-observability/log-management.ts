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
      "options": ["Ingest = received and processed; index = stored and searchable (costs more)", "They're the same step with two different names", "Indexing is cheaper; ingesting adds the search cost", "Ingesting makes logs searchable; indexing just receives them"],
      "correct": 0,
      "explanation": "Cost model."
    },
    {
      "section": "Ingest vs index",
      "question": "What do exclusion filters do?",
      "options": ["Delete logs from the servers that write them", "Block the Agent from tailing the matched files", "Drop noisy logs from indexes; metrics still work", "Encrypt logs that match the filter before storage"],
      "correct": 2,
      "explanation": "Index control."
    },
    {
      "section": "Ingest vs index",
      "question": "Which logs are typical exclusion candidates?",
      "options": ["Error logs from the payment service", "Security events from the auth service", "Payment logs from the checkout flow", "Health checks and debug logs"],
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
      "options": ["A filter such as source:java", "The log's length in characters", "A random sample of incoming logs", "The time of day the log arrived"],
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
      "options": ["JSON logs need almost no parsing", "Plain text is smaller to store", "JSON is required by the Agent", "It hides data from other teams"],
      "correct": 0,
      "explanation": "Less work."
    },
    {
      "section": "Pipelines and processors",
      "question": "Which Java setup produces JSON logs?",
      "options": ["System.out.println with a JSON string", "log4j 1.x with a plain-text pattern", "printf-style formatting to stdout", "Logback with logstash-logback-encoder"],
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
      "options": ["The volume of logs that can be ingested", "The Agent version allowed to send logs", "The CPU the log pipelines can use", "Who can see which logs"],
      "correct": 3,
      "explanation": "Access control."
    },
    {
      "section": "Correlation, access and cost",
      "question": "What masks card numbers and emails?",
      "options": ["A Grok parser rule in the pipeline", "Watchdog anomaly detection", "Synthetic tests on log endpoints", "Sensitive Data Scanner"],
      "correct": 3,
      "explanation": "PII protection."
    },
    {
      "section": "Correlation, access and cost",
      "question": "Why generate metrics from logs?",
      "options": ["To delete the original logs safely", "To slow down expensive log queries", "Long retention and cheap trends", "It's required for every pipeline"],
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
      "options": ["Indexing everything for 15 days", "Deleting logs once they're read", "Synthetic tests that replay logs", "Flex Logs and archives to S3"],
      "correct": 3,
      "explanation": "Cheaper tiers."
    },
    {
      "section": "Correlation, access and cost",
      "question": "Name one way to stop sensitive data appearing in logs.",
      "options": ["Indexing more of the sensitive logs", "Disabling traces on the service", "Sensitive Data Scanner or restriction queries", "Adding more tags to each log"],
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
      "options": ["/var/log/shop/*.log", "/etc/shop/logs/", "C:\\logs\\shop\\", "/tmp/shop/*.png"],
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
      "options": ["Deletes the order from the log line", "Matches the text but captures nothing", "Captures an integer into the order_id attribute", "Adds an order_id tag to the host"],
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
      "options": ["APM > Profiles, filtered by the service name", "Logs > Explorer: service:order-service status:error", "Infrastructure > Host Map, grouped by service", "Synthetics > Tests, filtered by the service"],
      "correct": 1,
      "explanation": "Search."
    },
    {
      "section": "Hands-on lab: the full log pipeline",
      "question": "How do you jump from a log to its trace?",
      "options": ["Restart the app to refresh the links", "Open the Host Map for the log's host", "Click the log, then View Trace", "Export the log as a CSV first"],
      "correct": 2,
      "explanation": "Correlation."
    },
    {
      "section": "Hands-on lab: the full log pipeline",
      "question": "Which exclusion filter does the lab create?",
      "options": ["Drop every error log from indexing", "Drop all of the payment logs", "Drop everything except warnings", "Drop GET /actuator/health logs"],
      "correct": 3,
      "explanation": "Health checks."
    },
    {
      "section": "Hands-on lab: the full log pipeline",
      "question": "Which log-based metric does the lab create?",
      "options": ["shop.logs.errors: status:error by service", "cpu.total, counting CPU usage by host", "aws.bill, tracking the monthly AWS cost", "None — log metrics come from traces"],
      "correct": 0,
      "explanation": "Logs to metrics."
    },
    {
      "section": "Hands-on lab: the full log pipeline",
      "question": "What does the restriction query in the lab do?",
      "options": ["Deletes logs that don't match env:lab", "Lets a test role see only env:lab logs", "Disables the Agent for other envs", "Shows all logs to every role"],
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
      "options": ["They're free to ingest and free to index", "Each log line is tiny, so volume never matters", "Only traces cost money; logs are included", "Volume at scale, especially if all is indexed"],
      "correct": 3,
      "explanation": "Cost driver."
    },
    {
      "section": "Why should you know this?",
      "question": "Card numbers appear in a debug log. What masks them?",
      "options": ["Watchdog anomaly detection", "A Grok parser in the pipeline", "Synthetic API tests", "Sensitive Data Scanner"],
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
      "options": ["It's required by data protection law", "It's faster for all logs in every case", "There's no real reason to filter", "So only matching logs are processed by that rule"],
      "correct": 3,
      "explanation": "Targeted parsing."
    },
    {
      "section": "Correlation, access and cost",
      "question": "Who should see service:payment logs per the example?",
      "options": ["Everyone in the company", "The shop's customers", "Nobody at all", "Only the payments team"],
      "correct": 3,
      "explanation": "Restriction."
    },
    {
      "section": "Pipelines and processors",
      "question": "What does the URL parser do?",
      "options": ["Shortens long links in log lines", "Blocks requests to listed URLs", "Encrypts URLs before storage", "Extracts parts of a URL into attributes"],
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
      "options": ["It makes live search noticeably faster", "It deletes the logs once they're archived", "Cheap long-term storage you can rehydrate", "It increases the cost of storing logs"],
      "correct": 2,
      "explanation": "Archives."
    },
    {
      "section": "Pipelines and processors",
      "question": "A plain-text log needs what to become searchable by fields?",
      "options": ["Nothing — every log is searchable", "A parsing rule such as Grok", "A bigger index for the service", "A monitor on the log's source"],
      "correct": 1,
      "explanation": "Parsing."
    },
    {
      "section": "Correlation, access and cost",
      "question": "Log-based metric vs indexed logs for trends?",
      "options": ["Metric is cheaper and kept longer", "Indexed logs are cheaper than metrics", "They cost the same either way", "Neither is suited to trends"],
      "correct": 0,
      "explanation": "Trends."
    },
    {
      "section": "Tailing log files",
      "question": "Why give dd-agent read access?",
      "options": ["So the Agent can write new logs there", "The Agent runs as dd-agent and must read files", "So the Agent can delete old log files", "There's no real reason to grant it access"],
      "correct": 1,
      "explanation": "Permissions."
    },
    {
      "section": "Pipelines and processors",
      "question": "Status remapper helps which feature?",
      "options": ["DNS resolution for log sources", "Billing totals for each log level", "Tracing only, not log features", "Filtering and alerting by log level"],
      "correct": 3,
      "explanation": "Levels."
    },
    {
      "section": "Correlation, access and cost",
      "question": "What does trace correlation let you do from a log?",
      "options": ["Open the exact trace for that request", "Delete the trace for that request", "Bill the user who made the request", "Nothing beyond showing the log"],
      "correct": 0,
      "explanation": "Navigation."
    },
    {
      "section": "Ingest vs index",
      "question": "Debug logs in production should usually be?",
      "options": ["Indexed forever for audits", "Emailed to the team daily", "Excluded from indexing or not sent", "Doubled for redundancy"],
      "correct": 2,
      "explanation": "Cost."
    }
  ]
};
