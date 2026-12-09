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
      "options": [
        "Which methods burn CPU, allocate memory or sit blocked",
        "Only HTTP status codes",
        "Only logs",
        "Only uptime"
      ],
      "correct": 0,
      "explanation": "Code-level resource use."
    },
    {
      "section": "Why should you know this?",
      "question": "When does the Continuous Profiler run?",
      "options": [
        "All the time, in production, at low overhead",
        "Only on demand in dev",
        "Once a week",
        "Never in production"
      ],
      "correct": 0,
      "explanation": "Always on."
    },
    {
      "section": "Why should you know this?",
      "question": "Why is a profiler better than adding timing logs?",
      "options": [
        "Always on and shows every method without guessing",
        "Logs are illegal",
        "Profilers are free",
        "Logs are faster"
      ],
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
      "options": [
        "Detect",
        "Scope",
        "Find the root cause",
        "Ship"
      ],
      "correct": 2,
      "explanation": "Profiler and traces."
    },
    {
      "section": "The SRE debugging loop",
      "question": "What is the last step?",
      "options": [
        "Detect",
        "Scope",
        "Ignore",
        "Fix and verify with before vs after"
      ],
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
      "options": [
        "CPU profile",
        "Allocations only",
        "None",
        "Wall time or lock profile"
      ],
      "correct": 3,
      "explanation": "Waiting, not computing."
    },
    {
      "section": "Profile types for Java",
      "question": "Typical CPU-profile bugs?",
      "options": [
        "Inefficient loops, regex in hot paths, JSON parsing",
        "Unbounded caches",
        "Slow downstream calls",
        "Exhausted pools"
      ],
      "correct": 0,
      "explanation": "CPU heavy."
    },
    {
      "section": "Profile types for Java",
      "question": "Typical allocation-profile bugs?",
      "options": [
        "Deadlocks",
        "Slow DNS",
        "Locks",
        "String concatenation in loops and big temporary lists"
      ],
      "correct": 3,
      "explanation": "Object churn."
    },
    {
      "section": "Profile types for Java",
      "question": "Typical live-heap bugs?",
      "options": [
        "Regex in hot path",
        "Slow network",
        "Lock contention",
        "Memory leaks and unbounded caches"
      ],
      "correct": 3,
      "explanation": "Retained objects."
    },
    {
      "section": "Profile types for Java",
      "question": "Typical lock-profile bugs?",
      "options": [
        "A synchronized hot method or exhausted thread pool",
        "JSON parsing",
        "Image size",
        "CSS"
      ],
      "correct": 0,
      "explanation": "Waiting threads."
    },
    {
      "section": "Profile types for Java",
      "question": "Typical wall-time bugs?",
      "options": [
        "Slow downstream calls and blocking I/O",
        "Unbounded caches",
        "String concatenation",
        "None"
      ],
      "correct": 0,
      "explanation": "Waiting on others."
    },
    {
      "section": "Hands-on lab: break it, then find it",
      "question": "Which flag enables profiling?",
      "options": [
        "-Ddd.profiling.enabled=true",
        "-Xprof",
        "-Ddd.logs=on",
        "-verbose:gc"
      ],
      "correct": 0,
      "explanation": "Profiler flag."
    },
    {
      "section": "Hands-on lab: break it, then find it",
      "question": "Which environment variable also enables profiling?",
      "options": [
        "DD_PROFILING_ENABLED=true",
        "DD_TRACE=off",
        "PROFILE=1",
        "JAVA_PROF=yes"
      ],
      "correct": 0,
      "explanation": "Env alternative."
    },
    {
      "section": "Hands-on lab: break it, then find it",
      "question": "What does the /cpu endpoint compute?",
      "options": [
        "Nothing",
        "A database query",
        "A file upload",
        "Primes up to 5 million in a loop"
      ],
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
      "options": [
        "Frees memory",
        "Locks a thread",
        "Adds 1 MB byte arrays to a static List on every call",
        "Calls an API"
      ],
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
      "options": [
        "Memory always",
        "Number of hosts",
        "Log volume",
        "The method's share of CPU"
      ],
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
      "options": [
        "Network latency",
        "Which method uses the most CPU",
        "Log errors",
        "Billing"
      ],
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
      "options": [
        "It's idle",
        "That method uses a lot of CPU time",
        "It errored",
        "It's a log"
      ],
      "correct": 1,
      "explanation": "Width = time."
    },
    {
      "section": "The SRE debugging loop",
      "question": "Why line up deploy markers with metrics?",
      "options": [
        "For colour",
        "Required by Datadog",
        "To see if a release caused the change",
        "To reduce cost"
      ],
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
      "options": [
        "A hunch",
        "Restarting once",
        "Deleting alerts",
        "Before vs after comparison"
      ],
      "correct": 3,
      "explanation": "Proof."
    },
    {
      "section": "Why should you know this?",
      "question": "Is the profiler's overhead high?",
      "options": [
        "Yes, never use in prod",
        "It doubles CPU",
        "It stops the app",
        "No, it's low enough for production"
      ],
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
      "options": [
        "Only the time",
        "Nothing",
        "Which endpoint, which method and what % of CPU",
        "The host IP"
      ],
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
      "options": [
        "To see billing",
        "To restart services",
        "To add users",
        "To tie CPU to the endpoint causing it"
      ],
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
      "options": [
        "Read the source only",
        "Ask the team",
        "Restart",
        "Comparison view between versions"
      ],
      "correct": 3,
      "explanation": "Comparison profiler."
    }
  ]
};
