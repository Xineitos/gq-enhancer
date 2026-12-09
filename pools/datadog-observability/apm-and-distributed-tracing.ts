import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "apm-and-distributed-tracing",
  "idPrefix": "dd.apm",
  "questions": [
    {
      "section": "Traces, spans and flame graphs",
      "question": "What is a trace?",
      "options": [
        "One SQL query",
        "A metric",
        "One request end to end",
        "A log line"
      ],
      "correct": 2,
      "explanation": "Whole request."
    },
    {
      "section": "Traces, spans and flame graphs",
      "question": "What is a span?",
      "options": [
        "A whole request",
        "One operation inside a trace",
        "A host",
        "A dashboard"
      ],
      "correct": 1,
      "explanation": "Unit of work."
    },
    {
      "section": "Traces, spans and flame graphs",
      "question": "How are spans displayed?",
      "options": [
        "As a pie chart",
        "As a table only",
        "As a flame graph",
        "As a log"
      ],
      "correct": 2,
      "explanation": "Nested view."
    },
    {
      "section": "Traces, spans and flame graphs",
      "question": "Spans nest like what?",
      "options": [
        "A flat list",
        "A circle",
        "A family tree",
        "A queue"
      ],
      "correct": 2,
      "explanation": "Parent/child."
    },
    {
      "section": "Traces, spans and flame graphs",
      "question": "Which are examples of spans?",
      "options": [
        "A host",
        "A team",
        "A region",
        "An HTTP call, a SQL query, a method"
      ],
      "correct": 3,
      "explanation": "Operations."
    },
    {
      "section": "Instrumentation",
      "question": "Which file is the Java tracer?",
      "options": [
        "datadog.yaml",
        "agent.log",
        "dd-java-agent.jar",
        "tracer.py"
      ],
      "correct": 2,
      "explanation": "Java agent."
    },
    {
      "section": "Instrumentation",
      "question": "How is the Java tracer attached?",
      "options": [
        "With -javaagent",
        "With -Xmx",
        "By editing every class",
        "With SSH"
      ],
      "correct": 0,
      "explanation": "JVM flag."
    },
    {
      "section": "Instrumentation",
      "question": "What does automatic instrumentation require?",
      "options": [
        "No code changes",
        "Rewriting the app",
        "A new database",
        "A browser plugin"
      ],
      "correct": 0,
      "explanation": "Auto spans."
    },
    {
      "section": "Instrumentation",
      "question": "Which libraries does the Java tracer auto-instrument?",
      "options": [
        "Only COBOL",
        "Only CSS",
        "None",
        "Spring, Servlet, JDBC, Kafka, HTTP clients and more"
      ],
      "correct": 3,
      "explanation": "Frameworks."
    },
    {
      "section": "Instrumentation",
      "question": "What is context propagation?",
      "options": [
        "Copying logs",
        "Sharing databases",
        "Duplicating metrics",
        "Adding headers so service B's spans join A's trace"
      ],
      "correct": 3,
      "explanation": "Distributed tracing."
    },
    {
      "section": "Instrumentation",
      "question": "Which headers carry trace context?",
      "options": [
        "Cookie and Host",
        "Accept and Range",
        "Datadog headers and W3C traceparent",
        "X-Forwarded-For only"
      ],
      "correct": 2,
      "explanation": "Propagation."
    },
    {
      "section": "Instrumentation",
      "question": "What makes tracing 'distributed'?",
      "options": [
        "Many dashboards",
        "Many hosts in one region",
        "Large logs",
        "Context propagation across services"
      ],
      "correct": 3,
      "explanation": "Cross-service."
    },
    {
      "section": "Instrumentation",
      "question": "Three ways to instrument Java?",
      "options": [
        "Automatic, custom (@Trace/API) and OpenTelemetry",
        "Only manual logs",
        "Only SSH",
        "Only RUM"
      ],
      "correct": 0,
      "explanation": "Instrumentation types."
    },
    {
      "section": "Instrumentation",
      "question": "How do you add a custom span in Java?",
      "options": [
        "@Log",
        "@Metric only",
        "@Trace(operationName = \"payment.validate\") with dd-trace-api",
        "System.out.println"
      ],
      "correct": 2,
      "explanation": "Custom instrumentation."
    },
    {
      "section": "Instrumentation",
      "question": "Does Datadog accept OpenTelemetry data?",
      "options": [
        "Yes, via OTLP",
        "No",
        "Only metrics",
        "Only from Python"
      ],
      "correct": 0,
      "explanation": "Vendor-neutral."
    },
    {
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Which three variables make up unified service tagging?",
      "options": [
        "DD_ENV, DD_SERVICE, DD_VERSION",
        "DD_HOST, DD_IP, DD_PORT",
        "ENV, USER, HOME",
        "DD_KEY, DD_SITE, DD_APP"
      ],
      "correct": 0,
      "explanation": "UST."
    },
    {
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "What does unified service tagging link?",
      "options": [
        "Hosts to billing",
        "Traces to logs, metrics and deployments",
        "Users to passwords",
        "CSS to HTML"
      ],
      "correct": 1,
      "explanation": "Correlation."
    },
    {
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Which tag enables release comparison?",
      "options": [
        "host",
        "team",
        "version",
        "region"
      ],
      "correct": 2,
      "explanation": "DD_VERSION."
    },
    {
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "What are RED metrics?",
      "options": [
        "Read, Edit, Delete",
        "RAM, Energy, Disk",
        "Retries, Events, DNS",
        "Requests, Errors and Duration"
      ],
      "correct": 3,
      "explanation": "Service health."
    },
    {
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Which latency should you watch?",
      "options": [
        "Only the average",
        "Only the minimum",
        "None",
        "p99, not averages"
      ],
      "correct": 3,
      "explanation": "Tail latency."
    },
    {
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Why alert on p95/p99 instead of average?",
      "options": [
        "Averages are higher",
        "p99 is easier",
        "Averages hide the slow requests users feel",
        "No difference"
      ],
      "correct": 2,
      "explanation": "Quiz answer."
    },
    {
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Do high-traffic services keep every trace?",
      "options": [
        "Yes always",
        "Only errors are dropped",
        "Traces are never kept",
        "No, ingestion controls sample what's kept"
      ],
      "correct": 3,
      "explanation": "Sampling."
    },
    {
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Which traces does sampling favour?",
      "options": [
        "Only fast traces",
        "Random only",
        "Error and slow traces",
        "None"
      ],
      "correct": 2,
      "explanation": "Keep interesting ones."
    },
    {
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "Is APM on by default in the Linux Agent?",
      "options": [
        "No, never",
        "Only on Windows",
        "Yes (apm_config: enabled: true)",
        "Only with a license key"
      ],
      "correct": 2,
      "explanation": "Default on."
    },
    {
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "Where does the lab download the Java tracer from?",
      "options": [
        "https://dtdg.co/latest-java-tracer",
        "Maven Central only",
        "The AWS console",
        "GitHub Pages"
      ],
      "correct": 0,
      "explanation": "Tracer URL."
    },
    {
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "Which service calls which in the lab?",
      "options": [
        "order-service calls payment-service",
        "payment calls order",
        "Neither",
        "Both call a database only"
      ],
      "correct": 0,
      "explanation": "Two services."
    },
    {
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "Which ports do the lab services use?",
      "options": [
        "22 and 23",
        "80 and 443",
        "8125 and 8126",
        "8080 and 8081"
      ],
      "correct": 3,
      "explanation": "App ports."
    },
    {
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "What failure does payment-service simulate?",
      "options": [
        "Disk full",
        "DNS failure",
        "Exceptions 10% of the time and random 50–800 ms delays",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Realistic issues."
    },
    {
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "Which flag injects trace IDs into logs?",
      "options": [
        "-Ddd.logs=off",
        "-Xlog:gc",
        "-Ddd.profiling=false",
        "-Ddd.logs.injection=true"
      ],
      "correct": 3,
      "explanation": "Log correlation."
    },
    {
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "Where do you see the two services connected?",
      "options": [
        "Logs > Pipelines",
        "Host Map",
        "Notebooks",
        "APM > Service Map"
      ],
      "correct": 3,
      "explanation": "Dependency view."
    },
    {
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "How do you find which span made a request slow?",
      "options": [
        "Read the Agent log",
        "Check billing",
        "Open a slow trace and read the flame graph",
        "Look at the Host Map"
      ],
      "correct": 2,
      "explanation": "Flame graph."
    },
    {
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "What do you read in an error trace?",
      "options": [
        "The billing info",
        "The stack trace",
        "The DNS record",
        "The CSS"
      ],
      "correct": 1,
      "explanation": "Error details."
    },
    {
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "How is traffic generated in the lab?",
      "options": [
        "Manual clicks only",
        "JMeter cluster",
        "No traffic",
        "A curl loop of 500 requests"
      ],
      "correct": 3,
      "explanation": "Simple load."
    },
    {
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "Check yourself: what should you be able to explain?",
      "options": [
        "The JVM source code",
        "From one flame graph, which service and method made a request slow",
        "Datadog pricing",
        "AWS IAM"
      ],
      "correct": 1,
      "explanation": "Goal."
    },
    {
      "section": "Traces, spans and flame graphs",
      "question": "Checkout takes 3 s and 2.6 s is in a payment DB span. Where's the problem?",
      "options": [
        "The frontend CSS",
        "The load balancer",
        "The payment service's database call",
        "DNS"
      ],
      "correct": 2,
      "explanation": "Read the flame graph."
    },
    {
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "A new release doubles p99. How do you compare versions?",
      "options": [
        "Guess",
        "Restart services",
        "Delete traces",
        "Use the version tag to compare 1.0 vs 1.1"
      ],
      "correct": 3,
      "explanation": "Release comparison."
    },
    {
      "section": "Instrumentation",
      "question": "An error in a downstream service appears where?",
      "options": [
        "Nowhere",
        "Only in billing",
        "In the upstream trace with the stack trace attached",
        "Only in DNS logs"
      ],
      "correct": 2,
      "explanation": "Distributed errors."
    },
    {
      "section": "Instrumentation",
      "question": "What does -Ddd.service=order-service set?",
      "options": [
        "The environment",
        "The version",
        "The service name",
        "The host"
      ],
      "correct": 2,
      "explanation": "Service tag."
    },
    {
      "section": "Instrumentation",
      "question": "What does -Ddd.env=lab set?",
      "options": [
        "The service",
        "The version",
        "The region",
        "The environment"
      ],
      "correct": 3,
      "explanation": "env tag."
    },
    {
      "section": "Instrumentation",
      "question": "What does -Ddd.version=1.0.0 set?",
      "options": [
        "The service",
        "The version",
        "The env",
        "The host"
      ],
      "correct": 1,
      "explanation": "version tag."
    },
    {
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Where are RED metrics shown?",
      "options": [
        "Only in logs",
        "Every service page",
        "Only in billing",
        "Nowhere"
      ],
      "correct": 1,
      "explanation": "Service page."
    },
    {
      "section": "Traces, spans and flame graphs",
      "question": "Wide span in a flame graph means?",
      "options": [
        "It used little time",
        "It's a log",
        "It's an error always",
        "That operation took a long time"
      ],
      "correct": 3,
      "explanation": "Width = duration."
    },
    {
      "section": "Instrumentation",
      "question": "Does context propagation need code changes with auto-instrumentation?",
      "options": [
        "Yes, always",
        "Only for Kafka",
        "Only for HTTP/1.0",
        "No, the tracer adds headers"
      ],
      "correct": 3,
      "explanation": "Automatic."
    },
    {
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Missing DD_VERSION means you lose what?",
      "options": [
        "All traces",
        "All logs",
        "The Host Map",
        "Release comparison and deployment tracking"
      ],
      "correct": 3,
      "explanation": "Version context."
    },
    {
      "section": "Instrumentation",
      "question": "OpenTelemetry is best described as?",
      "options": [
        "A Datadog-only library",
        "A vendor-neutral observability SDK",
        "A database",
        "A dashboard"
      ],
      "correct": 1,
      "explanation": "Open standard."
    },
    {
      "section": "Traces, spans and flame graphs",
      "question": "Root span represents what?",
      "options": [
        "The entry operation of the request",
        "The last SQL query",
        "A log",
        "A host"
      ],
      "correct": 0,
      "explanation": "Top of the tree."
    },
    {
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Duration in RED is shown as?",
      "options": [
        "Only total",
        "Only minimum",
        "p50, p95, p99",
        "Bytes"
      ],
      "correct": 2,
      "explanation": "Percentiles."
    },
    {
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "Which dependency is needed for @Trace?",
      "options": [
        "spring-web only",
        "lombok",
        "jackson only",
        "dd-trace-api"
      ],
      "correct": 3,
      "explanation": "Custom spans."
    },
    {
      "section": "Instrumentation",
      "question": "Which flag would you add to attach the tracer to a jar?",
      "options": [
        "-javaagent:./dd-java-agent.jar",
        "-cp tracer",
        "-Dtracer=on",
        "-Xtrace"
      ],
      "correct": 0,
      "explanation": "JVM agent flag."
    },
    {
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Why set the same env/service/version tags everywhere?",
      "options": [
        "So all signals for a service line up",
        "To increase cost",
        "Required by Java",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Consistency."
    }
  ]
};
