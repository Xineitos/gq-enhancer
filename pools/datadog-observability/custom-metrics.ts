import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "custom-metrics",
  "idPrefix": "dd.metrics",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"What does this dashboard show?","options":["The servers are fine but the business is not","The service is healthy, as system metrics are normal","The custom metric is broken, since the CPU is normal","Latency must be the reason orders dropped to zero"],"correct":0,"explanation":"System metrics tell you the servers are fine; only the business metric shows that orders stopped, as in the lesson's first use case.","code":"order-service, 12:00-12:30\n  CPU:                 35%     (normal)\n  p95 latency:         180 ms  (normal)\n  error rate:          0.2%    (normal)\n  shop.orders.placed:  0 since 12:10"},
    {"section":"Why should you know this?","question":"What happened between Monday and Tuesday?","options":["Datadog started billing for the env tag on Tuesday","payment_method gained thousands of new values","The orders metric was sent twice as often on Tuesday","Each user id value made new billable combinations"],"correct":3,"explanation":"Each unique combination of metric name and tag values is one billable custom metric, so tagging by user_id multiplies the count by the number of users.","code":"Metrics > Summary, shop.orders.placed\n  day   tags sent                            custom metrics\n  Mon   env, payment_method                  6\n  Tue   env, payment_method, user_id         48,000\nCode change on Tuesday: added \"user_id:\" + order.userId()"},
    {"section":"Why should you know this?","question":"Which statement about custom metrics is false?","options":["Each unique name and tag value combination is billable","They let you track business numbers next to system metrics","The Agent can scrape Prometheus metrics with no code change","They are free as long as you send them through DogStatsD"],"correct":3,"explanation":"Cost comes from cardinality whichever way you send them; DogStatsD is just the fastest and most common way."},
    {"section":"Why should you know this?","question":"The team wants these numbers in Datadog without touching the service's code. Which way fits?","options":["Add DogStatsD calls next to each Prometheus counter","Call the HTTP API from inside the service on each change","Point the Agent's OpenMetrics check at the /metrics endpoint","Tag the counters with user_id so they become custom metrics"],"correct":2,"explanation":"When an app already exposes Prometheus metrics, the Agent scrapes the /metrics endpoint with the OpenMetrics check, with no code changes.","code":"inventory-service, no Datadog code in it\nGET /metrics returns:\n  inventory_items_reserved_total{warehouse=\"lis\"} 1042\n  inventory_items_reserved_total{warehouse=\"opo\"} 877\n  inventory_items_released_total{warehouse=\"lis\"} 15"},
    {"section":"Why should you know this?","question":"Orders dropped to zero while CPU stayed normal. Why would a CPU alert never catch this?","options":["CPU alerts only fire once a day","Custom metrics hide CPU problems","CPU shows server health, not orders","CPU graphs ignore the order service"],"correct":2,"explanation":"System metrics say whether the servers are fine; business metrics such as orders.placed say whether the business is fine."},
    {"section":"Concepts","question":"At most, how many billable custom metrics can this metric create?","options":["9","4","1","24"],"correct":3,"explanation":"Each unique combination of name and tag values is one custom metric: 2 x 3 x 4 = 24 at most.","code":"Metric: shop.checkout.latency\nTags and their distinct values:\n  env             2   (prod, staging)\n  region          3   (eu, us, apac)\n  payment_method  4   (card, paypal, pix, voucher)"},
    {"section":"Concepts","question":"Someone adds user_id (50,000 users) to the same metric. What is the new maximum?","options":["50,009","50,024","24","1,200,000"],"correct":3,"explanation":"Combinations multiply: 2 x 3 x 4 x 50,000 = 1,200,000. Adding a high-cardinality tag multiplies the count, it doesn't add to it.","code":"Metric: shop.checkout.latency\n  env             2\n  region          3\n  payment_method  4\n  user_id         50,000   <- added"},
    {"section":"Concepts","question":"Which metric types fit a, b, c and d?","options":["count, gauge, distribution, distribution","gauge, count, distribution, gauge","count, gauge, gauge, count","count, count, distribution, gauge"],"correct":0,"explanation":"Count is things that happened, a gauge is a value right now, and the spread of values with percentiles is a distribution, which the lesson recommends for latencies.","code":"Business numbers for order-service:\n  a) number of orders placed\n  b) items in the cart right now\n  c) payment amounts, with p50 and p99\n  d) checkout latency"},
    {"section":"Concepts","question":"What do histograms and distributions have in common?","options":["Both hold a single value right now","Both count how many things happened","Both are scraped from a /metrics endpoint","Both show the spread of values, with percentiles"],"correct":3,"explanation":"The lesson groups histogram and distribution as the metric types for the spread of values, with percentiles."},
    {"section":"Concepts","question":"Which way of sending custom metrics does the lesson call the fastest and most common?","options":["The HTTP API, called from scripts","OpenMetrics, scraping a /metrics page","Metrics without Limits, from the UI","DogStatsD over UDP to the local Agent"],"correct":3,"explanation":"DogStatsD sends over UDP port 8125 to the local Agent and is the fastest and most common way."},
    {"section":"Concepts","question":"Which feature cuts this cost after the fact, and how?","options":["Metrics without Limits, keeping only env and payment_method queryable","Metrics without Limits, deleting the metric and all of its history","OpenMetrics, re-scraping the metric without its user_id tag","DogStatsD, resending the metric as a gauge instead of a count"],"correct":0,"explanation":"Metrics without Limits lets you choose which tags stay queryable, cutting cost without a code change.","code":"Metric:          shop.orders.placed\nTags sent:       env, region, payment_method, user_id\nCustom metrics:  1,200,000\nTags used in dashboards and monitors: env, payment_method\nCode change:     not possible this quarter"},
    {"section":"Concepts","question":"What is the cost problem here, and the fix?","options":["payment_method has too many values; drop that tag","Each call is billed separately; send fewer calls","user_id makes one metric per user; drop that tag","env:prod is hard-coded; read it from config"],"correct":2,"explanation":"user_id is high-cardinality, so every user creates a new billable combination. env and payment_method are the low-cardinality tags the lesson recommends.","code":"// called once per order\npublic void onOrder(Order order) {\n    statsd.incrementCounter(\"orders.placed\",\n        \"env:prod\",\n        \"payment_method:\" + order.paymentMethod(),\n        \"user_id:\" + order.userId());\n}"},
    {"section":"Concepts","question":"Which statement about metric types is false?","options":["A count records things that happened","A gauge counts things that happened","A gauge is a value right now","Distributions suit latencies"],"correct":1,"explanation":"A gauge is a value right now, such as cart size. Counting things that happened is the count type."},
    {"section":"Concepts","question":"Which way fits each source, in order 1, 2, 3?","options":["HTTP API, DogStatsD, OpenMetrics","DogStatsD, OpenMetrics, HTTP API","DogStatsD, HTTP API, OpenMetrics","OpenMetrics, HTTP API, DogStatsD"],"correct":2,"explanation":"DogStatsD goes to the local Agent, the HTTP API suits scripts and serverless code, and OpenMetrics scrapes an app that already exposes Prometheus metrics.","code":"Sources to send custom metrics from:\n  1) Java order-service, Agent on the same host\n  2) Nightly script on a build box with no Agent\n  3) Spring Boot app that already serves /actuator/prometheus\nGoal: least code change for each"},
    {"section":"Concepts","question":"Why does the lesson recommend distributions for latencies?","options":["They are the cheapest type to send","Gauges cannot store values in ms","They give percentiles, not one value","Counts and gauges need the HTTP API"],"correct":2,"explanation":"A distribution keeps the spread of values with percentiles, which is what you need to see slow outliers in latency."},
    {"section":"Concepts","question":"A teammate says tagging by order_id is fine \"because it's still one metric name\". Why is that wrong?","options":["Every new order id makes a new billable combination","order_id tags are dropped before they reach Datadog","Only the metric name is billed, so it is in fact fine","order_id tags are only allowed on gauge metrics"],"correct":0,"explanation":"Billing counts each unique combination of metric name and tag values, so an unbounded tag such as order_id can create millions."},
    {"section":"DogStatsD from Java","question":"How many billable custom metrics do these calls create?","options":["5","2","3","1"],"correct":2,"explanation":"Billing is per unique combination of name and tag values: prod+card, prod+paypal and lab+card. Repeating a combination adds nothing.","code":"StatsDClient statsd = new NonBlockingStatsDClientBuilder().prefix(\"shop\").build();\nstatsd.incrementCounter(\"orders.placed\", \"env:prod\", \"payment_method:card\");\nstatsd.incrementCounter(\"orders.placed\", \"env:prod\", \"payment_method:paypal\");\nstatsd.incrementCounter(\"orders.placed\", \"env:prod\", \"payment_method:card\");\nstatsd.incrementCounter(\"orders.placed\", \"env:lab\", \"payment_method:card\");\nstatsd.incrementCounter(\"orders.placed\", \"env:prod\", \"payment_method:card\");"},
    {"section":"DogStatsD from Java","question":"Which names do you search for in Metrics > Explorer?","options":["orders.placed, cart.items and payment.amount","shop.orders.placed only; gauges and distributions get no prefix","lab.orders.placed, lab.cart.items and lab.payment.amount","shop.orders.placed, shop.cart.items and shop.payment.amount"],"correct":3,"explanation":"The client's prefix \"shop\" goes in front of every metric it sends, which is why the lab looks for shop.orders.placed.","code":"StatsDClient statsd = new NonBlockingStatsDClientBuilder()\n    .prefix(\"shop\").hostname(\"localhost\").port(8125).build();\n\nstatsd.incrementCounter(\"orders.placed\", \"env:lab\");\nstatsd.gauge(\"cart.items\", 3, \"env:lab\");\nstatsd.distribution(\"payment.amount\", 59.90, \"env:lab\");"},
    {"section":"DogStatsD from Java","question":"Nothing ever shows up in Metrics > Explorer. Why?","options":["The prefix must be empty for counters","The hostname must be the Datadog API host","DogStatsD listens on port 8125, not 8126","incrementCounter needs an explicit value"],"correct":2,"explanation":"DogStatsD sends over UDP port 8125 to the local Agent; the lab client uses localhost and port 8125.","code":"StatsDClient statsd = new NonBlockingStatsDClientBuilder()\n    .prefix(\"shop\")\n    .hostname(\"localhost\")\n    .port(8126)\n    .build();\nstatsd.incrementCounter(\"orders.placed\", \"env:lab\");"},
    {"section":"DogStatsD from Java","question":"The team wants to know how many orders were placed. What is wrong?","options":["A gauge is a value right now; counting orders needs incrementCounter","gauge needs a prefix argument before the metric name is accepted","A gauge can only be sent from the HTTP API, not from DogStatsD","The env:lab tag stops the gauge from showing up in the Explorer"],"correct":0,"explanation":"Orders placed are things that happened, so they are a count. A gauge of 1 just says \"the value is 1 right now\".","code":"// called once for every order placed\npublic void onOrderPlaced(Order order) {\n    saveOrder(order);\n    statsd.gauge(\"orders.placed\", 1, \"env:lab\");\n}"},
    {"section":"DogStatsD from Java","question":"The team wants p95 and p99 payment latency. Which change makes that possible?","options":["Send it with incrementCounter instead","Add a user_id tag to each latency value","Send it with statsd.distribution instead","Send it through the HTTP API instead"],"correct":2,"explanation":"Distributions keep the spread of values with percentiles, and the lesson says to use them for latencies.","code":"long start = System.currentTimeMillis();\nReceipt r = gateway.charge(order);\nlong ms = System.currentTimeMillis() - start;\nstatsd.gauge(\"payment.latency_ms\", ms, \"env:lab\");\nreturn r;"},
    {"section":"DogStatsD from Java","question":"These run in the same moment. What is the gauge's value \"right now\"?","options":["10","5","2","3"],"correct":3,"explanation":"A gauge is a value right now, so each call replaces the last one: the cart holds 3 items. Adding them up would treat it like a count.","code":"// one cart, three updates in a row\nint cartSize = 2;\nstatsd.gauge(\"cart.items\", cartSize, \"env:lab\");\ncartSize = 5;\nstatsd.gauge(\"cart.items\", cartSize, \"env:lab\");\ncartSize = 3;\nstatsd.gauge(\"cart.items\", cartSize, \"env:lab\");"},
    {"section":"DogStatsD from Java","question":"Filtering Explorer by payment_method:card finds nothing. What is wrong?","options":["Tags must be written key:value, not key=value","incrementCounter does not take any tags","The tags must be passed before the name","Tags only work on gauges and distributions"],"correct":0,"explanation":"Tags are key:value labels such as env:lab and payment_method:card, as in the lab code.","code":"StatsDClient statsd = new NonBlockingStatsDClientBuilder()\n    .prefix(\"shop\").hostname(\"localhost\").port(8125).build();\n\nstatsd.incrementCounter(\"orders.placed\",\n    \"payment_method=card\", \"env=lab\");"},
    {"section":"DogStatsD from Java","question":"Which three metric types does the lesson's order-service code send?","options":["Two counts and a gauge","A count, a gauge and a distribution","A gauge, a histogram and a distribution","Three distributions"],"correct":1,"explanation":"incrementCounter sends a count (orders.placed), gauge sends cart.items and distribution sends payment.amount."},
    {"section":"DogStatsD from Java","question":"Why does the Java client send to localhost instead of straight to Datadog?","options":["Datadog only accepts metrics sent from localhost","DogStatsD goes to the local Agent, which forwards it","localhost is the name of Datadog's metrics endpoint","The API key is only valid for the localhost address"],"correct":1,"explanation":"DogStatsD sends over UDP port 8125 to the Agent running next to the app; the Agent sends the data on to Datadog."},
    {"section":"Sending a metric with the API","question":"What does this request send?","options":["A count of 3 for lab.api.test, tagged env:lab","A gauge for lab.api.test of 3, tagged env:lab","A distribution of 42 for lab.api.test, untagged","A gauge for lab.api.test of 42, tagged env:lab"],"correct":3,"explanation":"In the v2 series API type 3 means gauge; the point's value is 42 and the tag is env:lab.","code":"curl -X POST \"https://api.<your site>/api/v2/series\" \\\n  -H \"DD-API-KEY: $DD_API_KEY\" -H \"Content-Type: application/json\" \\\n  -d '{\"series\":[{\"metric\":\"lab.api.test\",\"type\":3,\n       \"points\":[{\"timestamp\":'$(date +%s)',\"value\":42}],\n       \"tags\":[\"env:lab\"]}]}'"},
    {"section":"Sending a metric with the API","question":"Datadog rejects this request. What is missing?","options":["The header -H \"Accept: text/plain\"","A \"host\" field next to the metric name","The header -H \"DD-API-KEY: $DD_API_KEY\"","A \"port\":8125 field in the JSON body"],"correct":2,"explanation":"The API key goes in the DD-API-KEY header. Port 8125 is DogStatsD, not the HTTP API.","code":"curl -X POST \"https://api.<your site>/api/v2/series\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"series\":[{\"metric\":\"lab.api.test\",\"type\":3,\n       \"points\":[{\"timestamp\":'$(date +%s)',\"value\":42}],\n       \"tags\":[\"env:lab\"]}]}'"},
    {"section":"Sending a metric with the API","question":"What does the shell do with the '$(date +%s)' part of this body?","options":["Sends the text $(date +%s) to Datadog as it is","Runs date and puts the current Unix time in the JSON","Puts today's date as a quoted string in the JSON","Makes Datadog fill in the timestamp on arrival"],"correct":1,"explanation":"The single quotes close around $(date +%s), so the shell runs date +%s and splices the current Unix timestamp (a number) into the JSON.","code":"curl -X POST \"https://api.<your site>/api/v2/series\" \\\n  -H \"DD-API-KEY: $DD_API_KEY\" -H \"Content-Type: application/json\" \\\n  -d '{\"series\":[{\"metric\":\"lab.api.test\",\"type\":3,\n       \"points\":[{\"timestamp\":'$(date +%s)',\"value\":42}],\n       \"tags\":[\"env:lab\"]}]}'"},
    {"section":"Sending a metric with the API","question":"Which points part does this print?","options":["\"points\":[{\"timestamp\":1767225600,\"value\":17}]","\"points\":[{\"timestamp\":$NOW,\"value\":$VALUE}]","\"points\":[{\"timestamp\":\"1767225600\",\"value\":\"17\"}]","\"points\":[{\"timestamp\":'1767225600',\"value\":'17'}]"],"correct":0,"explanation":"The variables sit outside the single quotes, so the shell expands them and the JSON gets plain numbers, the same trick the lesson uses with $(date +%s).","code":"NOW=1767225600\nVALUE=17\nBODY='{\"series\":[{\"metric\":\"lab.api.test\",\"type\":3,'\nBODY+='\"points\":[{\"timestamp\":'$NOW',\"value\":'$VALUE'}]}]}'\necho \"$BODY\""},
    {"section":"Sending a metric with the API","question":"Which metric type does Datadog store this as?","options":["A count, as rows are things that happened","A distribution, as it carries a value","A gauge, because type 3 means gauge","None; type 3 is not a valid v2 type"],"correct":2,"explanation":"In the v2 series API, type 3 means gauge, whatever the metric is meant to measure.","code":"Script:  nightly-export.sh, runs once a night\nGoal:    report how many rows were exported tonight\nRequest: POST /api/v2/series\n         metric \"export.rows\", \"type\":3, value 18250\n         tags [\"env:prod\",\"job:nightly-export\"]"},
    {"section":"Sending a metric with the API","question":"What is the cost problem with this script?","options":["curl cannot be called inside a shell loop","Type 3 is not allowed for a login metric","Each user id becomes its own billable metric","The API is billed per request, not per metric"],"correct":2,"explanation":"Each unique combination of metric name and tag values is one custom metric, so a user_id tag can create up to 80,000 of them.","code":"for USER in $(cat active_users.txt); do      # 80,000 lines\n  curl -s -X POST \"https://api.<your site>/api/v2/series\" \\\n    -H \"DD-API-KEY: $DD_API_KEY\" -H \"Content-Type: application/json\" \\\n    -d '{\"series\":[{\"metric\":\"lab.api.logins\",\"type\":3,\"points\":[{\"timestamp\":'$(date +%s)',\"value\":1}],\"tags\":[\"user_id:'$USER'\"]}]}'\ndone"},
    {"section":"Hands-on lab: three ways to send metrics","question":"What does this OpenMetrics config collect, and why narrow it in real life?","options":["Only metrics named orders; nothing else is scraped","Nothing until the app sends them to port 8125","Only Agent metrics; app metrics need DogStatsD","Every exposed metric, and each one adds billable metrics"],"correct":3,"explanation":"\".*\" matches every metric the endpoint exposes. The lab says to narrow it in real life because each collected metric adds to the custom metric count.","code":"init_config:\n\ninstances:\n  - openmetrics_endpoint: http://localhost:8080/actuator/prometheus\n    namespace: orders\n    metrics: [\".*\"]"},
    {"section":"Hands-on lab: three ways to send metrics","question":"The Agent scrapes nothing from this Spring Boot app. Which fix matches the lab?","options":["Change the namespace from orders to shop","Replace \".*\" with the exact list of names","Point the endpoint at /actuator/prometheus","Move the config into datadog.yaml instead"],"correct":2,"explanation":"With Actuator and micrometer-registry-prometheus, Spring Boot serves the metrics at /actuator/prometheus, the endpoint the lab config uses.","code":"init_config:\n\ninstances:\n  - openmetrics_endpoint: http://localhost:8080/metrics\n    namespace: orders\n    metrics: [\".*\"]"},
    {"section":"Hands-on lab: three ways to send metrics","question":"/actuator/prometheus returns 404. Which dependency is missing?","options":["java-dogstatsd-client","micrometer-registry-prometheus","spring-boot-starter-web-metrics","openmetrics-agent-check"],"correct":1,"explanation":"The lab adds Spring Boot Actuator and micrometer-registry-prometheus to expose /actuator/prometheus; Actuator alone does not serve that endpoint.","code":"<dependencies>\n  <dependency>\n    <groupId>org.springframework.boot</groupId>\n    <artifactId>spring-boot-starter-actuator</artifactId>\n  </dependency>\n</dependencies>"},
    {"section":"Hands-on lab: three ways to send metrics","question":"How many custom metrics does shop.orders.placed have after the change?","options":["2,000","6,000","2,003","3"],"correct":0,"explanation":"Only combinations that actually occur count. Each user appears with one method and one env, so there are 2,000 unique combinations, not 2,000 x 3.","code":"Lab step 4, before: shop.orders.placed, tags env + payment_method\n  env:             1 value  (lab)\n  payment_method:  3 values (card, paypal, pix)\nChange: add user_id; 2,000 users\nFact:   each user always pays with exactly one method"},
    {"section":"Hands-on lab: three ways to send metrics","question":"Why does lab step 4 have you add a user_id tag on purpose?","options":["To find out which user sent the most orders","To see in Metrics > Summary how the count jumps","To check that Metrics > Explorer accepts any tag","To make the gauge and the count report together"],"correct":1,"explanation":"The point is to watch a high-cardinality tag make the number of custom metrics jump, which is how surprise bills happen."},
    {"section":"Hands-on lab: three ways to send metrics","question":"Compared with the lab's [\".*\"], what does this config change?","options":["Every metric is still collected, just renamed","Only the two listed metrics are collected now","Nothing is collected, as a regex is required","The namespace is dropped from every metric"],"correct":1,"explanation":"This is the \"narrow this in real life\" advice: list only the metrics you need, so fewer billable custom metrics are created.","code":"instances:\n  - openmetrics_endpoint: http://localhost:8080/actuator/prometheus\n    namespace: orders\n    metrics:\n      - orders_placed_total\n      - http_server_requests_seconds"},
    {"section":"Hands-on lab: three ways to send metrics","question":"In which of the lab's three ways does the Agent make a request to the app?","options":["DogStatsD","The HTTP API","OpenMetrics","None of them"],"correct":2,"explanation":"In OpenMetrics the Agent scrapes the app's /actuator/prometheus endpoint. With DogStatsD the app sends to the Agent, and the API is called by a script."},
    {"section":"Hands-on lab: three ways to send metrics","question":"Which statement about the lab's three ways is false?","options":["The curl request goes through the Agent's port 8125","DogStatsD sends from the Java code to the local Agent","OpenMetrics scrapes an endpoint the app exposes","Metrics > Summary shows how many metrics you made"],"correct":0,"explanation":"The curl request goes straight to the /api/v2/series HTTP API with an API key; port 8125 is DogStatsD."},
    {"section":"Hands-on lab: three ways to send metrics","question":"Which of the lab's three ways does not need an Agent at all?","options":["DogStatsD from the Java client","The HTTP API, sent with curl","OpenMetrics, scraping Actuator","All three need the local Agent"],"correct":1,"explanation":"The curl request goes straight to Datadog's API with the API key, which is why the API suits scripts and serverless code."},
  ] as SeedQuestion[]).map(retireAt([5,6,7,8,37,38,39,40,41,42,43,44,46,47,49])),
};
