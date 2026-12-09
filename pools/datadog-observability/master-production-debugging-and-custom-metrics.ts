import type { MasterPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "datadog-observability",
  "domain": "production-debugging-and-custom-metrics",
  "idPrefix": "dd.m.debug",
  "questions": [
    {
      "topic": "continuous-profiler",
      "section": "Why should you know this?",
      "question": "Service CPU is at 90% but traces show no slow DB calls. Which tool shows the hot code?",
      "options": [
        "Synthetics",
        "Notebooks",
        "Log Archives",
        "Continuous Profiler"
      ],
      "correct": 3,
      "explanation": "Code-level CPU."
    },
    {
      "topic": "continuous-profiler",
      "section": "Why should you know this?",
      "question": "Why profile in production instead of only locally?",
      "options": [
        "Local is always the same",
        "Required by law",
        "Real traffic and data reveal problems local runs miss",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Realism."
    },
    {
      "topic": "continuous-profiler",
      "section": "Why should you know this?",
      "question": "Profiler overhead in production is typically?",
      "options": [
        "50%",
        "Doubles CPU",
        "Low (a few percent)",
        "Unknown always"
      ],
      "correct": 2,
      "explanation": "Always-on."
    },
    {
      "topic": "continuous-profiler",
      "section": "Why should you know this?",
      "question": "Profiler answers which question that traces can't?",
      "options": [
        "Which service called which",
        "What the user clicked",
        "Which method inside the service is using CPU or memory",
        "What DNS returned"
      ],
      "correct": 2,
      "explanation": "Inside code."
    },
    {
      "topic": "continuous-profiler",
      "section": "The SRE debugging loop",
      "question": "Correct SRE debugging order?",
      "options": [
        "Fix first, then alert",
        "Profile first always",
        "Alert, dashboard, trace, profile or logs, fix, verify",
        "Random"
      ],
      "correct": 2,
      "explanation": "Loop."
    },
    {
      "topic": "continuous-profiler",
      "section": "The SRE debugging loop",
      "question": "After deploying a fix, what's the last step?",
      "options": [
        "Verify metrics return to normal and compare profiles",
        "Close laptop",
        "Delete monitors",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Verify."
    },
    {
      "topic": "continuous-profiler",
      "section": "The SRE debugging loop",
      "question": "Where do you jump from a slow trace to profiles?",
      "options": [
        "Billing",
        "The Code Hotspots / Profiles tab on the span",
        "Host Map",
        "Notebook list"
      ],
      "correct": 1,
      "explanation": "Linked."
    },
    {
      "topic": "continuous-profiler",
      "section": "The SRE debugging loop",
      "question": "Why compare profiles before and after a deploy?",
      "options": [
        "Decoration",
        "To prove what changed in CPU or allocation",
        "Required",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Comparison."
    },
    {
      "topic": "continuous-profiler",
      "section": "The SRE debugging loop",
      "question": "What triggers the loop in a well-run team?",
      "options": [
        "A random check",
        "A billing email",
        "A symptom-based alert",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Alerting."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "Which profile shows where CPU time is spent?",
      "options": [
        "CPU profile",
        "Allocation profile",
        "Lock profile",
        "Heap live"
      ],
      "correct": 0,
      "explanation": "CPU."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "Which profile shows code creating many objects?",
      "options": [
        "Allocation profile",
        "CPU profile",
        "Wall time",
        "Lock profile"
      ],
      "correct": 0,
      "explanation": "Allocations."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "Which profile shows time waiting on locks?",
      "options": [
        "CPU",
        "Lock profile",
        "Allocation",
        "Live heap"
      ],
      "correct": 1,
      "explanation": "Locks."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "Which profile helps find a memory leak?",
      "options": [
        "CPU",
        "Wall time",
        "Exceptions",
        "Live heap profile"
      ],
      "correct": 3,
      "explanation": "Leaks."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "Wall time profile includes what?",
      "options": [
        "Only CPU",
        "Only GC",
        "Only allocations",
        "All time, including waiting on I/O and locks"
      ],
      "correct": 3,
      "explanation": "Wall clock."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "Which profile counts thrown exceptions?",
      "options": [
        "CPU",
        "Lock",
        "Heap",
        "Exception profile"
      ],
      "correct": 3,
      "explanation": "Exceptions."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "Which profile shows I/O reads and writes?",
      "options": [
        "CPU",
        "File and socket I/O profiles",
        "Lock",
        "Allocation"
      ],
      "correct": 1,
      "explanation": "I/O."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "Flame graph in a CPU profile: widest frame means?",
      "options": [
        "Most recent call",
        "Most CPU time spent there (including children)",
        "Alphabetical",
        "Least time"
      ],
      "correct": 1,
      "explanation": "Width."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "How do you enable the Java profiler?",
      "options": [
        "Install a new Agent type",
        "Not possible",
        "Only on Windows",
        "-Ddd.profiling.enabled=true with the Java tracer"
      ],
      "correct": 3,
      "explanation": "Flag."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "Which JDK feature powers parts of Java profiling?",
      "options": [
        "JMX only",
        "Java Flight Recorder (and Datadog's native profiler)",
        "Javadoc",
        "JShell"
      ],
      "correct": 1,
      "explanation": "JFR."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "GC time high in profiles. Likely cause?",
      "options": [
        "Network latency",
        "Low traffic",
        "Heavy allocations or a growing heap",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "GC."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "Self time vs total time in a frame?",
      "options": [
        "Same",
        "Total excludes callees",
        "Self is time in the method itself; total includes callees",
        "Self includes callees"
      ],
      "correct": 2,
      "explanation": "Times."
    },
    {
      "topic": "continuous-profiler",
      "section": "Hands-on lab: break it, then find it",
      "question": "Lab: you add a CPU-heavy loop. Where does it show?",
      "options": [
        "CPU profile flame graph as a wide frame",
        "Billing",
        "Synthetics",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "CPU break."
    },
    {
      "topic": "continuous-profiler",
      "section": "Hands-on lab: break it, then find it",
      "question": "Lab: you add a list that grows forever. Which profile reveals it?",
      "options": [
        "Lock profile",
        "Exception profile only",
        "None",
        "Live heap / allocation profiles"
      ],
      "correct": 3,
      "explanation": "Leak."
    },
    {
      "topic": "continuous-profiler",
      "section": "Hands-on lab: break it, then find it",
      "question": "Lab: you add a synchronized hot method. Which profile reveals it?",
      "options": [
        "Lock profile",
        "CPU only",
        "Heap only",
        "None"
      ],
      "correct": 0,
      "explanation": "Contention."
    },
    {
      "topic": "continuous-profiler",
      "section": "Hands-on lab: break it, then find it",
      "question": "Lab: you add slow string concatenation in a loop. Which profile?",
      "options": [
        "Allocation (and CPU) profile",
        "Lock profile",
        "Exceptions",
        "None"
      ],
      "correct": 0,
      "explanation": "Churn."
    },
    {
      "topic": "continuous-profiler",
      "section": "Hands-on lab: break it, then find it",
      "question": "Lab: how do you confirm the fix?",
      "options": [
        "Assume",
        "Compare profiles before and after the deploy",
        "Restart",
        "Delete profiles"
      ],
      "correct": 1,
      "explanation": "Compare."
    },
    {
      "topic": "continuous-profiler",
      "section": "Hands-on lab: break it, then find it",
      "question": "Lab: how do you filter profiles to one version?",
      "options": [
        "Not possible",
        "By colour",
        "By host only",
        "Filter by version tag"
      ],
      "correct": 3,
      "explanation": "UST."
    },
    {
      "topic": "continuous-profiler",
      "section": "Hands-on lab: break it, then find it",
      "question": "Lab: Code Hotspots on a span shows what?",
      "options": [
        "Billing",
        "Which methods ran during that specific request",
        "Monitors",
        "Logs only"
      ],
      "correct": 1,
      "explanation": "Per-request."
    },
    {
      "topic": "continuous-profiler",
      "section": "Why should you know this?",
      "question": "Profiling helps cut cloud cost how?",
      "options": [
        "It raises cost",
        "No link",
        "Finding wasteful code lets you use fewer resources",
        "Only for logs"
      ],
      "correct": 2,
      "explanation": "Efficiency."
    },
    {
      "topic": "continuous-profiler",
      "section": "The SRE debugging loop",
      "question": "Watchdog flags a latency anomaly. Next step in the loop?",
      "options": [
        "Ignore",
        "Delete Watchdog",
        "Open the service page and slow traces",
        "Restart all"
      ],
      "correct": 2,
      "explanation": "Investigate."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "Thread states over time are visible in which view?",
      "options": [
        "Billing",
        "Synthetics",
        "Timeline view of the profile",
        "Host Map"
      ],
      "correct": 2,
      "explanation": "Timeline."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "Which metric pairs well with an allocation profile?",
      "options": [
        "DNS time",
        "CLS",
        "GC pause time / jvm.gc metrics",
        "Billing"
      ],
      "correct": 2,
      "explanation": "GC metrics."
    },
    {
      "topic": "continuous-profiler",
      "section": "Hands-on lab: break it, then find it",
      "question": "Lab: Comparison view highlights what?",
      "options": [
        "Methods whose CPU or allocation changed most",
        "New hosts",
        "Billing",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Diff."
    },
    {
      "topic": "continuous-profiler",
      "section": "Why should you know this?",
      "question": "Who benefits from profiling data?",
      "options": [
        "Only finance",
        "Developers and SREs fixing performance",
        "Only designers",
        "Nobody"
      ],
      "correct": 1,
      "explanation": "Users."
    },
    {
      "topic": "continuous-profiler",
      "section": "The SRE debugging loop",
      "question": "Trace shows a slow span with no child calls. Next?",
      "options": [
        "Assume network",
        "Ignore",
        "Add hosts",
        "Check the profile for that span's code"
      ],
      "correct": 3,
      "explanation": "In-process time."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "Regex compiled on every request appears where?",
      "options": [
        "CPU and allocation profiles",
        "Lock profile only",
        "Nowhere",
        "Billing"
      ],
      "correct": 0,
      "explanation": "Hot spot."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "Profiles are aggregated over what period by default?",
      "options": [
        "Once a day",
        "Short intervals (e.g. 60 s) collected continuously",
        "Once a year",
        "Only on demand"
      ],
      "correct": 1,
      "explanation": "Continuous."
    },
    {
      "topic": "continuous-profiler",
      "section": "Hands-on lab: break it, then find it",
      "question": "Lab: why inject one problem at a time?",
      "options": [
        "Faster",
        "So each profile change maps to one cause",
        "Required",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Isolation."
    },
    {
      "topic": "continuous-profiler",
      "section": "Why should you know this?",
      "question": "Profiler vs APM traces?",
      "options": [
        "Same",
        "Profiles show service map",
        "Traces show memory",
        "Traces show request flow across services; profiles show code cost inside a service"
      ],
      "correct": 3,
      "explanation": "Complementary."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "High lock wait but low CPU suggests?",
      "options": [
        "CPU-bound",
        "Idle healthy",
        "Disk full",
        "Threads blocked on contention"
      ],
      "correct": 3,
      "explanation": "Contention."
    },
    {
      "topic": "continuous-profiler",
      "section": "The SRE debugging loop",
      "question": "Where should you write down the investigation?",
      "options": [
        "Nowhere",
        "Slack only",
        "A notebook or incident timeline",
        "Memory"
      ],
      "correct": 2,
      "explanation": "Record."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "Endpoint profiling groups CPU by what?",
      "options": [
        "Host",
        "Team",
        "Region",
        "API endpoint"
      ],
      "correct": 3,
      "explanation": "Per endpoint."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Why should you know this?",
      "question": "A bug only happens in production and you can't redeploy. Which tool helps?",
      "options": [
        "Synthetics",
        "Live Debugging with dynamic instrumentation",
        "Billing",
        "Notebooks"
      ],
      "correct": 1,
      "explanation": "No redeploy."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Why should you know this?",
      "question": "Main benefit of dynamic instrumentation?",
      "options": [
        "Add logs or snapshots to running code without restarting",
        "Replaces testing",
        "Speeds the CPU",
        "Deletes logs"
      ],
      "correct": 0,
      "explanation": "Live."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Why should you know this?",
      "question": "Why is it safer than adding print statements and redeploying?",
      "options": [
        "It isn't",
        "Prints are faster",
        "No reason",
        "No code change or deploy risk, and probes are time-limited"
      ],
      "correct": 3,
      "explanation": "Low risk."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "What is a log probe?",
      "options": [
        "A health check",
        "A dynamic log line added at a code location",
        "A synthetic test",
        "A dashboard"
      ],
      "correct": 1,
      "explanation": "Log probe."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "What does a snapshot capture?",
      "options": [
        "Only CPU",
        "Only network",
        "Billing",
        "Local variables, arguments and the stack at that line"
      ],
      "correct": 3,
      "explanation": "Snapshot."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "What is a metric probe?",
      "options": [
        "A log index",
        "A trace filter",
        "Emits a metric from a code location, like a counter or value",
        "A host tag"
      ],
      "correct": 2,
      "explanation": "Metric probe."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "What is a span probe?",
      "options": [
        "Deletes spans",
        "Samples logs",
        "Adds a span around a method to measure it",
        "Creates hosts"
      ],
      "correct": 2,
      "explanation": "Span probe."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "What enables dynamic instrumentation in Java?",
      "options": [
        "-Ddd.dynamic.instrumentation.enabled=true with the tracer",
        "A new Agent binary only",
        "Recompiling",
        "Not possible"
      ],
      "correct": 0,
      "explanation": "Flag."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Why does Datadog link source code to probes?",
      "options": [
        "So you pick the exact file and line to instrument",
        "Billing",
        "Colours",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Source integration."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Source code integration uses which tags?",
      "options": [
        "host and region",
        "user_id",
        "git.repository_url and git.commit.sha",
        "none"
      ],
      "correct": 2,
      "explanation": "Git metadata."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "How are sensitive values in snapshots handled?",
      "options": [
        "Sent in plain text always",
        "Never captured",
        "Emailed",
        "Redacted by default for common sensitive names, with extra rules configurable"
      ],
      "correct": 3,
      "explanation": "Redaction."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Why do probes expire?",
      "options": [
        "To limit overhead and data volume",
        "Required by Java",
        "Billing trick",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Time limit."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Snapshot rate is limited to?",
      "options": [
        "A small number per second per probe",
        "Unlimited",
        "1 per year",
        "1000 per ms"
      ],
      "correct": 0,
      "explanation": "Rate limit."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Conditional probes do what?",
      "options": [
        "Fire always",
        "Never fire",
        "Fire only when an expression is true, like orderId == 42",
        "Delete code"
      ],
      "correct": 2,
      "explanation": "Conditions."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Who should be allowed to create probes?",
      "options": [
        "Users with the right role and permissions",
        "Everyone anonymous",
        "Nobody",
        "Customers"
      ],
      "correct": 0,
      "explanation": "RBAC."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Probe template message with {orderId} does what?",
      "options": [
        "Inserts the variable value into the log line",
        "Prints literally",
        "Errors",
        "Deletes the var"
      ],
      "correct": 0,
      "explanation": "Templates."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Where do probe log lines appear?",
      "options": [
        "Only Slack",
        "Nowhere",
        "Billing",
        "In Log Explorer, tagged with the service"
      ],
      "correct": 3,
      "explanation": "Logs."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Does dynamic instrumentation change your source code?",
      "options": [
        "Yes, it commits",
        "Yes, it rewrites files",
        "No, it instruments bytecode at run time",
        "Only on Windows"
      ],
      "correct": 2,
      "explanation": "Runtime."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Exception Replay captures what?",
      "options": [
        "Variable values when an exception is thrown",
        "Screen video",
        "Billing",
        "DNS"
      ],
      "correct": 0,
      "explanation": "Exception context."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Overhead concern for snapshots?",
      "options": [
        "None ever",
        "Faster app",
        "No data",
        "Capturing deep objects costs CPU, so limits apply"
      ],
      "correct": 3,
      "explanation": "Overhead."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Which environments should you start probes in?",
      "options": [
        "Only production",
        "Staging first, then production with care",
        "Never staging",
        "Random"
      ],
      "correct": 1,
      "explanation": "Safety."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Remote Configuration is needed for what?",
      "options": [
        "Sending probe definitions from Datadog to the tracer",
        "Billing",
        "Dashboards",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Delivery."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "A probe doesn't fire. First check?",
      "options": [
        "Restart AWS",
        "Delete account",
        "Is the code path executed and the line correct for this version?",
        "Add monitors"
      ],
      "correct": 2,
      "explanation": "Debug."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Hands-on lab: probe a running service",
      "question": "Lab: which service do you probe?",
      "options": [
        "A static page",
        "The running Java order-service",
        "The database",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Lab target."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Hands-on lab: probe a running service",
      "question": "Lab: first probe type you add?",
      "options": [
        "Delete probe",
        "A log probe on the order handler",
        "Billing probe",
        "None"
      ],
      "correct": 1,
      "explanation": "Start simple."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Hands-on lab: probe a running service",
      "question": "Lab: why add a snapshot on the error path?",
      "options": [
        "To see variable values when the bug happens",
        "Decoration",
        "Required",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Context."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Hands-on lab: probe a running service",
      "question": "Lab: condition to capture only big orders?",
      "options": [
        "Always",
        "Never",
        "Random",
        "@total > 1000 (probe condition)"
      ],
      "correct": 3,
      "explanation": "Condition."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Hands-on lab: probe a running service",
      "question": "Lab: metric probe counting discount usage shows where?",
      "options": [
        "Billing",
        "Profiles only",
        "Nowhere",
        "Metrics Explorer / dashboards"
      ],
      "correct": 3,
      "explanation": "Metric."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Hands-on lab: probe a running service",
      "question": "Lab: how do you clean up?",
      "options": [
        "Delete or let probes expire",
        "Leave forever",
        "Redeploy",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Cleanup."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Hands-on lab: probe a running service",
      "question": "Lab: did you redeploy the service to add probes?",
      "options": [
        "No",
        "Yes",
        "Twice",
        "Only once"
      ],
      "correct": 0,
      "explanation": "Live."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Why should you know this?",
      "question": "Which incident step does Live Debugging speed up?",
      "options": [
        "Writing postmortem titles",
        "Billing",
        "Hiring",
        "Finding root cause in production"
      ],
      "correct": 3,
      "explanation": "Diagnosis."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Span probe vs trace annotation in code?",
      "options": [
        "Same",
        "Span probe adds a span at run time without code changes",
        "Probe needs deploy",
        "Annotation is dynamic"
      ],
      "correct": 1,
      "explanation": "No code."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Can probes be added to third-party library code?",
      "options": [
        "Never",
        "Only on Fridays",
        "Only JS",
        "Yes, at method level where supported"
      ],
      "correct": 3,
      "explanation": "Methods."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Why should snapshots avoid capturing passwords?",
      "options": [
        "Security and compliance",
        "Slower",
        "Required by JSON",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Data safety."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Dynamic instrumentation requires which Datadog tracer?",
      "options": [
        "The Datadog APM tracer for the language",
        "No tracer",
        "Only Synthetics",
        "Only RUM"
      ],
      "correct": 0,
      "explanation": "Tracer."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Hands-on lab: probe a running service",
      "question": "Lab: where do you create a probe in the UI?",
      "options": [
        "APM > Live Debugging",
        "Logs > Archives",
        "Billing",
        "Host Map"
      ],
      "correct": 0,
      "explanation": "UI location."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Why should you know this?",
      "question": "Biggest risk with dynamic instrumentation?",
      "options": [
        "None",
        "Capturing sensitive data or too much volume if misconfigured",
        "Faster code",
        "Deleting code"
      ],
      "correct": 1,
      "explanation": "Care."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Probe on a line with a loop of 1M iterations. Concern?",
      "options": [
        "None",
        "Faster loop",
        "Code deleted",
        "Rate limits cap it, but keep probes targeted"
      ],
      "correct": 3,
      "explanation": "Placement."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Hands-on lab: probe a running service",
      "question": "Lab: how do you link a snapshot to its trace?",
      "options": [
        "Not possible",
        "Snapshots carry trace and span IDs",
        "Email",
        "Manually"
      ],
      "correct": 1,
      "explanation": "Correlation."
    },
    {
      "topic": "custom-metrics",
      "section": "Concepts",
      "question": "Which metric type counts events per interval?",
      "options": [
        "COUNT (or RATE)",
        "GAUGE",
        "DISTRIBUTION only",
        "SET"
      ],
      "correct": 0,
      "explanation": "Counting."
    },
    {
      "topic": "custom-metrics",
      "section": "Concepts",
      "question": "Which type reports a current value like queue size?",
      "options": [
        "GAUGE",
        "COUNT",
        "RATE",
        "SET"
      ],
      "correct": 0,
      "explanation": "Snapshot."
    },
    {
      "topic": "custom-metrics",
      "section": "Concepts",
      "question": "Which type gives accurate global percentiles across hosts?",
      "options": [
        "GAUGE",
        "DISTRIBUTION",
        "COUNT",
        "SET"
      ],
      "correct": 1,
      "explanation": "Server-side aggregation."
    },
    {
      "topic": "custom-metrics",
      "section": "Concepts",
      "question": "HISTOGRAM metrics compute what on the Agent?",
      "options": [
        "Global percentiles",
        "avg, count, max, median, p95 per host",
        "Only sums",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Agent-side."
    },
    {
      "topic": "custom-metrics",
      "section": "Concepts",
      "question": "Which type counts unique values?",
      "options": [
        "GAUGE",
        "RATE",
        "SET",
        "COUNT"
      ],
      "correct": 2,
      "explanation": "Unique."
    },
    {
      "topic": "custom-metrics",
      "section": "Concepts",
      "question": "What makes a metric 'custom'?",
      "options": [
        "Comes from AWS",
        "Sent by your code or not from a standard integration",
        "Agent CPU",
        "Free always"
      ],
      "correct": 1,
      "explanation": "Custom."
    },
    {
      "topic": "custom-metrics",
      "section": "Concepts",
      "question": "How is custom metric billing counted?",
      "options": [
        "Each unique metric name plus tag combination",
        "Per dashboard",
        "Per user",
        "Per log"
      ],
      "correct": 0,
      "explanation": "Timeseries."
    },
    {
      "topic": "custom-metrics",
      "section": "Concepts",
      "question": "Metric with tags env (2), endpoint (10), status (5) gives up to how many series?",
      "options": [
        "17",
        "10",
        "1000",
        "100"
      ],
      "correct": 3,
      "explanation": "2×10×5."
    },
    {
      "topic": "custom-metrics",
      "section": "Concepts",
      "question": "Good metric naming?",
      "options": [
        "Orders Placed!!",
        "metric1",
        "shop.orders.placed (lowercase, dot-separated)",
        "ORDERS-PLACED"
      ],
      "correct": 2,
      "explanation": "Naming."
    },
    {
      "topic": "custom-metrics",
      "section": "Concepts",
      "question": "Why keep tag values bounded?",
      "options": [
        "Faster graphs only",
        "Required by YAML",
        "Unbounded values explode cardinality and cost",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Cost."
    },
    {
      "topic": "custom-metrics",
      "section": "Concepts",
      "question": "Metrics without Limits lets you do what?",
      "options": [
        "Remove all limits on billing",
        "Choose which tags are queryable to cut cost",
        "Unlimited free metrics",
        "Delete hosts"
      ],
      "correct": 1,
      "explanation": "Tag config."
    },
    {
      "topic": "custom-metrics",
      "section": "Concepts",
      "question": "Log-based metrics are useful when?",
      "options": [
        "Never",
        "You need a count from logs without indexing all of them",
        "Only for traces",
        "Only for billing"
      ],
      "correct": 1,
      "explanation": "Generate metrics."
    },
    {
      "topic": "custom-metrics",
      "section": "Concepts",
      "question": "Span-based metrics are generated from?",
      "options": [
        "Logs",
        "APM spans",
        "Hosts",
        "Dashboards"
      ],
      "correct": 1,
      "explanation": "From traces."
    },
    {
      "topic": "custom-metrics",
      "section": "Why should you know this?",
      "question": "Business metric example?",
      "options": [
        "Orders placed per minute",
        "CPU idle",
        "Disk inodes",
        "Agent version"
      ],
      "correct": 0,
      "explanation": "Business."
    },
    {
      "topic": "custom-metrics",
      "section": "Why should you know this?",
      "question": "Why send business metrics to Datadog?",
      "options": [
        "To pay more",
        "Required",
        "No reason",
        "Tie technical issues to business impact"
      ],
      "correct": 3,
      "explanation": "Impact."
    },
    {
      "topic": "custom-metrics",
      "section": "Why should you know this?",
      "question": "Silent failure that business metrics catch?",
      "options": [
        "Orders drop to zero while servers look healthy",
        "CPU spike",
        "Disk full",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Silent."
    },
    {
      "topic": "custom-metrics",
      "section": "DogStatsD from Java",
      "question": "Java client library for DogStatsD?",
      "options": [
        "log4j",
        "java-dogstatsd-client",
        "jdbc",
        "jackson"
      ],
      "correct": 1,
      "explanation": "Client."
    },
    {
      "topic": "custom-metrics",
      "section": "DogStatsD from Java",
      "question": "Create a client in Java?",
      "options": [
        "new NonBlockingStatsDClientBuilder().prefix(\"shop\").hostname(\"localhost\").port(8125).build()",
        "new Datadog()",
        "StatsD.open()",
        "Client.get()"
      ],
      "correct": 0,
      "explanation": "Builder.",
      "code": "StatsDClient statsd = new NonBlockingStatsDClientBuilder()\n    .prefix(\"shop\")\n    .hostname(\"localhost\")\n    .port(8125)\n    .build();"
    },
    {
      "topic": "custom-metrics",
      "section": "DogStatsD from Java",
      "question": "Increment orders placed with a tag?",
      "options": [
        "statsd.add(orders)",
        "statsd.incrementCounter(\"orders.placed\", \"payment:card\")",
        "statsd.log()",
        "statsd.put"
      ],
      "correct": 1,
      "explanation": "Counter."
    },
    {
      "topic": "custom-metrics",
      "section": "DogStatsD from Java",
      "question": "Record a current queue size?",
      "options": [
        "statsd.count",
        "statsd.recordGaugeValue(\"queue.size\", size)",
        "statsd.time",
        "statsd.set"
      ],
      "correct": 1,
      "explanation": "Gauge."
    },
    {
      "topic": "custom-metrics",
      "section": "DogStatsD from Java",
      "question": "Record checkout duration for percentiles?",
      "options": [
        "statsd.recordDistributionValue(\"checkout.duration\", ms)",
        "statsd.gauge",
        "statsd.count",
        "statsd.event"
      ],
      "correct": 0,
      "explanation": "Distribution."
    },
    {
      "topic": "custom-metrics",
      "section": "DogStatsD from Java",
      "question": "Which port and protocol does DogStatsD use by default?",
      "options": [
        "UDP 8125",
        "TCP 443",
        "UDP 53",
        "TCP 22"
      ],
      "correct": 0,
      "explanation": "Port."
    },
    {
      "topic": "custom-metrics",
      "section": "DogStatsD from Java",
      "question": "Why is UDP used?",
      "options": [
        "Fire-and-forget, never blocks the app",
        "Guaranteed delivery",
        "Encryption",
        "Required by Java"
      ],
      "correct": 0,
      "explanation": "Non-blocking."
    },
    {
      "topic": "custom-metrics",
      "section": "DogStatsD from Java",
      "question": "In Kubernetes, how does the app reach DogStatsD?",
      "options": [
        "Public internet",
        "Host IP or a Unix domain socket to the node Agent",
        "localhost always",
        "Not possible"
      ],
      "correct": 1,
      "explanation": "Networking."
    },
    {
      "topic": "custom-metrics",
      "section": "DogStatsD from Java",
      "question": "Setting for the Agent to accept DogStatsD from other containers?",
      "options": [
        "dogstatsd_non_local_traffic: true",
        "dogstatsd: off",
        "statsd_local",
        "none"
      ],
      "correct": 0,
      "explanation": "Non-local."
    },
    {
      "topic": "custom-metrics",
      "section": "Sending a metric with the API",
      "question": "API endpoint for submitting metrics?",
      "options": [
        "POST /api/v2/series",
        "GET /metrics",
        "PUT /host",
        "DELETE /series"
      ],
      "correct": 0,
      "explanation": "Series API."
    },
    {
      "topic": "custom-metrics",
      "section": "Sending a metric with the API",
      "question": "Header carrying the key for metric submission?",
      "options": [
        "Authorization: Basic",
        "X-Key",
        "Cookie",
        "DD-API-KEY"
      ],
      "correct": 3,
      "explanation": "API key."
    },
    {
      "topic": "custom-metrics",
      "section": "Sending a metric with the API",
      "question": "When is the API better than DogStatsD?",
      "options": [
        "Always",
        "Batch jobs or places without an Agent",
        "Never",
        "Only Java"
      ],
      "correct": 1,
      "explanation": "No Agent."
    },
    {
      "topic": "custom-metrics",
      "section": "Sending a metric with the API",
      "question": "Timestamp format in the series API?",
      "options": [
        "ISO string only",
        "Milliseconds only",
        "Unix epoch seconds",
        "Date words"
      ],
      "correct": 2,
      "explanation": "Epoch."
    },
    {
      "topic": "custom-metrics",
      "section": "Sending a metric with the API",
      "question": "Can you send metrics with timestamps in the past?",
      "options": [
        "Never",
        "Only future",
        "Only years ago",
        "Yes, within the allowed window"
      ],
      "correct": 3,
      "explanation": "Backfill."
    },
    {
      "topic": "custom-metrics",
      "section": "Hands-on lab: three ways to send metrics",
      "question": "Three ways in the lab?",
      "options": [
        "Email, SMS, fax",
        "Only Agent CPU",
        "DogStatsD from Java, the HTTP API, and a log-based metric",
        "None"
      ],
      "correct": 2,
      "explanation": "Three methods."
    },
    {
      "topic": "custom-metrics",
      "section": "Hands-on lab: three ways to send metrics",
      "question": "Lab: test DogStatsD quickly from the shell?",
      "options": [
        "curl 8125",
        "ping 8125",
        "ssh 8125",
        "echo -n \"shop.test:1|c\" | nc -u -w1 localhost 8125"
      ],
      "correct": 3,
      "explanation": "Netcat."
    },
    {
      "topic": "custom-metrics",
      "section": "Hands-on lab: three ways to send metrics",
      "question": "Lab: where do you check the metric arrived?",
      "options": [
        "Billing",
        "Metrics Explorer or Metrics Summary",
        "Synthetics",
        "Profiles"
      ],
      "correct": 1,
      "explanation": "Verify."
    },
    {
      "topic": "custom-metrics",
      "section": "Hands-on lab: three ways to send metrics",
      "question": "Lab: payment failures metric should be tagged with?",
      "options": [
        "user_id",
        "card number",
        "request_id",
        "Bounded values like reason:declined"
      ],
      "correct": 3,
      "explanation": "Safe tags."
    },
    {
      "topic": "custom-metrics",
      "section": "Hands-on lab: three ways to send metrics",
      "question": "Lab: log-based metric counts what?",
      "options": [
        "CPU",
        "Disk",
        "DNS",
        "ERROR logs from a service grouped by a facet"
      ],
      "correct": 3,
      "explanation": "From logs."
    },
    {
      "topic": "custom-metrics",
      "section": "Hands-on lab: three ways to send metrics",
      "question": "Lab: why does a metric take a minute to appear?",
      "options": [
        "It's broken",
        "Required wait of an hour",
        "Billing",
        "Ingestion and aggregation delay"
      ],
      "correct": 3,
      "explanation": "Delay."
    },
    {
      "topic": "custom-metrics",
      "section": "Concepts",
      "question": "Metric with type 'rate' shows what?",
      "options": [
        "Total since start",
        "Current value",
        "Unique count",
        "Per-second rate over the interval"
      ],
      "correct": 3,
      "explanation": "Rate."
    },
    {
      "topic": "custom-metrics",
      "section": "Concepts",
      "question": "Why not tag metrics with full URLs including IDs?",
      "options": [
        "URLs too short",
        "Each ID makes a new series",
        "Required",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Normalise."
    },
    {
      "topic": "custom-metrics",
      "section": "Why should you know this?",
      "question": "Who usually asks for custom business metrics?",
      "options": [
        "Nobody",
        "Product owners and leadership",
        "Only DBAs",
        "Only HR"
      ],
      "correct": 1,
      "explanation": "Stakeholders."
    }
  ]
};
