import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "heap-dumps-memory-leaks-and-gc-logs",
  "idPrefix": "jm.heap",
  "questions": [
    {
      "section": "Taking a heap dump",
      "question": "What is a heap dump?",
      "options": ["A list of every live thread", "A summary of GC activity", "A copy of every object in memory", "A histogram of class counts only"],
      "correct": 2,
      "explanation": "Object snapshot."
    },
    {
      "section": "Taking a heap dump",
      "question": "Which jcmd command takes a heap dump?",
      "options": ["jcmd <pid> Thread.print", "jstat -gcutil <pid> /tmp/app.hprof", "jmap -histo <pid> > /tmp/app.hprof", "jcmd <pid> GC.heap_dump /tmp/app.hprof"],
      "correct": 3,
      "explanation": "Heap dump."
    },
    {
      "section": "Taking a heap dump",
      "question": "Which jmap command takes a heap dump?",
      "options": ["jmap -histo:live,file=app.hprof <pid>", "jmap -dump:live,format=b,file=app.hprof <pid>", "jmap -heap -dump:format=b,file=app.hprof <pid>", "jmap -clstats:live,file=app.hprof <pid>"],
      "correct": 1,
      "explanation": "Binary dump."
    },
    {
      "section": "Taking a heap dump",
      "question": "How do you get a heap dump automatically on OOM?",
      "options": ["-Xlog:gc*:file=gc.log", "-XX:+UseG1GC -XX:+DumpOnFail", "-XX:+ExitOnOutOfMemoryError", "-XX:+HeapDumpOnOutOfMemoryError"],
      "correct": 3,
      "explanation": "Dump on failure."
    },
    {
      "section": "Taking a heap dump",
      "question": "What does a heap dump do to the app while it's taken?",
      "options": [
        "Pauses it",
        "Speeds it up",
        "Nothing",
        "Restarts it"
      ],
      "correct": 0,
      "explanation": "Stop-the-world."
    },
    {
      "section": "Taking a heap dump",
      "question": "Roughly how big is a heap dump file?",
      "options": [
        "A few KB",
        "About the size of the heap",
        "Always 1 GB",
        "Smaller than a log line"
      ],
      "correct": 1,
      "explanation": "Large files."
    },
    {
      "section": "Taking a heap dump",
      "question": "Why handle heap dumps securely?",
      "options": ["They can run as executables", "They delete data when opened", "They may hold passwords and PII", "They're public by default anyway"],
      "correct": 2,
      "explanation": "Sensitive contents."
    },
    {
      "section": "Taking a heap dump",
      "question": "Heap dump file extension in the course?",
      "options": [
        ".hprof",
        ".jtl",
        ".jmx",
        ".gc"
      ],
      "correct": 0,
      "explanation": "HPROF format."
    },
    {
      "section": "The leak signature",
      "question": "What does heap after full GC look like in a leak?",
      "options": [
        "Flat",
        "Dropping to zero",
        "Random spikes only",
        "A rising staircase"
      ],
      "correct": 3,
      "explanation": "Never returns to baseline."
    },
    {
      "section": "The leak signature",
      "question": "How do GC frequency and response time behave during a leak?",
      "options": ["GC runs more often; latency grows", "GC runs less; latency drops", "Neither changes in a leak", "GC stops completely"],
      "correct": 0,
      "explanation": "Pressure builds."
    },
    {
      "section": "The leak signature",
      "question": "Final error of a heap leak?",
      "options": ["OutOfMemoryError: Java heap space", "StackOverflowError from recursion", "NullPointerException on access", "OutOfMemoryError: unable to create thread"],
      "correct": 0,
      "explanation": "Heap exhausted."
    },
    {
      "section": "The leak signature",
      "question": "What is a memory leak in Java?",
      "options": ["Objects the GC frees too early", "Unneeded objects still referenced", "Memory used by the OS file cache", "Objects held only by weak refs"],
      "correct": 1,
      "explanation": "GC can't free them."
    },
    {
      "section": "The leak signature",
      "question": "Which test type best exposes leaks?",
      "options": [
        "Spike",
        "Soak (endurance)",
        "Smoke",
        "Baseline"
      ],
      "correct": 1,
      "explanation": "Time at normal load."
    },
    {
      "section": "Analysis with Eclipse MAT",
      "question": "Which MAT report should you run first?",
      "options": [
        "Thread Overview only",
        "OQL editor",
        "Compare snapshots only",
        "Leak Suspects"
      ],
      "correct": 3,
      "explanation": "Automatic suspects."
    },
    {
      "section": "Analysis with Eclipse MAT",
      "question": "What does the Dominator Tree show?",
      "options": ["Thread states at the dump", "What keeps the most memory alive", "GC pause timings", "Objects by allocation site"],
      "correct": 1,
      "explanation": "Retained memory."
    },
    {
      "section": "Analysis with Eclipse MAT",
      "question": "What is shallow heap?",
      "options": [
        "The object's own size",
        "Memory freed if collected",
        "Total heap",
        "Stack size"
      ],
      "correct": 0,
      "explanation": "Own size."
    },
    {
      "section": "Analysis with Eclipse MAT",
      "question": "What is retained heap?",
      "options": ["The object's own shallow size", "Memory freed if it were collected", "The JVM's maximum heap size", "The size of Metaspace"],
      "correct": 1,
      "explanation": "Kept-alive memory."
    },
    {
      "section": "Analysis with Eclipse MAT",
      "question": "Which matters more for leaks: shallow or retained heap?",
      "options": [
        "Shallow",
        "Neither",
        "Retained",
        "Both equally"
      ],
      "correct": 2,
      "explanation": "Shows what an object keeps alive."
    },
    {
      "section": "Analysis with Eclipse MAT",
      "question": "How do you see who holds a big object?",
      "options": ["Thread Overview in MAT", "The class histogram only", "Delete the object and retry", "Path to GC Roots (no weak refs)"],
      "correct": 3,
      "explanation": "Reference chain."
    },
    {
      "section": "Analysis with Eclipse MAT",
      "question": "Why compare two dumps an hour apart?",
      "options": [
        "To see what grew",
        "To save disk",
        "To fix the leak",
        "To restart the app"
      ],
      "correct": 0,
      "explanation": "Growth analysis."
    },
    {
      "section": "Analysis with Eclipse MAT",
      "question": "A static HashMap retains 2 GB. What does that suggest?",
      "options": ["Healthy, well-sized caching", "A thread deadlock on the map", "A cache with no eviction is leaking", "A network buffer that's backing up"],
      "correct": 2,
      "explanation": "Unbounded cache."
    },
    {
      "section": "Typical causes",
      "question": "Which is a typical leak cause?",
      "options": ["Using local variables in loops", "Creating short-lived objects", "Static map caches with no eviction", "Running with a small heap"],
      "correct": 2,
      "explanation": "Never cleared."
    },
    {
      "section": "Typical causes",
      "question": "Why can listeners cause leaks?",
      "options": ["They run too frequently", "They use no memory at all", "They're added but never removed", "They delete objects early"],
      "correct": 2,
      "explanation": "Lingering references."
    },
    {
      "section": "Typical causes",
      "question": "Why can ThreadLocal leak in servers?",
      "options": ["Values stay on pooled threads that never die", "ThreadLocal is cleared after each request", "Threads die after each request anyway", "ThreadLocal values are stored on disk"],
      "correct": 0,
      "explanation": "Pooled threads."
    },
    {
      "section": "Typical causes",
      "question": "Which other causes are typical?",
      "options": ["Small, short methods across the codebase", "Using immutable strings for every value", "Running the G1 collector under heavy load", "Unbounded queues, big sessions, full result sets"],
      "correct": 3,
      "explanation": "Common patterns."
    },
    {
      "section": "GC log analysis",
      "question": "Which sites/tools analyze GC logs?",
      "options": [
        "fastThread.io only",
        "Lighthouse",
        "GCeasy.io or GCViewer",
        "Taurus"
      ],
      "correct": 2,
      "explanation": "GC tools."
    },
    {
      "section": "GC log analysis",
      "question": "What GC throughput should you aim for?",
      "options": ["Under 10% outside GC", "Over 95% of time not in GC", "Exactly 50% in GC", "0% — GC should never run"],
      "correct": 1,
      "explanation": "Little GC overhead."
    },
    {
      "section": "GC log analysis",
      "question": "What should you check in a GC log?",
      "options": ["Only the log file's size", "Throughput, max pause, heap-after-GC", "The HTTP status codes logged", "Which threads triggered GC"],
      "correct": 1,
      "explanation": "Key signals."
    },
    {
      "section": "GC log analysis",
      "question": "GC throughput of 80% means?",
      "options": ["Excellent — near optimal", "No GC is happening", "Perfectly tuned for load", "20% of time in GC — too high"],
      "correct": 3,
      "explanation": "Overhead."
    },
    {
      "section": "Hands-on lab: find the leak",
      "question": "What does /leak do?",
      "options": ["Frees memory on each call", "Locks a thread for 30 seconds", "Adds 100 KB arrays to a static list", "Runs a slow database query"],
      "correct": 2,
      "explanation": "Never released."
    },
    {
      "section": "Hands-on lab: find the leak",
      "question": "Which heap size does the lab app use?",
      "options": [
        "-Xmx512m",
        "-Xmx64g",
        "No limit",
        "-Xmx1m"
      ],
      "correct": 0,
      "explanation": "Small heap to fail fast."
    },
    {
      "section": "Hands-on lab: find the leak",
      "question": "How many users run against /leak?",
      "options": ["1 user for one second", "20, until OutOfMemoryError", "5,000 for an hour", "None — it's called manually"],
      "correct": 1,
      "explanation": "Lab load."
    },
    {
      "section": "Hands-on lab: find the leak",
      "question": "What do you find in MAT's Leak Suspects?",
      "options": ["The JMeter script that caused it", "A deadlock between two threads", "The GC algorithm being used", "CACHE and its path to GC roots"],
      "correct": 3,
      "explanation": "The static list."
    },
    {
      "section": "Hands-on lab: find the leak",
      "question": "Which tool watches the heap live during the lab?",
      "options": [
        "VisualVM",
        "Lighthouse",
        "Excel",
        "Grafana only"
      ],
      "correct": 0,
      "explanation": "Live heap."
    },
    {
      "section": "Hands-on lab: find the leak",
      "question": "What pattern appears in GCeasy for /leak?",
      "options": [
        "Flat line",
        "Sawtooth returning to baseline",
        "A staircase of rising heap after GC",
        "No data"
      ],
      "correct": 2,
      "explanation": "Leak shape."
    },
    {
      "section": "Interview questions",
      "question": "Response time grows over a soak test. How do you investigate?",
      "options": ["Heap-after-GC, GC logs, two MAT dumps, thread dumps", "Add more users until the slowdown fails clearly", "Restart the app nightly and ignore the trend", "Check CPU usage on the app server and nothing else"],
      "correct": 0,
      "explanation": "Method."
    },
    {
      "section": "Interview questions",
      "question": "What is a memory leak in Java if there is a GC?",
      "options": ["Impossible — the GC prevents it", "Objects that are freed too early", "Unneeded objects still referenced", "Native memory used by the OS"],
      "correct": 2,
      "explanation": "Reachability."
    },
    {
      "section": "The leak signature",
      "question": "A healthy heap graph usually looks like?",
      "options": ["A steady staircase going upward", "A flat line at zero usage", "A sawtooth back to a stable baseline", "A constant line at 100% heap"],
      "correct": 2,
      "explanation": "Normal GC."
    },
    {
      "section": "Analysis with Eclipse MAT",
      "question": "Why exclude weak references in Path to GC Roots?",
      "options": ["They're not allowed in dumps", "They're always the leak", "MAT can't display them", "They don't prevent collection"],
      "correct": 3,
      "explanation": "Strong refs matter."
    },
    {
      "section": "Typical causes",
      "question": "Loading a whole 5-million-row result set into memory risks?",
      "options": [
        "Faster queries",
        "Smaller heap use",
        "Running out of heap",
        "Fewer GCs"
      ],
      "correct": 2,
      "explanation": "Stream or page instead."
    },
    {
      "section": "Taking a heap dump",
      "question": "What does 'live' mean in jmap -dump:live?",
      "options": ["Live network data is included", "Only reachable objects (forces a GC)", "Only the running threads' stacks", "The dump is left uncompressed"],
      "correct": 1,
      "explanation": "Reachable objects."
    },
    {
      "section": "GC log analysis",
      "question": "Why is max pause time important?",
      "options": ["It isn't important at all", "Long pauses freeze requests", "It shows the heap size", "It shows the thread count"],
      "correct": 1,
      "explanation": "Latency impact."
    },
    {
      "section": "Analysis with Eclipse MAT",
      "question": "Which view lists object counts by class?",
      "options": [
        "Dominator Tree only",
        "Thread Overview",
        "Histogram",
        "OQL only"
      ],
      "correct": 2,
      "explanation": "Class histogram."
    },
    {
      "section": "Typical causes",
      "question": "Oversized session objects cause?",
      "options": ["Faster logins for users", "High memory per user that adds up", "Lower memory use overall", "Nothing noticeable at all"],
      "correct": 1,
      "explanation": "Per-user memory."
    },
    {
      "section": "The leak signature",
      "question": "OutOfMemoryError: Metaspace relates to what?",
      "options": ["Objects on the Java heap", "Thread stack sizes", "Class metadata growth", "Running out of disk"],
      "correct": 2,
      "explanation": "Different area."
    },
    {
      "section": "Taking a heap dump",
      "question": "Where do -XX:HeapDumpPath dumps go?",
      "options": ["The given directory, e.g. /tmp", "Always the user's desktop", "The JMeter install folder", "Nowhere unless jcmd is run"],
      "correct": 0,
      "explanation": "Dump location."
    },
    {
      "section": "GC log analysis",
      "question": "Which flag pair enables a GC log and dump on OOM?",
      "options": ["-Xss512k and -XX:+PrintGCDetails", "-ea and -XX:+PrintGCDetails -Xloggc:gc.log", "-XX:+UseG1GC and -XX:+ExitOnOutOfMemoryError", "-Xlog:gc*:file=gc.log and -XX:+HeapDumpOnOutOfMemoryError"],
      "correct": 3,
      "explanation": "Diagnostics flags."
    },
    {
      "section": "Analysis with Eclipse MAT",
      "question": "MAT stands for?",
      "options": [
        "Metric Aggregation Tool",
        "Monitoring Agent Toolkit",
        "Multi-Agent Test",
        "Memory Analyzer Tool"
      ],
      "correct": 3,
      "explanation": "Eclipse MAT."
    },
    {
      "section": "Hands-on lab: find the leak",
      "question": "After finding the leak, what proves the fix?",
      "options": ["Restarting the app once", "Deleting the old dump", "A retest: stable heap, no OOM", "Adding more listeners"],
      "correct": 2,
      "explanation": "Before/after evidence."
    },
    {
      "section": "Typical causes",
      "question": "Unbounded queues leak memory when?",
      "options": ["Only when they're empty", "Producers outpace consumers", "When the queue is small", "Never — queues are bounded"],
      "correct": 1,
      "explanation": "Backlog grows."
    }
  ]
};
