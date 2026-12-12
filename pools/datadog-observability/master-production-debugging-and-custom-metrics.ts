import type { MasterPool, MasterSeedQuestion } from "../types";

// 2026-12-12: all 120 original questions retired (kept so ids keep their positions) and replaced by
// harder, lesson-only questions — two thirds code snippets, verified by running them.
const retireFirst = (n: number) => (q: MasterSeedQuestion, i: number): MasterSeedQuestion =>
  i < n ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "datadog-observability",
  "domain": "production-debugging-and-custom-metrics",
  "idPrefix": "dd.m.debug",
  "questions": ([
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
    },

    // 2026-12-12: replacement set.
    {"topic":"continuous-profiler","section":"Profile types for Java","question":"This method runs on every request and service CPU is high. Which profile and bug class fit it best?","options":["CPU profile: regex work in a hot path","Live heap profile: an unbounded cache","Lock profile: a synchronized hot method","Wall time profile: blocking I/O"],"correct":0,"explanation":"Compiling and running a regex for every email on every request is CPU work, and the lesson lists regex in a hot path as a typical CPU-profile bug.","code":"public int countValid(List<String> emails) {\n    int valid = 0;\n    for (String email : emails) {\n        Pattern p = Pattern.compile(\"^[\\\\w.]+@[\\\\w.]+\\\\.[a-z]{2,}$\");\n        if (p.matcher(email).matches()) {\n            valid++;\n        }\n    }\n    return valid;\n}"},
    {"topic":"continuous-profiler","section":"Profile types for Java","question":"In the lesson's list of profile types, this code is the textbook bug for which profile?","options":["Live heap: objects that stay in memory","Lock: threads waiting on a monitor","Allocations: string concatenation in a loop","Wall time: waiting on a downstream call"],"correct":2,"explanation":"Each pass builds a brand-new String, so the method creates huge numbers of short-lived objects; string concatenation in loops is the lesson's allocation-profile example. The strings do not stay in memory, so it is not a live heap problem.","code":"public String buildReport(List<Order> orders) {\n    String report = \"\";\n    for (Order order : orders) {\n        report = report + order.getId() + \",\"\n                + order.getTotal() + \"\\n\";\n    }\n    return report;\n}"},
    {"topic":"continuous-profiler","section":"Profile types for Java","question":"This service crashes with OutOfMemoryError every few hours. What will the live heap profile most likely show?","options":["Quote objects freed after each call, so the heap is flat","Quote objects piling up in CACHE, one per request ID","Lookup threads blocked waiting on the CACHE monitor","pricing.lookup burning CPU inside an inefficient loop"],"correct":1,"explanation":"The cache is keyed by a request ID that never repeats and nothing is ever removed, so it grows forever: an unbounded cache, which the lesson lists under the live heap profile.","code":"public class PriceService {\n\n    private static final Map<String, Quote> CACHE = new HashMap<>();\n    private final PricingClient pricing;\n\n    public Quote quote(String requestId, String sku) {\n        Quote q = CACHE.get(requestId);\n        if (q == null) {\n            q = pricing.lookup(sku);\n            CACHE.put(requestId, q);\n        }\n        return q;\n    }\n}"},
    {"topic":"continuous-profiler","section":"Profile types for Java","question":"Under 30 concurrent requests, p99 for /audit climbs while CPU stays low. Which profile should you open first?","options":["CPU profile, to see writeAudit burning cycles","Allocation profile, to see the event strings","Live heap profile, to see auditLog growing","Lock profile, to see threads waiting on writeAudit"],"correct":3,"explanation":"Only one thread at a time can enter the synchronized method, so the others queue for the lock. High latency with low CPU points to the lock (or wall time) profile, and a synchronized hot method is the lesson's lock-profile example.","code":"@RestController\npublic class AuditController {\n\n    @PostMapping(\"/audit\")\n    public String audit(@RequestBody String event) {\n        writeAudit(event);\n        return \"ok\";\n    }\n\n    private synchronized void writeAudit(String event) {\n        auditLog.append(event);\n        sleepQuietly(200);\n    }\n}"},
    {"topic":"continuous-profiler","section":"Profile types for Java","question":"/checkout p99 is 2 s but CPU is 15%. Which profile puts this code in front of you?","options":["CPU flame graph","Allocation profile","Wall time / I/O profile","Live heap profile"],"correct":2,"explanation":"The thread spends most of its time waiting for fraud-service, not computing, so it barely shows in the CPU profile. Slow downstream calls are the lesson's wall time / I/O example.","code":"@GetMapping(\"/checkout/{id}\")\npublic Receipt checkout(@PathVariable String id) {\n    Cart cart = carts.find(id);\n    // fraud-service answers in 1.8 s on average today\n    FraudScore score = restTemplate.getForObject(\n            fraudUrl + \"/score/\" + id, FraudScore.class);\n    if (score.isHigh()) {\n        throw new FraudException(id);\n    }\n    return payments.charge(cart);\n}"},
    {"topic":"continuous-profiler","section":"The SRE debugging loop","question":"Compared with the lesson's five-step loop, what did this incident response leave out?","options":["Correlate, and the before-vs-after verify check","Scope and Correlate, since tags came later","Only Detect, because no dashboard was opened","Nothing; profiling covers every loop step"],"correct":0,"explanation":"14:02 is Detect, 14:05 is Scope and 14:09-14:12 is root cause. Nobody lined up metrics, traces, logs and deploy markers (Correlate), and the fix was shipped without comparing before vs after (verify).","code":"14:02  Alert: checkout-service CPU 95%\n14:05  Filter by tags: version 2.4.0 only, 3 of 12 hosts, since 13:58\n14:09  Open APM > Profiles, CPU flame graph\n14:12  Widest frame: PriceRules.apply() at 58% of CPU\n14:20  Ship the fix as version 2.4.1\n14:25  Close the incident\n14:40  Post-incident note: \"root cause PriceRules.apply, fixed in 2.4.1\"\nNo other actions were logged"},
    {"topic":"continuous-profiler","section":"Hands-on lab: break it, then find it","question":"Which conclusion does this Comparison view support best?","options":["JsonMapper.read now uses more absolute CPU than in 1.0.0","The fix failed, because Other grew from 21% to 76%","Total CPU fell only because traffic dropped after release","isPrime collapsed, so the fix shipped in 1.1.0 worked"],"correct":3,"explanation":"isPrime fell from 61% to 4% while traffic stayed the same. JsonMapper.read went from 12% of 3.8 cores (about 0.46) to 13% of 1.6 cores (about 0.21), so it actually uses less CPU, and Other grows as a share only because the total shrank.","code":"Comparison view - service: checkout-service, CPU time by method\n                          version:1.0.0   version:1.1.0\nPrimeService.isPrime           61%             4%\nJsonMapper.read                12%            13%\nOrderRepo.save                  6%             7%\nOther                          21%            76%\nTotal CPU (cores)              3.8             1.6\nSame traffic in both windows"},
    {"topic":"continuous-profiler","section":"Hands-on lab: break it, then find it","question":"Which of these start commands will produce profiles under APM > Profiles?","options":["A only","A and B","B and C","All three"],"correct":1,"explanation":"The lesson gives two equal ways to turn profiling on: -Ddd.profiling.enabled=true or DD_PROFILING_ENABLED=true. C only turns on Dynamic Instrumentation, which is a different feature.","code":"# A\njava -javaagent:dd-java-agent.jar -Ddd.profiling.enabled=true \\\n     -Ddd.service=checkout -Ddd.version=1.0.0 -jar app.jar\n# B\nDD_PROFILING_ENABLED=true java -javaagent:dd-java-agent.jar \\\n     -Ddd.service=checkout -Ddd.version=1.0.0 -jar app.jar\n# C\njava -javaagent:dd-java-agent.jar -Ddd.dynamic.instrumentation.enabled=true \\\n     -Ddd.service=checkout -Ddd.version=1.0.0 -jar app.jar"},
    {"topic":"continuous-profiler","section":"Hands-on lab: break it, then find it","question":"The service runs with -Xmx256m and /leak is called in a loop. What happens, and where do you see the cause?","options":["OOM after under 256 calls; live heap shows byte[] kept by HOLD","Nothing; the GC frees each array after the request returns","OOM after exactly 256 calls; the lock profile shows HOLD","CPU hits 100%; the CPU flame graph shows leak() at the top"],"correct":0,"explanation":"Each call keeps 1 MB alive in a static list, so the heap fills before 256 calls (the JVM needs some heap for itself too). The live heap profile and the jvm.heap_memory metric climb until the crash, and the profile names the class holding the memory.","code":"@RestController\npublic class LeakController {\n\n    private static final List<byte[]> HOLD = new ArrayList<>();\n\n    @GetMapping(\"/leak\")\n    public String leak() {\n        HOLD.add(new byte[1024 * 1024]);\n        return \"held \" + HOLD.size() + \" MB\";\n    }\n}"},
    {"topic":"continuous-profiler","section":"Hands-on lab: break it, then find it","question":"20 requests hit /lock on one instance at the same moment. Roughly when does the last one finish, and where is the waiting visible?","options":["After about 0.5 s; all 20 threads sleep in parallel","After about 10 s; the CPU flame graph shows the sleep as hot","After about 10 s; the lock profile shows the queued threads","After about 1 s; two threads can hold the lock at a time"],"correct":2,"explanation":"synchronized lets one thread in at a time, so the 20 sleeps of 500 ms run one after another: about 20 x 0.5 s = 10 s. Sleeping and waiting use no CPU, so the lock profile, not the CPU profile, shows them.","code":"@RestController\npublic class LockController {\n\n    @GetMapping(\"/lock\")\n    public String lock() throws InterruptedException {\n        return slowSection();\n    }\n\n    private synchronized String slowSection() throws InterruptedException {\n        Thread.sleep(500);\n        return \"done\";\n    }\n}"},
    {"topic":"continuous-profiler","section":"Hands-on lab: break it, then find it","question":"Users say product pages are slow, yet CPU looks fine. What does this Endpoint Profiling table point to?","options":["/cpu is burning the CPU that /product requests need to run","/product spends its time waiting, so check wall time and I/O","/search holds a lock that /product requests wait to acquire","/review is slow, and its latency spills into /product pages"],"correct":1,"explanation":"/product has a small CPU share but over half of the wall time: it waits rather than computes. High latency with low CPU sends you to the wall time / I/O (or lock) profile first; nothing in the table links the other endpoints to it.","code":"Endpoint Profiling - service: catalog, last 1 h\nEndpoint             CPU time   Wall time   Requests\nGET /search             41%        18%        120k\nGET /product/{id}        9%        52%        300k\nPOST /review             3%         6%          8k\nGET /cpu                47%        24%          2k\nAlert: p99 of GET /product/{id} = 3.1 s\nHost CPU: 35%"},
    {"topic":"continuous-profiler","section":"Hands-on lab: break it, then find it","question":"Which endpoint costs the most CPU per request?","options":["GET /dashboard","POST /login","GET /health","GET /export.csv"],"correct":3,"explanation":"Divide the share by the request count: /export.csv is 30% / 300 = 0.1% per request, far above /dashboard (0.0004%), /login (0.0005%) and /health (0.00005%). The biggest total is not the most expensive per request.","code":"Endpoint Profiling - service: reports, last 1 h (total CPU = 100%)\nEndpoint                 CPU time   Requests\nGET /dashboard              36%      90,000\nGET /export.csv             30%         300\nPOST /login                 22%      44,000\nGET /health                 12%     240,000\nNote: the CPU share is for all requests of that endpoint together\nQuestion asked by the team: which single call is the most expensive?"},
    {"topic":"continuous-profiler","section":"Profile types for Java","question":"Based on this CPU flame graph, where should the fix go?","options":["Speed up main, because it is the widest frame at 100%","Cache the results of OrderRepo.save between requests","Stop compiling the regex on every call in TaxCalculator.compute","Remove HealthController.ping, the shortest frame"],"correct":2,"explanation":"main is wide only because everything runs under it. The widest frame doing its own work is Pattern.compile under TaxCalculator.compute (38% of CPU): regex compiled in a hot path, the classic CPU-profile bug.","code":"CPU flame graph - checkout-service, 60 s (frame width = share of CPU samples)\nmain                                   100%\n +- OrderController.place               64%\n |   +- TaxCalculator.compute           45%\n |   |   +- Pattern.compile             38%\n |   +- OrderRepo.save                   9%\n +- InventoryController.check           30%\n +- HealthController.ping                1%"},
    {"topic":"continuous-profiler","section":"Profile types for Java","question":"Live heap stays flat for days, yet this method is the top suspect for memory churn. Which profile and bug fit?","options":["Allocations: a big temporary list copied on every call","Live heap: findAll leaks every order into memory","Lock: ArrayList makes threads wait on each other","Wall time: reduce blocks while adding BigDecimals"],"correct":0,"explanation":"Every call copies the whole order table into a new list and throws it away, so the objects are short-lived (flat live heap) but created in bulk. Big temporary lists are the lesson's allocation-profile example.","code":"public BigDecimal totalFor(String customerId) {\n    List<Order> all = new ArrayList<>(orderRepo.findAll());\n    List<Order> mine = new ArrayList<>();\n    for (Order order : all) {\n        if (order.getCustomerId().equals(customerId)) {\n            mine.add(order);\n        }\n    }\n    return mine.stream()\n            .map(Order::getTotal)\n            .reduce(BigDecimal.ZERO, BigDecimal::add);\n}"},
    {"topic":"continuous-profiler","section":"Profile types for Java","question":"With 40 currencies this call takes about 20 s while CPU is nearly idle. Which diagnosis fits?","options":["CPU: the for loop over currencies is an inefficient loop","Live heap: the futures list is an unbounded cache","Allocations: Rate objects are created inside a loop","Thread/wall time: 4 threads work through 40 slow calls"],"correct":3,"explanation":"Only 4 threads exist, so 40 calls of 2 s run in 10 waves: about 20 s of waiting with no CPU. An exhausted thread pool (lock/thread profile) plus slow downstream calls (wall time) explain it.","code":"private final ExecutorService pool = Executors.newFixedThreadPool(4);\n\npublic List<Rate> fetchRates(List<String> currencies) throws Exception {\n    List<Future<Rate>> futures = new ArrayList<>();\n    for (String c : currencies) {\n        // each call to rates-api takes about 2 s\n        futures.add(pool.submit(() -> ratesApi.get(c)));\n    }\n    List<Rate> out = new ArrayList<>();\n    for (Future<Rate> f : futures) {\n        out.add(f.get());\n    }\n    return out;\n}"},
    {"topic":"continuous-profiler","section":"The SRE debugging loop","question":"Which scoping statement is best supported by this data?","options":["Every host is hot, so the cause is shared infrastructure","Only 2.4.0 hosts are hot, starting right after its rollout","i-03 has faulty hardware, since it is one of the hot hosts","2.3.0 is the problem, because it runs on more of the hosts"],"correct":1,"explanation":"Scope asks which service, version, hosts and since when. Tags split the data: only the two 2.4.0 hosts are hot, and the alert follows the 13:40 deploy marker, so the new version is the suspect.","code":"avg:jvm.cpu_load.process by {version,host}, last 4 h\nversion:2.3.0  host:i-01   31%\nversion:2.3.0  host:i-02   29%\nversion:2.4.0  host:i-03   94%\nversion:2.4.0  host:i-04   96%\nversion:2.3.0  host:i-05   30%\nDeploy marker: 2.4.0 rolled out to i-03 and i-04 at 13:40\nAlert fired: 13:46"},
    {"topic":"continuous-profiler","section":"The SRE debugging loop","question":"p99 doubled on cart-service ten minutes ago. Which sequence follows the lesson's debugging loop?","options":["Check which version and hosts, line up signals, profile, fix, compare","Open the profiler, ship a fix, then check which hosts were affected","Roll back, close the incident, then look at the dashboards next week","Line up signals, fix the slowest query, then check versions and hosts"],"correct":0,"explanation":"The loop is Detect, Scope (version, hosts, since when), Correlate (metrics, traces, logs, deploy markers), root cause (profiler and traces), then fix and verify by comparing before vs after."},
    {"topic":"continuous-profiler","section":"Why should you know this?","question":"A teammate wants to wrap ten suspect methods in timing logs and redeploy. Which lesson argument favours the profiler?","options":["It is the only tool that can see production traffic","It needs no Java agent or flag on the service at all","It is always on and covers every method, so no guessing","It replaces alerts, so the loop's Detect step goes away"],"correct":2,"explanation":"The lesson says a profiler beats timing logs because it is always on and shows every method without guessing which ones to measure. It still needs to be switched on, and it does not replace alerting."},
    {"topic":"continuous-profiler","section":"Hands-on lab: break it, then find it","question":"On Thursday the Comparison view cannot show Monday's run against Wednesday's. Why?","options":["Profiling was off on Wednesday, so there is no after data","Neither start sets dd.version, so releases can't be told apart","The env tag must differ between the two runs to compare them","The Comparison view only works for runs on the same day"],"correct":1,"explanation":"The lab ships the fix as dd.version=1.1.0 and compares 1.0.0 with 1.1.0; the lesson says the version tag is what makes this possible. Both runs here have the same service and env and no version.","code":"# Monday (before the fix)\njava -javaagent:dd-java-agent.jar -Ddd.profiling.enabled=true \\\n     -Ddd.service=primes \\\n     -Ddd.env=lab -jar primes.jar\n# Wednesday (after the fix)\njava -javaagent:dd-java-agent.jar -Ddd.profiling.enabled=true \\\n     -Ddd.service=primes \\\n     -Ddd.env=lab -jar primes-fixed.jar"},
    {"topic":"continuous-profiler","section":"Hands-on lab: break it, then find it","question":"Which change most shrinks this method's frame in the CPU flame graph without changing its result?","options":["Make countPrimes synchronized","Keep every prime in a static List","Change count from long to int","Loop d only while d * d <= n"],"correct":3,"explanation":"The inner loop is the inefficient loop: for a prime n it tries every d up to n. Stopping at the square root gives the same count with far less CPU. synchronized only adds lock waits, and a static list adds a leak.","code":"public long countPrimes() {\n    long count = 0;\n    for (int n = 2; n <= 5_000_000; n++) {\n        boolean prime = true;\n        for (int d = 2; d < n; d++) {\n            if (n % d == 0) {\n                prime = false;\n                break;\n            }\n        }\n        count += prime ? 1 : 0;\n    }\n    return count;\n}"},
    {"topic":"continuous-profiler","section":"Profile types for Java","question":"Which statement about the profile types is false?","options":["The live heap profile shows objects that stay in memory, like leaks","The wall time profile shows time spent waiting rather than computing","The allocation profile is the first stop for high latency with low CPU","The lock profile shows threads waiting on a synchronized method"],"correct":2,"explanation":"For high latency with low CPU the lesson says to check wall time or the lock profile first, because the threads are waiting. The other three statements match the lesson."},
    {"topic":"continuous-profiler","section":"Profile types for Java","question":"clickstream-service is at 90% CPU. Which root-cause statement fits all of these views?","options":["JSON parsing in ClickParser.parse is the CPU hot spot; no leak","A memory leak, because byte[] tops the allocation profile","Slow database calls in ClickRepo.save cause the CPU spike","Regex in a hot path is the main CPU cost in this service"],"correct":0,"explanation":"readTree (JSON parsing, called by ClickParser.parse) takes most of the CPU. A flat live heap rules out a leak, short-lived byte[] is allocation churn, and database waiting shows in wall time, not CPU.","code":"Top CPU methods - clickstream-service, version:3.2.0\n  ObjectMapper.readTree                44%\n  ClickParser.parse (calls readTree)   41%  (self 2%)\n  Pattern.matcher                       6%\n  ClickRepo.save                        4%\nAllocation profile, top type: byte[] (short-lived)\nLive heap: flat at 310 MB for 3 days\nWall time: mostly in ClickRepo.save (database round trips)"},
    {"topic":"continuous-profiler","section":"Why should you know this?","question":"A service hits OutOfMemoryError every three hours. A teammate wants to double -Xmx and move on. What does the lesson suggest instead?","options":["Turn the profiler off, since it is what fills up the heap","Look at the CPU flame graph for the widest method frame","Add timing logs around each method and redeploy the service","Open the live heap profile and find which class holds the memory"],"correct":3,"explanation":"The lesson's second use case is exactly this: the live heap profile shows which class holds the memory. A bigger heap only delays a leak."},
    {"topic":"continuous-profiler","section":"Hands-on lab: break it, then find it","question":"Lab step 2 asks you to write down three things about the CPU spike. Which are missing from these notes?","options":["The endpoint and the request count","The method name and its % of CPU","The host name and the spike window","Nothing; all three items are there"],"correct":1,"explanation":"The lab says to write down which endpoint, which method and what % of CPU. The endpoint is recorded, but the method and its CPU share are not.","code":"Lab notes - step 2 (root cause of the spike)\nSpike window:   10:14-10:22, CPU 97%\nEndpoint:       GET /cpu\nRequests:       1,840 in the window\nHost:           lab-vm-1\nFlame graph:    looked at the widest frame under the endpoint\nNext step:      fix it and ship as 1.1.0\nTool used:      Endpoint Profiling"},
    {"topic":"continuous-profiler","section":"Hands-on lab: break it, then find it","question":"Traces arrive for orders, but APM > Profiles stays empty. Which line causes it?","options":["DD_PROFILING_ENABLED=false","DD_VERSION=1.0.0","DD_ENV=lab","DD_LOGS_INJECTION=true"],"correct":0,"explanation":"The agent is loaded (traces arrive), but profiling is switched off. Setting DD_PROFILING_ENABLED=true (or -Ddd.profiling.enabled=true) turns it on.","code":"# /etc/systemd/system/orders.service.d/override.conf\n[Service]\nEnvironment=\"DD_SERVICE=orders\"\nEnvironment=\"DD_ENV=lab\"\nEnvironment=\"DD_VERSION=1.0.0\"\nEnvironment=\"DD_PROFILING_ENABLED=false\"\nEnvironment=\"DD_LOGS_INJECTION=true\"\nEnvironment=\"JAVA_TOOL_OPTIONS=-javaagent:/opt/dd-java-agent.jar\""},
    {"topic":"continuous-profiler","section":"The SRE debugging loop","question":"What is the most likely regression here, and what will prove a later fix?","options":["IndexReader.read; it still has the largest share in 1.4.0","ResultRanker.rank; its share dropped, so something broke it","SynonymExpander.expand; compare 1.5.0 with the fixed version","None; the alert came 8 minutes after deploy, so it's unrelated"],"correct":2,"explanation":"SynonymExpander jumped from 2% to 39% in the version deployed just before the alert. After the fix, the same view comparing 1.5.0 with the new version should show that method drop.","code":"Comparison view - service: search, CPU time by method\n                          version:1.4.0   version:1.5.0\nQueryParser.parse               7%            8%\nSynonymExpander.expand          2%           39%\nIndexReader.read               30%           21%\nResultRanker.rank              18%           12%\nDeploy of 1.5.0: Tue 09:10\nCPU alert fired: Tue 09:18"},
    {"topic":"continuous-profiler","section":"Profile types for Java","question":"Which profile view answers \"what is holding the memory\"?","options":["Allocation profile","Live heap profile","CPU profile","Wall time profile"],"correct":1,"explanation":"Repeated OOM crashes with a heap that never drops back is a leak. The live heap profile shows objects that stay in memory; the allocation profile shows who creates objects, including short-lived ones that are freed.","code":"2026-12-01 03:12:44 ERROR [http-nio-8080-exec-7] dispatcherServlet\n  java.lang.OutOfMemoryError: Java heap space\n2026-12-01 03:12:51 INFO  Starting OrdersApplication v2.1.0\n2026-12-01 06:40:02 ERROR [http-nio-8080-exec-3] dispatcherServlet\n  java.lang.OutOfMemoryError: Java heap space\n2026-12-01 06:40:09 INFO  Starting OrdersApplication v2.1.0\njvm.heap_memory between restarts: rises steadily, never drops back\nJVM flags: -Xmx512m -Ddd.profiling.enabled=true"},
    {"topic":"continuous-profiler","section":"Profile types for Java","question":"Which statement correctly separates the allocation profile from the live heap profile?","options":["Allocation shows leaks; live heap shows string concatenation in loops","Both show the same data, just sampled at different intervals","Live heap shows CPU per object; allocation shows memory per thread","Allocation shows who creates most objects; live heap shows what stays"],"correct":3,"explanation":"Allocations = code creating the most objects (string concatenation, big temporary lists). Live heap = objects that stay in memory (leaks, unbounded caches)."},
    {"topic":"continuous-profiler","section":"The SRE debugging loop","question":"Which order of these notes follows the SRE debugging loop?","options":["C, A, E, D, B","C, D, E, A, B","C, E, A, D, B","E, C, A, D, B"],"correct":2,"explanation":"C detects the symptom, E scopes it with tags, A correlates signals on one time range, D finds the root cause in the profiler, and B fixes and verifies.","code":"Incident notes (unordered) - cart-service\nA. Overlay p99, error logs, traces and deploy markers for 09:00-10:00\nB. Ship 3.1.1, then compare 3.1.0 vs 3.1.1 in the Comparison view\nC. Monitor fires: p99 latency 2.4 s on cart-service\nD. CPU flame graph shows CartPricer.apply at 52% of CPU\nE. Filter by version and host tags: only 3.1.0, 4 of 10 hosts\nLoop: Detect, Scope, Correlate, Root cause, Fix and verify\nEach note belongs to exactly one step"},
    {"topic":"continuous-profiler","section":"Profile types for Java","question":"Which fix direction does this lock / thread profile point to?","options":["Shrink or remove the synchronized section in LedgerService.post","Add more CPU cores, since only 2 threads are running","Raise -Xmx, because the threads are waiting on memory","Tag LedgerService metrics with user_id to find the slow user"],"correct":0,"explanation":"38 threads wait for the monitor of one synchronized method while CPU is 11%: a synchronized hot method, the lesson's lock-profile bug. More CPU or heap does not help threads that are waiting on a lock.","code":"Lock / thread profile - payments, last 5 min\nThread state         Threads   Top frame\nWAITING (monitor)       38     LedgerService.post (synchronized)\nRUNNABLE                 2     LedgerService.post\nTIMED_WAITING            4     HikariPool.getConnection\nCPU usage: 11%    p99: 7.9 s\nAllocation profile: normal\nLive heap: flat"},
    {"topic":"continuous-profiler","section":"Profile types for Java","question":"A page that asks for 50 IDs takes about 2 s with low CPU. Which profile and estimate fit?","options":["CPU: the for loop over ids is an inefficient loop","Lock: inventoryClient serialises the 50 requests","Live heap: out leaks ProductView objects forever","Wall time: about 50 x 40 ms of waiting on calls"],"correct":3,"explanation":"50 sequential downstream calls of about 40 ms add up to about 2 s spent waiting, not computing. Slow downstream calls are the wall time / I/O example; out is returned and freed, so it is not a leak.","code":"public List<ProductView> views(List<String> ids) {\n    List<ProductView> out = new ArrayList<>();\n    for (String id : ids) {\n        // inventory-service call: about 40 ms each\n        Stock stock = inventoryClient.stockFor(id);\n        out.add(new ProductView(id, stock.getCount()));\n    }\n    return out;\n}"},
    {"topic":"continuous-profiler","section":"Hands-on lab: break it, then find it","question":"Which statement about the Comparison view is false?","options":["It needs a version tag on each release to split them","It only works if timing logs were added before the deploy","It gives the before-vs-after evidence for the verify step","It can prove that a hot method dropped after a fix"],"correct":1,"explanation":"The Comparison view compares profiles of two versions, which needs the version tag, and it proves the fix in the verify step. It needs no timing logs: the profiler is always on."},
    {"topic":"continuous-profiler","section":"Profile types for Java","question":"In the Comparison view for 1.0.0 vs 1.1.0, which result confirms this change worked?","options":["Pattern.compile's CPU share drops in 1.1.0 vs 1.0.0","Live heap grows in 1.1.0 because ERR is static","The lock profile shows threads waiting on ERR","Wall time rises because the pattern is cached"],"correct":0,"explanation":"String.matches compiles the regex on every call; 1.1.0 compiles it once. The CPU profile should show the regex compilation frames shrinking. One shared compiled pattern is tiny and needs no lock to match.","code":"// version 1.0.0\nfor (String line : lines) {\n    if (line.matches(\"\\\\d{4}-\\\\d{2}-\\\\d{2}.*ERROR.*\")) {\n        errors++;\n    }\n}\n// version 1.1.0 (ERR is a static final field)\nprivate static final Pattern ERR = Pattern.compile(\"\\\\d{4}-\\\\d{2}-\\\\d{2}.*ERROR.*\");\nfor (String line : lines) {\n    if (ERR.matcher(line).matches()) {\n        errors++;\n    }\n}"},
    {"topic":"continuous-profiler","section":"The SRE debugging loop","question":"CPU hits 95% on order-service right after an alert fires. What does the loop ask you to do before opening the flame graph?","options":["Ship a rollback, then look at the profile later","Add timing logs to the methods you suspect most","Scope it: which version, which hosts, since when","Open Live heap to rule out a leak in every host"],"correct":2,"explanation":"After Detect comes Scope: use tags to find which service, version and hosts are affected and since when. Then correlate the signals and go down to the method."},
    {"topic":"continuous-profiler","section":"Profile types for Java","question":"Why does the lesson send you to wall time or the lock profile first when latency is high but CPU is low?","options":["The CPU profile is switched off when CPU usage is low","Low CPU means threads are mostly waiting, not computing","Wall time and lock profiles have the lowest overhead","Allocation and heap problems never raise the latency"],"correct":1,"explanation":"If requests are slow but the CPU is idle, the time is going into waiting: on locks, thread pools, downstream calls or blocking I/O. Those are exactly what wall time and lock profiles show."},
    {"topic":"continuous-profiler","section":"Profile types for Java","question":"Which bug-to-profile pairing is wrong?","options":["Exhausted thread pool -> lock / thread","Unbounded cache -> live heap","Blocking I/O -> wall time","Big temporary lists -> live heap"],"correct":3,"explanation":"Big temporary lists are an allocation-profile bug: they are created and freed, so they do not stay in memory. The other pairs match the lesson's table."},
    {"topic":"continuous-profiler","section":"Hands-on lab: break it, then find it","question":"The flame graph shows JSON parsing at 50% of CPU, but the service has 30 endpoints. Which feature tells you which endpoint drives it?","options":["The live heap profile","The Comparison view","Endpoint Profiling","A deploy marker"],"correct":2,"explanation":"Endpoint Profiling splits profile data by endpoint, so you can match the CPU spike to the endpoint that causes it and rank endpoints by CPU and wall time."},
    {"topic":"continuous-profiler","section":"Hands-on lab: break it, then find it","question":"jvm.heap_memory shows the heap climbing to the crash. What does the live heap profile add that the metric cannot?","options":["Which class is holding the memory","When exactly the crash happened","How much heap the JVM has in total","Which host the service is running on"],"correct":0,"explanation":"The metric shows that the heap grows; the live heap profile shows which objects stay in memory, so you can find the class responsible for the leak."},
    {"topic":"continuous-profiler","section":"The SRE debugging loop","question":"The flame graph shows the culprit at 60% CPU and the fix is merged. A teammate says \"ship it and close\". What is still missing?","options":["Scope: check which hosts run the old version","Detect: create an alert for the old symptom first","Correlate: line up the logs from last week too","Verify: compare before vs after once the fix is live"],"correct":3,"explanation":"The last loop step is fix and verify: ship, then compare before vs after (for example in the Comparison view) to prove the hot method dropped."},
    {"topic":"continuous-profiler","section":"Hands-on lab: break it, then find it","question":"Which statement is supported by this table taken while /lock is under load?","options":["/lock is CPU-bound, as its wall time is the highest","/lock spends its time waiting on a monitor, not computing","/cpu blocks /lock's threads, since its CPU share is 88%","/leak causes the /lock waits, as both show lock wait"],"correct":1,"explanation":"/lock uses 1% of CPU but most of the wall time and lock wait: its threads queue for the synchronized method. Nothing shows /cpu or /leak holding that lock.","code":"Endpoint Profiling - lab-service, during the /lock test\nEndpoint      CPU time   Wall time   Lock wait\nGET /cpu         88%        20%          0%\nGET /lock         1%        71%         93%\nGET /leak         6%         4%          2%\nGET /health       5%         5%          5%\nLoad: 20 concurrent /lock calls, each sleeps 500 ms\n      inside one synchronized method"},
    {"topic":"continuous-profiler","section":"Profile types for Java","question":"This replaced a version that did report = report + ... in a loop. Which profile should show the biggest drop in the Comparison view?","options":["Allocations","Live heap","Lock / thread","Wall time"],"correct":0,"explanation":"String concatenation in a loop creates a new String every pass; one StringBuilder creates far fewer objects. That shows as a drop in the allocation profile.","code":"public String toCsv(List<Item> items) {\n    StringBuilder sb = new StringBuilder();\n    for (Item item : items) {\n        sb.append(item.getSku())\n                .append(',')\n                .append(item.getQty())\n                .append('\\n');\n    }\n    return sb.toString();\n}"},
    {"topic":"continuous-profiler","section":"Why should you know this?","question":"Which of these is not a reason the lesson gives for using the Continuous Profiler?","options":["It runs all the time in production at low overhead","It shows which methods burn CPU, allocate or block","It records the argument values of each failing request","Its comparison view proves a deploy fixed a hot method"],"correct":2,"explanation":"Capturing argument values is what Dynamic Instrumentation log probes do. The profiler shows where time and memory go per method, always on and at low overhead."},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Concepts","question":"The Agent has Remote Configuration on, yet probes created in the UI never send snapshots. What is missing?","options":["-Ddd.dynamic.instrumentation.enabled=true on the tracer","DD_GIT_COMMIT_SHA, which probes need before they load","A service restart after every new probe is created","-Ddd.profiling.enabled must be false for probes to run"],"correct":0,"explanation":"The lesson lists two requirements: Remote Configuration on the Agent and -Ddd.dynamic.instrumentation.enabled=true on the tracer. Profiling does not turn on Dynamic Instrumentation; Git info only links source lines.","code":"java -javaagent:/opt/dd-java-agent.jar \\\n     -Ddd.service=payment-service \\\n     -Ddd.env=lab \\\n     -Ddd.version=2.0.3 \\\n     -Ddd.profiling.enabled=true \\\n     -jar payment-service.jar\n# Agent: Remote Configuration enabled\n# UI: log probe created on PaymentService.charge, no snapshots ever arrive"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Concepts","question":"payment-service runs with -Ddd.dynamic.instrumentation.enabled=true, but probes made in the UI never reach it. Why?","options":["APM must be disabled for probes to be installed","logs_enabled stops log probes from being created","Remote Configuration is turned off on the Agent","The site value blocks Dynamic Instrumentation"],"correct":2,"explanation":"Probe definitions travel from the Datadog UI through the Agent's Remote Configuration to the tracer. With it disabled, the tracer never receives them.","code":"# /etc/datadog-agent/datadog.yaml\napi_key: <redacted>\nsite: datadoghq.com\nremote_configuration:\n  enabled: false\nlogs_enabled: true\napm_config:\n  enabled: true"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Hands-on lab: probe a running service","question":"Payments over $500 fail intermittently and you need the argument values now, with no restart. Which setup matches the lab?","options":["Metric probe on charge that counts every call of every amount","Log probe on charge, condition amount > 500, capturing arguments","Span tag probe on wallet.defaultCard, with no condition at all","Log probe on charge that captures the full card for every call"],"correct":1,"explanation":"The lab puts a log probe on the payment method with the condition amount > 500, capturing the arguments, so you see exactly the failing calls. Card data must never be captured.","code":"public class PaymentService {\n\n    private static final BigDecimal LIMIT = new BigDecimal(\"500\");\n\n    public Receipt charge(String orderId, BigDecimal amount, String currency) {\n        Card card = wallet.defaultCard(orderId);\n        if (amount.compareTo(LIMIT) > 0) {\n            fraudCheck.verify(orderId, amount);\n        }\n        return gateway.charge(card, amount, currency);\n    }\n}"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Hands-on lab: probe a running service","question":"Assuming the rate limit is not reached, how many snapshots does this probe produce?","options":["4, from #2, #3, #4 and #6","6, one for every request","2, from #4 and #6","3, from #3, #4 and #6"],"correct":3,"explanation":"Only amounts strictly greater than 500 match: 501.00, 750.00 and 1200.00. Exactly 500.00 does not satisfy amount > 500.","code":"Probe: log probe on PaymentService.charge\nCondition: amount > 500\nCapture: method arguments\nRequests sent (amount):\n  #1  120.00\n  #2  500.00\n  #3  501.00\n  #4  750.00\n  #5  499.99\n  #6  1200.00"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Concepts","question":"You need to know how often the timeout is caught, today, without shipping code. What do you use?","options":["A DogStatsD counter in the catch block, then deploy","A span tag probe on gateway.charge with no condition","A metric probe on the catch block that counts hits","A log probe that captures the card on every call"],"correct":2,"explanation":"Metric probes add metrics to running code without a redeploy; the lab uses one to count calls where the exception is thrown. A DogStatsD counter needs new code shipped.","code":"public Receipt charge(String orderId, BigDecimal amount) {\n    try {\n        return gateway.charge(orderId, amount);\n    } catch (GatewayTimeoutException e) {\n        retryQueue.add(orderId);\n        return Receipt.pending(orderId);\n    }\n}\n// Next deploy window: Friday"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Concepts","question":"Stack traces from this service cannot point to the exact source line in Git. Why?","options":["Without the commit SHA, Datadog can't tell which revision to show","The repository URL must be set with a -D flag, not as a variable","Source links need DD_PROFILING_ENABLED to be false to work","Dynamic Instrumentation must be off for source links to work"],"correct":0,"explanation":"Source code integration needs both the Git repository URL and the commit SHA (set by hand or by build tooling), so stack traces and probes can show the real lines of the code that is running.","code":"DD_SERVICE=payment-service\nDD_ENV=prod\nDD_VERSION=2.0.3\nDD_PROFILING_ENABLED=true\nDD_GIT_REPOSITORY_URL=github.com/shop/payment-service\n# DD_GIT_COMMIT_SHA not set, and the build tooling does not set it\nJAVA_TOOL_OPTIONS=-javaagent:/opt/dd-java-agent.jar\n  -Ddd.dynamic.instrumentation.enabled=true"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Concepts","question":"Some logins fail and a teammate wants a log probe here capturing all arguments and locals. What does the lesson say?","options":["Capture everything, since redaction makes any value safe to log","Capture everything, then turn off the rate limit to see all calls","Skip probes and print every argument with System.out instead","Never capture the password, even though redaction is on by default"],"correct":3,"explanation":"Probes are rate-limited and redact sensitive values by default, but the lesson is explicit: still never capture passwords or card data. Capture what you need, such as the username and the outcome.","code":"public Session login(String username, String password, String otp) {\n    User user = users.find(username);\n    if (!hasher.matches(password, user.getHash())) {\n        failures.increment(username);\n        throw new BadCredentialsException(username);\n    }\n    return sessions.open(user, otp);\n}\n// Incident: some valid users get BadCredentialsException"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Hands-on lab: probe a running service","question":"Which lab step was skipped?","options":["Restarting with the DI flag","Deleting the probes when done","Setting a condition on the probe","Reading the snapshots"],"correct":1,"explanation":"The lab's last step is to delete the probes when you are done. Probes expire on their own, but you should not leave them running.","code":"Lab log - payment-service\n10:02  Restart with -Ddd.dynamic.instrumentation.enabled=true and Git tags\n10:05  Create a log probe on charge, condition amount > 500\n10:07  Send 30 requests with mixed amounts, read the snapshots\n10:12  Add a metric probe: count calls that end in the exception\n10:15  Metric shows 14 exceptions in 3 minutes\n10:20  Root cause found: currency is null for amounts > 500\n10:21  Close the laptop, probes left in place"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Concepts","question":"Which statement about probes is false?","options":["Each new probe needs a redeploy to take effect","Probes are rate-limited","Probes expire on their own","Sensitive values are redacted by default"],"correct":0,"explanation":"The point of Dynamic Instrumentation is adding log lines, metrics and spans to running code without a redeploy or restart. Rate limits, expiry and default redaction are its safety features."},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Why should you know this?","question":"An incident is live and a redeploy takes an hour. Why is a log probe better than adding a log line to the code?","options":["It is permanent, so the log never needs adding again","It captures every call with no rate limit at all","It adds the log to the running code, with no redeploy","It also fixes the bug once the snapshot is taken"],"correct":2,"explanation":"Dynamic Instrumentation adds log lines and captures values in running Java code without a redeploy or restart. Probes are temporary and rate-limited, and they only observe."},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Hands-on lab: probe a running service","question":"What does this snapshot most strongly suggest?","options":["VISA cards are rejected for any amount above $500","Large payments fail because currency arrives as null","The probe could not capture the method's return value","The amount is under the condition, so it's a probe bug"],"correct":1,"explanation":"The snapshot shows the variable values at the moment of the call: currency is null and the call ends with an IllegalArgumentException about currency. The card number is redacted by default.","code":"Snapshot - PaymentService.charge (probe condition: amount > 500)\n  [arguments]\n    orderId   = \"ord-88231\"\n    amount    = 742.10\n    currency  = null\n  [locals]\n    card      = Card{brand=VISA, number=<redacted>}\n  returned: <exception> IllegalArgumentException: currency\n  captured at: 14:03:22.118"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Concepts","question":"Why do two values in this snapshot show as <redacted>?","options":["The probe hit its rate limit for those fields","The probe expired before it captured them","Remote Configuration is off for those fields","Sensitive values are redacted by default"],"correct":3,"explanation":"Redaction of sensitive values is one of the default safety features of probes. The other values were captured, so the probe was neither rate-limited nor expired.","code":"Snapshot - AccountService.update (log probe, capture arguments)\n  [arguments]\n    userId      = \"u-1042\"\n    email       = \"a.lee@example.com\"\n    password    = <redacted>\n    cardNumber  = <redacted>\n  [locals]\n    changed     = 2\n  returned: true"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Concepts","question":"Which probe types match G1 to G4, in order?","options":["Metric, log, span tag, span","Log, span, metric, span tag","Log, metric, span, span tag","Span tag, metric, span, log"],"correct":2,"explanation":"Log probes capture arguments and locals, metric probes count, span probes add a span around a method, and span tag probes add a tag to the current span.","code":"Goals for checkout-service (no redeploy allowed)\n  Method: CheckoutService.applyCoupon(code, discount)\n  Agent: Remote Configuration enabled\n  Tracer: -Ddd.dynamic.instrumentation.enabled=true\n  G1  See argument values when discount > 50\n  G2  Count how often applyCoupon fails with an exception\n  G3  Time a method that has no span today\n  G4  Add the coupon code as a tag on the current span"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Hands-on lab: probe a running service","question":"The lab restarts payment-service once. Why, and do later probes need another restart?","options":["To turn on the DI flag and Git tags; later probes need none","To load each probe; every new probe needs another restart","To clear old snapshots; restart again when probes expire","To turn on Remote Configuration inside the Java tracer"],"correct":0,"explanation":"The restart only adds -Ddd.dynamic.instrumentation.enabled=true and the Git tags to the tracer. After that, probes are added to the running service without restarts. Remote Configuration lives on the Agent."},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Concepts","question":"With this setup, which statement is true?","options":["Each new probe needs a restart of the payment container","Probes won't load: the Agent also needs DD_GIT_COMMIT_SHA","Probes will work, but snapshots will show raw passwords","Probes can be added live, and traces link to commit 9f1c2ab"],"correct":3,"explanation":"Both requirements are met (Remote Configuration on the Agent, the DI flag on the tracer) and the repository URL plus commit SHA give source code integration. Redaction stays on by default.","code":"services:\n  payment-service:\n    image: shop/payment-service:2.0.3\n    environment:\n      - DD_AGENT_HOST=datadog-agent\n      - DD_SERVICE=payment-service\n      - DD_GIT_REPOSITORY_URL=https://github.com/shop/payment\n      - DD_GIT_COMMIT_SHA=9f1c2ab4e7d0c6b5a3f8e2d1c0b9a8f7e6d5c4b3\n      - JAVA_TOOL_OPTIONS=-javaagent:/dd-java-agent.jar -Ddd.dynamic.instrumentation.enabled=true\n  datadog-agent:\n    image: gcr.io/datadoghq/agent:7\n    environment:\n      - DD_REMOTE_CONFIGURATION_ENABLED=true"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Concepts","question":"Which two probe features explain these observations?","options":["Probes are redacted, and they need a restart","Probes are rate-limited, and they expire","Remote Configuration drops most snapshots","The tracer flag turns itself off overnight"],"correct":1,"explanation":"Rate limiting caps how many snapshots a probe sends, protecting the service, and probes expire, so a forgotten one does not run forever.","code":"Log probe on CartService.addItem (no condition)\naddItem is called about 4,000 times per second in prod\nSnapshots expected if every call were captured, first minute: 240,000\nSnapshots actually received in the first minute: a small, steady trickle\nCPU of cart-service: unchanged\nNext morning: the probe is no longer active\nNobody deleted it\nRemote Configuration: still enabled"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Concepts","question":"What is the best way to see how long PricingEngine.recalculate takes, today?","options":["Add a span probe on PricingEngine.recalculate","Add a metric probe counting recalculate calls","Add a span tag probe to servlet.request","Wait until tomorrow and add manual spans"],"correct":0,"explanation":"A span probe adds a span to a running method, so its duration appears in the trace without a deploy. A count does not give the duration, and a tag on another span does not time recalculate.","code":"Trace: POST /checkout  1,240 ms\n  checkout-service  servlet.request             1,240 ms\n    checkout-service  CheckoutController.place  1,230 ms\n      payment-service  http.request               180 ms\n      (no spans for the other ~1,050 ms)\nSuspect: PricingEngine.recalculate (no auto-instrumentation)\nConstraint: next deploy window is tomorrow\nDI: enabled on checkout-service, Remote Configuration on"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Concepts","question":"You want /quote traces searchable by customer tier today, without a deploy. Which probe?","options":["A span probe that adds a new span around quote()","A metric probe that counts quote() calls per tier","A span tag probe that adds tier to the current span","A log probe that captures the cart on every call"],"correct":2,"explanation":"Span tag probes add a tag to the current span, which makes traces filterable by that value. A new span or a metric would not tag the existing /quote traces.","code":"public Quote quote(Customer customer, Cart cart) {\n    String tier = customer.getTier();   // GOLD, SILVER or BRONZE\n    Discount discount = discounts.forTier(tier);\n    BigDecimal price = cart.total().subtract(discount.amount());\n    return new Quote(cart.getId(), price, tier);\n}\n// quote() already runs inside the auto-instrumented /quote span\n// Goal: filter traces by tier in APM\n// DI flag on, Remote Configuration on"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Hands-on lab: probe a running service","question":"A metric probe counts GatewayTimeoutException in charge(). What does the data show?","options":["Traffic doubled at 10:10, and the extra load causes timeouts","Timeouts jumped right after the 10:09 deploy; suspect 1.8.0","The probe is rate-limited, so the counts can't be trusted","The probe expired at 10:10 and then restarted its counting"],"correct":1,"explanation":"Calls stay around 12,400 per window, so traffic did not change, but timeouts jump from 2-3 to over 400 right after the deploy marker. That correlates the problem with gateway-client 1.8.0.","code":"Window         calls to charge()   probe count\n10:00-10:05         12,400               3\n10:05-10:10         12,650               2\n10:10-10:15         12,300             418\n10:15-10:20         12,500             431\nDeploy marker: gateway-client 1.8.0 at 10:09\nProbe created: 09:55, still active\nRate limit: not reached"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Concepts","question":"What does this build setup give you?","options":["Probes can be created without Remote Configuration","Sensitive values are now redacted in every snapshot","The tracer no longer needs the Dynamic Instrumentation flag","Stack traces and probes show the real lines of this commit"],"correct":3,"explanation":"Setting the repository URL and commit SHA at build time is source code integration: stack traces and probes link to the exact source. It does not replace the Agent and tracer requirements.","code":"# CI build step\ndocker build \\\n  --build-arg DD_GIT_REPOSITORY_URL=$(git config --get remote.origin.url) \\\n  --build-arg DD_GIT_COMMIT_SHA=$(git rev-parse HEAD) \\\n  -t shop/payment-service:2.0.4 .\n\n# Dockerfile (excerpt)\nARG DD_GIT_REPOSITORY_URL\nARG DD_GIT_COMMIT_SHA\nENV DD_GIT_REPOSITORY_URL=${DD_GIT_REPOSITORY_URL} DD_GIT_COMMIT_SHA=${DD_GIT_COMMIT_SHA}"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Concepts","question":"What is the most likely reason the snapshots stopped?","options":["The rate limit blocks a probe for good after 22 snapshots","Remote Configuration switches itself off after four hours","The probe expired; probes are temporary by design","The condition stops matching once a total value repeats"],"correct":2,"explanation":"Probes expire, so a probe that is no longer active while matching requests keep arriving has simply run out its time. A rate limit slows snapshots but does not remove the probe.","code":"Mon 09:00  Log probe created on InvoiceService.render (condition: total > 10000)\nMon 09:40  14 snapshots received so far\nMon 11:15  22 snapshots received so far\nMon 13:00  Snapshot count stops growing\nMon 13:05  Requests with total > 10000 still arriving (seen in logs)\nMon 13:06  Probe no longer listed as active\nMon 13:07  Agent: Remote Configuration enabled, tracer flag unchanged\nNobody on the team removed the probe"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Why should you know this?","question":"Which row picks the wrong tool for the job?","options":["Row 3","Row 2","Row 4","Row 5"],"correct":0,"explanation":"Finding the method that burns CPU is the Continuous Profiler's job (CPU flame graph). Log probes capture values at one point; they do not measure CPU across all methods.","code":"Task                                          Tool chosen\n1  See args of failing $500+ payments         Log probe, condition amount > 500\n2  Count NullPointerException in parse()      Metric probe on the failing line\n3  Find the method burning 60% of CPU         Log probe capturing all locals\n4  Point stack traces at real Git lines       DD_GIT_REPOSITORY_URL + DD_GIT_COMMIT_SHA\n5  Time a method that has no span yet         Span probe on that method\nConstraint for 1, 2 and 5: no redeploy\nService: Java, DI enabled, Remote Configuration on"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Concepts","question":"Which start command enables both profiling and Dynamic Instrumentation?","options":["A","C","D","B"],"correct":3,"explanation":"B has both exact flags. A has no DI flag, C misses .enabled in the DI property name, and D has the words in the wrong order.","code":"# A\njava -javaagent:dd-java-agent.jar -Ddd.profiling.enabled=true -jar pay.jar\n# B\njava -javaagent:dd-java-agent.jar -Ddd.dynamic.instrumentation.enabled=true \\\n     -Ddd.profiling.enabled=true -jar pay.jar\n# C\nDD_PROFILING_ENABLED=true java -javaagent:dd-java-agent.jar \\\n     -Ddd.dynamic.instrumentation=true -jar pay.jar\n# D\njava -javaagent:dd-java-agent.jar -Ddd.instrumentation.dynamic.enabled=true -jar pay.jar"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Hands-on lab: probe a running service","question":"About 3,000 payments arrive per minute and about 2% are over $500. Why give the lab's log probe the condition amount > 500?","options":["Without a condition, a probe captures nothing at all","Only the failing big payments are captured, not routine noise","The condition turns off redaction for the amount field","A condition makes the probe permanent instead of expiring"],"correct":1,"explanation":"The condition limits snapshots to the calls you are investigating (about 60 a minute instead of 3,000), so the rate limit is spent on useful data. Redaction and expiry are unaffected."},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Concepts","question":"Which practice follows the lesson's safety guidance?","options":["Capture only the arguments you need and never card numbers","Capture all locals, because default redaction covers all data","Keep probes running after the incident to catch the next one","Turn off the rate limit on hot methods to get every snapshot"],"correct":0,"explanation":"Probes redact sensitive values by default, are rate-limited and expire, but you should still never capture passwords or card data, and you delete probes when you are done."},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Concepts","question":"A probe works in staging but not in prod. The tracer flags are identical; the prod Agent has Remote Configuration off. What is the fix?","options":["Add DD_GIT_COMMIT_SHA to the prod tracer","Restart prod with -Ddd.profiling.enabled=true","Enable Remote Configuration on the prod Agent","Recreate the probe with a narrower condition"],"correct":2,"explanation":"Probes reach the tracer through the Agent's Remote Configuration, which is one of the two requirements. Git tags and profiling do not affect whether probes are delivered."},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Concepts","question":"Which statement about Dynamic Instrumentation is true?","options":["It needs DD_GIT_COMMIT_SHA set before any probe can run","It works on running Java code, with no restart per probe","Its log probes capture only return values, not arguments","It needs a small code change in each method to be probed"],"correct":1,"explanation":"After the one-time setup, probes are added to running code. Git info only links source lines, log probes capture arguments, locals and return values, and no code changes are needed."},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Hands-on lab: probe a running service","question":"Put the lab steps in order.","options":["Log probe, restart with flag, send amounts, delete, metric probe","Metric probe, restart with flag, log probe, send amounts, delete","Restart with flag, send amounts, log probe, delete, metric probe","Restart with flag, log probe, send amounts, metric probe, delete"],"correct":3,"explanation":"The lab restarts payment-service with the DI flag and Git tags, creates the amount > 500 log probe, sends requests and reads snapshots, adds a metric probe for the exception, then deletes the probes."},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Hands-on lab: probe a running service","question":"Customers in Norway get free shipping by mistake. What does this snapshot point to?","options":["The weight is passed in pounds, so the price rounds to 0","The probe failed, so the return value shows as 0.00","The zone lookup returns null for NO, and the price ends up 0","The base price of 9.90 is missing from the snapshot"],"correct":2,"explanation":"The snapshot shows values at the moment of the call: zone is null for country NO and perKg is 0.00, so the quote returns 0.00. That is where to look in the code.","code":"Snapshot - ShippingService.quote (log probe: arguments, locals and returned value)\n  [arguments]\n    country   = \"NO\"\n    weightKg  = 2.5\n  [locals]\n    zone      = null\n    base      = 9.90\n    perKg     = 0.00\n  returned: 0.00"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Concepts","question":"What does source code integration add to this error?","options":["Line 87 links to CouponService.java at commit 3e7a9d1","It fixes the null coupon code before the error is thrown","It adds a log probe on line 87 for every error by default","It redacts the coupon code from the stack trace text"],"correct":0,"explanation":"Linking the repository and commit SHA lets stack traces and probes show the real source line of the code that is running. It does not create probes or change the code.","code":"java.lang.NullPointerException: Cannot invoke \"String.length()\" because \"code\" is null\n    at com.shop.coupon.CouponService.validate(CouponService.java:87)\n    at com.shop.checkout.CheckoutController.place(CheckoutController.java:42)\n    at com.shop.checkout.CheckoutController$$SpringCGLIB$$0.place(<generated>)\nService tags: service:checkout env:prod version:4.2.0\nDD_GIT_REPOSITORY_URL: github.com/shop/checkout\nDD_GIT_COMMIT_SHA: 3e7a9d1c5b2f8e4a6d0c9b7f1e3a5c7d9b2e4f6a\nDynamic Instrumentation: enabled"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Concepts","question":"The log probe on charge already captures its arguments. Where do you put a probe to also see currency for large payments?","options":["A metric probe on charge that counts large payments","A span tag probe on gateway.charge with no condition","A log probe on charge that captures its return value","A log probe on chargeLarge that captures its locals"],"correct":3,"explanation":"currency is a local of chargeLarge, so only a log probe there can capture it. Log probes capture arguments, locals and return values of the method they are on.","code":"public Receipt charge(String orderId, BigDecimal amount) {\n    if (amount.compareTo(new BigDecimal(\"500\")) > 0) {\n        return chargeLarge(orderId, amount);\n    }\n    return gateway.charge(orderId, amount);\n}\n\nprivate Receipt chargeLarge(String orderId, BigDecimal amount) {\n    String currency = rates.currencyFor(orderId);\n    return gateway.charge(orderId, amount, currency);\n}"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Hands-on lab: probe a running service","question":"Which failed requests produce no snapshot?","options":["#5 only","#1 and #5","#1 only","None of them"],"correct":1,"explanation":"Snapshots only come from calls where amount > 500 (#2, #3 and #4). The failures at 480.00 and exactly 500.00 do not match, so they are invisible to this probe.","code":"Probe: log probe on PaymentService.charge, condition amount > 500\nRequest   amount    result\n#1        480.00    FAILED\n#2        520.00    FAILED\n#3        900.00    OK\n#4        505.00    FAILED\n#5        500.00    FAILED\n#6         60.00    OK"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Why should you know this?","question":"Production runs at INFO level and a redeploy takes an hour. What is the fastest way to see the coupon code and cart total of failing calls?","options":["A log probe on apply that captures its arguments","Change the level to DEBUG in code and redeploy","A metric probe that counts InvalidCouponException","A span probe around apply to time each call"],"correct":0,"explanation":"The debug line never prints at INFO. A log probe adds the log line and captures the coupon and cart values in the running code, without the hour-long redeploy. A count or a span does not show the values.","code":"public void apply(Coupon coupon, Cart cart) {\n    log.debug(\"applying {} to cart {} total={}\",\n            coupon.getCode(), cart.getId(), cart.getTotal());\n    if (!coupon.isValidFor(cart)) {\n        throw new InvalidCouponException(coupon.getCode());\n    }\n    cart.addDiscount(coupon.discountFor(cart));\n}\n// logging.level.root=INFO in production"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Concepts","question":"Which requirement sits on the Agent, and which on the tracer?","options":["Agent: the DI enabled flag; tracer: Remote Configuration","Agent: DD_GIT_COMMIT_SHA; tracer: Remote Configuration","Agent: Remote Configuration; tracer: the DI enabled flag","Agent: the profiling flag; tracer: the DI enabled flag"],"correct":2,"explanation":"The lesson's requirements are Remote Configuration enabled on the Agent and -Ddd.dynamic.instrumentation.enabled=true on the tracer."},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Concepts","question":"Why link the commit SHA and not just the repository URL?","options":["The SHA is what turns on Remote Configuration on the Agent","The code at each commit differs, so line numbers need the exact one","Without a SHA, probes are not rate-limited and can harm the app","The SHA tells the tracer which values it should redact"],"correct":1,"explanation":"A file's line 87 changes from commit to commit. The SHA tells Datadog which revision is running, so stack traces and probes show the right source lines."},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Concepts","question":"You add a log probe on a method that runs millions of times a minute. Which built-in feature protects the service?","options":["Redaction of sensitive values","Source code integration","Remote Configuration","Rate limiting of the probe"],"correct":3,"explanation":"Probes are rate-limited, so even a probe on a very hot method sends a limited number of snapshots. Redaction protects data, not performance."},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Hands-on lab: probe a running service","question":"The $500+ investigation closed yesterday. What should happen to these probes now?","options":["Keep them all; probes cost nothing and they expire anyway","Delete only p3, and keep the other three running forever","Delete all four; p3 should never have captured passwords","Restart payment-service, which is the only way to drop them"],"correct":2,"explanation":"The lab ends by deleting the probes when done, and the lesson says never to capture passwords. Probes are removed in the UI, without a restart.","code":"Live Debugger - probes on payment-service\nID   Type       Where                           Condition      Status\np1   Log        PaymentService.charge           amount > 500   active\np2   Metric     PaymentService.charge (error)   -              active\np3   Log        TokenService.issue              -              active\np4   Span tag   PaymentService.charge           -              active\np3 captures: arguments (username, password, otp)\nInvestigation of failing $500+ payments: closed yesterday"},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Why should you know this?","question":"Which problem is a better fit for a log probe than for the profiler?","options":["Seeing the argument values of failing $500+ payments","Finding the method that uses 60% of the CPU","Finding which class holds memory before an OOM","Seeing threads queued on a synchronized method"],"correct":0,"explanation":"Log probes capture variable values at a point in running code. CPU hot spots, leaks and lock waits are what the Continuous Profiler's CPU, live heap and lock profiles show."},
    {"topic":"live-debugging-and-dynamic-instrumentation","section":"Concepts","question":"You want a log probe on charge in prod right now. Given this process, what must happen first?","options":["Nothing; probes work on any service the Java tracer runs on","A redeploy with new logging code, since probes need code","Turning Remote Configuration off so the probe can attach","One restart adding the DI flag; later probes need no restart"],"correct":3,"explanation":"The tracer is missing -Ddd.dynamic.instrumentation.enabled=true, one of the two requirements. Once it runs with that flag, probes are added to the running code without further restarts.","code":"$ ps -ef | grep payment-service\njava -javaagent:/opt/dd-java-agent.jar \\\n     -Ddd.service=payment-service \\\n     -Ddd.env=prod \\\n     -Ddd.version=2.0.3 \\\n     -jar payment-service.jar\n# Agent on this host: Remote Configuration enabled\n# DD_GIT_REPOSITORY_URL and DD_GIT_COMMIT_SHA: set by the build"},
    {"topic":"custom-metrics","section":"Concepts","question":"During a day every payment_method and region pair occurs. How many custom metrics does orders.placed create?","options":["6","5","1","3"],"correct":0,"explanation":"Each unique combination of metric name and tag values is one custom metric: 3 payment methods x 2 regions x 1 env = 6. Tags do not add up, they multiply.","code":"StatsDClient statsd = new NonBlockingStatsDClientBuilder()\n    .prefix(\"shop\").hostname(\"localhost\").port(8125).build();\n\nfor (Order order : orders) {\n    statsd.incrementCounter(\"orders.placed\",\n            \"payment_method:\" + order.getPaymentMethod(),  // card, paypal or voucher\n            \"region:\" + order.getRegion(),                 // eu or us\n            \"env:prod\");\n}"},
    {"topic":"custom-metrics","section":"Concepts","question":"What does this change do to the custom metric count of orders.placed?","options":["It stays at 3, because user_id tags are not billed","It becomes exactly 120,000, as payment_method is free","It can reach up to 360,000, a big jump in the bill","It stays at 1 metric that carries 120,000 tag values"],"correct":2,"explanation":"Every unique combination of name and tag values is billable, so up to 3 x 120,000 combinations can appear (at least 120,000). Tagging by user_id is the lesson's example of a cost blow-up.","code":"// before: tags payment_method (3 values) and env:prod -> 3 custom metrics\nString userId = order.getUserId();\nstatsd.incrementCounter(\"orders.placed\",\n        \"payment_method:\" + order.getPaymentMethod(),\n        \"user_id:\" + userId,\n        \"env:prod\");\n// after one week: 120,000 distinct users have ordered,\n// some of them with more than one payment method\n// Metrics > Summary is opened on Monday"},
    {"topic":"custom-metrics","section":"Concepts","question":"Which line uses the wrong metric type for what it measures?","options":["Line 1: completed checkouts should be a gauge of the total","Line 4: a gauge keeps one value, so it can't give a p99","Line 2: a queue's size now should be sent as a count","Line 3: latencies should be a count, not a distribution"],"correct":1,"explanation":"A gauge is a value right now; percentiles need the spread of values, which a distribution gives (the lesson says to use distributions for latencies). Lines 1 to 3 use count, gauge and distribution as the lesson describes.","code":"StatsDClient statsd = new NonBlockingStatsDClientBuilder()\n    .prefix(\"shop\").hostname(\"localhost\").port(8125).build();\n\n// Need: completed checkouts, queue size now, latency with p99\nstatsd.incrementCounter(\"checkout.completed\", \"env:prod\");     // line 1\nstatsd.gauge(\"queue.depth\", queue.size(), \"env:prod\");         // line 2\nstatsd.distribution(\"checkout.latency_ms\", ms, \"env:prod\");    // line 3\nstatsd.gauge(\"checkout.latency_p99\", ms, \"env:prod\");          // line 4"},
    {"topic":"custom-metrics","section":"Sending a metric with the API","question":"The API rejects this call with an authentication error. Which change fixes it?","options":["Change the endpoint to /api/v1/metrics","Change \"type\":3 to \"type\":1 for a gauge","Send the series to UDP port 8125 instead","Send the key in a DD-API-KEY header"],"correct":3,"explanation":"The lesson's working example passes the key as -H \"DD-API-KEY: $DD_API_KEY\". Type 3 already means gauge, and port 8125 is DogStatsD on a local Agent, which this machine does not have.","code":"#!/usr/bin/env bash\n# runs from a nightly script, no Agent on this machine\ncurl -X POST \"https://api.datadoghq.com/api/v2/series\" \\\n  -H \"Authorization: Bearer $DD_API_KEY\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"series\":[{\"metric\":\"nightly.rows\",\"type\":3,\n       \"points\":[{\"timestamp\":'$(date +%s)',\"value\":1820}],\n       \"tags\":[\"env:prod\"]}]}'"},
    {"topic":"custom-metrics","section":"Sending a metric with the API","question":"This runs from a nightly cron script. What does Datadog store?","options":["A count that adds 812 to a running total every night","A distribution that reports a p50 and a p99 of 812","A gauge nightly.backup.size_gb = 812 now, tagged env and job","Nothing, because scripts must use DogStatsD on 8125"],"correct":2,"explanation":"In the v2 series API, type 3 means gauge, so this is a single value (812) at the current time from $(date +%s), with two tags. Scripts are exactly where the HTTP API fits.","code":"curl -X POST \"https://api.datadoghq.eu/api/v2/series\" \\\n  -H \"DD-API-KEY: $DD_API_KEY\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"series\":[{\n        \"metric\":\"nightly.backup.size_gb\",\n        \"type\":3,\n        \"points\":[{\"timestamp\":'$(date +%s)',\"value\":812}],\n        \"tags\":[\"env:prod\",\"job:backup\"]}]}'"},
    {"topic":"custom-metrics","section":"Concepts","question":"A Lambda function with no local Agent must report orders.refunded. Which way of sending fits best?","options":["The HTTP API","DogStatsD on UDP port 8125","OpenMetrics scraping of /metrics","Metrics without Limits"],"correct":0,"explanation":"DogStatsD sends UDP to the local Agent and OpenMetrics needs an Agent to scrape an endpoint. The lesson names the HTTP API for scripts and serverless. Metrics without Limits is a cost control, not a way to send."},
    {"topic":"custom-metrics","section":"Hands-on lab: three ways to send metrics","question":"What should change before this goes to production?","options":["Replace namespace with prefix, as DogStatsD does","Point the endpoint at port 8125 so the Agent listens","Delete init_config, or the check will refuse to load","Narrow metrics to the series you need, not all of them"],"correct":3,"explanation":"\".*\" collects every series the app exposes, and every series and tag combination can become a billable custom metric. The lesson's lab notes to narrow this in real life.","code":"# conf.d/openmetrics.d/conf.yaml\ninit_config:\n\ninstances:\n  - openmetrics_endpoint: http://localhost:8080/actuator/prometheus\n    namespace: orders\n    metrics:\n      - \".*\""},
    {"topic":"custom-metrics","section":"Hands-on lab: three ways to send metrics","question":"No orders.* metrics appear in Metrics > Explorer. Which fix follows the lab?","options":["Add DogStatsD port 8125 to the instance config","Set openmetrics_endpoint to /actuator/prometheus","Remove the namespace so names are not changed","Send the metrics with curl to /api/v2/series"],"correct":1,"explanation":"The Agent scrapes whatever URL openmetrics_endpoint names, and in the lab that is /actuator/prometheus, which the curl output shows is the one that works.","code":"# App: Spring Boot + Actuator + micrometer-registry-prometheus\n# curl localhost:8080/actuator/prometheus  -> 200, Prometheus text\n# curl localhost:8080/metrics              -> 404\ninit_config:\n\ninstances:\n  - openmetrics_endpoint: http://localhost:8080/metrics\n    namespace: orders\n    metrics: [\".*\"]"},
    {"topic":"custom-metrics","section":"Concepts","question":"Which metric should you fix first, and how?","options":["shop.checkout.latency: stop tagging it with user_id","orders.http_requests_total: it has the most tags","shop.orders.placed: region is a high-cardinality tag","shop.cart.items: gauges cost more than other types"],"correct":0,"explanation":"Almost the whole bill comes from one metric tagged with user_id, a high-cardinality tag. The number of tag keys does not matter; the number of unique value combinations does.","code":"Metrics > Summary - custom metrics (distinct tag combinations)\nMetric                       Tags                                 Count\nshop.orders.placed           env, payment_method, region            12\nshop.cart.items              env                                     2\nshop.payment.amount          env, payment_method                     6\nshop.checkout.latency        env, endpoint, user_id             48,210\norders.http_requests_total   env, method, status, uri              140\nTotal this month: 48,370 custom metrics"},
    {"topic":"custom-metrics","section":"Concepts","question":"The code can't be redeployed until next month. How do you cut this metric's cost now?","options":["B: the API ignores tags, so order_id is dropped","C: a different port resets the custom metric count","A: keep only env, payment_method and region queryable","None: cost can only be cut by changing the code"],"correct":2,"explanation":"Metrics without Limits lets you choose which tags stay queryable, cutting cost after the fact without touching the code. Changing the transport does not change the tags.","code":"Metric: shop.payment.amount (distribution)\nTags sent by the app: env, payment_method, region, order_id\nCustom metrics this week: 1.9 million (from order_id)\nDashboards and monitors use: env, payment_method, region\nConstraint: next order-service release in 5 weeks\nOption A: Metrics without Limits\nOption B: switch the client to the HTTP API\nOption C: move DogStatsD to another port"},
    {"topic":"custom-metrics","section":"Concepts","question":"Which single tag should be dropped, and what is the most this metric can then cost?","options":["Drop card_brand; at most 36 custom metrics","Drop order_id; at most 180 custom metrics","Drop env; at most 60 custom metrics","Drop order_id; exactly 15 custom metrics"],"correct":1,"explanation":"order_id makes the count grow with every order. Without it the worst case is 3 x 4 x 3 x 5 = 180. Dropping any other tag leaves the order_id explosion in place.","code":"String orderId = order.getId();\nstatsd.distribution(\"payment.amount\", amount,\n        \"env:\" + env,                      // 3 values\n        \"region:\" + region,                // 4 values\n        \"payment_method:\" + method,        // 3 values\n        \"order_id:\" + orderId,             // a new value for every order\n        \"card_brand:\" + brand);            // 5 values\n// Each unique combination of name and tag values = 1 custom metric\n// Goal: keep the count bounded"},
    {"topic":"custom-metrics","section":"DogStatsD from Java","question":"What name do you search for in Metrics > Explorer to find the pending invoices gauge?","options":["invoices.pending","billing.invoices.pending.gauge","shop.invoices.pending","billing.invoices.pending"],"correct":3,"explanation":"The client puts its prefix in front of every name, just as the lesson's prefix(\"shop\") turns orders.placed into shop.orders.placed. The metric type is not added to the name.","code":"StatsDClient statsd = new NonBlockingStatsDClientBuilder()\n    .prefix(\"billing\")\n    .hostname(\"localhost\")\n    .port(8125)\n    .build();\n\nstatsd.incrementCounter(\"invoices.sent\", \"env:prod\");\nstatsd.gauge(\"invoices.pending\", pending, \"env:prod\");\nstatsd.distribution(\"invoice.render_ms\", ms, \"env:prod\");"},
    {"topic":"custom-metrics","section":"DogStatsD from Java","question":"The Agent runs on this host with default settings, but no shop.* metrics ever arrive. What is wrong?","options":["The prefix must be set after hostname","localhost can't be used for DogStatsD","DogStatsD listens on UDP 8125, not 8126","gauge must be sent before the counter"],"correct":2,"explanation":"DogStatsD sends UDP to the local Agent on port 8125, as in the lesson's builder. Builder call order and sending order do not matter.","code":"StatsDClient statsd = new NonBlockingStatsDClientBuilder()\n    .prefix(\"shop\")\n    .hostname(\"localhost\")\n    .port(8126)\n    .build();\n\nstatsd.incrementCounter(\"orders.placed\", \"payment_method:card\", \"env:lab\");\nstatsd.gauge(\"cart.items\", cartSize, \"env:lab\");\n// Metrics > Explorer: no shop.orders.placed after 10 minutes"},
    {"topic":"custom-metrics","section":"Concepts","question":"Which metric types fit N1 to N4, in order?","options":["Count, gauge, distribution, distribution","Gauge, count, distribution, gauge","Count, count, gauge, distribution","Distribution, gauge, count, distribution"],"correct":0,"explanation":"A count is for things that happened, a gauge for a value right now, and distributions give the spread of values with percentiles; the lesson says to use distributions for latencies.","code":"Business numbers for order-service\n  N1  orders placed (each order is one event)\n  N2  items in the cart right now\n  N3  payment amounts, where we need p50 and p95\n  N4  checkout latency, where we need p99\nTypes available: count, gauge, histogram, distribution\nRule from the team: prefer distributions for latencies\nSent with DogStatsD from the Java client"},
    {"topic":"custom-metrics","section":"Why should you know this?","question":"Orders dropped to zero for an hour while CPU and latency stayed normal. Which monitor would have caught it?","options":["An alert when host CPU goes above 90% for five minutes","An alert when p99 latency of checkout exceeds 2 seconds","An alert when the custom metric count jumps in Summary","An alert when shop.orders.placed falls far below normal"],"correct":3,"explanation":"System metrics say the servers are fine; only a business metric such as orders.placed shows the business stopped working, which is the lesson's first use case."},
    {"topic":"custom-metrics","section":"DogStatsD from Java","question":"How many distinct custom metrics does this code produce?","options":["8","9","4","12"],"correct":1,"explanation":"orders.placed gives 3 x 2 = 6 combinations, cart.items gives 2 (two env values) and checkout.started gives 1: 6 + 2 + 1 = 9.","code":"for (String region : List.of(\"eu\", \"us\", \"apac\")) {\n    for (String method : List.of(\"card\", \"paypal\")) {\n        statsd.incrementCounter(\"orders.placed\",\n                \"region:\" + region, \"payment_method:\" + method, \"env:lab\");\n    }\n}\nstatsd.gauge(\"cart.items\", cartSize, \"env:lab\");\nstatsd.gauge(\"cart.items\", cartSize, \"env:staging\");\nstatsd.incrementCounter(\"checkout.started\", \"env:lab\");"},
    {"topic":"custom-metrics","section":"Concepts","question":"Which way of sending fits each source, in order?","options":["DogStatsD, HTTP API, OpenMetrics","HTTP API, DogStatsD, OpenMetrics","DogStatsD, OpenMetrics, HTTP API","OpenMetrics, HTTP API, DogStatsD"],"correct":0,"explanation":"DogStatsD to the local Agent is the fastest and most common for app code, the HTTP API suits scripts with no Agent, and the Agent scrapes an existing Prometheus endpoint with no code changes.","code":"Source 1: Java order-service on a VM that runs the Datadog Agent\nSource 2: an hourly bash script on a box with no Agent\nSource 3: a Go service that already exposes Prometheus /metrics,\n          on a host that runs the Agent; nobody may change its code\nWays: DogStatsD, HTTP API, OpenMetrics\nGoal: fewest code changes, normal practice from the lesson\nCost rule: low-cardinality tags only\nRegion tags: eu, us"},
    {"topic":"custom-metrics","section":"Concepts","question":"Which statement about metric types is false?","options":["A count records how many things happened","A distribution gives percentiles of values","A gauge is best for the number of orders placed","Distributions are recommended for latencies"],"correct":2,"explanation":"Orders placed are events, so they are a count. A gauge is a value right now, such as items in a cart."},
    {"topic":"custom-metrics","section":"Hands-on lab: three ways to send metrics","question":"Lab step 4 adds user_id on purpose. About how many custom metrics will orders.placed show now?","options":["About 1,200","About 400","403","Still 3"],"correct":1,"explanation":"Only combinations that actually occur count. Each of the 400 users appears with exactly one payment method and one env, so there are about 400 unique combinations, not 3 x 400.","code":"Metrics > Summary - shop.orders.placed\nBefore:  tags env:lab, payment_method          count: 3\nChange:  add \"user_id:\" + userId to the counter\nLab traffic after the change:\n  400 distinct user_ids\n  each user always pays with the same one method\n  env is always lab\nOther tags unchanged"},
    {"topic":"custom-metrics","section":"DogStatsD from Java","question":"This method sends one gauge per order. What is wrong with it?","options":["The payment_method tag must be removed from the call","The gauge value should be the order's total in cents","A gauge only works when sent through the HTTP API","Orders are events, so they should be sent as a count"],"correct":3,"explanation":"A gauge is a value right now, so sending 1 again and again just says \"the value is 1\". Things that happened, like orders placed, are counts: incrementCounter in the lesson's code.","code":"public void place(Order order) {\n    repo.save(order);\n    // one call per placed order\n    statsd.gauge(\"orders.placed\", 1,\n            \"payment_method:\" + order.getPaymentMethod(),\n            \"env:prod\");\n}\n// Dashboard: orders.placed per minute shows 1 all day,\n// even at peak hours with 300 orders a minute"},
    {"topic":"custom-metrics","section":"Why should you know this?","question":"What does this dashboard show?","options":["Everything is healthy, so the zero is a dashboard bug","CPU fell by 1%, which caused the orders to drop to zero","The business broke at 02:17 while system metrics stayed normal","Latency improved, so customers placed fewer orders"],"correct":2,"explanation":"CPU, latency and errors look normal, but orders and payments stopped right after the 02:16 config change. That is why the lesson tracks business metrics next to system metrics.","code":"Dashboard, 02:00-03:00\nsystem.cpu.user (order-service)       31% -> 30%\ntrace.servlet.request p95             180 ms -> 175 ms\nerror rate                            0.2% -> 0.2%\nshop.orders.placed (sum per minute)   240 -> 0 at 02:17\nshop.payment.amount p50               42.10 -> no data at 02:17\nDeploy marker: payment-gateway config change at 02:16\nAlerts fired: none"},
    {"topic":"custom-metrics","section":"Concepts","question":"Which tag is safe to add to shop.orders.placed from a cost point of view?","options":["region (eu, us, apac)","order_id","session_id","customer email"],"correct":0,"explanation":"Each unique tag value combination is billed. region has three values; order IDs, sessions and emails grow without limit."},
    {"topic":"custom-metrics","section":"Sending a metric with the API","question":"Why is the HTTP API the right choice in this script, rather than DogStatsD?","options":["DogStatsD can't send gauges, only counts","The API is the cheapest way per custom metric","DogStatsD needs a Prometheus endpoint first","No local Agent is there to receive UDP on port 8125"],"correct":3,"explanation":"DogStatsD sends to the local Agent on UDP 8125; with no Agent on the box, a script posting to the HTTP API is the lesson's choice.","code":"#!/usr/bin/env bash\n# runs once an hour from cron on a box with no Datadog Agent\nCOUNT=$(psql -tAc \"select count(*) from orders where status='stuck'\")\ncurl -X POST \"https://api.datadoghq.com/api/v2/series\" \\\n  -H \"DD-API-KEY: $DD_API_KEY\" -H \"Content-Type: application/json\" \\\n  -d '{\"series\":[{\"metric\":\"orders.stuck\",\"type\":3,\n       \"points\":[{\"timestamp\":'$(date +%s)',\"value\":'$COUNT'}],\n       \"tags\":[\"env:prod\"]}]}'"},
    {"topic":"custom-metrics","section":"Concepts","question":"Which statement about Metrics without Limits is true?","options":["It removes the cap on how many custom metrics are billed","It picks which tags stay queryable, to cut cost afterwards","It changes the app so the client stops sending some tags","It turns high-cardinality counts into distributions"],"correct":1,"explanation":"Metrics without Limits lets you choose which tags remain queryable, which cuts cost after the fact; the app keeps sending whatever it sends."},
    {"topic":"custom-metrics","section":"Concepts","question":"You need p99 response time per endpoint. Which design matches the lesson?","options":["Design B","Design A","Design C","A and C together"],"correct":0,"explanation":"Latencies need a distribution for percentiles, and endpoint has only 12 values. A gauge loses the spread, and request_id is unbounded cardinality.","code":"// path is one of 12 routes; reqId is new for every request\nlong elapsed = System.currentTimeMillis() - start;\n// Design A\nstatsd.gauge(\"api.latency_ms\", elapsed, \"endpoint:\" + path, \"env:prod\");\n// Design B\nstatsd.distribution(\"api.latency_ms\", elapsed, \"endpoint:\" + path, \"env:prod\");\n// Design C\nstatsd.distribution(\"api.latency_ms\", elapsed, \"request_id:\" + reqId, \"env:prod\");\n// Need: p99 per endpoint, with a bounded bill"},
    {"topic":"custom-metrics","section":"DogStatsD from Java","question":"Orders with 2, 1 and 4 items are placed. What does orders.placed add up to?","options":["3, one increment for each order placed","1, because the tag values are repeated","7, because it counts items, not orders","4, the size of the largest order only"],"correct":2,"explanation":"incrementCounter sits inside the item loop, so it runs once per line item: 2 + 1 + 4 = 7. Move it out of the loop to count orders.","code":"public void place(Order order) {\n    repo.save(order);\n    for (LineItem item : order.getItems()) {\n        statsd.incrementCounter(\"orders.placed\",\n                \"payment_method:\" + order.getPaymentMethod(),\n                \"env:prod\");\n    }\n}\n// three orders placed, with 2, 1 and 4 line items"},
    {"topic":"custom-metrics","section":"Hands-on lab: three ways to send metrics","question":"Compared with the lab's metrics: [\".*\"], what does this config change?","options":["Every series is still collected; the list is just a label","Only these three series are collected, keeping cost down","The Agent now pushes these three to the app's endpoint","The namespace is ignored when metrics are listed by name"],"correct":1,"explanation":"The metrics list says which series the Agent keeps from the scrape. Narrowing it from \".*\" avoids creating custom metrics nobody uses.","code":"# conf.d/openmetrics.d/conf.yaml\ninit_config:\n\ninstances:\n  - openmetrics_endpoint: http://localhost:8080/actuator/prometheus\n    namespace: orders\n    metrics:\n      - http_server_requests_seconds\n      - orders_created_total\n      - jvm_memory_used_bytes"},
    {"topic":"custom-metrics","section":"Hands-on lab: three ways to send metrics","question":"Why do no orders.* metrics show up?","options":["OpenMetrics needs the DogStatsD prefix set to orders first","The Agent can only scrape endpoints that end with /metrics","API metrics block OpenMetrics metrics with the same tags","Without the micrometer registry the app has no Prometheus page"],"correct":3,"explanation":"The lab adds both Actuator and micrometer-registry-prometheus to expose /actuator/prometheus. Without the registry the endpoint returns 404, so the Agent has nothing to scrape.","code":"Lab check - three ways to send metrics\nWay          What was done                                   In Explorer?\nDogStatsD    Java client to localhost:8125, prefix shop     shop.orders.placed: yes\nAPI          curl POST /api/v2/series, type 3, env:lab      lab.api.test: yes\nOpenMetrics  Actuator added, conf.yaml points at            orders.*: no\n             /actuator/prometheus, namespace: orders,\n             micrometer-registry-prometheus NOT added\ncurl localhost:8080/actuator/prometheus -> 404"},
    {"topic":"custom-metrics","section":"DogStatsD from Java","question":"What is wrong with this failure counter?","options":["incrementCounter can't be called inside a catch block","payment.failed should be a gauge of the current failures","The message is unique per failure, so cardinality explodes","The env tag doubles the count, so it should be dropped"],"correct":2,"explanation":"Each message contains a card number and time, so nearly every failure creates a new tag value and a new billable custom metric. Tag by a fixed reason code with few values instead (and never put card data in tags).","code":"try {\n    gateway.charge(order);\n} catch (GatewayException e) {\n    String reason = e.getMessage();   // \"card 4111... declined at 10:02:13\"\n    statsd.incrementCounter(\"payment.failed\", \"reason:\" + reason, \"env:prod\");\n    throw e;\n}\n// Metrics > Summary next day: payment.failed = 52,880 custom metrics"},
    {"topic":"custom-metrics","section":"Concepts","question":"How many custom metrics can queue.depth create?","options":["24","9","4","12"],"correct":0,"explanation":"One custom metric per unique combination: 3 envs x 2 regions x 4 queues = 24.","code":"StatsDClient statsd = new NonBlockingStatsDClientBuilder()\n    .prefix(\"shop\").hostname(\"localhost\").port(8125).build();\n\n// deployed in 3 envs (dev, staging, prod) and 2 regions (eu, us)\n// queueName is one of: orders, refunds, emails, invoices\nstatsd.gauge(\"queue.depth\", depth,\n        \"env:\" + env,\n        \"region:\" + region,\n        \"queue:\" + queueName);"},
    {"topic":"custom-metrics","section":"Sending a metric with the API","question":"Command A is rejected as invalid JSON, while B works. Why?","options":["In A, the type must be the string \"gauge\", not the number 3","In B, the quotes make the timestamp a string, which is required","In A, the DD-API-KEY header must come after Content-Type","In A, $(date +%s) sits inside single quotes and is sent as text"],"correct":3,"explanation":"The shell does not expand anything inside single quotes, so A sends the literal text $(date +%s), which is not valid JSON. B closes the quote, lets the shell insert the current Unix time, then reopens it, as in the lesson.","code":"# A\ncurl -X POST \"https://api.datadoghq.com/api/v2/series\" \\\n  -H \"DD-API-KEY: $DD_API_KEY\" -H \"Content-Type: application/json\" \\\n  -d '{\"series\":[{\"metric\":\"lab.api.test\",\"type\":3,\"points\":[{\"timestamp\":$(date +%s),\"value\":42}],\"tags\":[\"env:lab\"]}]}'\n# B\ncurl -X POST \"https://api.datadoghq.com/api/v2/series\" \\\n  -H \"DD-API-KEY: $DD_API_KEY\" -H \"Content-Type: application/json\" \\\n  -d '{\"series\":[{\"metric\":\"lab.api.test\",\"type\":3,\"points\":[{\"timestamp\":'$(date +%s)',\"value\":42}],\"tags\":[\"env:lab\"]}]}'"},
    {"topic":"custom-metrics","section":"Concepts","question":"An incident needs a count of refund failures now, and product wants a permanent business chart. What is the best plan?","options":["Only the metric probe; leave it running forever as the chart","Metric probe now; ship the DogStatsD counter in the next release","Only the DogStatsD counter; wait the hour before measuring","Neither; tag the existing orders.placed with refund_id instead"],"correct":1,"explanation":"A metric probe counts the failures in running code immediately, but probes are temporary. The lasting business metric belongs in code, sent with DogStatsD in the next release.","code":"Incident: refunds failing since 09:40, no metric exists yet\nOption 1: add statsd.incrementCounter(\"refund.failed\", \"env:prod\")\n          in the catch block; build, test, deploy (about 60 minutes)\nOption 2: metric probe on the catch block of RefundService.refund\n          (Dynamic Instrumentation is enabled on this service)\nProduct: wants refund.failed on the business dashboard for good\nProbes: rate-limited, expire, deleted when the incident ends\nCost: refund.failed tagged with env only"},
    {"topic":"custom-metrics","section":"Concepts","question":"A cost spike appears after a release that added user_id to a metric. What is the right short-term and long-term action?","options":["Now: Metrics without Limits on user_id; later: remove the tag in code","Now: switch to the HTTP API; later: switch back to DogStatsD","Now: change the metric to a gauge; later: change it back to a count","Now: nothing, cost drops by itself; later: add more tags to spread it"],"correct":0,"explanation":"Metrics without Limits cuts cost after the fact by choosing the queryable tags; the lasting fix is not to send the high-cardinality tag at all."},
    {"topic":"custom-metrics","section":"DogStatsD from Java","question":"Why is DogStatsD the default choice for a Java service on a host that runs the Agent?","options":["It is the only way that supports tags on custom metrics","It avoids custom metric billing that the API would add","It sends over UDP to the local Agent: the fastest, most common way","It is the only way to send distributions with percentiles"],"correct":2,"explanation":"The lesson calls DogStatsD (UDP port 8125 to the local Agent) the fastest and most common way. Tags and billing work the same whichever way you send."},
    {"topic":"custom-metrics","section":"Why should you know this?","question":"An app already exposes Prometheus metrics. What code changes does the lesson say you need to get them into Datadog?","options":["Rewrite every metric with the DogStatsD Java client","None; the Agent scrapes the endpoint with OpenMetrics","Add a curl call to /api/v2/series for every metric","Add a metric probe on each method that updates them"],"correct":1,"explanation":"The lesson's third use case: the Agent scrapes existing Prometheus metrics through the OpenMetrics check, without code changes."},
    {"topic":"custom-metrics","section":"Concepts","question":"Why does the lesson recommend a distribution, not a gauge, for latencies?","options":["A gauge cannot hold a value measured in milliseconds","A distribution is never billed as a custom metric","A gauge must be sent through the HTTP API only","A distribution keeps the spread, so you get percentiles like p99"],"correct":3,"explanation":"A gauge is a single value right now; latency is about the spread of many values, and distributions give percentiles."},
    {"topic":"custom-metrics","section":"Hands-on lab: three ways to send metrics","question":"The OpenMetrics config keeps metrics: [\".*\"] against an app exposing 5,000 series. What is the main risk?","options":["The Agent will stop sending DogStatsD metrics","The app's /actuator/prometheus page will crash","Thousands of billable custom metrics nobody uses","Only the first metric in the list will be kept"],"correct":2,"explanation":"\".*\" keeps every series, and each one (times its tag combinations) can be a billable custom metric. The lab says to narrow the list in real life."},
    {"topic":"custom-metrics","section":"Concepts","question":"Which statement about custom metric cost is false?","options":["Adding more tag keys always raises cost, whatever their values","Each unique name and tag value combination is one custom metric","Tagging by order_id can create millions of custom metrics","env, region and payment_method are low-cardinality tags"],"correct":0,"explanation":"Cost depends on the number of unique value combinations, not on the number of tag keys. A tag that always has one value (env:prod) does not multiply anything."},
    {"topic":"custom-metrics","section":"DogStatsD from Java","question":"A teammate explains the lesson's order-service DogStatsD code. Which of their claims is wrong?","options":["\"The shop prefix makes orders.placed show as shop.orders.placed\"","\"cart.items is sent as a gauge, the cart's size right now\"","\"payment.amount is a distribution, so it gives percentiles\"","\"incrementCounter sends a gauge of the order's total value\""],"correct":3,"explanation":"incrementCounter sends a count (orders placed are things that happened); the amount goes in the payment.amount distribution. The other three claims match the lesson."},
  ] as MasterSeedQuestion[]).map(retireFirst(120)),
};
