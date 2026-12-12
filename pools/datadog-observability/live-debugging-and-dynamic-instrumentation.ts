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
      "options": ["Rewrite the running service's source code and recompile it live", "Add logs, capture values and add spans or metrics with no redeploy", "Delete old logs from running services to free up index quota", "Restart servers faster by skipping the tracer's startup checks"],
      "correct": 1,
      "explanation": "Live changes."
    },
    {
      "section": "Why should you know this?",
      "question": "Which problem does it solve compared with adding a log line?",
      "options": ["See production values with no code change or restart", "Makes the instrumented code run noticeably faster", "Removes bugs automatically once they're detected", "Lowers the cost of indexed logs for the service"],
      "correct": 0,
      "explanation": "No redeploy."
    },
    {
      "section": "Concepts",
      "question": "What is a probe?",
      "options": ["A synthetic test that calls the endpoint", "A dashboard widget showing a method's calls", "A temporary hook the tracer adds at a method or line", "A metric type for method-level timings"],
      "correct": 2,
      "explanation": "Hook."
    },
    {
      "section": "Concepts",
      "question": "What do log probes capture?",
      "options": ["CPU usage at the moment of the call", "Network packets sent by the method", "Billing usage for the probed service", "Arguments, locals and return values"],
      "correct": 3,
      "explanation": "Snapshots."
    },
    {
      "section": "Concepts",
      "question": "Name kinds of probes.",
      "options": ["Log, metric, span and span tag probes", "CPU, heap and disk usage probes", "HTTP, DNS and SSL check probes", "Red, green and blue status probes"],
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
      "options": ["-Ddd.logs.injection=false", "-Xdebug -Xrunjdwp:transport=dt_socket", "-Ddd.profiling.enabled=false", "-Ddd.dynamic.instrumentation.enabled=true"],
      "correct": 3,
      "explanation": "Tracer setting."
    },
    {
      "section": "Concepts",
      "question": "What does source code integration link?",
      "options": ["Your billing account and invoices", "Your Git repository and commit SHA", "Your DNS records and domains", "Your laptop's local working copy"],
      "correct": 1,
      "explanation": "Real source lines."
    },
    {
      "section": "Concepts",
      "question": "Which variables set Git info?",
      "options": ["GIT_USERNAME and GIT_PASSWORD for the repo", "DD_API_KEY and DD_SITE for the account", "JAVA_HOME and MAVEN_HOME for the build", "DD_GIT_REPOSITORY_URL / DD_GIT_COMMIT_SHA"],
      "correct": 3,
      "explanation": "Source metadata."
    },
    {
      "section": "Concepts",
      "question": "Why link source code?",
      "options": ["So stack traces and probes show real source lines", "To store the full source code in Datadog", "To speed up builds by caching sources", "To delete stale branches from the repo"],
      "correct": 0,
      "explanation": "Readable traces."
    },
    {
      "section": "Concepts",
      "question": "Which safety features do probes have?",
      "options": ["None — probes run with no limits at all", "Unlimited capture of every variable", "Permanent installation until deleted by hand", "Rate limits, expiry and redaction of sensitive values"],
      "correct": 3,
      "explanation": "Built-in safety."
    },
    {
      "section": "Concepts",
      "question": "What must you never capture with probes?",
      "options": ["Passwords or card data", "Order IDs from the request", "Payment amounts in cents", "HTTP status codes returned"],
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
      "options": ["Emits a metric from a code location", "Captures a full stack trace", "Creates a new dashboard", "Restarts the application"],
      "correct": 0,
      "explanation": "Count or measure."
    },
    {
      "section": "Concepts",
      "question": "A span probe does what?",
      "options": ["Deletes spans from a trace", "Adds a log line at a method", "Adds a new host to the trace", "Adds a span around code"],
      "correct": 3,
      "explanation": "Tracing."
    },
    {
      "section": "Concepts",
      "question": "A span tag probe does what?",
      "options": ["Adds a tag to an existing span", "Creates a new service in APM", "Deletes a tag from all spans", "Adds a monitor on the span"],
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
      "options": ["Logs > Pipelines > Add a probe", "APM > Dynamic Instrumentation (Live Debugger)", "Infrastructure > Host Map > Probes tab", "Synthetics > New test > Code probe"],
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
      "options": ["CPU graphs for the probed method", "Variable values at the moment of the call", "Billing for each captured snapshot", "DNS records the method looked up"],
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
      "options": ["Redeploy with extra log lines added", "Restart the service every day", "Guess from the error messages", "A conditional log probe on the payment method"],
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
      "options": ["An SSH session into each host", "An email sent to the tracer", "The Datadog UI, via Remote Configuration", "A Git commit to the service's repo"],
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
      "options": ["Git refuses commits without them", "Datadog forbids setting them manually", "Build tooling can embed repo and commit info", "There's no real reason to set them"],
      "correct": 2,
      "explanation": "Automation."
    },
    {
      "section": "Concepts",
      "question": "What's the main risk of capturing values in production?",
      "options": ["Too few logs from the captured method", "Exposing sensitive data", "The captured code runs faster", "There's no real risk in production"],
      "correct": 1,
      "explanation": "Privacy."
    },
    {
      "section": "Hands-on lab: probe a running service",
      "question": "Which tags should payment-service be restarted with?",
      "options": ["Billing and cost-centre tags", "Random tags for testing", "Git repository and commit tags", "No tags at all"],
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
      "options": ["They're the same feature with two names", "DI captures values at code points; the profiler shows resource use per method", "The profiler captures variables; DI shows resource use per method", "DI shows CPU only; the profiler shows nothing beyond memory use"],
      "correct": 1,
      "explanation": "Different purposes."
    },
    {
      "section": "Concepts",
      "question": "Live Debugger is…",
      "options": ["A Kubernetes tool for live pod debugging", "The newer UI name for Dynamic Instrumentation", "A database of captured snapshots", "A synthetic test for live endpoints"],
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
      "options": ["A permanent logging strategy for services", "Investigating a live issue quickly without a release", "Replacing unit and integration tests", "Billing analysis for each service"],
      "correct": 1,
      "explanation": "Temporary debugging."
    },
    {
      "section": "Hands-on lab: probe a running service",
      "question": "Why send requests with different amounts?",
      "options": ["To raise CPU usage on the service for the profiler", "To compare snapshots on both sides of the condition", "To test DNS resolution between the two services", "There's no real reason to vary the amounts"],
      "correct": 1,
      "explanation": "Condition testing."
    },
    {
      "section": "Concepts",
      "question": "Which data appears in a log probe snapshot?",
      "options": ["A heap dump of the whole JVM process", "Arguments, local variables and return value", "A thread dump showing every thread", "The GC log covering that period"],
      "correct": 1,
      "explanation": "Snapshot contents."
    },
    {
      "section": "Concepts",
      "question": "Who benefits most from Dynamic Instrumentation?",
      "options": ["Engineers debugging production issues", "The billing team, and nobody else", "Designers working on the product UI", "Nobody — it's rarely used in practice"],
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
      "options": ["A bigger heap for the tracer", "Source code integration", "More tags on each service", "Synthetic tests on each endpoint"],
      "correct": 1,
      "explanation": "Git link."
    },
    {
      "section": "Concepts",
      "question": "Which tracer must be used for Java Dynamic Instrumentation?",
      "options": ["The OpenTelemetry collector only", "Agentless tracing only, with no tracer", "The Datadog Java tracer (dd-java-agent)", "None — any tracer works for it"],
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
      "options": ["Adding more people to incident meetings", "Removing noisy alerts from the service", "Disabling logs while an incident is open", "Giving data now instead of after a release"],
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
      "options": ["Store them so they can be investigated", "They should be redacted and not captured", "Email them to the security team", "Show them on the incident dashboard"],
      "correct": 1,
      "explanation": "Never capture."
    },
    {
      "section": "Concepts",
      "question": "What does 'rate-limited' mean for log probes?",
      "options": ["Unlimited snapshots for every call", "Snapshots are capped per period", "Only one snapshot per year", "The probe is disabled until reviewed"],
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
