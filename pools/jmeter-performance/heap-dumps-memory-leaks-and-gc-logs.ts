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
      "options": [
        "A list of threads",
        "A GC summary",
        "A full copy of every object in memory",
        "A network trace"
      ],
      "correct": 2,
      "explanation": "Object snapshot."
    },
    {
      "section": "Taking a heap dump",
      "question": "Which jcmd command takes a heap dump?",
      "options": [
        "jcmd <pid> Thread.print",
        "jstat -gcutil",
        "jps -l",
        "jcmd <pid> GC.heap_dump /tmp/app.hprof"
      ],
      "correct": 3,
      "explanation": "Heap dump."
    },
    {
      "section": "Taking a heap dump",
      "question": "Which jmap command takes a heap dump?",
      "options": [
        "jmap -threads",
        "jmap -dump:live,format=b,file=app.hprof <pid>",
        "jmap -version",
        "jmap -gc"
      ],
      "correct": 1,
      "explanation": "Binary dump."
    },
    {
      "section": "Taking a heap dump",
      "question": "How do you get a heap dump automatically on OOM?",
      "options": [
        "-Xlog:gc",
        "-XX:+UseG1GC",
        "-Xss512k",
        "-XX:+HeapDumpOnOutOfMemoryError"
      ],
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
      "options": [
        "They are executable",
        "They delete data",
        "They may contain passwords and personal data",
        "They are public anyway"
      ],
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
      "options": [
        "GC runs more often and response times grow",
        "Both drop",
        "No change",
        "GC stops"
      ],
      "correct": 0,
      "explanation": "Pressure builds."
    },
    {
      "section": "The leak signature",
      "question": "Final error of a heap leak?",
      "options": [
        "java.lang.OutOfMemoryError: Java heap space",
        "StackOverflowError",
        "NullPointerException",
        "ClassNotFoundException"
      ],
      "correct": 0,
      "explanation": "Heap exhausted."
    },
    {
      "section": "The leak signature",
      "question": "What is a memory leak in Java?",
      "options": [
        "Objects the GC frees",
        "Objects no longer needed but still referenced",
        "A disk problem",
        "A network timeout"
      ],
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
      "options": [
        "Thread states",
        "Objects that keep the most memory alive",
        "GC timings",
        "HTTP calls"
      ],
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
      "options": [
        "The object's own size",
        "Memory freed if that object were collected",
        "The JVM max heap",
        "Metaspace size"
      ],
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
      "options": [
        "Thread Overview",
        "Histogram only",
        "Delete it",
        "Path to GC Roots (excluding weak references)"
      ],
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
      "options": [
        "Healthy caching",
        "A thread deadlock",
        "A cache with no eviction is leaking",
        "A network issue"
      ],
      "correct": 2,
      "explanation": "Unbounded cache."
    },
    {
      "section": "Typical causes",
      "question": "Which is a typical leak cause?",
      "options": [
        "Using local variables",
        "Short-lived objects",
        "Static maps used as caches with no eviction",
        "Small heaps"
      ],
      "correct": 2,
      "explanation": "Never cleared."
    },
    {
      "section": "Typical causes",
      "question": "Why can listeners cause leaks?",
      "options": [
        "They run too fast",
        "They use no memory",
        "They're registered but never removed",
        "They delete objects"
      ],
      "correct": 2,
      "explanation": "Lingering references."
    },
    {
      "section": "Typical causes",
      "question": "Why can ThreadLocal leak in servers?",
      "options": [
        "Values stay attached to pooled threads that live forever",
        "ThreadLocal is always cleared",
        "Threads die after each request",
        "It uses disk"
      ],
      "correct": 0,
      "explanation": "Pooled threads."
    },
    {
      "section": "Typical causes",
      "question": "Which other causes are typical?",
      "options": [
        "Small methods",
        "Immutable strings",
        "Using G1",
        "Unbounded queues, huge sessions, loading whole result sets"
      ],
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
      "options": [
        "Under 10%",
        "Over 95% of time not in GC",
        "Exactly 50%",
        "0%"
      ],
      "correct": 1,
      "explanation": "Little GC overhead."
    },
    {
      "section": "GC log analysis",
      "question": "What should you check in a GC log?",
      "options": [
        "Only the file size",
        "Throughput, max pause and heap-after-GC trend",
        "HTTP codes",
        "CSS"
      ],
      "correct": 1,
      "explanation": "Key signals."
    },
    {
      "section": "GC log analysis",
      "question": "GC throughput of 80% means?",
      "options": [
        "Excellent",
        "No GC",
        "Perfect tuning",
        "20% of time is spent in GC — too high"
      ],
      "correct": 3,
      "explanation": "Overhead."
    },
    {
      "section": "Hands-on lab: find the leak",
      "question": "What does /leak do?",
      "options": [
        "Frees memory",
        "Locks a thread",
        "Adds 100 KB byte arrays to a static list on every call",
        "Calls the database"
      ],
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
      "options": [
        "1 for a second",
        "20, until OutOfMemoryError",
        "5,000",
        "None"
      ],
      "correct": 1,
      "explanation": "Lab load."
    },
    {
      "section": "Hands-on lab: find the leak",
      "question": "What do you find in MAT's Leak Suspects?",
      "options": [
        "The JMeter script",
        "A deadlock",
        "The GC algorithm",
        "CACHE and its path to GC roots"
      ],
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
      "options": [
        "Check heap-after-GC and GC logs, compare two heap dumps in MAT, check thread dumps",
        "Add more users",
        "Restart and ignore",
        "Only check CPU"
      ],
      "correct": 0,
      "explanation": "Method."
    },
    {
      "section": "Interview questions",
      "question": "What is a memory leak in Java if there is a GC?",
      "options": [
        "Impossible in Java",
        "Objects freed too early",
        "Unneeded objects still referenced so the GC can't free them",
        "A disk issue"
      ],
      "correct": 2,
      "explanation": "Reachability."
    },
    {
      "section": "The leak signature",
      "question": "A healthy heap graph usually looks like?",
      "options": [
        "A steady staircase upward",
        "Flat zero",
        "A sawtooth returning to a stable baseline after GC",
        "Constant 100%"
      ],
      "correct": 2,
      "explanation": "Normal GC."
    },
    {
      "section": "Analysis with Eclipse MAT",
      "question": "Why exclude weak references in Path to GC Roots?",
      "options": [
        "They're illegal",
        "They're the leak always",
        "MAT can't show them",
        "Weak references don't prevent collection"
      ],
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
      "options": [
        "Live network data",
        "Only reachable objects are dumped (forces a GC)",
        "Running threads",
        "Uncompressed"
      ],
      "correct": 1,
      "explanation": "Reachable objects."
    },
    {
      "section": "GC log analysis",
      "question": "Why is max pause time important?",
      "options": [
        "It's not important",
        "Long pauses freeze request processing",
        "It shows heap size",
        "It shows thread count"
      ],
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
      "options": [
        "Faster logins",
        "High memory per user that adds up under load",
        "Lower memory",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Per-user memory."
    },
    {
      "section": "The leak signature",
      "question": "OutOfMemoryError: Metaspace relates to what?",
      "options": [
        "Java heap objects",
        "Thread stacks",
        "Class metadata growth, not object heap",
        "Disk space"
      ],
      "correct": 2,
      "explanation": "Different area."
    },
    {
      "section": "Taking a heap dump",
      "question": "Where do -XX:HeapDumpPath dumps go?",
      "options": [
        "The directory given, e.g. /tmp",
        "Always the desktop",
        "The JMeter folder",
        "Nowhere"
      ],
      "correct": 0,
      "explanation": "Dump location."
    },
    {
      "section": "GC log analysis",
      "question": "Which flag pair enables a GC log and dump on OOM?",
      "options": [
        "-Xss and -Xmn",
        "-ea and -da",
        "-server and -client",
        "-Xlog:gc*:file=gc.log and -XX:+HeapDumpOnOutOfMemoryError"
      ],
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
      "options": [
        "Restarting once",
        "Deleting the dump",
        "A retest showing a stable heap and no OOM",
        "Adding listeners"
      ],
      "correct": 2,
      "explanation": "Before/after evidence."
    },
    {
      "section": "Typical causes",
      "question": "Unbounded queues leak memory when?",
      "options": [
        "Always empty",
        "Producers add faster than consumers remove",
        "When small",
        "Never"
      ],
      "correct": 1,
      "explanation": "Backlog grows."
    }
  ]
};
