import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "continuous-profiler",
  "idPrefix": "dd.prof",
  "questions": ([
    {
      "section": "Why should you know this?",
      "question": "What does the profiler show?",
      "options": ["Which methods burn CPU, allocate memory or sit blocked", "Only the HTTP status codes each endpoint returns", "Only the log lines written by each service", "Only uptime and restarts for each host"],
      "correct": 0,
      "explanation": "Code-level resource use."
    },
    {
      "section": "Why should you know this?",
      "question": "When does the Continuous Profiler run?",
      "options": ["All the time, in production, at low overhead", "Only on demand, in development environments", "Once a week, during a scheduled window", "Never in production, only in staging"],
      "correct": 0,
      "explanation": "Always on."
    },
    {
      "section": "Why should you know this?",
      "question": "Why is a profiler better than adding timing logs?",
      "options": ["Always on and shows every method without guessing", "Timing logs are not allowed in production code", "Profilers are free, while logs are billed", "Timing logs are faster to read than profiles"],
      "correct": 0,
      "explanation": "No guesswork."
    },
    {
      "section": "The SRE debugging loop",
      "question": "What is the first step of the SRE loop?",
      "options": [
        "Fix",
        "Scope",
        "Correlate",
        "Detect"
      ],
      "correct": 3,
      "explanation": "Symptom appears."
    },
    {
      "section": "The SRE debugging loop",
      "question": "Which step asks which service, version, hosts and since when?",
      "options": [
        "Detect",
        "Fix",
        "Scope",
        "Verify"
      ],
      "correct": 2,
      "explanation": "Narrow down."
    },
    {
      "section": "The SRE debugging loop",
      "question": "Which step lines up metrics, traces, logs and deploy markers?",
      "options": [
        "Detect",
        "Scope",
        "Fix",
        "Correlate"
      ],
      "correct": 3,
      "explanation": "Same time range."
    },
    {
      "section": "The SRE debugging loop",
      "question": "Which step finds the method or query?",
      "options": ["Detect the problem from an alert", "Scope it to a service and time range", "Find the root cause", "Ship the change once it's tested"],
      "correct": 2,
      "explanation": "Profiler and traces."
    },
    {
      "section": "The SRE debugging loop",
      "question": "What is the last step?",
      "options": ["Detect the problem from an alert", "Scope it to a service and time window", "Ignore it if the alert auto-resolves", "Fix and verify with before vs after"],
      "correct": 3,
      "explanation": "Confirm."
    },
    {
      "section": "The SRE debugging loop",
      "question": "Which tool helps scope by version and host?",
      "options": [
        "Screenshots",
        "Tags",
        "Emails",
        "Spreadsheets"
      ],
      "correct": 1,
      "explanation": "Tag filtering."
    },
    {
      "section": "Profile types for Java",
      "question": "Which profile finds methods using CPU time?",
      "options": [
        "Live heap",
        "CPU",
        "Allocations",
        "Lock"
      ],
      "correct": 1,
      "explanation": "CPU profile."
    },
    {
      "section": "Profile types for Java",
      "question": "Which profile finds code creating the most objects?",
      "options": [
        "CPU",
        "Wall time",
        "Lock",
        "Allocations"
      ],
      "correct": 3,
      "explanation": "Allocation profile."
    },
    {
      "section": "Profile types for Java",
      "question": "Which profile finds a memory leak?",
      "options": [
        "CPU",
        "Wall time",
        "Lock",
        "Live heap"
      ],
      "correct": 3,
      "explanation": "Objects that stay."
    },
    {
      "section": "Profile types for Java",
      "question": "Which profile finds threads waiting on locks?",
      "options": [
        "Lock / thread",
        "Allocations",
        "CPU",
        "Live heap"
      ],
      "correct": 0,
      "explanation": "Contention."
    },
    {
      "section": "Profile types for Java",
      "question": "Which profile finds time waiting, not computing?",
      "options": [
        "CPU",
        "Wall time / I/O",
        "Allocations",
        "Live heap"
      ],
      "correct": 1,
      "explanation": "Waiting time."
    },
    {
      "section": "Profile types for Java",
      "question": "High latency but low CPU. Which profile first?",
      "options": ["CPU profile, sorted by self time", "Allocation profile only", "None — profiles won't help here", "Wall time or lock profile"],
      "correct": 3,
      "explanation": "Waiting, not computing."
    },
    {
      "section": "Profile types for Java",
      "question": "Typical CPU-profile bugs?",
      "options": ["Inefficient loops, hot-path regex, JSON parsing", "Unbounded caches that keep growing over time", "Slow calls to downstream services and APIs", "Exhausted database connection or thread pools"],
      "correct": 0,
      "explanation": "CPU heavy."
    },
    {
      "section": "Profile types for Java",
      "question": "Typical allocation-profile bugs?",
      "options": ["Deadlocks between two worker threads", "Slow DNS lookups to other services", "Lock contention on a hot method", "String concatenation in loops, big temp lists"],
      "correct": 3,
      "explanation": "Object churn."
    },
    {
      "section": "Profile types for Java",
      "question": "Typical live-heap bugs?",
      "options": ["Regex compiled inside a hot path", "Slow network calls to downstream APIs", "Lock contention on synchronized code", "Memory leaks and unbounded caches"],
      "correct": 3,
      "explanation": "Retained objects."
    },
    {
      "section": "Profile types for Java",
      "question": "Typical lock-profile bugs?",
      "options": ["A synchronized hot method or full thread pool", "JSON parsing inside a hot request-handling loop", "Large container images that slow down startup", "CSS rendering delays in the frontend pages"],
      "correct": 0,
      "explanation": "Waiting threads."
    },
    {
      "section": "Profile types for Java",
      "question": "Typical wall-time bugs?",
      "options": ["Slow downstream calls and blocking I/O", "Unbounded caches that keep growing", "String concatenation inside loops", "None — wall time rarely shows bugs"],
      "correct": 0,
      "explanation": "Waiting on others."
    },
    {
      "section": "Hands-on lab: break it, then find it",
      "question": "Which flag enables profiling?",
      "options": ["-Ddd.profiling.enabled=true", "-Xprof -Ddd.profiler=on", "-Ddd.logs.injection=true", "-verbose:gc -Ddd.profiling=on"],
      "correct": 0,
      "explanation": "Profiler flag."
    },
    {
      "section": "Hands-on lab: break it, then find it",
      "question": "Which environment variable also enables profiling?",
      "options": ["DD_PROFILING_ENABLED=true", "DD_TRACE_ENABLED=false", "PROFILE_ENABLED=1", "JAVA_PROFILER=datadog"],
      "correct": 0,
      "explanation": "Env alternative."
    },
    {
      "section": "Hands-on lab: break it, then find it",
      "question": "What does the /cpu endpoint compute?",
      "options": ["Nothing — it returns a fixed response", "A slow query against the database", "A file upload to object storage", "Primes up to 5 million in a loop"],
      "correct": 3,
      "explanation": "CPU burn."
    },
    {
      "section": "Hands-on lab: break it, then find it",
      "question": "Where do you find the CPU flame graph?",
      "options": [
        "Logs > Explorer",
        "Host Map",
        "Synthetics",
        "APM > Profiles"
      ],
      "correct": 3,
      "explanation": "Profiles view."
    },
    {
      "section": "Hands-on lab: break it, then find it",
      "question": "Which feature shows CPU per endpoint?",
      "options": [
        "Synthetics",
        "Notebooks",
        "Archives",
        "Endpoint Profiling"
      ],
      "correct": 3,
      "explanation": "Per endpoint."
    },
    {
      "section": "Hands-on lab: break it, then find it",
      "question": "What does /leak do?",
      "options": ["Frees the memory held by earlier calls to it", "Locks a worker thread until the call ends", "Adds 1 MB arrays to a static List on each call", "Calls an external API with several retries"],
      "correct": 2,
      "explanation": "Leak simulation."
    },
    {
      "section": "Hands-on lab: break it, then find it",
      "question": "Which heap size makes the leak crash quickly?",
      "options": [
        "-Xmx64g",
        "No limit",
        "-Xmx256m",
        "-Xmx1t"
      ],
      "correct": 2,
      "explanation": "Small heap."
    },
    {
      "section": "Hands-on lab: break it, then find it",
      "question": "Which JVM metric climbs during the leak?",
      "options": [
        "system.disk.free",
        "trace.http.request.hits",
        "jvm.heap_memory",
        "aws.ec2.cpuutilization"
      ],
      "correct": 2,
      "explanation": "Heap metric."
    },
    {
      "section": "Hands-on lab: break it, then find it",
      "question": "How many requests share the synchronized method in /lock?",
      "options": [
        "20",
        "1",
        "2,000",
        "0"
      ],
      "correct": 0,
      "explanation": "Contention."
    },
    {
      "section": "Hands-on lab: break it, then find it",
      "question": "How long does the /lock method sleep?",
      "options": [
        "500 ms",
        "5 ms",
        "5 minutes",
        "No sleep"
      ],
      "correct": 0,
      "explanation": "Holding the lock."
    },
    {
      "section": "Hands-on lab: break it, then find it",
      "question": "Which tag makes the comparison view useful after a deploy?",
      "options": [
        "version",
        "host",
        "team",
        "region"
      ],
      "correct": 0,
      "explanation": "Compare releases."
    },
    {
      "section": "Hands-on lab: break it, then find it",
      "question": "Which versions are compared in the lab?",
      "options": [
        "1 vs 100",
        "Only latest",
        "None",
        "1.0.0 vs 1.1.0"
      ],
      "correct": 3,
      "explanation": "Release regression."
    },
    {
      "section": "Hands-on lab: break it, then find it",
      "question": "What should drop after fixing /cpu?",
      "options": ["Memory use, in every case", "The number of hosts needed", "The service's log volume", "The method's share of CPU"],
      "correct": 3,
      "explanation": "Verify fix."
    },
    {
      "section": "Hands-on lab: break it, then find it",
      "question": "Which view ranks endpoints by CPU and wall time?",
      "options": [
        "Service Map only",
        "Host Map",
        "Billing",
        "Endpoint Profiling"
      ],
      "correct": 3,
      "explanation": "Slow APIs."
    },
    {
      "section": "Why should you know this?",
      "question": "CPU sits at 95%. What does the CPU flame graph show?",
      "options": ["Network latency between services", "Which method uses the most CPU", "Log errors per method", "Billing per method"],
      "correct": 1,
      "explanation": "Hot method."
    },
    {
      "section": "Why should you know this?",
      "question": "A service OOMs every few hours. Which profile helps?",
      "options": [
        "Live heap",
        "CPU",
        "Wall time",
        "Synthetic tests"
      ],
      "correct": 0,
      "explanation": "Retained objects."
    },
    {
      "section": "Profile types for Java",
      "question": "A wide frame in a CPU flame graph means?",
      "options": ["That method is idle most of the time", "That method uses a lot of CPU time", "That method threw an error", "That frame is a log line"],
      "correct": 1,
      "explanation": "Width = time."
    },
    {
      "section": "The SRE debugging loop",
      "question": "Why line up deploy markers with metrics?",
      "options": ["To colour graphs by release", "Datadog requires deploy markers", "To see if a release caused the change", "To reduce monitoring cost"],
      "correct": 2,
      "explanation": "Change correlation."
    },
    {
      "section": "Profile types for Java",
      "question": "Regex compiled inside a hot loop shows up where?",
      "options": [
        "Live heap only",
        "Lock profile",
        "Wall time only",
        "CPU profile"
      ],
      "correct": 3,
      "explanation": "CPU cost."
    },
    {
      "section": "Profile types for Java",
      "question": "An unbounded cache shows up where?",
      "options": [
        "CPU profile only",
        "Lock profile",
        "Live heap profile",
        "Synthetics"
      ],
      "correct": 2,
      "explanation": "Growing memory."
    },
    {
      "section": "Profile types for Java",
      "question": "Threads waiting on a downstream HTTP call show up where?",
      "options": [
        "Allocations profile",
        "Live heap",
        "CPU only",
        "Wall time profile"
      ],
      "correct": 3,
      "explanation": "Waiting."
    },
    {
      "section": "The SRE debugging loop",
      "question": "What evidence verifies a fix?",
      "options": ["A hunch that it's now quicker", "Restarting the service once", "Deleting the alert that fired", "Before vs after comparison"],
      "correct": 3,
      "explanation": "Proof."
    },
    {
      "section": "Why should you know this?",
      "question": "Is the profiler's overhead high?",
      "options": ["Yes — never use it in production", "It roughly doubles CPU usage", "It pauses the app while sampling", "No, it's low enough for production"],
      "correct": 3,
      "explanation": "Low overhead."
    },
    {
      "section": "Profile types for Java",
      "question": "Which profile would show a synchronized logger slowing requests?",
      "options": [
        "Lock profile",
        "Live heap",
        "Allocations",
        "None"
      ],
      "correct": 0,
      "explanation": "Contention."
    },
    {
      "section": "Hands-on lab: break it, then find it",
      "question": "What do you write down for the CPU spike?",
      "options": ["Only the time the spike started", "Nothing — the profile is enough", "The endpoint, the method and its % of CPU", "The host IP of the busy instance"],
      "correct": 2,
      "explanation": "Root cause notes."
    },
    {
      "section": "Profile types for Java",
      "question": "String concatenation in a loop mainly increases what?",
      "options": [
        "Allocations",
        "Lock waits",
        "Network calls",
        "Disk writes"
      ],
      "correct": 0,
      "explanation": "Object churn."
    },
    {
      "section": "The SRE debugging loop",
      "question": "Alert: p99 up after deploy. Which step uses the version tag?",
      "options": [
        "Scope",
        "Detect",
        "Fix",
        "Ignore"
      ],
      "correct": 0,
      "explanation": "Narrow by version."
    },
    {
      "section": "Hands-on lab: break it, then find it",
      "question": "Why use Endpoint Profiling during a CPU spike?",
      "options": ["To see the bill for each endpoint", "To restart services under load", "To add users to the profiler view", "To tie CPU to the endpoint causing it"],
      "correct": 3,
      "explanation": "Attribution."
    },
    {
      "section": "Profile types for Java",
      "question": "Which profile would show heavy JSON parsing?",
      "options": [
        "Live heap",
        "CPU",
        "Lock",
        "Wall time"
      ],
      "correct": 1,
      "explanation": "CPU-bound parsing."
    },
    {
      "section": "Why should you know this?",
      "question": "After a deploy, how do you prove the hot method was fixed?",
      "options": ["Read the changed source code only", "Ask the team whether it's fixed", "Restart the service and watch CPU", "Comparison view between versions"],
      "correct": 3,
      "explanation": "Comparison profiler."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"The on-call engineer sees this. What is the best next step?","options":["Add timing logs around every method and redeploy","Dig into applyDiscounts, the method using 60% of CPU","Check the live heap profile for a class holding memory","Restart the hosts and watch whether the CPU drops"],"correct":1,"explanation":"The CPU flame graph already points to one method using 60% of the CPU, which is exactly the lesson's first use case. Timing logs would only make you guess again.","code":"Alert:    order-service CPU at 95% for 5 min\nNew errors in logs: none\nCPU flame graph, last 15 min:\n  OrderService.applyDiscounts   60%\n  JsonMapper.read               12%\n  everything else               28%"},
    {"section":"Why should you know this?","question":"Which profile answers \"which class is holding the memory\" here?","options":["The allocations profile","The CPU profile","The live heap profile","The wall time / I/O profile"],"correct":2,"explanation":"A crash with OutOfMemoryError every few hours is the live heap use case: it shows the objects that stay in memory and which class holds them. Allocations shows who creates objects, not who keeps them.","code":"order-service restarts in the last 12 hours:\n  02:10  java.lang.OutOfMemoryError: Java heap space\n  05:40  java.lang.OutOfMemoryError: Java heap space\n  09:05  java.lang.OutOfMemoryError: Java heap space\nCPU between crashes:      20-30%\nLatency between crashes:  normal"},
    {"section":"Why should you know this?","question":"What does this comparison view prove?","options":["Release 1.1.0 fixed the hot PrimeService.compute method","Release 1.1.0 made JsonMapper.read the new hot method","Release 1.1.0 made OrderController.list much slower","Release 1.1.0 changed nothing, as list stays at 9%"],"correct":0,"explanation":"compute fell from 58% to 4% of CPU between the versions while the others barely moved, so the new version fixed the hot method. That is the comparison-view use case.","code":"Comparison view, order-service, CPU profile\n                          version:1.0.0   version:1.1.0\nPrimeService.compute           58%             4%\nOrderController.list            9%             9%\nJsonMapper.read                 7%             8%"},
    {"section":"Why should you know this?","question":"A teammate wants to add timing logs instead of using the profiler. Which argument from the lesson favours the profiler?","options":["Timing logs are not allowed to run in production code","It is always on and shows every method, so no guessing","It captures the arguments each method was called with","Timing logs only work in staging, never in production"],"correct":1,"explanation":"The lesson says a profiler beats timing logs because it is always on and shows every method without guessing where to put the logs. Capturing arguments is Dynamic Instrumentation, not the profiler."},
    {"section":"Why should you know this?","question":"Which statement about the Continuous Profiler is false?","options":["It shows which Java methods burn CPU","It shows which methods sit blocked","It runs in production at low overhead","It is switched on only during an incident"],"correct":3,"explanation":"The profiler runs all the time, in production, at low overhead, so the data is already there when an incident starts. It shows CPU, memory allocation and blocking per method."},
    {"section":"Why should you know this?","question":"A developer adds these logs to hunt a CPU spike. What weakness does the profiler avoid?","options":["The log line runs before the timings are computed","currentTimeMillis cannot be called in production","Only two calls are timed, so you must guess where to look","The logs measure memory, not the time spent in calls"],"correct":2,"explanation":"Timing logs only cover the calls you chose in advance and need a redeploy for each new guess. The profiler is always on and shows every method without guessing.","code":"long t0 = System.currentTimeMillis();\nList<Order> orders = repo.findOpen();\nlong t1 = System.currentTimeMillis();\nReport report = builder.build(orders);\nlong t2 = System.currentTimeMillis();\nlog.info(\"find={}ms build={}ms\", t1 - t0, t2 - t1);"},
    {"section":"Why should you know this?","question":"In the lesson's first use case, CPU sits at 95%. How much of it does the one method in the flame graph use?","options":["95%","60%","35%","5%"],"correct":1,"explanation":"CPU is at 95% overall and the CPU flame graph points to one method using 60% of it."},
    {"section":"Why should you know this?","question":"What does the lesson suggest instead of this plan?","options":["Add timing logs to every method, not just to six of them","Open the CPU flame graph, which already covers every method","Take the live heap profile and find the class holding memory","Raise the CPU alert threshold to 99% to stop the paging"],"correct":1,"explanation":"The always-on profiler already has CPU data for every method, so the flame graph answers the question now, with no redeploy and no guessing.","code":"Ticket #412\nSymptom:  order-service CPU at 95% since 14:00\nPlan:     1. add timing logs to 6 suspect methods\n          2. redeploy (about 1 hour)\n          3. wait for the spike to happen again\n          4. read the logs and pick the slow method"},
    {"section":"The SRE debugging loop","question":"In which order should these incident notes have happened?","options":["b, d, e, c, a","b, e, d, c, a","e, b, d, c, a","b, e, c, d, a"],"correct":1,"explanation":"Detect (b), Scope (e), Correlate (d), Find the root cause (c), Fix and verify (a). Scoping by service, version and hosts comes before lining up the data.","code":"Incident notes, checkout-service\na) Shipped a fix; compared CPU before vs after\nb) Alert fired: p99 latency up 3x\nc) Profiler: 70% of CPU in TaxCalculator.round\nd) Lined up metrics, traces, logs and deploy markers\ne) Only version:2.4.0, on 3 hosts, since 10:15"},
    {"section":"The SRE debugging loop","question":"Which step of the SRE loop does this note record?","options":["Detect","Correlate","Scope","Fix and verify"],"correct":2,"explanation":"Scope answers which service, which version, which hosts and since when, using tags.","code":"Incident note, 10:32\nservice:  payment-service\nversion:  3.1.0 only (3.0.9 hosts are fine)\nhosts:    pay-04, pay-05\nsince:    10:05"},
    {"section":"The SRE debugging loop","question":"Which step does this timeline belong to, and what does it suggest?","options":["Correlate: the slowdown began right after the 3.1.0 deploy","Detect: the deploy marker is the alert that has just fired","Scope: the latency is limited to the fraud-check hosts only","Fix and verify: release 3.1.0 has already fixed the latency"],"correct":0,"explanation":"Lining up metrics, traces, logs and deploy markers on one time range is the Correlate step, and here the jump starts one minute after the deploy.","code":"10:05  deploy marker: payment-service version 3.1.0\n10:06  p99 latency 180 ms -> 900 ms\n10:06  traces: slow spans in FraudCheck.call\n10:07  logs: \"fraud check timeout\" warnings\n10:07  CPU: unchanged"},
    {"section":"The SRE debugging loop","question":"These numbers come from the fix-and-verify step. What should the engineer conclude?","options":["The fix worked, because a new version has shipped","Close the incident, because CPU is now under 95%","The fix did not work; go back to finding the cause","Verification is not needed, as it's the same method"],"correct":2,"explanation":"Fix and verify means ship, then compare before vs after. Nothing moved, so the root cause was not fixed and the loop continues.","code":"Fix shipped as version 1.4.1\n                       before    after\nCPU (service)            92%      91%\nHot method share         64%      63%\np99 latency            850 ms   840 ms"},
    {"section":"The SRE debugging loop","question":"An engineer goes straight from the alert to reading the flame graphs of all 40 services. Which step was skipped?","options":["Correlate","Fix and verify","Detect","Scope"],"correct":3,"explanation":"Scope narrows the problem to a service, version, hosts and start time with tags, so you only dig into the profile that matters."},
    {"section":"The SRE debugging loop","question":"What does the Detect step start from?","options":["An alert or dashboard symptom such as CPU at 95% or OOM restarts","A CPU flame graph that points at one method using most of the CPU","A before vs after comparison of two versions of the same service","Deploy markers lined up with the traces and logs of the service"],"correct":0,"explanation":"Detect is when an alert or dashboard shows a symptom such as CPU 95%, p99 up or OOM restarts."},
    {"section":"The SRE debugging loop","question":"Which questions does the Scope step ask?","options":["Which method, which line, which thread, which lock?","What failed, what was logged, what was retried?","Who deployed, who approved it, who is on call now?","Which service, which version, which hosts, since when?"],"correct":3,"explanation":"Scope asks which service, which version, which hosts and since when, and answers it with tags."},
    {"section":"The SRE debugging loop","question":"Which tools take the root-cause step down to the method or query?","options":["Deploy markers and dashboards","Alerts and monitor status","The profiler and traces","Tags on hosts and versions"],"correct":2,"explanation":"Find the root cause uses the profiler and traces to get down to the method or query."},
    {"section":"The SRE debugging loop","question":"Which step of the loop is this, and what should the root-cause step look at?","options":["Correlate; then the lock profile","Detect; then the CPU flame graph","Scope; then the wall time profile","Detect; then the live heap profile"],"correct":3,"explanation":"A dashboard showing OOM restarts is the Detect step. Memory that stays until the crash is a live heap problem, not a CPU one.","code":"Dashboard, order-service, last 24h\n  CPU:                 35%\n  p99 latency:         normal\n  restarts:            6\n  restart reason:      java.lang.OutOfMemoryError"},
    {"section":"The SRE debugging loop","question":"Which statement about the SRE debugging loop is false?","options":["Correlate comes before Scope, so all the data is lined up first","Scope uses tags to narrow the service, version and hosts","Fix and verify compares the numbers before and after","Detect starts from an alert or a symptom on a dashboard"],"correct":0,"explanation":"The order is Detect, Scope, Correlate, Find the root cause, Fix and verify. You scope first, then correlate on that service and time range."},
    {"section":"Profile types for Java","question":"This loop runs on every request and CPU is at 95%. Which profile points at it?","options":["Live heap","Lock / thread","CPU","Wall time / I/O"],"correct":2,"explanation":"A regex in a hot path is a typical CPU-profile bug: the pattern is compiled again for every order on every request.","code":"List<Order> valid = new ArrayList<>();\nfor (Order o : orders) {\n    Pattern p = Pattern.compile(\"[A-Z]{3}-\\\\d+\");\n    if (p.matcher(o.code()).matches()) {\n        valid.add(o);\n    }\n}"},
    {"section":"Profile types for Java","question":"Which profile type does the lesson tie this pattern to?","options":["Allocations","Live heap","Lock / thread","Wall time / I/O"],"correct":0,"explanation":"String concatenation in a loop creates a new String on every pass, a typical allocations-profile bug. Those objects do not stay in memory, so live heap is not the place.","code":"String csv = \"\";\nfor (Order o : orders) {\n    csv = csv + o.id() + \",\" + o.total() + \"\\n\";\n}\nreturn csv;"},
    {"section":"Profile types for Java","question":"Keys include the request timestamp and memory grows for days. Which profile shows what holds the memory?","options":["Allocations","Live heap","CPU","Lock / thread"],"correct":1,"explanation":"Every request adds a new key and nothing is removed, an unbounded cache. Objects that stay in memory show up in the live heap profile.","code":"static final Map<String, Report> CACHE = new HashMap<>();\n\nReport get(String key) {\n    return CACHE.computeIfAbsent(key, k -> build(k));\n}\n// key = customerId + \":\" + requestTimestamp"},
    {"section":"Profile types for Java","question":"Under load, latency is high but CPU is low. Which profile shows threads queuing on this method?","options":["CPU","Allocations","Lock / thread","Live heap"],"correct":2,"explanation":"A synchronized hot method lets one thread in at a time, so the others wait on its lock. Threads waiting on locks show up in the lock / thread profile.","code":"public synchronized Price quote(String sku) {\n    Price p = cache.get(sku);\n    if (p == null) {\n        p = pricingClient.fetch(sku);\n        cache.put(sku, p);\n    }\n    return p;\n}"},
    {"section":"Profile types for Java","question":"Which profile should you check, and what is the typical bug?","options":["Wall time / I/O: a slow downstream call","CPU: an inefficient loop in the get method","Live heap: an unbounded cache in the client","Allocations: big temporary lists per request"],"correct":0,"explanation":"High latency with low CPU and no lock waits means time is spent waiting, not computing. The wall time profile shows slow downstream calls and blocking I/O.","code":"Endpoint GET /orders/{id}\n  p99 latency:  2.4 s\n  CPU:          8%\n  lock waits:   none\n  code path:    OrderController.get -> InventoryClient.fetch (HTTP)"},
    {"section":"Profile types for Java","question":"Which of these is a typical allocations-profile bug rather than a live heap one?","options":["Unbounded caches","Memory leaks","Big temporary lists","An exhausted thread pool"],"correct":2,"explanation":"Allocations finds code that creates many objects, such as big temporary lists. Leaks and unbounded caches are objects that stay, so they are live heap bugs; an exhausted pool is a lock / thread bug."},
    {"section":"Profile types for Java","question":"Which profile type lists this as one of its typical bugs?","options":["CPU","Allocations","Live heap","Lock / thread"],"correct":3,"explanation":"An exhausted thread pool is listed under the lock / thread profile, next to a synchronized hot method.","code":"payment-service request pool\n  max threads:     50\n  active threads:  50\n  queued requests: 380\n  CPU:             12%"},
    {"section":"Profile types for Java","question":"CPU sits at 90% while this handler runs. Which profile and typical bug fit?","options":["Wall time: blocking I/O inside the mapper","Live heap: the mapper leaks Order objects","Lock: readValue is a synchronized method","CPU: JSON parsing in a hot path"],"correct":3,"explanation":"JSON parsing is one of the typical CPU-profile bugs, and CPU is the symptom here.","code":"long total = 0;\nfor (String line : lines) {          // 200,000 lines per request\n    Order o = mapper.readValue(line, Order.class);\n    total += o.amount();\n}\nreturn total;"},
    {"section":"Profile types for Java","question":"Which statement about Java profile types is false?","options":["The wall time profile shows time spent waiting","The lock profile shows threads waiting on locks","The live heap profile shows code creating the most objects","The CPU profile shows methods using CPU time"],"correct":2,"explanation":"Code creating the most objects is the allocations profile. Live heap shows the objects that stay in memory."},
    {"section":"Profile types for Java","question":"Which profiles match symptoms A, B and C, in that order?","options":["Allocations, wall time, CPU","Live heap, lock, CPU","Live heap, CPU, lock","CPU, lock, live heap"],"correct":1,"explanation":"A leak is live heap, threads waiting on a lock is the lock profile, and a method burning CPU is the CPU profile. (D would be allocations.)","code":"Service: order-service\nSymptom A: heap grows until OutOfMemoryError\nSymptom B: latency high, CPU low, threads waiting on a lock\nSymptom C: CPU at 95%, one method at 60%\nSymptom D: many short-lived lists created per request"},
    {"section":"Profile types for Java","question":"The CPU profile looks quiet but p99 latency doubled. Why can the CPU profile miss the cause?","options":["The requests are waiting, and waiting is not CPU time","The CPU profile only samples in staging, not in prod","The CPU profile hides all methods under 60% of CPU","The CPU profile leaves out synchronized methods"],"correct":0,"explanation":"Waiting on locks or slow I/O uses no CPU, which is why the lesson says to check wall time or the lock profile first when latency is high but CPU is low."},
    {"section":"Hands-on lab: break it, then find it","question":"You hit this endpoint repeatedly. Where do you find isPrime?","options":["In the live heap profile under APM > Profiles","In the allocations profile under Metrics","In the lock profile under APM > Profiles","In the CPU flame graph under APM > Profiles"],"correct":3,"explanation":"Computing primes up to 5 million burns CPU, and the lab finds the method in the CPU flame graph under APM > Profiles.","code":"@GetMapping(\"/cpu\")\npublic int cpu() {\n    int count = 0;\n    for (int n = 2; n <= 5_000_000; n++) {\n        if (isPrime(n)) count++;\n    }\n    return count;\n}"},
    {"section":"Hands-on lab: break it, then find it","question":"The service runs with -Xmx256m. What happens as /leak keeps being called?","options":["Each array is freed after the call, so the heap stays flat","It crashes after about 256,000 calls, one per KB of heap","It crashes after under 256 calls, as no array is ever freed","It never crashes, because the list stops growing at 256"],"correct":2,"explanation":"Each call adds a 1 MB array to a static list that is never cleared, so less than 256 calls fill a 256 MB heap and the JVM throws OutOfMemoryError.","code":"static final List<byte[]> HOLD = new ArrayList<>();\n\n@GetMapping(\"/leak\")\npublic int leak() {\n    HOLD.add(new byte[1024 * 1024]);\n    return HOLD.size();\n}"},
    {"section":"Hands-on lab: break it, then find it","question":"During the leak exercise you see this. What is the root cause?","options":["The static HOLD list keeps every byte array alive","char[] arrays are leaking from the request logs","-Xmx256m is the bug; a bigger heap fixes it","HashMap$Node entries are filling the heap"],"correct":0,"explanation":"The live heap profile shows byte[] taking almost all of the heap, held by the static list. A bigger heap would only delay the crash.","code":"Live heap profile, order-service, last 1h\n  byte[]          212 MB   held by LeakController.HOLD\n  char[]           14 MB\n  HashMap$Node      6 MB\njvm.heap_memory:  60 MB -> 240 MB  (run with -Xmx256m)"},
    {"section":"Hands-on lab: break it, then find it","question":"20 requests hit /lock at the same moment. Roughly how long does the last one take?","options":["About 500 ms, as all 20 sleep in parallel","About 1 second, as two run at a time","About 10 seconds, as they run one at a time","About 25 ms, as the sleep is shared out"],"correct":2,"explanation":"synchronized lets one thread into slow() at a time, so 20 sleeps of 500 ms run in turn: about 10 seconds for the last request. The others show as waiting threads in the lock profile.","code":"@GetMapping(\"/lock\")\npublic String lock() throws InterruptedException {\n    return slow();\n}\n\nprivate synchronized String slow() throws InterruptedException {\n    Thread.sleep(500);\n    return \"done\";\n}"},
    {"section":"Hands-on lab: break it, then find it","question":"The service starts, but nothing ever shows under APM > Profiles. Which change fixes it?","options":["Change it to -Ddd.version=1.1.0","Remove -Xmx256m from the command","Add -Ddd.profiling.enabled=true","Add -Ddd.env=prod instead of lab"],"correct":2,"explanation":"Profiling is turned on with -Ddd.profiling.enabled=true (or DD_PROFILING_ENABLED=true); the command never sets it.","code":"java -javaagent:dd-java-agent.jar \\\n  -Ddd.service=order-service \\\n  -Ddd.env=lab \\\n  -Ddd.version=1.0.0 \\\n  -Xmx256m \\\n  -jar order-service.jar"},
    {"section":"Hands-on lab: break it, then find it","question":"Why can't the comparison view separate these runs, and what fixes it?","options":["Profiling is off; add DD_PROFILING_ENABLED=true","No version tag; start them with dd.version 1.0.0 and 1.1.0","The heap is too small; add -Xmx256m to both runs","Endpoint Profiling must be turned off for comparisons"],"correct":1,"explanation":"The version tag is what makes the comparison possible. Without dd.version both runs look like the same release.","code":"Run 1 (old /cpu code):\n  java -Ddd.profiling.enabled=true -jar app.jar\nRun 2 (fixed /cpu code):\n  java -Ddd.profiling.enabled=true -jar app.jar\nComparison view > version: [ no versions to pick ]"},
    {"section":"Hands-on lab: break it, then find it","question":"Which endpoint is slow while barely using CPU?","options":["GET /cpu","GET /lock","GET /orders","GET /leak"],"correct":1,"explanation":"/lock uses 1% of CPU but takes 48% of wall time: its threads are waiting on the synchronized method, not computing.","code":"Endpoint Profiling, order-service, last 30 min\n  endpoint       CPU    wall time\n  GET /cpu       71%      22%\n  GET /lock       1%      48%\n  GET /orders     6%      11%\n  GET /leak       2%       3%"},
    {"section":"Hands-on lab: break it, then find it","question":"Which note completes the \"root cause of the spike\" step?","options":["GET /cpu, method isPrime, about 69% of CPU","GET /cpu, method cpu, about 100% of CPU","All endpoints, method isPrime, about 71% of CPU","GET /cpu, no method, CPU share not needed"],"correct":0,"explanation":"The lab asks you to write down which endpoint, which method and what % of CPU. isPrime is where the time goes inside GET /cpu.","code":"CPU spike 14:02-14:09, order-service\nEndpoint Profiling:  GET /cpu   71% of CPU\nCPU flame graph for GET /cpu:\n  PrimeController.cpu          71%\n    PrimeController.isPrime    69%"},
    {"section":"Hands-on lab: break it, then find it","question":"In the leak exercise, which two things do you watch climb until the crash?","options":["The CPU flame graph and the p99 latency","The live heap profile and jvm.heap_memory","The lock profile and the thread count","Endpoint Profiling and the wall time"],"correct":1,"explanation":"The lab says to watch the live heap profile and the jvm.heap_memory metric climb until the OutOfMemoryError."},
    {"section":"Hands-on lab: break it, then find it","question":"Why does the lab start the leaking service with -Xmx256m?","options":["It's the smallest heap the profiler supports","It turns off sampling in the live heap profile","A small heap makes the leak crash soon enough to watch","It makes each array the endpoint adds smaller"],"correct":2,"explanation":"The heap limit only sets how much memory the JVM may use; a small one lets the 1 MB-per-call leak reach OutOfMemoryError quickly during the lab."},
    {"section":"Hands-on lab: break it, then find it","question":"Which setting tags the fixed build for the release-regression step?","options":["-Ddd.profiling.version=1.1.0","-Ddd.env=1.1.0","-Dversion.tag=1.1.0","-Ddd.version=1.1.0"],"correct":3,"explanation":"The lab ships the fix as dd.version=1.1.0 so the comparison view can set it against 1.0.0."},
  ] as SeedQuestion[]).map(retireAt([9,10,11,12,14,27,29,30,32,34,37,43,46,47,49])),
};
