import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "live-debugging-and-dynamic-instrumentation",
  "idPrefix": "dd.dyn",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"What does the lesson offer as option B?","options":["Restart the service with debug logging on for every class","A span tag probe that removes the failed payments' spans","A CPU profile of charge taken during the next failure","A log probe on charge that captures its arguments, no restart"],"correct":3,"explanation":"Dynamic Instrumentation adds a log line to running code and captures the arguments without a redeploy or restart, which is the lesson's first use case.","code":"INC-881  payment-service\nSymptom:   some payments over $500 fail, intermittently\nNeed:      the arguments PaymentService.charge received\nOption A:  add a log line, build, redeploy (about 1 hour)\nOption B:  ???"},
    {"section":"Why should you know this?","question":"Which probe answers the team lead's question within the constraints?","options":["A span probe around the whole payment service","A metric probe counting calls where it is thrown","A span tag probe on the exception's class name","A log probe on main() with no condition at all"],"correct":1,"explanation":"Counting how often an exception is thrown without shipping new code is the metric-probe use case, and probes need no release or restart.","code":"From:   team lead\nAsk:    how often does InvalidCardException happen in prod?\nRule:   no release this week\nRule:   no restart of payment-service\nOwner:  payments on-call"},
    {"section":"Why should you know this?","question":"Which setup makes these frames point at the real source line in Git?","options":["Turn on Remote Configuration on the Agent","Start the tracer with the DI flag set to true","Add a span tag probe on PaymentService.charge","Set DD_GIT_REPOSITORY_URL and DD_GIT_COMMIT_SHA"],"correct":3,"explanation":"Source code integration links the Git repository and commit SHA so stack traces and probes show real source lines. Remote Configuration and the DI flag are what probes need.","code":"java.lang.IllegalStateException: amount too high\n  at com.shop.PaymentService.charge(PaymentService.java:88)\n  at com.shop.PaymentController.pay(PaymentController.java:41)\n\nDatadog: \"Source code not linked for this service\""},
    {"section":"Why should you know this?","question":"What can Dynamic Instrumentation add to running Java code?","options":["Log lines, captured variable values, spans and metrics","Log lines, heap dumps, thread dumps and new spans","New endpoints, spans, metrics and alert monitors","Patched code, new log lines, metrics and restarts"],"correct":0,"explanation":"It adds log lines, captures variable values and adds spans and metrics, all without a redeploy or restart."},
    {"section":"Why should you know this?","question":"Why is a probe faster than adding one more log line in this situation?","options":["It runs a faster build that skips the slow tests","It deploys only the changed class to production","It hooks into the running code: no build, redeploy or restart","It writes the log line straight into the Git repository"],"correct":2,"explanation":"The tracer adds a temporary hook to the running service, so you skip the hour-long redeploy entirely."},
    {"section":"Why should you know this?","question":"Which statement about Dynamic Instrumentation is false?","options":["It works on running Java code without a restart","It can add spans and metrics as well as log lines","It can capture variable values in production","It edits your source in Git and commits the change"],"correct":3,"explanation":"Probes are temporary hooks added by the tracer in the running process. Nothing is written to your repository; source code integration only links to it."},
    {"section":"Why should you know this?","question":"Which probe gets the same data as this new log line, without the release?","options":["A metric probe on charge counting its calls","A log probe on charge capturing its arguments","A span probe around the gateway.charge call","A source code link for the charge method"],"correct":1,"explanation":"The log line only records the three arguments, which is exactly what a log probe on the method captures.","code":"public Receipt charge(String orderId, BigDecimal amount, String currency) {\n    log.info(\"charge order={} amount={} currency={}\",\n             orderId, amount, currency);   // new line, needs a release\n    Receipt r = gateway.charge(orderId, amount, currency);\n    return r;\n}"},
    {"section":"Why should you know this?","question":"Which of the lesson's use cases is solved by source code integration rather than a probe?","options":["Seeing the arguments of payments over $500","Counting how often an exception is thrown","A stack trace pointing at the real line in Git","Adding one more log line to the running code"],"correct":2,"explanation":"Linking the Git repository and commit SHA makes stack traces point at real source lines. The other three are done with probes."},
    {"section":"Why should you know this?","question":"How would a log probe change this timeline?","options":["The log line is still needed, but the redeploy is faster","Values arrive within minutes, with no build, redeploy or restart","The probe needs a restart, so it saves only the build time","Nothing changes, because probes also need a new release"],"correct":1,"explanation":"A probe is added to the running code from the UI, so the first snapshot can arrive minutes after the bug report instead of over an hour later.","code":"14:00  bug report: payments over $500 fail\n14:05  developer adds a log line\n14:10  build and tests start\n15:05  redeploy finished\n15:20  first log line captured"},
    {"section":"Why should you know this?","question":"Which task is NOT one the lesson gives for Dynamic Instrumentation?","options":["Seeing the arguments of failing payments over $500","Counting how often an exception is thrown","Finding the method using 60% of the CPU","Adding a log line without a redeploy"],"correct":2,"explanation":"Finding the method that burns CPU is a job for the profiler's CPU flame graph. The others are the lesson's Dynamic Instrumentation use cases."},
    {"section":"Concepts","question":"Probes created in the UI never fire. Which tracer change is needed?","options":["Change -Ddd.profiling.enabled=true to false","Add -Ddd.dynamic.instrumentation.enabled=true","Replace -Ddd.env=prod with -Ddd.env=lab","Remove the -javaagent:dd-java-agent.jar option"],"correct":1,"explanation":"The tracer needs -Ddd.dynamic.instrumentation.enabled=true for Dynamic Instrumentation; the profiler flag is a different feature.","code":"java -javaagent:dd-java-agent.jar \\\n  -Ddd.service=payment-service \\\n  -Ddd.env=prod \\\n  -Ddd.profiling.enabled=true \\\n  -jar payment-service.jar"},
    {"section":"Concepts","question":"The tracer has the DI flag on, but probes never reach it. What is wrong in this Agent config?","options":["Remote Configuration is turned off on the Agent","APM must be turned off for probes to work","The site must point at the tracer's host","The api_key line must move to the tracer"],"correct":0,"explanation":"Probe definitions travel from the UI to the tracer through Remote Configuration, which must be enabled on the Agent.","code":"api_key: <your key>\nsite: datadoghq.com\nremote_configuration:\n  enabled: false\napm_config:\n  enabled: true"},
    {"section":"Concepts","question":"Stack traces still don't show real source lines. Which setting is the problem?","options":["DD_VERSION, which must match the commit","DD_ENV, which must be lab for this to work","DD_GIT_REPOSITORY_URL, as it must be removed","DD_GIT_COMMIT_SHA, which is empty"],"correct":3,"explanation":"Source code integration needs both the repository URL and the commit SHA; with an empty SHA there is no commit to link the lines to.","code":"DD_SERVICE=payment-service\nDD_ENV=prod\nDD_VERSION=2.3.0\nDD_GIT_REPOSITORY_URL=github.com/shop/payment-service\nDD_GIT_COMMIT_SHA="},
    {"section":"Concepts","question":"Which probe type produced this?","options":["A log probe","A metric probe","A span probe","A span tag probe"],"correct":0,"explanation":"Log probes capture arguments, locals and return values into a snapshot. Metric, span and span tag probes produce metrics, spans and tags instead.","code":"Snapshot  PaymentService.charge  10:41:07\n  arguments:  orderId=\"A-1043\"  amount=742.00  currency=\"EUR\"\n  locals:     fee=7.42  attempt=2\n  returned:   Receipt{status=DECLINED}\n  exception:  none"},
    {"section":"Concepts","question":"Which probe breaks the lesson's safety rule?","options":["#1, because it uses a condition on the amount","#2, because metric probes cannot count exceptions","#4, because span tag probes need a new release","#5, because it captures a password"],"correct":3,"explanation":"Even though sensitive values are redacted by default, the lesson says never capture passwords or card data.","code":"#1  log       PaymentService.charge   condition: amount > 500\n#2  metric    PaymentService.charge   count calls ending in an exception\n#3  span      FraudClient.check\n#4  span tag  checkout span           tag: cart.size\n#5  log       LoginService.login      capture: password"},
    {"section":"Concepts","question":"Why are there far fewer snapshots than calls?","options":["The condition filters out most of the calls","Most of the calls threw an exception first","Probes are rate-limited, so captures are capped","Snapshots are only kept for calls that return a value"],"correct":2,"explanation":"Probes are rate-limited, so a busy method produces only a capped number of snapshots. There is no condition on this probe.","code":"Probe:     log, PaymentService.charge, no condition\nCalls to charge, last minute:      12,000\nSnapshots stored, last minute:         60\nStatus:    rate limit reached\nExpires:   in 52 min"},
    {"section":"Concepts","question":"Why does the password appear like this in the snapshot?","options":["Sensitive values are redacted by default","The probe expired before the value was read","The rate limit dropped that one argument","Source code integration hides arguments"],"correct":0,"explanation":"Sensitive values are redacted by default. The lesson still says never to target passwords or card data on purpose.","code":"Snapshot  AuthService.login  10:05:12\n  arguments:  username=\"maria\"  password=[REDACTED]\n  locals:     attempts=3\n  returned:   false\n  probe:      log probe, created 10:02"},
    {"section":"Concepts","question":"Which two settings must both be on for probes to work?","options":["Source code integration and the profiler flag on the tracer","Remote Configuration on the Agent and the DI flag on the tracer","Remote Configuration on the tracer and the DI flag on the Agent","The DI flag on the tracer and DD_GIT_COMMIT_SHA on the Agent"],"correct":1,"explanation":"The requirements are Remote Configuration enabled on the Agent and -Ddd.dynamic.instrumentation.enabled=true on the tracer."},
    {"section":"Concepts","question":"Which statement about probes is false?","options":["The tracer adds them as temporary hooks","They can target a method or a single line","Span tag probes are one of the probe types","Each new probe needs a release of the service"],"correct":3,"explanation":"Probes are picked in the Datadog UI and added by the tracer to the running code, so no release is needed."},
    {"section":"Concepts","question":"Which probe makes FraudClient.check show up as its own step in this trace?","options":["A span probe on FraudClient.check","A span tag probe on FraudClient.check","A log probe on PaymentService.charge","A metric probe on PaymentService.charge"],"correct":0,"explanation":"A span probe adds a span around code, giving the method its own step. A span tag probe only adds a tag to a span that already exists.","code":"Trace for POST /pay (1.9 s)\n  http.request POST /pay        1.9 s\n    PaymentService.charge       1.9 s\n      (no child spans)\nSuspect: FraudClient.check, called inside charge"},
    {"section":"Concepts","question":"Which probe puts the cart size onto the span that already exists?","options":["A span probe on CheckoutService.submit","A metric probe on CheckoutService.submit","A span tag probe on CheckoutService.submit","A log probe on CheckoutService.submit"],"correct":2,"explanation":"A span tag probe adds a tag to an existing span; a span probe would create a new span instead.","code":"Trace for POST /checkout\n  http.request POST /checkout   tags: env:prod, version:4.2.0\nGoal:   filter slow checkouts by the number of cart items\nValue:  local variable cartSize in CheckoutService.submit\nRule:   no release this week"},
    {"section":"Concepts","question":"What does the reviewer get wrong?","options":["Nothing; redaction makes the capture safe","Nothing; the probe expires within the hour","Redaction is off by default for card data","Card data should never be captured at all"],"correct":3,"explanation":"Redaction by default is a safety net, but the lesson says never capture passwords or card data. Capture only the arguments you need.","code":"Probe:     log, CardService.authorize\nCapture:   all arguments\nSnapshot:  cardNumber=[REDACTED]  cvv=[REDACTED]  amount=99.00\nReviewer:  \"Redaction worked, so this probe is fine to keep.\"\nExpires:   in 59 min"},
    {"section":"Concepts","question":"Besides setting them by hand, how else can the Git repository and commit get set?","options":["By the Agent, through Remote Configuration","Automatically by the build tooling","By a span tag probe on the main method","By the Live Debugger when a probe is made"],"correct":1,"explanation":"The lesson says DD_GIT_REPOSITORY_URL and DD_GIT_COMMIT_SHA are set by hand or automatically by build tooling."},
    {"section":"Concepts","question":"Everything below is in place. Which step is NOT needed for the probe to start capturing?","options":["The planned restart of payment-service","Remote Configuration on the Agent","The DI flag on the tracer","Creating the probe in the UI"],"correct":0,"explanation":"Probes reach the running tracer through Remote Configuration, so no restart is needed. The flag and Remote Configuration are the requirements.","code":"Tracer:  -Ddd.dynamic.instrumentation.enabled=true\nAgent:   remote_configuration enabled\nUI:      log probe created on PaymentService.charge\nTraffic: POST /pay requests arriving\nPlan:    restart payment-service so the probe loads"},
    {"section":"Concepts","question":"You need a number over time for how often a branch runs, not individual snapshots. Which probe type fits?","options":["Log probe","Span probe","Metric probe","Span tag probe"],"correct":2,"explanation":"Metric probes emit a metric from a code location; log probes produce snapshots of values."},
    {"section":"Concepts","question":"What does this CI job do for Dynamic Instrumentation?","options":["It turns on Dynamic Instrumentation in the tracer","It links each build to its repo and commit for source lines","It enables Remote Configuration on the local Agent","It turns on redaction of sensitive values in probes"],"correct":1,"explanation":"Setting the repository URL and commit SHA from the build is source code integration, so stack traces and probes show real source lines.","code":"# CI job: build-payment-service\nexport DD_GIT_REPOSITORY_URL=\"$CI_REPOSITORY_URL\"\nexport DD_GIT_COMMIT_SHA=\"$CI_COMMIT_SHA\"\nmvn -q package\ndocker build -t payment-service:$CI_COMMIT_SHA ."},
    {"section":"Concepts","question":"Which change makes source code integration work?","options":["Rename them to DD_GIT_REPOSITORY_URL and DD_GIT_COMMIT_SHA","Remove DD_VERSION so the Git values are used instead","Set DD_ENV to lab, as source links work only in labs","Enable Remote Configuration on the Agent for Git links"],"correct":0,"explanation":"The variables are DD_GIT_REPOSITORY_URL and DD_GIT_COMMIT_SHA; the names used here are not the ones the lesson gives.","code":"DD_SERVICE=payment-service\nDD_ENV=prod\nDD_VERSION=2.3.0\nDD_GIT_REPO=https://github.com/shop/payment-service\nDD_GIT_SHA=9f3c2e1"},
    {"section":"Concepts","question":"Which of these is NOT a probe type?","options":["Span tag probe","Metric probe","Heap probe","Log probe"],"correct":2,"explanation":"The probe types are log, metric, span and span tag probes. Memory use is a profiler topic."},
    {"section":"Hands-on lab: probe a running service","question":"How many snapshots do these requests produce?","options":["1","2","3","5"],"correct":1,"explanation":"Only 501 and 980 are greater than 500. A request of exactly 500 does not match amount > 500.","code":"Log probe on pay, condition: amount > 500\nRequests sent:\n  POST /pay  amount=120\n  POST /pay  amount=500\n  POST /pay  amount=501\n  POST /pay  amount=980\n  POST /pay  amount=499.99"},
    {"section":"Hands-on lab: probe a running service","question":"Lab step 1 asks for something this command lacks. What?","options":["The flag -Ddd.profiling.enabled=true","The Git tags (repository URL and commit SHA)","The probe condition amount > 500","A Remote Configuration flag on the tracer"],"correct":1,"explanation":"Step 1 restarts payment-service with the DI flag and your Git tags. The condition is set on the probe in the UI, and Remote Configuration belongs to the Agent.","code":"java -javaagent:dd-java-agent.jar \\\n  -Ddd.service=payment-service \\\n  -Ddd.env=lab \\\n  -Ddd.dynamic.instrumentation.enabled=true \\\n  -jar payment-service.jar"},
    {"section":"Hands-on lab: probe a running service","question":"What does the lab's log probe on the payment method capture?","options":["The heap memory used by each call","A count of calls where an exception is thrown","The arguments of the call","A new span around the method"],"correct":2,"explanation":"Step 2 creates a log probe with the condition amount > 500, capturing the arguments. Counting exceptions is the metric probe of step 4."},
    {"section":"Hands-on lab: probe a running service","question":"A metric probe counts calls where the exception is thrown. Amounts sent: 600, 1000, 1200, 1500. What count does it show?","options":["1","3","4","2"],"correct":3,"explanation":"Only 1200 and 1500 are greater than 1000, so the exception is thrown twice. 1000 itself passes the check.","code":"public Receipt pay(String orderId, double amount) {\n    double fee = amount * 0.02;\n    if (amount > 1000) {\n        throw new LimitExceededException(orderId);\n    }\n    return gateway.charge(orderId, amount + fee);\n}"},
    {"section":"Hands-on lab: probe a running service","question":"In what order does the lab do these steps?","options":["c, b, d, e, a","b, c, d, e, a","c, b, e, a, d","c, d, b, e, a"],"correct":0,"explanation":"Restart with the flag and Git tags, create the log probe, send requests and read snapshots, add the metric probe, then delete the probes.","code":"a) Delete the probes\nb) Create a log probe on pay with condition amount > 500\nc) Restart with the DI flag and Git tags\nd) Send requests with different amounts and read snapshots\ne) Add a metric probe counting the exception"},
    {"section":"Hands-on lab: probe a running service","question":"What pattern do these snapshots suggest?","options":["Every payment over $500 fails","Only payments over $1,000 fail","The failures are the BRL amex payments","Only the visa payments fail"],"correct":2,"explanation":"Both failures are BRL amex payments, one of them only 880, while the USD visa payments over 500 succeed. Snapshots show the values at the moment of each call.","code":"Log probe on PaymentService.pay (amount > 500)\n  10:01:12  amount=650.00   currency=\"USD\"  card_type=\"visa\"\n  10:01:40  amount=1200.00  currency=\"BRL\"  card_type=\"amex\"\n  10:02:05  amount=880.00   currency=\"BRL\"  card_type=\"amex\"\n  10:02:31  amount=530.00   currency=\"USD\"  card_type=\"visa\"\nFailed payments: 10:01:40 and 10:02:05"},
    {"section":"Hands-on lab: probe a running service","question":"What did this metric probe give you without shipping code?","options":["How often the exception is thrown, per 5 minutes","The arguments of each call that threw the exception","The source line of the throw, linked to Git","A new span for each call that threw the exception"],"correct":0,"explanation":"A metric probe emits a number from a code location, here a count of the thrown exception, with no deploy or restart.","code":"Metric probe: count of PaymentService.pay calls ending in LimitExceededException\n10:00-10:05    0\n10:05-10:10   14\n10:10-10:15   15\nDeploys: none.  Restarts: none."},
    {"section":"Hands-on lab: probe a running service","question":"You forget to delete your probes after the lab. What still limits the impact?","options":["Probes are rate-limited and expire on their own","Probes stop when you close the browser tab","Probes are removed by the next deploy only","Probes delete themselves when traffic drops"],"correct":0,"explanation":"The safety features are rate limits, expiry and redaction by default. Deleting them when done is still the lab's last step."},
    {"section":"Hands-on lab: probe a running service","question":"A request with amount=600 hits a log probe on pay. What value of total does the snapshot show?","options":["600.0","12.0","612.0","624.0"],"correct":2,"explanation":"fee is 600 * 0.02 = 12.0 and total is 612.0. Log probes capture locals as well as arguments and the return value.","code":"public Receipt pay(String orderId, double amount) {\n    double fee = amount * 0.02;\n    double total = amount + fee;\n    Receipt r = gateway.charge(orderId, total);\n    return r;\n}"},
    {"section":"Hands-on lab: probe a running service","question":"Why does this probe produce no snapshots?","options":["The amounts never match the condition","The probe is on order-service, not payment-service","Remote Configuration must be turned off","The DI flag needs a restart of the Agent"],"correct":1,"explanation":"The payments run in payment-service, where the lab puts the probe. A probe on order-service never sees these calls.","code":"Probe:     log, PaymentService.pay, condition amount > 500\nService:   order-service\nAgent:     Remote Configuration on\nTracer:    DI flag on for payment-service and order-service\nRequests:  POST /pay to payment-service, amounts 600 to 900\nSnapshots: none"},
    {"section":"Hands-on lab: probe a running service","question":"Why does the lab put the condition amount > 500 on the log probe?","options":["Every probe must have a condition to be saved","Without a condition the service has to restart","It captures only the kind of payment that fails","A condition turns off the redaction of values"],"correct":2,"explanation":"Payments over $500 are the ones failing, so the condition keeps the snapshots to the calls you care about."},
    {"section":"Hands-on lab: probe a running service","question":"What happens at 10:41?","options":["A snapshot for 900 and a count of one","A snapshot for 900 only, as the log probe lingers","No snapshot and no count; the service runs as before","The service restarts to unload the deleted probes"],"correct":2,"explanation":"Probes are temporary hooks; once deleted they capture nothing, and adding or removing them needs no restart.","code":"10:40  probe #1 (log, amount > 500) deleted\n10:40  probe #2 (metric, exception count) deleted\n10:41  POST /pay  amount=900\n10:41  POST /pay  amount=1500  -> LimitExceededException\n10:41  payment-service still running, no restart"},
  ] as SeedQuestion[]).map(retireAt([13,14,26,28,29,31,36,40,41,42,44,46,47,49,50])),
};
