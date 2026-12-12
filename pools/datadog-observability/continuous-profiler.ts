import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "continuous-profiler",
  "idPrefix": "dd.prof",
  "questions": [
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
    }
  ]
};
