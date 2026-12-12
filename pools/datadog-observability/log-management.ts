import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "log-management",
  "idPrefix": "dd.logs",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"Which first step cuts indexing cost the most without losing the ability to search errors?","options":["An exclusion filter that drops the health-check logs from the index","An exclusion filter that drops ERROR and WARN logs from the index","Stop ingesting all order-service logs until volume falls","Index only the health-check logs and exclude the rest"],"correct":0,"explanation":"Health checks are the biggest noisy slice; excluding them from the index stops paying to index them while errors stay searchable.","code":"Daily log volume, order-service\nGET /actuator/health    40%\nINFO request handled    35%\nDEBUG cache lookups     20%\nERROR and WARN           5%"},
    {"section":"Why should you know this?","question":"In what order does the lesson describe Datadog's log pipeline?","options":["Parse and enrich, collect, search and alert, decide what to index","Collect, decide what to index, parse and enrich, search and alert","Collect, parse and enrich, decide what to index, search and alert","Decide what to index, collect, parse and enrich, search and alert"],"correct":2,"explanation":"Collect, parse and enrich, decide what to index, then search, alert and turn logs into metrics."},
    {"section":"Why should you know this?","question":"Why can't the engineer jump from this trace to its log lines?","options":["Traces and logs can never be linked in Datadog","With injection off, the logs carry no dd.trace_id or dd.span_id","The service must log in plain text for correlation to work","The trace is a 500, and error traces are not linked to logs"],"correct":1,"explanation":"With dd.logs.injection=true every log line gets dd.trace_id and dd.span_id, which is what links a trace to its logs.","code":"Trace 7c2f  POST /checkout  500  1.9 s\n  span: payment-service charge()  error\nEngineer: \"Show me the exact log lines for this request.\"\norder-service started with:\n  JVM flag dd.logs.injection=false (set by the startup script)"},
    {"section":"Why should you know this?","question":"Which question does the lesson say logs answer?","options":["\"Is the site up from five locations around the world?\"","\"How busy is each host compared with the rest of the group?\"","\"Will the disk be full in three days?\"","\"What exactly happened?\""],"correct":3,"explanation":"Logs answer \"what exactly happened?\", and at scale they are also the biggest monitoring cost."},
    {"section":"Why should you know this?","question":"Which feature hides the card number and email in this line from everyone who reads it?","options":["A restriction query so only the payments team sees service:payment","An exclusion filter that drops DEBUG logs from the index","Sensitive Data Scanner masking card numbers and emails","A status remapper that marks the line as an error"],"correct":2,"explanation":"Sensitive Data Scanner masks card numbers and emails; a restriction query only decides who sees the logs, and the payments team would still see them.","code":"2026-12-03 10:14:02 DEBUG payment-service charge request\n  card=4111111111111111\n  email=ana@example.com\n  amount=42.00\n  status=declined"},
    {"section":"Ingest vs index","question":"What happens to the health-check logs with this setup?","options":["They are ingested and counted in the metric, but not indexed","They are never ingested, so the metric stays at zero","They are indexed and counted, because a metric overrides the filter","They are deleted by the Agent on the host before sending"],"correct":0,"explanation":"Exclusion filters drop logs from indexing while still letting you generate metrics from them; you still pay to ingest them.","code":"Index: main\n  Exclusion filter: drop-health\n    query:   service:order-service @http.url_path:/actuator/health\n    exclude: 100%\nLog-based metric: shop.healthchecks.count\n    query:   @http.url_path:/actuator/health"},
    {"section":"Ingest vs index","question":"Which statement about ingesting and indexing is false?","options":["Indexing a log makes it searchable and costs more than ingesting it","Exclusion filters work on an index to drop noisy logs from it","You can still generate metrics from logs that are excluded","Logs dropped by an exclusion filter are not billed at all"],"correct":3,"explanation":"You pay to ingest every log; exclusion filters save the indexing cost, not the ingest cost."},
    {"section":"Ingest vs index","question":"After this plan, how much is ingested and how much is indexed per day?","options":["40 GB ingested, 40 GB indexed","100 GB ingested, 40 GB indexed","100 GB ingested, 100 GB indexed","40 GB ingested, 100 GB indexed"],"correct":1,"explanation":"Every log is still ingested (100 GB); the filters remove 60 GB from indexing, leaving 40 GB indexed.","code":"Daily volume: 100 GB, all of it indexed today\nPlan: exclusion filters on the index for\n  - health-check logs   40 GB\n  - DEBUG logs          20 GB\nNothing changes on the hosts or the Agent."},
    {"section":"Ingest vs index","question":"In the lesson, what does it mean to \"index\" a log?","options":["To make it searchable, which costs more than ingesting it","To receive it from the Agent and store it in an S3 archive","To count it in a metric kept for 15 months","To mask card numbers and emails inside it"],"correct":0,"explanation":"You pay to ingest every log, and pay more to index (make searchable) it."},
    {"section":"Ingest vs index","question":"What is wrong with this exclusion filter?","options":["Exclusion filters cannot use a service in their query","It should exclude 50% so that half the logs remain","It drops error logs, the ones you search most, instead of noise","Nothing, error logs are the usual exclusion candidates"],"correct":2,"explanation":"Exclusion filters are for noisy logs such as health checks and debug; dropping errors loses the logs you need to search.","code":"Index: main\n  Exclusion filter: reduce-cost\n    query:   service:order-service status:error\n    exclude: 100%\n(goal: stop paying to index noisy logs)"},
    {"section":"Ingest vs index","question":"Health checks are 40% of volume and you add an exclusion filter for them. Which cost do they still create?","options":["None, excluded logs are free","The ingest cost only","The indexing cost only","Both ingest and indexing cost"],"correct":1,"explanation":"Every log is paid for at ingest; the exclusion filter only stops paying to index it."},
    {"section":"Pipelines and processors","question":"What happens to this incoming log?","options":["The pipeline parses it, because every log passes every pipeline","The pipeline changes its source to java and then parses it","The log is dropped from ingest because no pipeline matched","The pipeline's processors do not run on it, since the filter does not match"],"correct":3,"explanation":"A pipeline matches logs by its filter, for example source:java; a source:python log does not go through it.","code":"Pipeline \"Java services\"\n  filter: source:java\n  processors: Grok parser, status remapper\nIncoming log:\n  service:report-worker  source:python  \"Report 12 failed\""},
    {"section":"Pipelines and processors","question":"Which of these logs needs a Grok rule to get order_id as an attribute?","options":["Only log A","Both A and B","Only log B","Neither A nor B"],"correct":2,"explanation":"JSON logs need almost no parsing; the plain-text line needs a Grok parser to turn it into attributes.","code":"Log A:\n{\"level\":\"ERROR\",\"service\":\"order-service\",\"order_id\":1234,\"duration\":812}\nLog B:\nERROR Payment failed for order 1234 in 812 ms\n(both come from the same service)"},
    {"section":"Pipelines and processors","question":"Which processor fits each need?","options":["1 Grok parser, 2 date remapper, 3 status remapper, 4 category processor","1 Grok parser, 2 status remapper, 3 date remapper, 4 lookup processor","1 URL parser, 2 date remapper, 3 status remapper, 4 category processor","1 Grok parser, 2 date remapper, 3 attribute remapper, 4 URL parser"],"correct":0,"explanation":"Grok turns text into attributes, the date and status remappers set time and status, and the category processor labels by rule.","code":"Needs for the Java pipeline:\n1. Turn \"Payment failed for order 1234 in 812 ms\" into attributes\n2. Use the log's own \"ts\" field as its official time\n3. Make the \"level\":\"WARN\" field the log's status\n4. Label logs with duration > 500 as slow"},
    {"section":"Pipelines and processors","question":"Which change to this Logback appender matches the lesson's advice?","options":["Keep the pattern and add a Grok rule for every message type","Write to stdout with System.out.println instead of a file","Add the date to the file name so each day gets a new file","Swap the pattern encoder for logstash-logback-encoder (JSON)"],"correct":3,"explanation":"Structured logging wins: in Java, Logback with logstash-logback-encoder writes JSON that needs almost no parsing.","code":"<!-- logback.xml in order-service -->\n<appender name=\"FILE\" class=\"ch.qos.logback.core.FileAppender\">\n  <file>/var/log/shop/order.log</file>\n  <encoder>\n    <pattern>%d %level %msg%n</pattern>\n  </encoder>\n</appender>"},
    {"section":"Pipelines and processors","question":"Which processor splits this attribute into parts you can search on?","options":["Date remapper","URL parser","Status remapper","Category processor"],"correct":1,"explanation":"The URL parser breaks a URL into attributes; the other processors handle time, status and rule-based labels.","code":"{\n  \"service\": \"order-service\",\n  \"status\": \"info\",\n  \"http.url\": \"https://shop.example/order?id=7&ref=mail\"\n}"},
    {"section":"Pipelines and processors","question":"Which processor makes both services searchable on one attribute name?","options":["An attribute remapper: customerId to customer_id","A Grok parser on payment-service for customer_id","A status remapper on order-service for customerId","A lookup processor on payment-service for customer_id"],"correct":0,"explanation":"The attribute remapper renames an attribute, so order-service's customerId becomes customer_id.","code":"order-service log:   {\"customerId\": 42, \"msg\": \"order placed\"}\npayment-service log: {\"customer_id\": 42, \"msg\": \"charge ok\"}\nGoal: search @customer_id:42 and get both lines\n(the payment-service name is the one to keep)\nBoth logs reach the same Java pipeline"},
    {"section":"Pipelines and processors","question":"Which statement about pipelines and processors is false?","options":["A pipeline matches logs by a filter such as source:java","The Grok parser turns a plain-text line into attributes","JSON logs need a Grok rule for each field before they can be searched","Logback with logstash-logback-encoder gives Java services JSON logs"],"correct":2,"explanation":"Structured logging wins because JSON logs need almost no parsing."},
    {"section":"Pipelines and processors","question":"Which of these is NOT one of the processors listed in the lesson?","options":["Lookup processor","Compression processor","Attribute remapper","Category processor"],"correct":1,"explanation":"The lesson lists the Grok parser, date, status and attribute remappers, URL parser, category processor and lookup processor."},
    {"section":"Correlation, access and cost","question":"You open trace 222 and click View Logs. Which lines are shown?","options":["Only \"charge failed\", the first line of the trace","\"charge failed\", \"retry charge\" and \"health ok\"","All five lines from the same time window","\"charge failed\" and \"retry charge\""],"correct":3,"explanation":"The trace links to logs carrying its dd.trace_id (222); the line without IDs is not linked.","code":"{\"msg\":\"order received\",\"dd.trace_id\":\"111\",\"dd.span_id\":\"7\"}\n{\"msg\":\"charge failed\",\"dd.trace_id\":\"222\",\"dd.span_id\":\"9\"}\n{\"msg\":\"order saved\",\"dd.trace_id\":\"111\",\"dd.span_id\":\"8\"}\n{\"msg\":\"health ok\"}\n{\"msg\":\"retry charge\",\"dd.trace_id\":\"222\",\"dd.span_id\":\"10\"}"},
    {"section":"Correlation, access and cost","question":"Which of these logs can a user with the lab-tester role see?","options":["Only log 2","Logs 1 and 3","Logs 2 and 3","All three logs"],"correct":2,"explanation":"The lab-tester restriction query is env:lab, so it sees logs 2 and 3 whatever their service.","code":"Role payments-team: restriction query service:payment\nRole lab-tester:    restriction query env:lab\nLogs:\n1. service:payment env:prod \"charge failed\"\n2. service:order   env:lab  \"order created\"\n3. service:payment env:lab  \"refund ok\""},
    {"section":"Correlation, access and cost","question":"Your manager asks for the error trend by service since March. What can you use?","options":["The shop.logs.errors metric, since raw logs only go back 15 days","The raw logs in Logs > Explorer, filtered to status:error","Nothing, the data from March has expired everywhere","A new log-based metric created today, filled in from March"],"correct":0,"explanation":"Logs to metrics: keep the metric 15 months while raw logs expire in 15 days, for cheap long-term trends.","code":"Today: 2026-12-12\nRaw logs: retained 15 days\nMetric shop.logs.errors\n  (count of status:error, grouped by service)\n  retained 15 months"},
    {"section":"Correlation, access and cost","question":"An auditor wants every order-service log line from 2026-03-02. Which option from the lesson works?","options":["Search the index directly; old lines are always searchable","Read the lines out of the shop.logs.errors metric","It is impossible once logs leave the index","Rehydrate that day's logs from the S3 archive"],"correct":3,"explanation":"Archives to S3 keep logs rehydratable at lower cost; a metric holds counts, not the log text.","code":"Today: 2026-12-12\nIndex retention: 15 days\nAll logs archived to S3\nLog-based metric shop.logs.errors kept 15 months\nAuditor needs the full text of each line"},
    {"section":"Correlation, access and cost","question":"Payment logs must be visible only to the payments team, and card numbers must be masked even for them. What do you set up?","options":["A restriction query for service:payment, nothing else","A service:payment restriction plus Sensitive Data Scanner","Sensitive Data Scanner on its own, with no restriction","An exclusion filter on service:payment in the index"],"correct":1,"explanation":"Restriction queries and roles decide who sees which logs; Sensitive Data Scanner masks card numbers and emails."},
    {"section":"Correlation, access and cost","question":"Which statement about correlation, access and cost is false?","options":["Restriction queries mask card numbers inside the log lines","dd.logs.injection=true adds dd.trace_id and dd.span_id to log lines","Logs to metrics lets you keep trends longer than the raw logs","Flex Logs and archives to S3 lower the cost of keeping logs"],"correct":0,"explanation":"Restriction queries decide who can see which logs; masking card numbers is Sensitive Data Scanner's job."},
    {"section":"Correlation, access and cost","question":"In the lesson's logs-to-metrics example, what is counted and how is it grouped?","options":["Every log line, grouped by host","Health-check logs, grouped by URL path","Logs with status:error, grouped by service","Logs with status:warn, grouped by env"],"correct":2,"explanation":"Generate a metric counting status:error by service and keep it 15 months."},
    {"section":"Tailing log files","question":"The Agent reports this for the config below. What fixes it?","options":["Change type: file to type: tcp","Give the dd-agent user read access to /var/log/shop","Move the config into the application's properties file","Run the Java service as the dd-agent user"],"correct":1,"explanation":"The lesson says to give the dd-agent user read access to the log folder the Agent tails.","code":"conf.d/java.d/conf.yaml:\nlogs:\n  - type: file\n    path: /var/log/shop/*.log\nAgent status: /var/log/shop/order.log  permission denied"},
    {"section":"Tailing log files","question":"The \"Java services\" pipeline filters on source:java, but its Grok rule never runs on these logs. Why?","options":["The path must name one file, not a wildcard","Logs read with type: file never pass through pipelines","The service name must match the pipeline's name","They are tagged source:python, so the filter skips them"],"correct":3,"explanation":"The pipeline matches by its filter, source:java; this config tags the logs source:python.","code":"logs:\n  - type: file\n    path: /var/log/shop/*.log\n    service: order-service\n    source: python"},
    {"section":"Tailing log files","question":"With this config, which files in /var/log/shop are tailed?","options":["All four files in the folder","order.log, payment.log and order.log.1","order.log and payment.log","Only order.log"],"correct":2,"explanation":"*.log matches names ending in .log; order.log.1 ends in .1 and notes.txt in .txt.","code":"logs:\n  - type: file\n    path: /var/log/shop/*.log\n    service: order-service\n    source: java\n# files: order.log  payment.log  order.log.1  notes.txt"},
    {"section":"Tailing log files","question":"The search service:order-service finds none of these logs. What is missing?","options":["The service: order-service line in the config","type: file should be type: java","A second path entry for /var/log/shop/*.json","The source must be order-service, not java"],"correct":0,"explanation":"The lesson's config sets service: order-service; without it the logs are not tagged with that service.","code":"logs:\n  - type: file\n    path: /var/log/shop/*.log\n    source: java\n# lab search: service:order-service status:error"},
    {"section":"A Grok parsing rule","question":"Which attributes does the rule extract from this line?","options":["order_id: 1340, duration: 5521","payment_failed: 5521, duration: 1340","order_id: \"order 5521\", duration: \"1340 ms\"","order_id: 5521, duration: 1340"],"correct":3,"explanation":"Each %{integer:name} captures the number at that position into the named attribute.","code":"Rule:\npayment_failed Payment failed for order %{integer:order_id} in %{integer:duration} ms\nLog line:\nPayment failed for order 5521 in 1340 ms\n(no other rules in the parser)"},
    {"section":"A Grok parsing rule","question":"Which log line does this rule match?","options":["Line A","Line D","Line B","Line C"],"correct":1,"explanation":"The literal text must match and each %{integer} needs a whole number: A has A-77, B has 0.8 s, C says succeeded.","code":"payment_failed Payment failed for order %{integer:order_id} in %{integer:duration} ms\nA: Payment failed for order A-77 in 812 ms\nB: Payment failed for order 1234 in 0.8 s\nC: Payment succeeded for order 1234 in 812 ms\nD: Payment failed for order 1234 in 812 ms"},
    {"section":"A Grok parsing rule","question":"Which rule extracts order_id and tries from this line?","options":["refund_failed Refund failed for order %{integer:order_id} after %{integer:tries} tries","refund_failed Refund failed for order %{order_id:integer} after %{tries:integer} tries","refund_failed Refund failed for order %{integer:order_id} after %{integer:tries}","refund_failed %{integer:order_id} Refund failed for order after %{integer:tries} tries"],"correct":0,"explanation":"Follow the lesson's pattern: literal text with %{integer:attribute} where each number sits.","code":"New log line:\nRefund failed for order 88 after 3 tries\nExisting rule for comparison:\npayment_failed Payment failed for order %{integer:order_id} in %{integer:duration} ms\n(rule format: name, then the pattern)"},
    {"section":"A Grok parsing rule","question":"What is wrong with this rule?","options":["It does not match the line, so nothing is extracted","%{integer} cannot capture numbers larger than 1000 or so","The attribute names are swapped, so values land in the wrong fields","The rule name must be the same as one of the attribute names"],"correct":2,"explanation":"The first number is the order and the second the duration; the rule names them the other way round.","code":"Rule:\npayment_failed Payment failed for order %{integer:duration} in %{integer:order_id} ms\nLog line:\nPayment failed for order 1234 in 812 ms\nResult: duration = 1234, order_id = 812"},
    {"section":"A Grok parsing rule","question":"Which change would make the payment_failed Grok rule unnecessary?","options":["Indexing the plain-text payment logs for 15 months instead","Switching to JSON logs with order_id and duration fields","Adding a status remapper in front of the Grok parser rule","Excluding the payment logs from the index"],"correct":1,"explanation":"Structured logging wins: JSON logs already carry their fields and need almost no parsing."},
    {"section":"Hands-on lab: the full log pipeline","question":"The lab's category processor labels duration > 500 as slow. Which logs get the label?","options":["Orders 2, 3 and 4","Only order 4","Orders 1 to 4","Orders 3 and 4"],"correct":3,"explanation":"Greater than 500 excludes exactly 500; only 501 ms and 812 ms qualify.","code":"Payment failed for order 1 in 300 ms\nPayment failed for order 2 in 500 ms\nPayment failed for order 3 in 501 ms\nPayment failed for order 4 in 812 ms\nPayment failed for order 5 in 499 ms"},
    {"section":"Hands-on lab: the full log pipeline","question":"In the Explorer, which lines does the lab search return?","options":["1, 2 and 4","1, 4 and 5","1 and 4","Only 1"],"correct":2,"explanation":"Both terms must match: order-service and status:error, which only lines 1 and 4 have.","code":"Search: service:order-service status:error\n1. service:order-service   status:error  \"Payment failed for order 12\"\n2. service:payment-service status:error  \"Card declined\"\n3. service:order-service   status:info   \"Order 13 created\"\n4. service:order-service   status:error  \"DB timeout\"\n5. service:order-service   status:warn   \"Slow query\""},
    {"section":"Hands-on lab: the full log pipeline","question":"For these six logs, what values does shop.logs.errors report?","options":["order-service 3, payment-service 1","order-service 4, payment-service 2","order-service 3, payment-service 2","errors 4, grouped into one total"],"correct":0,"explanation":"The metric counts status:error grouped by service: three order-service errors and one payment-service error.","code":"service:order-service   status:error\nservice:order-service   status:info\nservice:payment-service status:error\nservice:order-service   status:error\nservice:payment-service status:warn\nservice:order-service   status:error"},
    {"section":"Hands-on lab: the full log pipeline","question":"Which change makes this metric match lab step 7?","options":["Change the query to status:info","Rename it to shop.logs.count","Remove the query so all logs count","Group by service instead of host"],"correct":3,"explanation":"Step 7 generates shop.logs.errors counting status:error, grouped by service.","code":"Generate metric\n  name:     shop.logs.errors\n  query:    status:error\n  group by: host\n  (counts matching logs)"},
    {"section":"Hands-on lab: the full log pipeline","question":"In the lab, what do you add right after building the pipeline with the Grok rule?","options":["An exclusion filter for errors and a restriction query","A status remapper and a category processor for duration > 500","A second Agent config and a new log path","A log-based metric and an SLO"],"correct":1,"explanation":"Step 5 adds a status remapper and a category processor that labels duration > 500 as slow."},
  ] as SeedQuestion[]).map(retireAt([4,19,20,22,24,27,29,30,38,39,41,43,46,48,50])),
};
