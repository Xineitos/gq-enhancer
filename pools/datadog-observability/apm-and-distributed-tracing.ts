import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "apm-and-distributed-tracing",
  "idPrefix": "dd.apm",
  "questions": ([
    {
      "section": "Traces, spans and flame graphs",
      "question": "What is a trace?",
      "options": ["One SQL query run by a service", "A metric recorded for every service", "One request end to end", "A log line written by a request"],
      "correct": 2,
      "explanation": "Whole request."
    },
    {
      "section": "Traces, spans and flame graphs",
      "question": "What is a span?",
      "options": ["A whole request from start to end", "One operation inside a trace", "A host that handled the request", "A dashboard showing request timings"],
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
      "options": ["A host, a container and a pod", "A team, an owner and a channel", "A region, a zone and a datacenter", "An HTTP call, a SQL query, a method"],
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
      "options": ["Only COBOL and mainframe libraries", "Only CSS and front-end libraries", "None — everything needs manual spans", "Spring, Servlet, JDBC, Kafka and HTTP clients"],
      "correct": 3,
      "explanation": "Frameworks."
    },
    {
      "section": "Instrumentation",
      "question": "What is context propagation?",
      "options": ["Copying logs between services so they match", "Sharing a database so services see one trace", "Duplicating metrics across each service", "Adding headers so service B's spans join A's trace"],
      "correct": 3,
      "explanation": "Distributed tracing."
    },
    {
      "section": "Instrumentation",
      "question": "Which headers carry trace context?",
      "options": ["Cookie and Host request headers", "Accept and Range request headers", "Datadog headers and W3C traceparent", "X-Forwarded-For header only"],
      "correct": 2,
      "explanation": "Propagation."
    },
    {
      "section": "Instrumentation",
      "question": "What makes tracing 'distributed'?",
      "options": ["Many dashboards showing the same traces", "Many hosts running in a single region", "Large logs attached to every span", "Context propagation across services"],
      "correct": 3,
      "explanation": "Cross-service."
    },
    {
      "section": "Instrumentation",
      "question": "Three ways to instrument Java?",
      "options": ["Automatic, custom (@Trace/API) and OpenTelemetry", "Only manual log statements in each method", "Only SSH into hosts to read traces", "Only Real User Monitoring in browsers"],
      "correct": 0,
      "explanation": "Instrumentation types."
    },
    {
      "section": "Instrumentation",
      "question": "How do you add a custom span in Java?",
      "options": ["@Log(operationName = \"payment.validate\") in the class", "@Metric(name = \"payment.validate\") on the method only", "@Trace(operationName = \"payment.validate\") with dd-trace-api", "System.out.println(\"payment.validate\") in the method"],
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
      "options": ["Hosts to billing accounts and invoices", "Traces to logs, metrics and deployments", "Users to their passwords and roles", "CSS files to HTML pages"],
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
      "options": ["Read, Edit and Delete operations", "RAM, Energy and Disk usage", "Retries, Events and DNS lookups", "Requests, Errors and Duration"],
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
      "options": ["Averages are always higher than p99", "p99 is easier to calculate than averages", "Averages hide the slow requests users feel", "There's no difference between them"],
      "correct": 2,
      "explanation": "Quiz answer."
    },
    {
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Do high-traffic services keep every trace?",
      "options": ["Yes — every trace is always kept", "Only error traces are dropped", "No — traces are never stored", "No, ingestion controls sample what's kept"],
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
      "options": ["https://dtdg.co/latest-java-tracer", "Maven Central, only via a pom file", "The AWS console's Lambda layers", "A GitHub Pages site for the lab"],
      "correct": 0,
      "explanation": "Tracer URL."
    },
    {
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "Which service calls which in the lab?",
      "options": ["order-service calls payment-service", "payment-service calls order-service", "Neither service calls the other one", "Both call only a shared database"],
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
      "options": ["A full disk on the payment service's host", "DNS failures when it resolves the database", "Exceptions 10% of the time, plus random delays", "Nothing — every call always succeeds"],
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
      "options": ["Read the Agent's log on the host machine", "Check the billing page for span usage", "Open a slow trace and read its flame graph", "Look at the Host Map for CPU spikes"],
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
      "options": ["Manual clicks in the app's UI only", "A JMeter cluster running for an hour", "No traffic — the lab uses sample data", "A curl loop of 500 requests"],
      "correct": 3,
      "explanation": "Simple load."
    },
    {
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "Check yourself: what should you be able to explain?",
      "options": ["The JVM source code for each service", "Which service and method made a request slow", "Datadog pricing for APM hosts and spans", "AWS IAM roles used by the lab instance"],
      "correct": 1,
      "explanation": "Goal."
    },
    {
      "section": "Traces, spans and flame graphs",
      "question": "Checkout takes 3 s and 2.6 s is in a payment DB span. Where's the problem?",
      "options": ["In the frontend CSS rendering", "In the load balancer's routing", "The payment service's database call", "In DNS lookups between services"],
      "correct": 2,
      "explanation": "Read the flame graph."
    },
    {
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "A new release doubles p99. How do you compare versions?",
      "options": ["Guess from the release notes and changelog", "Restart both versions and compare by hand", "Delete old traces, then retest the release", "Compare 1.0 vs 1.1 using the version tag"],
      "correct": 3,
      "explanation": "Release comparison."
    },
    {
      "section": "Instrumentation",
      "question": "An error in a downstream service appears where?",
      "options": ["Nowhere — it stays in that service", "Only in the billing usage report", "In the upstream trace, with its stack trace", "Only in the DNS query logs"],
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
      "options": ["That operation used very little time", "That the span is actually a log line", "That an error always happened there", "That operation took a long time"],
      "correct": 3,
      "explanation": "Width = duration."
    },
    {
      "section": "Instrumentation",
      "question": "Does context propagation need code changes with auto-instrumentation?",
      "options": ["Yes, always, for every library", "Only for Kafka producers and consumers", "Only for HTTP/1.0 clients", "No, the tracer adds headers"],
      "correct": 3,
      "explanation": "Automatic."
    },
    {
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Missing DD_VERSION means you lose what?",
      "options": ["All traces sent from the service", "All logs written by the service", "The service's place on the Host Map", "Release comparison and deploy tracking"],
      "correct": 3,
      "explanation": "Version context."
    },
    {
      "section": "Instrumentation",
      "question": "OpenTelemetry is best described as?",
      "options": ["A Datadog-only tracing library", "A vendor-neutral observability SDK", "A database for trace storage", "A dashboard for viewing traces"],
      "correct": 1,
      "explanation": "Open standard."
    },
    {
      "section": "Traces, spans and flame graphs",
      "question": "Root span represents what?",
      "options": ["The entry operation of the request", "The last SQL query of the request", "A log line for the request", "The host that served the request"],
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
      "options": ["-javaagent:./dd-java-agent.jar", "-cp ./dd-java-agent.jar", "-Dtracer.enabled=true", "-Xtrace:dd-java-agent"],
      "correct": 0,
      "explanation": "JVM agent flag."
    },
    {
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Why set the same env/service/version tags everywhere?",
      "options": ["So all signals for a service line up", "To increase the number of billed hosts", "Because Java requires those tags to start", "There's no reason; it's only a convention"],
      "correct": 0,
      "explanation": "Consistency."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Traces, spans and flame graphs","question":"Which span made this request slow?","options":["sql.query payments in payment-service","GET /order, because it is the longest span","POST /pay, because it calls the database","sql.query orders in order-service"],"correct":0,"explanation":"Parent spans include their children's time; the 2600 ms SQL span inside payment-service is where the time goes.","code":"GET /order               order-service     3000 ms\n  POST /pay              payment-service   2700 ms\n    payment.validate     payment-service     50 ms\n    sql.query payments   payment-service   2600 ms\n  sql.query orders       order-service      200 ms"},
    {"section":"Traces, spans and flame graphs","question":"How many traces and spans does this excerpt show?","options":["5 traces with 1 span each","2 traces, one per service","1 trace with 5 spans","1 trace with 2 spans, one per service"],"correct":2,"explanation":"A trace is one request end to end; every operation inside it, in any service, is a span of that trace.","code":"trace 7f1c  GET /order          order-service\ntrace 7f1c  POST /pay           payment-service\ntrace 7f1c  payment.validate    payment-service\ntrace 7f1c  SELECT FROM orders  order-service\ntrace 7f1c  INSERT INTO orders  order-service"},
    {"section":"Traces, spans and flame graphs","question":"How many requests does this span list cover, and how many spans does the second one have?","options":["5 requests; 1 span each","2 requests; 3 spans","2 requests; 2 spans","1 request; 5 spans"],"correct":1,"explanation":"Each trace_id is one request (one trace); b22 has three spans.","code":"trace_id  service          span\na11       order-service    GET /order\na11       payment-service  POST /pay\nb22       order-service    GET /order\nb22       payment-service  POST /pay\nb22       payment-service  payment.validate"},
    {"section":"Traces, spans and flame graphs","question":"In this flame graph, which span is the parent of sql.query payments?","options":["GET /order","payment.validate","sql.query orders","POST /pay"],"correct":3,"explanation":"Spans nest like a family tree; sql.query payments sits directly under POST /pay, so that is its parent.","code":"GET /order                    order-service\n  POST /pay                   payment-service\n    payment.validate          payment-service\n    sql.query payments        payment-service\n  sql.query orders            order-service"},
    {"section":"Traces, spans and flame graphs","question":"How much of GET /order's time is not covered by any of its child spans?","options":["450 ms","350 ms","600 ms","0 ms"],"correct":2,"explanation":"Only direct children count: 1000 - (300 + 100) = 600 ms. The payments query is inside POST /pay, so it is already part of its 300 ms.","code":"GET /order               order-service     1000 ms\n  POST /pay              payment-service    300 ms\n    sql.query payments   payment-service    250 ms\n  sql.query orders       order-service      100 ms\n(children run one after the other)"},
    {"section":"Traces, spans and flame graphs","question":"Where did the error in this trace start?","options":["In payment-service, shown inside the upstream trace","In order-service, because its span is the root","In the Agent, because both spans show 500","Nowhere; errors are not linked across services"],"correct":0,"explanation":"The downstream service's error, with its stack trace, shows up in the upstream trace (use case 3).","code":"GET /order        order-service    error  500\n  POST /pay       payment-service  error  500\n    java.lang.RuntimeException: payment failed\n      at PaymentController.pay(PaymentController.java:42)\n  (no other child spans)"},
    {"section":"Traces, spans and flame graphs","question":"Checkout takes 3 seconds. Which reading of the flame graph matches the lesson's use case?","options":["The whole service is slow, so add more hosts","Averages show 1 s, so the 3 s request is ignored","The trace agent added the delay on port 8126","2.6 s of it is in the payment service's database call"],"correct":3,"explanation":"Use case 1: the flame graph shows 2.6 of the 3 seconds in the payment service's database call."},
    {"section":"Traces, spans and flame graphs","question":"Which statement about traces and spans is false?","options":["A span can be an HTTP call, a SQL query or a method","A trace is one operation, and a span is a whole request","Spans nest like a family tree","One trace can contain spans from many services"],"correct":1,"explanation":"It is the other way round: a trace is one request end to end, and a span is one operation inside it."},
    {"section":"Traces, spans and flame graphs","question":"What does tracing let you say instead of \"the app is slow\"?","options":["\"This service and this method are slow\"","\"The host is slow and needs more CPU\"","\"The average latency went up today\"","\"The Agent is dropping our metrics\""],"correct":0,"explanation":"Tracing turns \"the app is slow\" into \"this service and this method are slow\"."},
    {"section":"Traces, spans and flame graphs","question":"What is a flame graph used to show?","options":["How many hosts are sending data to Datadog","Which log lines matched a search query","How a trace's spans nest and how long each one took","How CPU usage changed on a host over time"],"correct":2,"explanation":"Spans nest like a family tree and are shown as a flame graph, which is how you find the slow span."},
    {"section":"Instrumentation","question":"This service is running, but no traces appear in APM. Why?","options":["-Ddd.env must be prod for traces to be kept","The tracer is never attached: -javaagent is missing","The service name must match the jar file name","-Ddd.logs.injection=true turns tracing off"],"correct":1,"explanation":"Tags alone do nothing; the Java tracer has to be attached with -javaagent:./dd-java-agent.jar.","code":"java \\\n  -Ddd.service=order-service -Ddd.env=lab -Ddd.version=1.0.0 \\\n  -Ddd.logs.injection=true \\\n  -jar order-service.jar\n# Agent is running, apm_config enabled: true"},
    {"section":"Instrumentation","question":"After redeploying with this code, what new thing appears in the trace?","options":["A new service named payment.validate on the Service Map","A new trace for every call, separate from the request","A log line named payment.validate, but no span","A span named payment.validate inside the request's trace"],"correct":3,"explanation":"@Trace is custom instrumentation: it adds a span for that method, nested in the trace of the request that called it.","code":"import datadog.trace.api.Trace;\n\npublic class PaymentValidator {\n    @Trace(operationName = \"payment.validate\")\n    public void validate(Payment p) { /* checks */ }\n}"},
    {"section":"Instrumentation","question":"order-service sends this request to payment-service. Why are the last three headers there?","options":["payment-service adds them to reply with its metrics","The Agent adds them so DogStatsD can count the request","The tracer adds them so payment's spans join the same trace","RestTemplate adds them to retry failed payment calls"],"correct":2,"explanation":"Context propagation: the tracer adds Datadog and W3C traceparent headers so service B's spans join service A's trace.","code":"POST /pay HTTP/1.1\nHost: localhost:8081\nContent-Type: application/json\ntraceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01\nx-datadog-trace-id: 1234567890\nx-datadog-parent-id: 9876543210"},
    {"section":"Instrumentation","question":"Which way of instrumenting is each snippet?","options":["A automatic, B custom, C OpenTelemetry","A custom, B automatic, C OpenTelemetry","A automatic, B OpenTelemetry, C custom","A OpenTelemetry, B custom, C automatic"],"correct":0,"explanation":"The tracer alone is auto-instrumentation, @Trace is custom instrumentation, and the vendor-neutral SDK sending OTLP is OpenTelemetry.","code":"# A\njava -javaagent:./dd-java-agent.jar -jar app.jar\n# B\n@Trace(operationName = \"payment.validate\")\n# C\nOpenTelemetry SDK in the app, sending OTLP to Datadog"},
    {"section":"Instrumentation","question":"The app runs with only -javaagent:./dd-java-agent.jar. Which of these calls get spans?","options":["None of them until @Trace is added to order()","Only the GET /order request handled by Spring","Only the JDBC insert, because SQL is always traced","The Spring request, the JDBC insert and the HTTP call"],"correct":3,"explanation":"The Java tracer auto-instruments Spring, JDBC and HTTP clients with no code changes.","code":"@RestController\nclass OrderController {\n    @GetMapping(\"/order\")\n    String order() {\n        jdbc.update(\"INSERT INTO orders VALUES (?)\", 1);\n        return restClient.post().uri(\"http://localhost:8081/pay\").retrieve().body(String.class);\n    }\n}"},
    {"section":"Instrumentation","question":"These two traces came from one curl to /order. What is most likely missing?","options":["A @Trace annotation on the payment controller","Context propagation between the two services","The DD_VERSION tag on payment-service","APM enabled in the Agent on port 8126"],"correct":1,"explanation":"Without the propagated headers, payment-service starts a new trace instead of joining order-service's trace.","code":"trace 11aa\n  GET /order        order-service     900 ms\n    POST /pay       order-service     850 ms   (HTTP client)\ntrace 22bb\n  POST /pay         payment-service   840 ms"},
    {"section":"Instrumentation","question":"The platform team lets you change the startup command but not the code. Which way of instrumenting fits?","options":["Automatic instrumentation with the Java tracer","Custom instrumentation with @Trace on methods","OpenTelemetry SDK calls added to the code","Custom spans created through the tracer API"],"correct":0,"explanation":"Auto-instrumentation attaches dd-java-agent.jar with -javaagent and needs no code changes."},
    {"section":"Instrumentation","question":"Which W3C header does the tracer add for context propagation?","options":["x-request-id","forwarded","traceparent","tracestate-id"],"correct":2,"explanation":"The tracer adds Datadog headers and the W3C traceparent header."},
    {"section":"Instrumentation","question":"A team already uses the OpenTelemetry SDK. Which statement matches the lesson?","options":["They must replace it with dd-java-agent.jar first","Datadog accepts its data over OTLP","Datadog only accepts OpenTelemetry logs","They must also add @Trace to every method"],"correct":1,"explanation":"OpenTelemetry is the vendor-neutral SDK, and Datadog accepts OTLP."},
    {"section":"Instrumentation","question":"This service uses Spring Web, JDBC and a Kafka producer. Which spans appear with no code changes?","options":["None, until @Trace is added to the methods","Only HTTP spans; Kafka needs OpenTelemetry","Only JDBC spans for the SQL queries","HTTP, JDBC and Kafka spans"],"correct":3,"explanation":"The Java tracer auto-instruments Spring, Servlet, JDBC, Kafka and HTTP clients with no code changes.","code":"java -javaagent:./dd-java-agent.jar \\\n  -Ddd.service=inventory-service -Ddd.env=lab -Ddd.version=2.0.0 \\\n  -jar inventory-service.jar\n# the code has no @Trace annotations\n# and no OpenTelemetry SDK"},
    {"section":"Unified service tagging, RED metrics and sampling","question":"What does this release comparison show?","options":["1.1.0 is twice as slow for almost every request","1.1.0 doubled the error rate compared to 1.0.0","1.1.0 roughly doubled p99 while p50 barely moved","Nothing changed, because the averages look the same"],"correct":2,"explanation":"p50 is almost the same, but p99 went from 400 to 810 ms: the slowest requests got much slower (use case 2).","code":"service: payment-service   env: lab\n(from APM > Services, versions compared)\nversion  requests  errors  p50    p95    p99\n1.0.0    12,000    0.5%    80 ms  210 ms 400 ms\n1.1.0    11,800    0.6%    82 ms  230 ms 810 ms"},
    {"section":"Unified service tagging, RED metrics and sampling","question":"Ten requests took these times. What would an average show, and what does it hide?","options":["290 ms; it hides the 2-second request","100 ms; it hides nothing important","1050 ms; it hides the fast requests","2000 ms; it hides the fast requests"],"correct":0,"explanation":"(9 x 100 + 2000) / 10 = 290 ms, which hides the 2 s request a user felt; that is why you watch p99.","code":"100 ms   100 ms   100 ms   100 ms   100 ms\n100 ms   100 ms   100 ms   100 ms   2000 ms\nrequests to GET /order in one minute\none user waited 2 seconds\ncompare the average with the slowest"},
    {"section":"Unified service tagging, RED metrics and sampling","question":"What can you not do for this service later?","options":["See its traces in APM > Services","Filter its traces by env:lab","See its spans inside order-service's traces","Compare one release with the next by version"],"correct":3,"explanation":"DD_VERSION (dd.version) is missing, so there is nothing to compare releases by.","code":"java -javaagent:./dd-java-agent.jar \\\n  -Ddd.service=payment-service \\\n  -Ddd.env=lab \\\n  -Ddd.logs.injection=true \\\n  -jar payment-service.jar"},
    {"section":"Unified service tagging, RED metrics and sampling","question":"Which -D flags do these environment variables match?","options":["-Ddd.host, -Ddd.site and -Ddd.version","-Ddd.service, -Ddd.env and -Ddd.version","-Ddd.service, -Ddd.logs.injection and -Ddd.env","-Ddd.name, -Ddd.stage and -Ddd.release"],"correct":1,"explanation":"DD_SERVICE, DD_ENV and DD_VERSION are the unified service tags, the same ones the lab sets with -Ddd.service, -Ddd.env and -Ddd.version.","code":"export DD_SERVICE=order-service\nexport DD_ENV=lab\nexport DD_VERSION=1.0.0\njava -javaagent:./dd-java-agent.jar \\\n  -jar order-service.jar"},
    {"section":"Unified service tagging, RED metrics and sampling","question":"These two services run in the same lab. What problem do their tags cause?","options":["Filtering by env:lab leaves payment-service out","None, env is only a label and is never used","payment-service traces are dropped by the Agent","Both services now share one service name"],"correct":0,"explanation":"Unified service tagging only lines signals up when DD_ENV, DD_SERVICE and DD_VERSION are set consistently on every service.","code":"# order-service\n-Ddd.service=order-service -Ddd.env=lab -Ddd.version=1.0.0\n# payment-service\n-Ddd.service=payment-service -Ddd.env=staging-lab -Ddd.version=1.0.0\n# both run on the same lab VM"},
    {"section":"Unified service tagging, RED metrics and sampling","question":"Which panel on a service page shows the D of RED?","options":["Panel 1","Panel 2","Panel 3","Panel 4"],"correct":2,"explanation":"RED is Requests, Errors and Duration; Duration is shown as p50, p95 and p99.","code":"order-service   env:lab   version:1.0.0\nPanel 1: hits per second\nPanel 2: % of requests that failed\nPanel 3: latency p50 / p95 / p99\nPanel 4: hosts running the service"},
    {"section":"Unified service tagging, RED metrics and sampling","question":"On a busy service you can't find the trace of one fast, successful request. What is the most likely reason?","options":["The tracer only records requests that fail","It wasn't kept; error and slow traces are favored","Traces are deleted when a new version deploys","The request was never part of any trace"],"correct":1,"explanation":"High-traffic services do not keep every trace; ingestion controls decide what is kept and favor error and slow traces."},
    {"section":"Unified service tagging, RED metrics and sampling","question":"Which statement about unified service tagging is false?","options":["It links traces to logs, metrics and deployments","It enables comparing one release with another","It should be set on every service","It only needs to be set on the first service a request hits"],"correct":3,"explanation":"The lesson says to set DD_ENV, DD_SERVICE and DD_VERSION on every service."},
    {"section":"Unified service tagging, RED metrics and sampling","question":"Which percentiles does the lesson list for Duration?","options":["p10, p50 and p90","p75, p90 and p100","p50, p95 and p99","Only the mean and the maximum"],"correct":2,"explanation":"Every service page shows Duration as p50, p95 and p99."},
    {"section":"Unified service tagging, RED metrics and sampling","question":"Your SLO dashboard shows average latency. Why does the lesson say to watch p99 instead?","options":["Averages hide the slow requests real users feel","p99 is cheaper to store than the average","p99 includes only error requests","Averages are only shown for traces that were kept"],"correct":0,"explanation":"Watch p99, not averages, because averages hide the slow requests real users feel."},
    {"section":"Hands-on lab: two Java services talking to each other","question":"What does this loop do, and how many traces could it create at most?","options":["500 requests to payment-service; up to 1000 traces","500 requests to order-service; up to 1000 traces","1 request repeated; 1 trace with 500 spans","500 requests to order-service; up to 500 traces"],"correct":3,"explanation":"Each curl is one request, and a trace is one request end to end, even though it spans both services.","code":"for i in $(seq 1 500); do\n  curl -s localhost:8080/order > /dev/null\ndone\n# order-service on 8080 calls payment-service on 8081\necho \"done\""},
    {"section":"Hands-on lab: two Java services talking to each other","question":"This is payment-service's handler. Out of 500 calls, about how many error traces do you expect?","options":["About 5","About 50","About 100","About 250"],"correct":1,"explanation":"nextInt(10) == 0 is true one time in ten, so about 10% of 500 calls throw: around 50 error traces.","code":"long ms = 50 + random.nextInt(751);   // 50..800 ms\nThread.sleep(ms);\nif (random.nextInt(10) == 0) {\n    throw new RuntimeException(\"payment failed\");\n}\nreturn \"paid\";"},
    {"section":"Hands-on lab: two Java services talking to each other","question":"Step 1 of the lab is to check this file. What does this setting do?","options":["It turns APM off, so no traces are received","Nothing, APM is always on in the Linux Agent","It turns off only the Service Map","It stops logs but keeps traces"],"correct":0,"explanation":"APM is on by default on Linux (apm_config: enabled: true); this file turns it off, so set it to true and restart.","code":"# /etc/datadog-agent/datadog.yaml\napi_key: <key>\nsite: <your site>\napm_config:\n  enabled: false"},
    {"section":"Hands-on lab: two Java services talking to each other","question":"Both services were started like this. What will APM > Services show?","options":["Two services, named after each jar","Two services, order-service and payment-service","One service, order-service, holding both apps' spans","No services, because the names clash"],"correct":2,"explanation":"The service name comes from -Ddd.service, not the jar; the copy-pasted flag makes payment-service report as order-service.","code":"java -javaagent:./dd-java-agent.jar \\\n  -Ddd.service=order-service -Ddd.env=lab -Ddd.version=1.0.0 \\\n  -jar order-service.jar\njava -javaagent:./dd-java-agent.jar \\\n  -Ddd.service=order-service -Ddd.env=lab -Ddd.version=1.0.0 \\\n  -jar payment-service.jar"},
    {"section":"Hands-on lab: two Java services talking to each other","question":"Why does payment-service appear under order-service on the Service Map without any code change?","options":["RestTemplate sends DogStatsD metrics to port 8125","The tracer instruments the HTTP call and propagates the trace","The Service Map reads the URL from the jar file","payment-service polls order-service for its traces"],"correct":1,"explanation":"The tracer auto-instruments HTTP clients and adds propagation headers, so payment's spans join order's trace and the map links them.","code":"// order-service\nString url = \"http://localhost:8081/pay\";\nString result = restTemplate.postForObject(url, order, String.class);\n// both apps run with -javaagent:./dd-java-agent.jar\n// payment-service listens on port 8081"},
    {"section":"Hands-on lab: two Java services talking to each other","question":"Put these lab steps in order.","options":["a, b, c, d, e","b, c, a, d, e","b, a, d, c, e","b, a, c, d, e"],"correct":3,"explanation":"Download the tracer, run the services with it, send traffic, then look at services, the map and individual traces.","code":"a) run each service with the tracer and unified service tags\nb) download the Java tracer on the VM\nc) generate traffic with a curl loop\nd) open APM > Services and APM > Service Map\ne) open a slow trace and an error trace"},
    {"section":"Hands-on lab: two Java services talking to each other","question":"What does this command do?","options":["Installs the Datadog Agent and starts order-service","Builds order-service.jar with the tracer inside it","Downloads the Java tracer and attaches it to order-service","Downloads order-service from Datadog and runs it"],"correct":2,"explanation":"The lab downloads the latest Java tracer and attaches it with -javaagent; the app's own jar is unchanged.","code":"wget -O dd-java-agent.jar 'https://dtdg.co/latest-java-tracer'\nls -l dd-java-agent.jar\njava -javaagent:./dd-java-agent.jar \\\n  -Ddd.service=order-service \\\n  -jar order-service.jar"},
    {"section":"Hands-on lab: two Java services talking to each other","question":"What delay and failure rate does the lab add to payment-service?","options":["50 to 800 ms, failing 10% of the time","5 to 80 ms, failing 1% of the time","500 to 8000 ms, failing half of the time","A fixed 800 ms, never failing"],"correct":0,"explanation":"The lab adds a random 50 to 800 ms sleep in payment that throws an exception 10% of the time."},
    {"section":"Hands-on lab: two Java services talking to each other","question":"What must you add before @Trace(operationName = \"payment.validate\") compiles in the lab?","options":["The -Ddd.trace.annotations=true flag","A conf.d/trace.d/conf.yaml file","The OpenTelemetry SDK","The dd-trace-api dependency"],"correct":3,"explanation":"Lab step 8: add the dd-trace-api dependency, put @Trace on a method, redeploy and find the new span."},
    {"section":"Hands-on lab: two Java services talking to each other","question":"Which \"check yourself\" goal ends the lab?","options":["Explain how many hosts are needed to run both services","Name, from one flame graph, the slow service and method","Explain the Agent's config files for both services","Explain why averages are better than p99 here"],"correct":1,"explanation":"Check yourself: you can explain, using one flame graph, exactly which service and method made a request slow."},
  ] as SeedQuestion[]).map(retireAt([3,4,8,15,20,23,32,39,40,41,42,43,46,47,50])),
};
