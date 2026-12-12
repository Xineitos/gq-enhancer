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
      "options": ["Local runs always behave the same as production", "Regulations require production profiling", "Real traffic and data show issues local runs miss", "There's no real reason to profile production"],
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
      "options": ["Which service called which other service", "What the user clicked before the error", "Which method in the service uses CPU or memory", "What DNS returned for each outbound call"],
      "correct": 2,
      "explanation": "Inside code."
    },
    {
      "topic": "continuous-profiler",
      "section": "The SRE debugging loop",
      "question": "Correct SRE debugging order?",
      "options": ["Fix first, then add an alert for next time", "Profile first, always, before anything else", "Alert, dashboard, trace, profile or logs, fix, verify", "In any order, as long as it's fixed"],
      "correct": 2,
      "explanation": "Loop."
    },
    {
      "topic": "continuous-profiler",
      "section": "The SRE debugging loop",
      "question": "After deploying a fix, what's the last step?",
      "options": ["Verify metrics recover; compare profiles", "Close the incident and move on to the next task", "Delete the monitors that fired during the incident", "Nothing — a successful deploy is enough proof"],
      "correct": 0,
      "explanation": "Verify."
    },
    {
      "topic": "continuous-profiler",
      "section": "The SRE debugging loop",
      "question": "Where do you jump from a slow trace to profiles?",
      "options": ["The billing page for the service", "The span's Code Hotspots / Profiles tab", "The Host Map for the host", "The notebook list for the service"],
      "correct": 1,
      "explanation": "Linked."
    },
    {
      "topic": "continuous-profiler",
      "section": "The SRE debugging loop",
      "question": "Why compare profiles before and after a deploy?",
      "options": ["It's decoration for the release notes", "To prove what changed in CPU or allocation", "Datadog requires a comparison per deploy", "There's no real reason to compare them"],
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
      "options": ["Only time spent running on the CPU", "Only time spent in garbage collection", "Only time spent allocating memory", "All time, including I/O and lock waits"],
      "correct": 3,
      "explanation": "Wall clock."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "Which profile counts thrown exceptions?",
      "options": ["CPU profile", "Lock profile", "Heap profile", "Exception profile"],
      "correct": 3,
      "explanation": "Exceptions."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "Which profile shows I/O reads and writes?",
      "options": ["CPU time profile", "File and socket I/O profiles", "Lock contention profile", "Allocation profile"],
      "correct": 1,
      "explanation": "I/O."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "Flame graph in a CPU profile: widest frame means?",
      "options": ["The most recent call in the stack", "Most CPU time spent there (including children)", "Frames are sorted alphabetically by name", "The least time spent anywhere in the code"],
      "correct": 1,
      "explanation": "Width."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "How do you enable the Java profiler?",
      "options": ["Install a separate profiler Agent type", "It isn't possible for Java services", "Only on Windows hosts, via the MSI", "-Ddd.profiling.enabled=true with the tracer"],
      "correct": 3,
      "explanation": "Flag."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "Which JDK feature powers parts of Java profiling?",
      "options": ["JMX beans exposed by the JVM", "Java Flight Recorder (plus Datadog's)", "Javadoc comments in the code", "JShell sessions run on the host"],
      "correct": 1,
      "explanation": "JFR."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "GC time high in profiles. Likely cause?",
      "options": ["Network latency to other services", "Low traffic reaching the service", "Heavy allocations or a growing heap", "Nothing — GC time is always high"],
      "correct": 2,
      "explanation": "GC."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "Self time vs total time in a frame?",
      "options": ["They're the same measurement", "Total excludes callees; self includes them", "Self: the method alone; total: with callees", "Self includes callees; total doesn't"],
      "correct": 2,
      "explanation": "Times."
    },
    {
      "topic": "continuous-profiler",
      "section": "Hands-on lab: break it, then find it",
      "question": "Lab: you add a CPU-heavy loop. Where does it show?",
      "options": ["CPU profile flame graph as a wide frame", "The billing page as a cost spike", "Synthetics as a failed test", "Nothing — loops aren't profiled"],
      "correct": 0,
      "explanation": "CPU break."
    },
    {
      "topic": "continuous-profiler",
      "section": "Hands-on lab: break it, then find it",
      "question": "Lab: you add a list that grows forever. Which profile reveals it?",
      "options": ["The lock profile, as blocked threads", "The exception profile, and only that", "None — growth isn't profiled", "Live heap / allocation profiles"],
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
      "options": ["Allocation (and CPU) profile", "The lock profile, as contention", "The exception profile, as errors", "None — strings aren't profiled"],
      "correct": 0,
      "explanation": "Churn."
    },
    {
      "topic": "continuous-profiler",
      "section": "Hands-on lab: break it, then find it",
      "question": "Lab: how do you confirm the fix?",
      "options": ["Assume it worked once deployed", "Compare profiles before and after the deploy", "Restart the service and watch it", "Delete the old profiles and start again"],
      "correct": 1,
      "explanation": "Compare."
    },
    {
      "topic": "continuous-profiler",
      "section": "Hands-on lab: break it, then find it",
      "question": "Lab: how do you filter profiles to one version?",
      "options": ["It isn't possible to filter profiles", "By the colour of the flame graph", "By host only, not by version", "Filter by version tag"],
      "correct": 3,
      "explanation": "UST."
    },
    {
      "topic": "continuous-profiler",
      "section": "Hands-on lab: break it, then find it",
      "question": "Lab: Code Hotspots on a span shows what?",
      "options": ["Billing for the request's span", "Which methods ran during that request", "Monitors that fired for the request", "Logs only, with no code detail"],
      "correct": 1,
      "explanation": "Per-request."
    },
    {
      "topic": "continuous-profiler",
      "section": "Why should you know this?",
      "question": "Profiling helps cut cloud cost how?",
      "options": ["It raises cost by adding profiling overhead", "There's no link between profiling and cost", "Removing waste lets you use fewer resources", "It only helps by reducing log volume"],
      "correct": 2,
      "explanation": "Efficiency."
    },
    {
      "topic": "continuous-profiler",
      "section": "The SRE debugging loop",
      "question": "Watchdog flags a latency anomaly. Next step in the loop?",
      "options": ["Ignore it until a monitor fires", "Delete the Watchdog story", "Open the service page and slow traces", "Restart every service at once"],
      "correct": 2,
      "explanation": "Investigate."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "Thread states over time are visible in which view?",
      "options": ["The billing usage page", "Synthetics test results", "Timeline view of the profile", "The Host Map by thread"],
      "correct": 2,
      "explanation": "Timeline."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "Which metric pairs well with an allocation profile?",
      "options": ["DNS resolution time", "CLS from RUM sessions", "GC pause time / jvm.gc metrics", "Monthly billing totals"],
      "correct": 2,
      "explanation": "GC metrics."
    },
    {
      "topic": "continuous-profiler",
      "section": "Hands-on lab: break it, then find it",
      "question": "Lab: Comparison view highlights what?",
      "options": ["Methods whose CPU or allocation changed most", "New hosts added since the last deploy", "Billing changes between versions", "Nothing beyond the version labels"],
      "correct": 0,
      "explanation": "Diff."
    },
    {
      "topic": "continuous-profiler",
      "section": "Why should you know this?",
      "question": "Who benefits from profiling data?",
      "options": ["Only the finance team, for budgets", "Developers and SREs fixing performance", "Only the design team, for UX", "Nobody in practice, day to day"],
      "correct": 1,
      "explanation": "Users."
    },
    {
      "topic": "continuous-profiler",
      "section": "The SRE debugging loop",
      "question": "Trace shows a slow span with no child calls. Next?",
      "options": ["Assume it's the network and move on", "Ignore it as a one-off", "Add more hosts to spread the load", "Check the profile for that span's code"],
      "correct": 3,
      "explanation": "In-process time."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "Regex compiled on every request appears where?",
      "options": ["CPU and allocation profiles", "The lock profile only", "Nowhere in any profile", "The billing page"],
      "correct": 0,
      "explanation": "Hot spot."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "Profiles are aggregated over what period by default?",
      "options": ["Once a day, in a single snapshot", "Short intervals (about 60 s), continuously", "Once a year, for capacity reviews", "Only on demand, when you click record"],
      "correct": 1,
      "explanation": "Continuous."
    },
    {
      "topic": "continuous-profiler",
      "section": "Hands-on lab: break it, then find it",
      "question": "Lab: why inject one problem at a time?",
      "options": ["It makes each lab step faster", "So each profile change maps to one cause", "Datadog requires one change at a time", "There's no real reason to do it"],
      "correct": 1,
      "explanation": "Isolation."
    },
    {
      "topic": "continuous-profiler",
      "section": "Why should you know this?",
      "question": "Profiler vs APM traces?",
      "options": ["They're the same thing with two names", "Profiles show the service map; traces show code", "Traces show memory; profiles show requests", "Traces: request flow; profiles: code cost"],
      "correct": 3,
      "explanation": "Complementary."
    },
    {
      "topic": "continuous-profiler",
      "section": "Profile types for Java",
      "question": "High lock wait but low CPU suggests?",
      "options": ["The service is CPU-bound", "The service is idle and healthy", "The disk is full on the host", "Threads blocked on contention"],
      "correct": 3,
      "explanation": "Contention."
    },
    {
      "topic": "continuous-profiler",
      "section": "The SRE debugging loop",
      "question": "Where should you write down the investigation?",
      "options": ["Nowhere — it's in your head", "Only in Slack threads", "A notebook or incident timeline", "Only in your memory of it"],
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
      "options": ["Synthetics browser tests on a schedule", "Live Debugging (dynamic instrumentation)", "The billing usage page for the service", "Notebooks with saved graphs from before"],
      "correct": 1,
      "explanation": "No redeploy."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Why should you know this?",
      "question": "Main benefit of dynamic instrumentation?",
      "options": ["Add logs or snapshots to running code, no restart", "It replaces the need for automated tests", "It speeds up the CPU of the running service", "It deletes noisy logs from the running service"],
      "correct": 0,
      "explanation": "Live."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Why should you know this?",
      "question": "Why is it safer than adding print statements and redeploying?",
      "options": ["It isn't any safer than printing values", "Print statements are faster to add and remove", "There's no real reason it's safer", "No code change or deploy, and probes expire"],
      "correct": 3,
      "explanation": "Low risk."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "What is a log probe?",
      "options": ["A health check on an endpoint", "A dynamic log line added at a code line", "A synthetic test of a method", "A dashboard widget for a method"],
      "correct": 1,
      "explanation": "Log probe."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "What does a snapshot capture?",
      "options": ["Only CPU usage at that exact line", "Only network calls made at that line", "Billing information for that line", "Locals, arguments and the stack at that line"],
      "correct": 3,
      "explanation": "Snapshot."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "What is a metric probe?",
      "options": ["A log index created for the probe's output", "A trace filter applied to the span", "Emits a metric (counter or value) from code", "A host tag added to the service"],
      "correct": 2,
      "explanation": "Metric probe."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "What is a span probe?",
      "options": ["Deletes the spans around a method", "Samples the logs written by a method", "Adds a span around a method to time it", "Creates new hosts for a method"],
      "correct": 2,
      "explanation": "Span probe."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "What enables dynamic instrumentation in Java?",
      "options": ["-Ddd.dynamic.instrumentation.enabled=true", "A new Agent binary, with nothing else", "Recompiling the app with debug flags", "It isn't possible in Java"],
      "correct": 0,
      "explanation": "Flag."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Why does Datadog link source code to probes?",
      "options": ["To pick the exact file and line to probe", "It splits the bill by source file", "It colours code by its owner's team", "There's no real reason to link it"],
      "correct": 0,
      "explanation": "Source integration."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Source code integration uses which tags?",
      "options": ["host and region tags on the service", "user_id and session_id on each request", "git.repository_url and git.commit.sha", "None — no tags are used for source code"],
      "correct": 2,
      "explanation": "Git metadata."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "How are sensitive values in snapshots handled?",
      "options": ["Sent in plain text, every single time", "Never captured at all in any snapshot", "Emailed to the security team for review", "Common sensitive names redacted by default"],
      "correct": 3,
      "explanation": "Redaction."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Why do probes expire?",
      "options": ["To limit overhead and data volume", "Java requires them to expire", "It's a billing trick", "There's no real reason"],
      "correct": 0,
      "explanation": "Time limit."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Snapshot rate is limited to?",
      "options": ["A few per second, per probe", "Unlimited, for every call", "One per year per probe", "A thousand per millisecond"],
      "correct": 0,
      "explanation": "Rate limit."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Conditional probes do what?",
      "options": ["They fire on every single call", "They never fire at all in production", "They fire only when a condition is true", "They delete code that matches the condition"],
      "correct": 2,
      "explanation": "Conditions."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Who should be allowed to create probes?",
      "options": ["Users with the right role and rights", "Everyone, anonymously, with no login", "Nobody — probes are always disabled", "Customers using the production app"],
      "correct": 0,
      "explanation": "RBAC."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Probe template message with {orderId} does what?",
      "options": ["Inserts the variable's value into the line", "Prints the text {orderId} literally", "Raises a template error at run time", "Deletes the variable from the method"],
      "correct": 0,
      "explanation": "Templates."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Where do probe log lines appear?",
      "options": ["Only in Slack messages to the team", "Nowhere — the lines are discarded", "On the billing page for the service", "Log Explorer, tagged with the service"],
      "correct": 3,
      "explanation": "Logs."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Does dynamic instrumentation change your source code?",
      "options": ["Yes, it commits a change to the repo", "Yes, it rewrites the source files on disk", "No — it instruments bytecode at run time", "Only on Windows hosts running the app"],
      "correct": 2,
      "explanation": "Runtime."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Exception Replay captures what?",
      "options": ["Variable values when an exception is thrown", "A screen recording of the user's session", "Billing details for each exception thrown", "DNS lookups made just before the error"],
      "correct": 0,
      "explanation": "Exception context."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Overhead concern for snapshots?",
      "options": ["None, ever, at any object depth", "The app runs faster when snapshots are on", "No data is ever captured from objects", "Deep objects cost CPU, so limits apply"],
      "correct": 3,
      "explanation": "Overhead."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Which environments should you start probes in?",
      "options": ["Only in production, right away", "Staging first, then production with care", "Never in staging, only production", "In a random environment each time"],
      "correct": 1,
      "explanation": "Safety."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Remote Configuration is needed for what?",
      "options": ["Sending probe definitions to the tracer", "Billing for each probe that's created", "Dashboards that show probe activity", "Nothing at all for dynamic instrumentation"],
      "correct": 0,
      "explanation": "Delivery."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "A probe doesn't fire. First check?",
      "options": ["Restart the AWS account's services", "Delete the Datadog account", "Does that code path run in this version?", "Add monitors for the probe"],
      "correct": 2,
      "explanation": "Debug."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Hands-on lab: probe a running service",
      "question": "Lab: which service do you probe?",
      "options": ["A static HTML page served by nginx", "The running Java order-service", "The Postgres database behind it", "Nothing — it's only a demo"],
      "correct": 1,
      "explanation": "Lab target."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Hands-on lab: probe a running service",
      "question": "Lab: first probe type you add?",
      "options": ["A delete probe on a method", "A log probe on the order handler", "A billing probe on checkout", "None — probes come later"],
      "correct": 1,
      "explanation": "Start simple."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Hands-on lab: probe a running service",
      "question": "Lab: why add a snapshot on the error path?",
      "options": ["To see variable values when the bug occurs", "It's decoration that makes the lab look done", "Datadog requires a snapshot on error paths", "There's no real reason to add one there"],
      "correct": 0,
      "explanation": "Context."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Hands-on lab: probe a running service",
      "question": "Lab: condition to capture only big orders?",
      "options": ["Always — no condition at all", "Never — conditions are off", "A random sample of orders", "@total > 1000 (probe condition)"],
      "correct": 3,
      "explanation": "Condition."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Hands-on lab: probe a running service",
      "question": "Lab: metric probe counting discount usage shows where?",
      "options": ["The billing usage page", "Profiles only, as a frame", "Nowhere — they're logs", "Metrics Explorer / dashboards"],
      "correct": 3,
      "explanation": "Metric."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Hands-on lab: probe a running service",
      "question": "Lab: how do you clean up?",
      "options": ["Delete or let probes expire", "Leave them running forever", "Redeploy the service", "Nothing — they're free"],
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
      "options": ["They're the same thing", "Span probes add spans at run time, no code change", "A probe needs a deploy; an annotation doesn't", "An annotation is dynamic; a probe is compiled"],
      "correct": 1,
      "explanation": "No code."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Can probes be added to third-party library code?",
      "options": ["Never — only your own application code", "Only on Fridays, during change windows", "Only for JavaScript, not for Java", "Yes, at method level, where supported"],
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
      "options": ["The Datadog APM tracer for that language", "No tracer is needed for probes", "Only Synthetics is needed for probes", "Only RUM is needed for probes"],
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
      "options": ["None — it's completely safe to use", "Capturing sensitive data or too much volume", "It makes the instrumented code run faster", "It deletes code from the production build"],
      "correct": 1,
      "explanation": "Care."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Concepts",
      "question": "Probe on a line with a loop of 1M iterations. Concern?",
      "options": ["None — loops are skipped by probes", "The loop runs faster with a probe", "The loop's code is deleted by the probe", "Rate limits cap it; keep probes targeted"],
      "correct": 3,
      "explanation": "Placement."
    },
    {
      "topic": "live-debugging-and-dynamic-instrumentation",
      "section": "Hands-on lab: probe a running service",
      "question": "Lab: how do you link a snapshot to its trace?",
      "options": ["It isn't possible to link them", "Snapshots carry trace and span IDs", "Through an email from Datadog", "By copying IDs by hand"],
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
      "options": ["Global percentiles across hosts", "avg, count, max, median, p95 per host", "Only sums, nothing else", "Nothing — it's stored raw"],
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
      "options": ["It comes from the AWS integration", "Sent by your code, not a standard integration", "It measures the Agent's own CPU usage", "It's always free to send to Datadog"],
      "correct": 1,
      "explanation": "Custom."
    },
    {
      "topic": "custom-metrics",
      "section": "Concepts",
      "question": "How is custom metric billing counted?",
      "options": ["Each unique metric name and tag combination", "Per dashboard that uses the metric", "Per user who views the metric", "Per log line that mentions the metric"],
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
      "options": ["Orders Placed!!", "metric1", "shop.orders.placed", "ORDERS-PLACED"],
      "correct": 2,
      "explanation": "Naming."
    },
    {
      "topic": "custom-metrics",
      "section": "Concepts",
      "question": "Why keep tag values bounded?",
      "options": ["It only makes graphs faster", "YAML requires bounded values", "Unbounded values explode cardinality and cost", "There's no real reason to bound them"],
      "correct": 2,
      "explanation": "Cost."
    },
    {
      "topic": "custom-metrics",
      "section": "Concepts",
      "question": "Metrics without Limits lets you do what?",
      "options": ["Remove all limits on billing", "Choose which tags stay queryable", "Get unlimited free custom metrics", "Delete hosts with too many tags"],
      "correct": 1,
      "explanation": "Tag config."
    },
    {
      "topic": "custom-metrics",
      "section": "Concepts",
      "question": "Log-based metrics are useful when?",
      "options": ["Never — log metrics aren't useful", "You need a count from logs you don't index", "Only for traces, not for logs", "Only for billing reports"],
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
      "options": ["Orders placed per minute", "CPU idle percentage", "Disk inode usage", "The Agent's version"],
      "correct": 0,
      "explanation": "Business."
    },
    {
      "topic": "custom-metrics",
      "section": "Why should you know this?",
      "question": "Why send business metrics to Datadog?",
      "options": ["To pay more for monitoring each month", "Datadog requires them for every account", "There's no real reason to send them", "To tie tech issues to business impact"],
      "correct": 3,
      "explanation": "Impact."
    },
    {
      "topic": "custom-metrics",
      "section": "Why should you know this?",
      "question": "Silent failure that business metrics catch?",
      "options": ["Orders fall to zero while servers look fine", "A CPU spike on one host in the cluster", "A disk filling up slowly on a database", "Nothing that system metrics would miss"],
      "correct": 0,
      "explanation": "Silent."
    },
    {
      "topic": "custom-metrics",
      "section": "DogStatsD from Java",
      "question": "Java client library for DogStatsD?",
      "options": ["log4j-core", "java-dogstatsd-client", "jdbc-postgres", "jackson-databind"],
      "correct": 1,
      "explanation": "Client."
    },
    {
      "topic": "custom-metrics",
      "section": "DogStatsD from Java",
      "question": "Create a client in Java?",
      "options": ["new NonBlockingStatsDClientBuilder()...build()", "new Datadog(\"localhost\", 8125).statsd()", "StatsD.open(\"shop\", \"localhost:8125\")", "DogStatsD.Client.get(\"shop\", 8125)"],
      "correct": 0,
      "explanation": "Builder.",
      "code": "StatsDClient statsd = new NonBlockingStatsDClientBuilder()\n        .prefix(\"shop\")\n        .hostname(\"localhost\")\n        .port(8125)\n        .build();"
    },
    {
      "topic": "custom-metrics",
      "section": "DogStatsD from Java",
      "question": "Increment orders placed with a tag?",
      "options": ["statsd.add(\"orders.placed\", \"payment:card\")", "statsd.incrementCounter(\"orders.placed\", \"payment:card\")", "statsd.log(\"orders.placed\", \"payment:card\")", "statsd.put(\"orders.placed\", 1, \"payment:card\")"],
      "correct": 1,
      "explanation": "Counter."
    },
    {
      "topic": "custom-metrics",
      "section": "DogStatsD from Java",
      "question": "Record a current queue size?",
      "options": ["statsd.count(\"queue.size\", size)", "statsd.recordGaugeValue(\"queue.size\", n)", "statsd.time(\"queue.size\", size)", "statsd.set(\"queue.size\", size)"],
      "correct": 1,
      "explanation": "Gauge."
    },
    {
      "topic": "custom-metrics",
      "section": "DogStatsD from Java",
      "question": "Record checkout duration for percentiles?",
      "options": ["statsd.recordDistributionValue(\"checkout.duration\", ms)", "statsd.gauge(\"checkout.duration\", ms, \"type:p95\")", "statsd.count(\"checkout.duration\", ms, \"type:avg\")", "statsd.event(\"checkout.duration\", \"took \" + ms + \" ms\")"],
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
      "options": ["Fire-and-forget, never blocks the app", "It guarantees every packet's delivery", "It encrypts metrics in transit", "Java requires UDP for metrics"],
      "correct": 0,
      "explanation": "Non-blocking."
    },
    {
      "topic": "custom-metrics",
      "section": "DogStatsD from Java",
      "question": "In Kubernetes, how does the app reach DogStatsD?",
      "options": ["Over the public internet to Datadog", "The host IP, or a Unix socket to the node Agent", "localhost, always, in every single pod", "It isn't possible from inside pods"],
      "correct": 1,
      "explanation": "Networking."
    },
    {
      "topic": "custom-metrics",
      "section": "DogStatsD from Java",
      "question": "Setting for the Agent to accept DogStatsD from other containers?",
      "options": ["dogstatsd_non_local_traffic: true", "dogstatsd_enabled: false", "statsd_local_only: true", "None — it's automatic in all setups"],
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
      "options": ["Always, for every case", "Batch jobs, or places with no Agent", "Never — DogStatsD is better", "Only for Java apps"],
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
      "options": ["Never — only current points", "Only future timestamps", "Only years in the past", "Yes, within the allowed window"],
      "correct": 3,
      "explanation": "Backfill."
    },
    {
      "topic": "custom-metrics",
      "section": "Hands-on lab: three ways to send metrics",
      "question": "Three ways in the lab?",
      "options": ["Email, SMS and fax notification gateways", "Only the Agent's own CPU metrics", "DogStatsD, the HTTP API and a log-based metric", "None — custom metrics are built in"],
      "correct": 2,
      "explanation": "Three methods."
    },
    {
      "topic": "custom-metrics",
      "section": "Hands-on lab: three ways to send metrics",
      "question": "Lab: test DogStatsD quickly from the shell?",
      "options": ["curl -X POST localhost:8125 -d \"shop.test:1|c\"", "ping -c1 localhost:8125 shop.test:1|c", "ssh -p 8125 localhost \"shop.test:1|c\"", "echo -n \"shop.test:1|c\" | nc -u -w1 localhost 8125"],
      "correct": 3,
      "explanation": "Netcat."
    },
    {
      "topic": "custom-metrics",
      "section": "Hands-on lab: three ways to send metrics",
      "question": "Lab: where do you check the metric arrived?",
      "options": ["The billing usage page for the account", "Metrics Explorer / Metrics Summary", "Synthetics test results for the service", "Profiles for the payment service"],
      "correct": 1,
      "explanation": "Verify."
    },
    {
      "topic": "custom-metrics",
      "section": "Hands-on lab: three ways to send metrics",
      "question": "Lab: payment failures metric should be tagged with?",
      "options": ["user_id of each customer that paid", "The card number used for the payment", "request_id of each payment call", "Bounded values, e.g. reason:declined"],
      "correct": 3,
      "explanation": "Safe tags."
    },
    {
      "topic": "custom-metrics",
      "section": "Hands-on lab: three ways to send metrics",
      "question": "Lab: log-based metric counts what?",
      "options": ["CPU usage per host in the cluster", "Disk usage per host in the cluster", "DNS lookups per minute per service", "ERROR logs from a service, by facet"],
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
      "options": ["The total since the process started", "The current value at each point", "A count of unique values", "Per-second rate over the interval"],
      "correct": 3,
      "explanation": "Rate."
    },
    {
      "topic": "custom-metrics",
      "section": "Concepts",
      "question": "Why not tag metrics with full URLs including IDs?",
      "options": ["URLs are too short to be tags", "Each ID makes a new series", "Datadog requires full URLs", "There's no real reason"],
      "correct": 1,
      "explanation": "Normalise."
    },
    {
      "topic": "custom-metrics",
      "section": "Why should you know this?",
      "question": "Who usually asks for custom business metrics?",
      "options": ["Nobody — engineers add them", "Product owners and leadership", "Only the DBA team", "Only HR and recruiting"],
      "correct": 1,
      "explanation": "Stakeholders."
    }
  ]
};
