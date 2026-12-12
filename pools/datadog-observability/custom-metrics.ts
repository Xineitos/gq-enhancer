import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "custom-metrics",
  "idPrefix": "dd.metrics",
  "questions": [
    {
      "section": "Concepts",
      "question": "What is a count metric?",
      "options": ["Number of things that happened", "The current value at a moment in time", "The spread of values with percentiles", "A log line describing each event"],
      "correct": 0,
      "explanation": "Events."
    },
    {
      "section": "Concepts",
      "question": "What is a gauge?",
      "options": ["The number of things that happened", "A value right now, like cart size", "The percentiles of a set of values", "A trace showing a single request"],
      "correct": 1,
      "explanation": "Current value."
    },
    {
      "section": "Concepts",
      "question": "What is a distribution?",
      "options": ["The spread of values with percentiles", "A single current value right now", "A count of events in an interval", "A log line for each recorded value"],
      "correct": 0,
      "explanation": "Global percentiles."
    },
    {
      "section": "Concepts",
      "question": "Which metric type suits latencies?",
      "options": [
        "Gauge",
        "Count",
        "Distribution",
        "Tag"
      ],
      "correct": 2,
      "explanation": "Percentiles."
    },
    {
      "section": "Concepts",
      "question": "Orders placed per minute should be which type?",
      "options": [
        "Count",
        "Gauge",
        "Distribution",
        "Log"
      ],
      "correct": 0,
      "explanation": "Events."
    },
    {
      "section": "Concepts",
      "question": "Current queue depth should be which type?",
      "options": [
        "Count",
        "Distribution only",
        "Trace",
        "Gauge"
      ],
      "correct": 3,
      "explanation": "Now value."
    },
    {
      "section": "Concepts",
      "question": "Payment amounts with percentiles should be which type?",
      "options": [
        "Gauge",
        "Count",
        "Distribution",
        "Tag"
      ],
      "correct": 2,
      "explanation": "Spread."
    },
    {
      "section": "Concepts",
      "question": "Most common way to send custom metrics?",
      "options": [
        "DogStatsD",
        "Email",
        "Screenshots",
        "FTP"
      ],
      "correct": 0,
      "explanation": "Fast, local."
    },
    {
      "section": "Concepts",
      "question": "Which port does DogStatsD use?",
      "options": [
        "8126 TCP",
        "443",
        "8125 UDP",
        "22"
      ],
      "correct": 2,
      "explanation": "StatsD port."
    },
    {
      "section": "Concepts",
      "question": "When would you use the HTTP API to send metrics?",
      "options": ["Never — only the Agent can send metrics", "From scripts or serverless functions", "Only through the locally installed Agent", "Only from browsers using RUM"],
      "correct": 1,
      "explanation": "Agentless sending."
    },
    {
      "section": "Concepts",
      "question": "How does the Agent collect Prometheus metrics?",
      "options": ["By reading the service's application logs", "From CloudWatch, using the AWS integration", "The OpenMetrics check scrapes a /metrics endpoint", "From the traces the service already sends"],
      "correct": 2,
      "explanation": "Scraping."
    },
    {
      "section": "Concepts",
      "question": "What drives custom metric cost?",
      "options": ["The length of each metric's name in characters", "Unique metric name and tag value combinations", "The number of dashboards that use each metric", "The number of users who can view the metrics"],
      "correct": 1,
      "explanation": "Cardinality."
    },
    {
      "section": "Concepts",
      "question": "Why is tagging a metric with user_id a bad idea?",
      "options": ["Datadog doesn't allow user ids to be used in tags", "Millions of user ids mean millions of billable metrics", "User id tags are silently dropped when stored", "It hides the metric's data from other teams' views"],
      "correct": 1,
      "explanation": "High cardinality."
    },
    {
      "section": "Concepts",
      "question": "Which tags are low-cardinality?",
      "options": ["user_id, session_id and email", "request_id, trace_id and span_id", "order_id, cart_id and invoice_id", "env, region, payment_method"],
      "correct": 3,
      "explanation": "Few values."
    },
    {
      "section": "Concepts",
      "question": "What does Metrics without Limits do?",
      "options": ["Removes billing for custom metrics entirely", "Adds unlimited tags to metrics for free", "Deletes metrics that aren't used for a week", "Lets you choose which tags stay queryable to cut cost"],
      "correct": 3,
      "explanation": "Tag control."
    },
    {
      "section": "Concepts",
      "question": "Why track business metrics?",
      "options": ["They replace system metrics entirely", "To see business health next to system health", "Business metrics are free to send", "They reduce the volume of logs"],
      "correct": 1,
      "explanation": "Business view."
    },
    {
      "section": "Why should you know this?",
      "question": "CPU and latency are normal but orders dropped to zero. What shows it?",
      "options": ["The CPU graph for each host", "A custom orders.placed metric", "The Host Map for the service", "The Agent status page on hosts"],
      "correct": 1,
      "explanation": "Business metric."
    },
    {
      "section": "DogStatsD from Java",
      "question": "Which dependency provides the Java client?",
      "options": ["org.json:json for the payloads", "org.apache.logging.log4j:log4j-core", "junit:junit for the metric tests", "com.datadoghq:java-dogstatsd-client"],
      "correct": 3,
      "explanation": "StatsD client."
    },
    {
      "section": "DogStatsD from Java",
      "question": "Which builder creates the client?",
      "options": ["Apache HttpClientBuilder", "java.lang.StringBuilder", "NonBlockingStatsDClientBuilder", "java.lang.Thread.Builder"],
      "correct": 2,
      "explanation": "Non-blocking."
    },
    {
      "section": "DogStatsD from Java",
      "question": "What prefix does the lab client use?",
      "options": [
        "dd",
        "shop",
        "app",
        "none"
      ],
      "correct": 1,
      "explanation": "Metric prefix."
    },
    {
      "section": "DogStatsD from Java",
      "question": "Full name of the orders metric in Explorer?",
      "options": [
        "shop.orders.placed",
        "orders.placed.shop",
        "placed",
        "dd.orders"
      ],
      "correct": 0,
      "explanation": "Prefix + name."
    },
    {
      "section": "DogStatsD from Java",
      "question": "Which call increments a counter?",
      "options": [
        "gauge",
        "incrementCounter",
        "distribution",
        "histogram"
      ],
      "correct": 1,
      "explanation": "Count."
    },
    {
      "section": "DogStatsD from Java",
      "question": "Which call sends cart size?",
      "options": ["incrementCounter(\"cart.items\")", "gauge(\"cart.items\", cartSize, ...)", "distribution(\"cart.items\", ...)", "recordEvent(\"cart.items\", ...)"],
      "correct": 1,
      "explanation": "Gauge."
    },
    {
      "section": "DogStatsD from Java",
      "question": "Which call sends payment amounts?",
      "options": ["gauge(\"payment.amount\", amount)", "incrementCounter(\"payment.amount\")", "distribution(\"payment.amount\", amount, ...)", "time(\"payment.amount\", amount)"],
      "correct": 2,
      "explanation": "Distribution."
    },
    {
      "section": "DogStatsD from Java",
      "question": "Which host and port does the client send to?",
      "options": [
        "datadoghq.com:443",
        "localhost:8126",
        "0.0.0.0:22",
        "localhost:8125"
      ],
      "correct": 3,
      "explanation": "Local Agent."
    },
    {
      "section": "DogStatsD from Java",
      "question": "Where do you find custom metrics?",
      "options": [
        "Logs > Pipelines",
        "Synthetics",
        "CI Visibility",
        "Metrics > Explorer"
      ],
      "correct": 3,
      "explanation": "Explorer."
    },
    {
      "section": "Sending a metric with the API",
      "question": "Which API version and endpoint sends series?",
      "options": [
        "/api/v1/logs",
        "/graphql",
        "/api/v2/series",
        "/metrics.txt"
      ],
      "correct": 2,
      "explanation": "Series endpoint."
    },
    {
      "section": "Sending a metric with the API",
      "question": "Which header carries the API key?",
      "options": [
        "Authorization: Basic",
        "X-Token",
        "DD-API-KEY",
        "Cookie"
      ],
      "correct": 2,
      "explanation": "Auth header."
    },
    {
      "section": "Sending a metric with the API",
      "question": "In v2 series, type 3 means?",
      "options": [
        "Count",
        "Gauge",
        "Rate",
        "Distribution"
      ],
      "correct": 1,
      "explanation": "Type code."
    },
    {
      "section": "Sending a metric with the API",
      "question": "What does $(date +%s) provide?",
      "options": ["The date as a readable string", "A random number for the point", "The current Unix timestamp", "The hostname of the machine"],
      "correct": 2,
      "explanation": "Epoch seconds."
    },
    {
      "section": "Hands-on lab: three ways to send metrics",
      "question": "Which Spring Boot pieces expose Prometheus metrics?",
      "options": ["Actuator plus micrometer-registry-prometheus", "Spring Data JPA with a metrics repository", "Thymeleaf templates with a metrics page", "Lombok annotations on the controller"],
      "correct": 0,
      "explanation": "Metrics endpoint."
    },
    {
      "section": "Hands-on lab: three ways to send metrics",
      "question": "Which endpoint does Actuator expose for Prometheus?",
      "options": [
        "/actuator/prometheus",
        "/metrics.json",
        "/health only",
        "/api/v2/series"
      ],
      "correct": 0,
      "explanation": "Scrape target."
    },
    {
      "section": "Hands-on lab: three ways to send metrics",
      "question": "Where is the OpenMetrics check configured?",
      "options": [
        "datadog.yaml only",
        "/etc/prometheus.yml",
        "conf.d/openmetrics.d/conf.yaml",
        "application.properties"
      ],
      "correct": 2,
      "explanation": "Check config."
    },
    {
      "section": "Hands-on lab: three ways to send metrics",
      "question": "What namespace does the lab use for OpenMetrics?",
      "options": [
        "shop",
        "default",
        "prom",
        "orders"
      ],
      "correct": 3,
      "explanation": "Metric prefix."
    },
    {
      "section": "Hands-on lab: three ways to send metrics",
      "question": "Why narrow metrics: [\".*\"] in real life?",
      "options": ["Regex matching is slow inside the Datadog Agent", "Wildcards aren't allowed in OpenMetrics configs", "It hides some of the metrics from Datadog's UI", "Collecting everything adds many billable metrics"],
      "correct": 3,
      "explanation": "Cost control."
    },
    {
      "section": "Hands-on lab: three ways to send metrics",
      "question": "Where do you check how many custom metrics you created?",
      "options": ["Metrics > Summary", "The Host Map, grouped by tag", "The Logs explorer, by source", "The APM services list"],
      "correct": 0,
      "explanation": "Usage view."
    },
    {
      "section": "Hands-on lab: three ways to send metrics",
      "question": "What happens when you add a user_id tag on purpose?",
      "options": ["Nothing changes in Datadog", "The custom metric count jumps", "The metrics disappear", "Cost drops for the metric"],
      "correct": 1,
      "explanation": "Cardinality demo."
    },
    {
      "section": "Concepts",
      "question": "Histogram vs distribution?",
      "options": ["Global percentiles across hosts vs per-host aggregation", "They're the same thing with two names", "Histograms are logs; distributions are metrics", "Distributions are counts; histograms are gauges"],
      "correct": 0,
      "explanation": "Aggregation scope."
    },
    {
      "section": "Concepts",
      "question": "Why is DogStatsD fast?",
      "options": ["It uses TCP with automatic retries", "Fire-and-forget UDP to the local Agent", "It batches metrics to disk first", "It compresses metrics into email"],
      "correct": 1,
      "explanation": "Low overhead."
    },
    {
      "section": "Concepts",
      "question": "Is a tag like region:us-east low cardinality?",
      "options": [
        "No",
        "Yes",
        "Only on AWS",
        "Only for logs"
      ],
      "correct": 1,
      "explanation": "Few values."
    },
    {
      "section": "Concepts",
      "question": "Tag by order_id. Result?",
      "options": ["No change to cost or count", "Lower cost per metric", "One billable metric per order", "Faster queries on orders"],
      "correct": 2,
      "explanation": "Avoid."
    },
    {
      "section": "Concepts",
      "question": "Which metric source needs no code changes if the app already exposes Prometheus?",
      "options": [
        "DogStatsD",
        "HTTP API",
        "OpenMetrics check",
        "Synthetics"
      ],
      "correct": 2,
      "explanation": "Scrape."
    },
    {
      "section": "Concepts",
      "question": "Counts are best queried as?",
      "options": ["The latest value at query time", "Percentiles over time", "A text search of values", "Sums or rates over time"],
      "correct": 3,
      "explanation": "Event totals."
    },
    {
      "section": "DogStatsD from Java",
      "question": "Tags passed like \"payment_method:card\" are what?",
      "options": [
        "Metric tags",
        "Log levels",
        "Span names",
        "Host names"
      ],
      "correct": 0,
      "explanation": "key:value."
    },
    {
      "section": "Concepts",
      "question": "Which metric type would you use for 'active users right now'?",
      "options": [
        "Gauge",
        "Count",
        "Distribution",
        "Event"
      ],
      "correct": 0,
      "explanation": "Current value."
    },
    {
      "section": "Concepts",
      "question": "Why not tag metrics with request_id?",
      "options": ["Request ids are too short to index", "Datadog forbids request ids in tags", "Unbounded unique values explode cardinality", "There's no real reason to avoid it"],
      "correct": 2,
      "explanation": "Cardinality."
    },
    {
      "section": "Sending a metric with the API",
      "question": "Who would typically use the metrics API?",
      "options": ["Only the Datadog Agent running on each host", "Browsers, through the RUM browser SDK", "Scripts, batch jobs or serverless code", "Nobody — the metrics API is deprecated"],
      "correct": 2,
      "explanation": "Agentless."
    },
    {
      "section": "Concepts",
      "question": "What three ways to send custom metrics does the module cover?",
      "options": ["Email, FTP and SMS gateways", "Logs, traces and RUM sessions", "DogStatsD only, from the Agent", "DogStatsD, HTTP API and OpenMetrics"],
      "correct": 3,
      "explanation": "Methods."
    },
    {
      "section": "Concepts",
      "question": "Metrics without Limits helps after what problem?",
      "options": ["Logs going missing from services", "Too many tag combinations driving cost", "Traces arriving slowly in APM", "The Agent going down on hosts"],
      "correct": 1,
      "explanation": "Cost fix."
    },
    {
      "section": "Hands-on lab: three ways to send metrics",
      "question": "Which metric name does the API example send?",
      "options": [
        "shop.orders.placed",
        "cart.items",
        "lab.api.test",
        "payment.amount"
      ],
      "correct": 2,
      "explanation": "API metric."
    }
  ]
};
