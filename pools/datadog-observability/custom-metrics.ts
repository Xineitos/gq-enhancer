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
      "options": [
        "Number of things that happened",
        "A current value",
        "A spread of values",
        "A log line"
      ],
      "correct": 0,
      "explanation": "Events."
    },
    {
      "section": "Concepts",
      "question": "What is a gauge?",
      "options": [
        "Things that happened",
        "A value right now, like cart size",
        "Percentiles",
        "A trace"
      ],
      "correct": 1,
      "explanation": "Current value."
    },
    {
      "section": "Concepts",
      "question": "What is a distribution?",
      "options": [
        "The spread of values with percentiles",
        "A single current value",
        "A count of events",
        "A log"
      ],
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
      "options": [
        "Never",
        "From scripts or serverless functions",
        "Only from the Agent",
        "Only from browsers"
      ],
      "correct": 1,
      "explanation": "Agentless sending."
    },
    {
      "section": "Concepts",
      "question": "How does the Agent collect Prometheus metrics?",
      "options": [
        "By reading logs",
        "From CloudWatch",
        "The OpenMetrics check scrapes a /metrics endpoint",
        "From traces"
      ],
      "correct": 2,
      "explanation": "Scraping."
    },
    {
      "section": "Concepts",
      "question": "What drives custom metric cost?",
      "options": [
        "Metric name length",
        "Unique combinations of metric name and tag values",
        "Number of dashboards",
        "Number of users"
      ],
      "correct": 1,
      "explanation": "Cardinality."
    },
    {
      "section": "Concepts",
      "question": "Why is tagging a metric with user_id a bad idea?",
      "options": [
        "user_id is illegal",
        "Millions of unique values become millions of billable metrics",
        "Tags are ignored",
        "It hides data"
      ],
      "correct": 1,
      "explanation": "High cardinality."
    },
    {
      "section": "Concepts",
      "question": "Which tags are low-cardinality?",
      "options": [
        "user_id",
        "request_id",
        "order_id",
        "env, region, payment_method"
      ],
      "correct": 3,
      "explanation": "Few values."
    },
    {
      "section": "Concepts",
      "question": "What does Metrics without Limits do?",
      "options": [
        "Removes billing",
        "Adds unlimited tags free",
        "Deletes metrics",
        "Lets you choose which tags stay queryable to cut cost"
      ],
      "correct": 3,
      "explanation": "Tag control."
    },
    {
      "section": "Concepts",
      "question": "Why track business metrics?",
      "options": [
        "They replace system metrics",
        "To see business health next to system health",
        "They're free",
        "To reduce logs"
      ],
      "correct": 1,
      "explanation": "Business view."
    },
    {
      "section": "Why should you know this?",
      "question": "CPU and latency are normal but orders dropped to zero. What shows it?",
      "options": [
        "CPU graph",
        "A custom orders.placed metric",
        "Host Map",
        "Agent status"
      ],
      "correct": 1,
      "explanation": "Business metric."
    },
    {
      "section": "DogStatsD from Java",
      "question": "Which dependency provides the Java client?",
      "options": [
        "org.json:json",
        "log4j",
        "junit",
        "com.datadoghq:java-dogstatsd-client"
      ],
      "correct": 3,
      "explanation": "StatsD client."
    },
    {
      "section": "DogStatsD from Java",
      "question": "Which builder creates the client?",
      "options": [
        "HttpClientBuilder",
        "StringBuilder",
        "NonBlockingStatsDClientBuilder",
        "ThreadBuilder"
      ],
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
      "options": [
        "incrementCounter",
        "gauge(\"cart.items\", cartSize, ...)",
        "distribution",
        "event"
      ],
      "correct": 1,
      "explanation": "Gauge."
    },
    {
      "section": "DogStatsD from Java",
      "question": "Which call sends payment amounts?",
      "options": [
        "gauge only",
        "incrementCounter",
        "distribution(\"payment.amount\", amount, ...)",
        "time"
      ],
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
      "options": [
        "The date string",
        "A random number",
        "The current Unix timestamp",
        "The hostname"
      ],
      "correct": 2,
      "explanation": "Epoch seconds."
    },
    {
      "section": "Hands-on lab: three ways to send metrics",
      "question": "Which Spring Boot pieces expose Prometheus metrics?",
      "options": [
        "Actuator plus micrometer-registry-prometheus",
        "Spring Data JPA",
        "Thymeleaf",
        "Lombok"
      ],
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
      "options": [
        "Regex is slow",
        "It's illegal",
        "It hides metrics",
        "Collecting everything creates many custom metrics and cost"
      ],
      "correct": 3,
      "explanation": "Cost control."
    },
    {
      "section": "Hands-on lab: three ways to send metrics",
      "question": "Where do you check how many custom metrics you created?",
      "options": [
        "Metrics > Summary",
        "Host Map",
        "Logs",
        "APM"
      ],
      "correct": 0,
      "explanation": "Usage view."
    },
    {
      "section": "Hands-on lab: three ways to send metrics",
      "question": "What happens when you add a user_id tag on purpose?",
      "options": [
        "Nothing",
        "The custom metric count jumps",
        "Metrics disappear",
        "Cost drops"
      ],
      "correct": 1,
      "explanation": "Cardinality demo."
    },
    {
      "section": "Concepts",
      "question": "Histogram vs distribution?",
      "options": [
        "Distributions compute global percentiles across hosts; histograms aggregate per host",
        "Same thing",
        "Histograms are logs",
        "Distributions are counts"
      ],
      "correct": 0,
      "explanation": "Aggregation scope."
    },
    {
      "section": "Concepts",
      "question": "Why is DogStatsD fast?",
      "options": [
        "It uses TCP retries",
        "Fire-and-forget UDP to the local Agent",
        "It writes to disk",
        "It sends email"
      ],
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
      "options": [
        "No change",
        "Lower cost",
        "One billable metric per order",
        "Faster queries"
      ],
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
      "options": [
        "Latest value",
        "Percentiles",
        "Text search",
        "Sums or rates over time"
      ],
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
      "options": [
        "It's too short",
        "It's illegal",
        "Unbounded unique values explode cardinality",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Cardinality."
    },
    {
      "section": "Sending a metric with the API",
      "question": "Who would typically use the metrics API?",
      "options": [
        "Only the Agent",
        "Browsers",
        "Scripts, batch jobs or serverless functions",
        "Nobody"
      ],
      "correct": 2,
      "explanation": "Agentless."
    },
    {
      "section": "Concepts",
      "question": "What three ways to send custom metrics does the module cover?",
      "options": [
        "Email, FTP and SMS",
        "Logs, traces and RUM",
        "Only DogStatsD",
        "DogStatsD, HTTP API and OpenMetrics"
      ],
      "correct": 3,
      "explanation": "Methods."
    },
    {
      "section": "Concepts",
      "question": "Metrics without Limits helps after what problem?",
      "options": [
        "Missing logs",
        "Too many tag combinations driving cost",
        "Slow traces",
        "Agent down"
      ],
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
