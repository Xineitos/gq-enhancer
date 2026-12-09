import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "live-debugging-and-dynamic-instrumentation",
  "idPrefix": "dd.dyn",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "What does Dynamic Instrumentation let you do?",
      "options": [
        "Rewrite source code",
        "Add logs, capture values and add spans or metrics to running code without a redeploy",
        "Delete logs",
        "Restart servers faster"
      ],
      "correct": 1,
      "explanation": "Live changes."
    },
    {
      "section": "Why should you know this?",
      "question": "Which problem does it solve compared with adding a log line?",
      "options": [
        "See variable values in production without a code change or restart",
        "Makes code faster",
        "Removes bugs automatically",
        "Lowers cost"
      ],
      "correct": 0,
      "explanation": "No redeploy."
    },
    {
      "section": "Concepts",
      "question": "What is a probe?",
      "options": [
        "A synthetic test",
        "A dashboard",
        "A temporary hook the tracer adds at a method or line",
        "A metric type"
      ],
      "correct": 2,
      "explanation": "Hook."
    },
    {
      "section": "Concepts",
      "question": "What do log probes capture?",
      "options": [
        "CPU only",
        "Network packets",
        "Billing",
        "Arguments, locals and return values"
      ],
      "correct": 3,
      "explanation": "Snapshots."
    },
    {
      "section": "Concepts",
      "question": "Name kinds of probes.",
      "options": [
        "Log, metric, span and span tag probes",
        "CPU, heap, disk",
        "HTTP, DNS, SSL",
        "Red, green, blue"
      ],
      "correct": 0,
      "explanation": "Probe types."
    },
    {
      "section": "Concepts",
      "question": "Which Agent feature must be on for probes to reach the tracer?",
      "options": [
        "Process collection",
        "Remote Configuration",
        "Log archives",
        "Metric Streams"
      ],
      "correct": 1,
      "explanation": "Delivers probes."
    },
    {
      "section": "Concepts",
      "question": "Which tracer flag enables Dynamic Instrumentation?",
      "options": [
        "-Ddd.logs=false",
        "-Xdebug",
        "-Ddd.profiling.enabled=false",
        "-Ddd.dynamic.instrumentation.enabled=true"
      ],
      "correct": 3,
      "explanation": "Tracer setting."
    },
    {
      "section": "Concepts",
      "question": "What does source code integration link?",
      "options": [
        "Your billing account",
        "Your Git repository and commit SHA",
        "Your DNS",
        "Your laptop"
      ],
      "correct": 1,
      "explanation": "Real source lines."
    },
    {
      "section": "Concepts",
      "question": "Which variables set Git info?",
      "options": [
        "GIT_USER and GIT_PASS",
        "DD_KEY and DD_SITE",
        "JAVA_HOME",
        "DD_GIT_REPOSITORY_URL and DD_GIT_COMMIT_SHA"
      ],
      "correct": 3,
      "explanation": "Source metadata."
    },
    {
      "section": "Concepts",
      "question": "Why link source code?",
      "options": [
        "So stack traces and probes show real source lines",
        "To store code in Datadog",
        "To speed builds",
        "To delete branches"
      ],
      "correct": 0,
      "explanation": "Readable traces."
    },
    {
      "section": "Concepts",
      "question": "Which safety features do probes have?",
      "options": [
        "None",
        "Unlimited capture",
        "Permanent installation",
        "Rate limits, expiry and redaction of sensitive values"
      ],
      "correct": 3,
      "explanation": "Built-in safety."
    },
    {
      "section": "Concepts",
      "question": "What must you never capture with probes?",
      "options": [
        "Passwords or card data",
        "Order IDs",
        "Amounts",
        "Status codes"
      ],
      "correct": 0,
      "explanation": "Sensitive data."
    },
    {
      "section": "Concepts",
      "question": "Do probes last forever?",
      "options": [
        "Yes",
        "No, they expire",
        "Only on Fridays",
        "Until reboot only"
      ],
      "correct": 1,
      "explanation": "Temporary."
    },
    {
      "section": "Concepts",
      "question": "Why are probes rate-limited?",
      "options": [
        "To avoid overhead and log floods",
        "To save Datadog money only",
        "Because Java requires it",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Protect performance."
    },
    {
      "section": "Concepts",
      "question": "A metric probe does what?",
      "options": [
        "Emits a metric from a code location",
        "Captures a stack",
        "Creates a dashboard",
        "Restarts the app"
      ],
      "correct": 0,
      "explanation": "Count or measure."
    },
    {
      "section": "Concepts",
      "question": "A span probe does what?",
      "options": [
        "Deletes spans",
        "Adds a log",
        "Adds a host",
        "Adds a span around code"
      ],
      "correct": 3,
      "explanation": "Tracing."
    },
    {
      "section": "Concepts",
      "question": "A span tag probe does what?",
      "options": [
        "Adds a tag to an existing span",
        "Creates a new service",
        "Deletes a tag",
        "Adds a monitor"
      ],
      "correct": 0,
      "explanation": "Enrich spans."
    },
    {
      "section": "Hands-on lab: probe a running service",
      "question": "Which service is restarted with Dynamic Instrumentation in the lab?",
      "options": [
        "nginx",
        "payment-service",
        "postgres",
        "the Agent only"
      ],
      "correct": 1,
      "explanation": "Lab target."
    },
    {
      "section": "Hands-on lab: probe a running service",
      "question": "Where are probes created?",
      "options": [
        "Logs > Pipelines",
        "APM > Dynamic Instrumentation (Live Debugger)",
        "Host Map",
        "Synthetics"
      ],
      "correct": 1,
      "explanation": "UI location."
    },
    {
      "section": "Hands-on lab: probe a running service",
      "question": "Which condition does the lab log probe use?",
      "options": [
        "amount > 500",
        "amount == 0",
        "always false",
        "status == 404"
      ],
      "correct": 0,
      "explanation": "Conditional probe."
    },
    {
      "section": "Hands-on lab: probe a running service",
      "question": "What do snapshots show?",
      "options": [
        "CPU graphs",
        "Variable values at the moment of the call",
        "Billing",
        "DNS records"
      ],
      "correct": 1,
      "explanation": "Captured state."
    },
    {
      "section": "Hands-on lab: probe a running service",
      "question": "Which probe counts thrown exceptions?",
      "options": [
        "A log probe only",
        "A span tag probe",
        "A metric probe",
        "None"
      ],
      "correct": 2,
      "explanation": "Counting."
    },
    {
      "section": "Hands-on lab: probe a running service",
      "question": "What do you do with probes at the end?",
      "options": [
        "Leave them forever",
        "Copy to prod",
        "Export as CSV",
        "Delete them"
      ],
      "correct": 3,
      "explanation": "Cleanup."
    },
    {
      "section": "Why should you know this?",
      "question": "Payments over $500 fail intermittently. How can you inspect them live?",
      "options": [
        "Redeploy with logs",
        "Restart daily",
        "Guess",
        "A conditional log probe on the payment method"
      ],
      "correct": 3,
      "explanation": "Live capture."
    },
    {
      "section": "Why should you know this?",
      "question": "Count exceptions without shipping code. What do you use?",
      "options": [
        "A metric probe",
        "A new release",
        "A dashboard",
        "A synthetic test"
      ],
      "correct": 0,
      "explanation": "No deploy."
    },
    {
      "section": "Concepts",
      "question": "Does adding a probe restart the app?",
      "options": [
        "Yes",
        "No",
        "Only on Linux",
        "Only for metric probes"
      ],
      "correct": 1,
      "explanation": "Runtime."
    },
    {
      "section": "Concepts",
      "question": "Where do probe definitions travel from?",
      "options": [
        "SSH",
        "Email",
        "The Datadog UI via Remote Configuration to the tracer",
        "Git commits"
      ],
      "correct": 2,
      "explanation": "Remote config."
    },
    {
      "section": "Concepts",
      "question": "Without Remote Configuration enabled, probes will?",
      "options": [
        "Not reach the tracer",
        "Work anyway",
        "Restart the app",
        "Delete data"
      ],
      "correct": 0,
      "explanation": "Requirement."
    },
    {
      "section": "Concepts",
      "question": "Which language is used in the course's Dynamic Instrumentation lab?",
      "options": [
        "Go only",
        "Java",
        "Rust",
        "COBOL"
      ],
      "correct": 1,
      "explanation": "Java tracer."
    },
    {
      "section": "Concepts",
      "question": "Why does the build often set Git tags automatically?",
      "options": [
        "Git requires it",
        "Datadog forbids manual",
        "Build tooling can embed repo and commit info",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Automation."
    },
    {
      "section": "Concepts",
      "question": "What's the main risk of capturing values in production?",
      "options": [
        "Too few logs",
        "Exposing sensitive data",
        "Faster code",
        "No risk"
      ],
      "correct": 1,
      "explanation": "Privacy."
    },
    {
      "section": "Hands-on lab: probe a running service",
      "question": "Which tags should payment-service be restarted with?",
      "options": [
        "Billing tags",
        "Random tags",
        "Git repository and commit tags",
        "No tags"
      ],
      "correct": 2,
      "explanation": "Source code integration."
    },
    {
      "section": "Concepts",
      "question": "Redaction of sensitive values is…",
      "options": [
        "Off by default",
        "On by default",
        "Unavailable",
        "Only for metrics"
      ],
      "correct": 1,
      "explanation": "Safety default."
    },
    {
      "section": "Concepts",
      "question": "Dynamic Instrumentation vs profiler?",
      "options": [
        "Same thing",
        "DI captures specific values at code points; the profiler shows resource use across methods",
        "Profiler captures variables",
        "DI shows CPU only"
      ],
      "correct": 1,
      "explanation": "Different purposes."
    },
    {
      "section": "Concepts",
      "question": "Live Debugger is…",
      "options": [
        "A Kubernetes tool",
        "The newer UI name for Dynamic Instrumentation",
        "A database",
        "A synthetic test"
      ],
      "correct": 1,
      "explanation": "Naming."
    },
    {
      "section": "Concepts",
      "question": "What happens if a probe condition is never true?",
      "options": [
        "Every call is captured",
        "App crashes",
        "No snapshots are captured",
        "Probe deletes itself instantly"
      ],
      "correct": 2,
      "explanation": "Conditional."
    },
    {
      "section": "Concepts",
      "question": "Probes are best for which situation?",
      "options": [
        "Permanent logging strategy",
        "Investigating a live issue quickly without a release",
        "Replacing tests",
        "Billing analysis"
      ],
      "correct": 1,
      "explanation": "Temporary debugging."
    },
    {
      "section": "Hands-on lab: probe a running service",
      "question": "Why send requests with different amounts?",
      "options": [
        "To raise CPU",
        "To trigger and compare snapshots above and below the condition",
        "To test DNS",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Condition testing."
    },
    {
      "section": "Concepts",
      "question": "Which data appears in a log probe snapshot?",
      "options": [
        "Heap dump",
        "Arguments, local variables and return value",
        "Thread dump",
        "GC log"
      ],
      "correct": 1,
      "explanation": "Snapshot contents."
    },
    {
      "section": "Concepts",
      "question": "Who benefits most from Dynamic Instrumentation?",
      "options": [
        "Engineers debugging production issues",
        "Billing team only",
        "Designers",
        "Nobody"
      ],
      "correct": 0,
      "explanation": "Debugging."
    },
    {
      "section": "Concepts",
      "question": "Should probes stay after the investigation?",
      "options": [
        "No, remove them",
        "Yes forever",
        "Copy to all services",
        "Turn into dashboards always"
      ],
      "correct": 0,
      "explanation": "Cleanup."
    },
    {
      "section": "Concepts",
      "question": "Can metric probes create custom metrics without code?",
      "options": [
        "Yes",
        "No",
        "Only with redeploy",
        "Only on Windows"
      ],
      "correct": 0,
      "explanation": "No-code metrics."
    },
    {
      "section": "Concepts",
      "question": "Stack traces pointing to real lines need?",
      "options": [
        "A bigger heap",
        "Source code integration",
        "More tags",
        "Synthetics"
      ],
      "correct": 1,
      "explanation": "Git link."
    },
    {
      "section": "Concepts",
      "question": "Which tracer must be used for Java Dynamic Instrumentation?",
      "options": [
        "OpenTelemetry collector only",
        "Agentless only",
        "The Datadog Java tracer (dd-java-agent)",
        "None"
      ],
      "correct": 2,
      "explanation": "Tracer support."
    },
    {
      "section": "Hands-on lab: probe a running service",
      "question": "Which method gets the log probe in the lab?",
      "options": [
        "main()",
        "toString()",
        "The payment method",
        "A random method"
      ],
      "correct": 2,
      "explanation": "Target method."
    },
    {
      "section": "Concepts",
      "question": "Probes reduce mean time to resolution by?",
      "options": [
        "Adding meetings",
        "Removing alerts",
        "Disabling logs",
        "Giving data immediately instead of waiting for a release"
      ],
      "correct": 3,
      "explanation": "Faster debugging."
    },
    {
      "section": "Concepts",
      "question": "Can a span probe add tracing to a method with no auto-instrumentation?",
      "options": [
        "No",
        "Only for HTTP",
        "Yes",
        "Only for JDBC"
      ],
      "correct": 2,
      "explanation": "Custom spans live."
    },
    {
      "section": "Concepts",
      "question": "Card numbers appear in captured variables. What should happen?",
      "options": [
        "Store them",
        "They should be redacted and not captured",
        "Email them",
        "Show in dashboards"
      ],
      "correct": 1,
      "explanation": "Never capture."
    },
    {
      "section": "Concepts",
      "question": "What does 'rate-limited' mean for log probes?",
      "options": [
        "Unlimited snapshots",
        "Snapshots are capped per period",
        "One per year",
        "Disabled"
      ],
      "correct": 1,
      "explanation": "Limits."
    },
    {
      "section": "Concepts",
      "question": "Dynamic Instrumentation requires changes to app code?",
      "options": [
        "Yes, always",
        "No",
        "Only annotations",
        "Only recompiling"
      ],
      "correct": 1,
      "explanation": "Runtime hooks."
    }
  ]
};
