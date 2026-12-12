import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "jvm-basics-and-thread-dump-analysis",
  "idPrefix": "jm.thread",
  "questions": [
    {
      "section": "JVM basics",
      "question": "Where do Java objects live?",
      "options": [
        "Metaspace",
        "The heap",
        "The disk",
        "The thread stack only"
      ],
      "correct": 1,
      "explanation": "Object memory."
    },
    {
      "section": "JVM basics",
      "question": "What does the young generation hold?",
      "options": [
        "Class metadata",
        "New objects (Eden and Survivor)",
        "Long-lived objects only",
        "Threads"
      ],
      "correct": 1,
      "explanation": "Short-lived objects."
    },
    {
      "section": "JVM basics",
      "question": "What does the old generation hold?",
      "options": [
        "Long-lived objects",
        "New objects",
        "Class metadata",
        "Network buffers"
      ],
      "correct": 0,
      "explanation": "Tenured objects."
    },
    {
      "section": "JVM basics",
      "question": "What holds class metadata outside the heap?",
      "options": [
        "Eden",
        "Old gen",
        "Metaspace",
        "Survivor"
      ],
      "correct": 2,
      "explanation": "Metadata area."
    },
    {
      "section": "JVM basics",
      "question": "Which GC is fast and cleans the young generation?",
      "options": [
        "Full GC",
        "Major GC only",
        "Minor GC",
        "Manual GC"
      ],
      "correct": 2,
      "explanation": "Young collection."
    },
    {
      "section": "JVM basics",
      "question": "Which GC is slower and may pause the app?",
      "options": [
        "Minor GC",
        "No GC",
        "Eden GC",
        "Major/full GC"
      ],
      "correct": 3,
      "explanation": "Old gen collection."
    },
    {
      "section": "JVM basics",
      "question": "Modern default garbage collector?",
      "options": [
        "Serial only",
        "G1",
        "CMS always",
        "None"
      ],
      "correct": 1,
      "explanation": "G1 is default."
    },
    {
      "section": "JVM basics",
      "question": "Which collectors give very short pauses?",
      "options": [
        "Serial and Parallel",
        "CMS only",
        "Epsilon only",
        "ZGC and Shenandoah"
      ],
      "correct": 3,
      "explanation": "Low-latency GCs."
    },
    {
      "section": "JVM basics",
      "question": "What do -Xms and -Xmx set?",
      "options": ["Initial and maximum heap size", "Initial and maximum thread count", "GC logging start and stop", "Min and max stack size"],
      "correct": 0,
      "explanation": "Heap flags."
    },
    {
      "section": "JVM basics",
      "question": "Which flag logs GC on Java 11+?",
      "options": [
        "-verbose:class",
        "-Xlog:gc*:file=gc.log",
        "-Xss1m",
        "-ea"
      ],
      "correct": 1,
      "explanation": "Unified logging."
    },
    {
      "section": "JVM basics",
      "question": "What happens when all request threads in Tomcat are busy?",
      "options": [
        "They're dropped silently",
        "New requests queue",
        "The JVM restarts",
        "They're cached"
      ],
      "correct": 1,
      "explanation": "Pool exhaustion."
    },
    {
      "section": "JVM basics",
      "question": "Tomcat maxThreads=200 means?",
      "options": ["A 200 MB heap for the threads", "A hard cap of 200 TPS", "Up to 200 requests at once", "At most 200 users per day"],
      "correct": 2,
      "explanation": "Thread pool size."
    },
    {
      "section": "Taking thread dumps",
      "question": "What is a thread dump?",
      "options": ["A copy of every heap object", "A log of GC events", "A packet capture", "Every thread's state and stack"],
      "correct": 3,
      "explanation": "Threads at one moment."
    },
    {
      "section": "Taking thread dumps",
      "question": "How do you find the Java process id?",
      "options": [
        "ls -l",
        "jps -l",
        "javac -v",
        "jar -id"
      ],
      "correct": 1,
      "explanation": "List Java processes."
    },
    {
      "section": "Taking thread dumps",
      "question": "Which command prints a thread dump?",
      "options": [
        "jcmd <pid> Thread.print",
        "jcmd <pid> GC.heap_dump",
        "jstat -gc",
        "java -version"
      ],
      "correct": 0,
      "explanation": "Thread print."
    },
    {
      "section": "Taking thread dumps",
      "question": "kill -3 <pid> does what?",
      "options": ["Kills the app immediately", "Prints a thread dump to stdout", "Takes a heap dump to disk", "Restarts the JVM gracefully"],
      "correct": 1,
      "explanation": "SIGQUIT."
    },
    {
      "section": "Taking thread dumps",
      "question": "How many dumps should you take?",
      "options": ["3 to 5, 5–10 s apart", "Exactly 1, at the peak", "Hundreds, every second", "One per day of the test"],
      "correct": 0,
      "explanation": "Several snapshots."
    },
    {
      "section": "Taking thread dumps",
      "question": "Why take several dumps instead of one?",
      "options": ["The files are small, so it's cheap", "One snapshot can't show if it's stuck", "JMeter requires several to analyse", "To average the CPU across dumps"],
      "correct": 1,
      "explanation": "Pattern over time."
    },
    {
      "section": "Taking thread dumps",
      "question": "jstack -l <pid> produces?",
      "options": ["A heap dump with live objects", "A thread dump with locks", "GC statistics per second", "A CPU sampling profile"],
      "correct": 1,
      "explanation": "Locks included."
    },
    {
      "section": "Thread states",
      "question": "What does RUNNABLE mean?",
      "options": ["Waiting to acquire a monitor lock", "Sleeping for a set amount of time", "Running or ready (incl. socket reads)", "Finished and about to terminate"],
      "correct": 2,
      "explanation": "Active state."
    },
    {
      "section": "Thread states",
      "question": "What does BLOCKED mean?",
      "options": ["Running on a CPU", "Sleeping with a timeout", "Waiting to enter a sync lock", "Finished"],
      "correct": 2,
      "explanation": "Monitor contention."
    },
    {
      "section": "Thread states",
      "question": "What does WAITING mean?",
      "options": ["Waiting with no timeout (wait/park)", "Running on the CPU right now", "Blocked on network I/O only", "Finished and terminated"],
      "correct": 0,
      "explanation": "No timeout."
    },
    {
      "section": "Thread states",
      "question": "What does TIMED_WAITING mean?",
      "options": ["Waiting forever", "Waiting with a timeout", "Running", "Deadlocked"],
      "correct": 1,
      "explanation": "Has a timeout."
    },
    {
      "section": "Thread states",
      "question": "Same RUNNABLE stack in every dump suggests what?",
      "options": [
        "An idle thread",
        "A deadlock",
        "A hot loop or slow I/O",
        "Normal pool behaviour"
      ],
      "correct": 2,
      "explanation": "Stuck doing work."
    },
    {
      "section": "Thread states",
      "question": "Idle pool threads in WAITING are usually?",
      "options": [
        "A deadlock",
        "A memory leak",
        "A crash",
        "Normal"
      ],
      "correct": 3,
      "explanation": "Waiting for work."
    },
    {
      "section": "Thread states",
      "question": "Threads WAITING in a connection pool indicate?",
      "options": ["Pool exhaustion — a problem", "Healthy idle threads", "High CPU usage", "Disk full"],
      "correct": 0,
      "explanation": "Waiting for a connection."
    },
    {
      "section": "Common findings",
      "question": "Dozens of BLOCKED threads on one monitor means?",
      "options": [
        "Memory leak",
        "Healthy load",
        "Lock contention",
        "Disk saturation"
      ],
      "correct": 2,
      "explanation": "One lock everyone needs."
    },
    {
      "section": "Common findings",
      "question": "Fix for lock contention?",
      "options": ["Smaller lock scope, concurrent types, or no lock", "Add more threads to the server's thread pool", "Increase the JVM heap so threads wait less", "Add think time to the test to spread requests"],
      "correct": 0,
      "explanation": "Reduce contention."
    },
    {
      "section": "Common findings",
      "question": "What text appears in a dump with a deadlock?",
      "options": ["Found one Java-level deadlock", "OutOfMemoryError: Java heap space", "GC overhead limit exceeded", "Connection refused by host"],
      "correct": 0,
      "explanation": "JVM detects it."
    },
    {
      "section": "Common findings",
      "question": "What causes a deadlock?",
      "options": ["Too much heap allocated", "Each holds a lock the other wants", "Too many CPUs on the host", "A slow disk"],
      "correct": 1,
      "explanation": "Circular wait."
    },
    {
      "section": "Common findings",
      "question": "Fix for deadlocks?",
      "options": ["Add more threads to the pool", "Consistent lock order, timeouts", "Give the JVM a bigger heap", "Restart the app when it hangs"],
      "correct": 1,
      "explanation": "Avoid circular waits."
    },
    {
      "section": "Common findings",
      "question": "Many threads WAITING in HikariPool.getConnection means?",
      "options": ["A healthy database", "A deadlock", "Pool exhaustion", "A GC pause"],
      "correct": 2,
      "explanation": "No free connections."
    },
    {
      "section": "Common findings",
      "question": "First fix for pool exhaustion?",
      "options": ["Only raise the pool size", "Add more JMeter users", "Restart the app daily", "Fix slow queries, then resize"],
      "correct": 3,
      "explanation": "Root cause first."
    },
    {
      "section": "Common findings",
      "question": "Many RUNNABLE threads in SocketInputStream.read to one host means?",
      "options": [
        "Lock contention",
        "Memory leak",
        "Slow downstream calls",
        "Idle pool"
      ],
      "correct": 2,
      "explanation": "Waiting on I/O."
    },
    {
      "section": "Common findings",
      "question": "Fixes for slow downstream calls?",
      "options": ["Timeouts, caching, async or fixing it", "A bigger heap for the calling service", "More locks around each outbound call", "Longer timeouts and more retries"],
      "correct": 0,
      "explanation": "Mitigations."
    },
    {
      "section": "Common findings",
      "question": "How do you map a high-CPU OS thread to Java code?",
      "options": ["Read the GC log for that thread's id", "Run Lighthouse against the slow page", "top -H, hex the id, match nid in the dump", "Check the HTML report's error table"],
      "correct": 2,
      "explanation": "Thread id mapping."
    },
    {
      "section": "Common findings",
      "question": "Thread id 12345 in hex is?",
      "options": [
        "0x3039",
        "0x12345",
        "0x3930",
        "0x1A2B"
      ],
      "correct": 0,
      "explanation": "printf '%x' 12345."
    },
    {
      "section": "Common findings",
      "question": "Why does raising pool size alone not fix a slow-query pool?",
      "options": ["More connections pile more slow queries on", "Connection pools can't grow at runtime", "JMeter caps the pool size it can use", "It always fixes it — no catch"],
      "correct": 0,
      "explanation": "Fix the query."
    },
    {
      "section": "Tools and a quick summarizer",
      "question": "Which website analyzes uploaded thread dumps?",
      "options": [
        "GCeasy.io only",
        "web.dev",
        "fastThread.io",
        "npmjs.com"
      ],
      "correct": 2,
      "explanation": "Dump analysis."
    },
    {
      "section": "Tools and a quick summarizer",
      "question": "Name other thread dump tools.",
      "options": ["Lighthouse, k6 and WebPageTest", "GCeasy, MAT and HeapHero", "TMDA, VisualVM, Mission Control", "Taurus, bzt and Grafana"],
      "correct": 2,
      "explanation": "Tools."
    },
    {
      "section": "Tools and a quick summarizer",
      "question": "What does the summarizer script count?",
      "options": ["Heap objects by class", "Threads per state, top locks", "HTTP requests per second", "GC pauses per minute"],
      "correct": 1,
      "explanation": "Dump summary."
    },
    {
      "section": "Tools and a quick summarizer",
      "question": "How does the script detect a deadlock?",
      "options": ["Looks for 'Found one Java-level deadlock'", "Counts RUNNABLE threads in each dump", "Reads the GC log for long pauses", "Checks CPU per thread with top"],
      "correct": 0,
      "explanation": "Text match."
    },
    {
      "section": "Hands-on lab: find the lock and the slow pool",
      "question": "Why does /lock cap at about 5 TPS?",
      "options": ["JMeter caps it at 5 TPS", "The network link is slow", "One shared lock held 200 ms each", "The heap is nearly full"],
      "correct": 2,
      "explanation": "1 / 0.2 s = 5."
    },
    {
      "section": "Hands-on lab: find the lock and the slow pool",
      "question": "Which law explains the /lock TPS cap?",
      "options": [
        "Amdahl's law only",
        "Newton's law",
        "Little's Law",
        "Moore's law"
      ],
      "correct": 2,
      "explanation": "Throughput = concurrency / time."
    },
    {
      "section": "Hands-on lab: find the lock and the slow pool",
      "question": "What do thread dumps show during the /lock test?",
      "options": ["All threads idle in the pool", "A heap leak in the lock object", "BLOCKED threads on one lock", "Network errors on every call"],
      "correct": 2,
      "explanation": "Contention."
    },
    {
      "section": "Hands-on lab: find the lock and the slow pool",
      "question": "What does an RCA include?",
      "options": ["Only the fix that was applied", "Only screenshots of the graphs", "Only the symptom users saw", "Symptom, evidence, cause, fix, result"],
      "correct": 3,
      "explanation": "RCA structure."
    },
    {
      "section": "Interview questions",
      "question": "How do you analyze a thread dump?",
      "options": ["Read one dump's first lines closely", "Several dumps; group states; find locks and waits", "Count the total threads in a single dump", "Look at the heap summary at the end only"],
      "correct": 1,
      "explanation": "Method."
    },
    {
      "section": "JVM basics",
      "question": "Why set -Xms equal to -Xmx often?",
      "options": ["Java requires it at startup", "Avoids heap resizing at runtime", "Doubles performance in every case", "It turns off garbage collection"],
      "correct": 1,
      "explanation": "Stable heap."
    },
    {
      "section": "Thread states",
      "question": "A thread in sleep() is in which state?",
      "options": [
        "TIMED_WAITING",
        "RUNNABLE",
        "BLOCKED",
        "NEW"
      ],
      "correct": 0,
      "explanation": "Timed."
    },
    {
      "section": "JVM basics",
      "question": "MaxGCPauseMillis=200 tells G1 what?",
      "options": [
        "Use 200 MB heap",
        "Run GC every 200 ms",
        "Target maximum GC pause of 200 ms",
        "Pause the app 200 ms always"
      ],
      "correct": 2,
      "explanation": "Pause goal."
    }
  ]
};
