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
      "options": [
        "Initial and maximum heap size",
        "Thread counts",
        "GC logging",
        "Port numbers"
      ],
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
      "options": [
        "200 MB heap",
        "200 TPS cap always",
        "Up to 200 requests processed at once",
        "200 users max per day"
      ],
      "correct": 2,
      "explanation": "Thread pool size."
    },
    {
      "section": "Taking thread dumps",
      "question": "What is a thread dump?",
      "options": [
        "A copy of all objects",
        "A GC log",
        "A network capture",
        "A snapshot of what every thread is doing, with state and stack"
      ],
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
      "options": [
        "Kills the app",
        "Prints a thread dump to the app's stdout",
        "Takes a heap dump",
        "Restarts the JVM"
      ],
      "correct": 1,
      "explanation": "SIGQUIT."
    },
    {
      "section": "Taking thread dumps",
      "question": "How many dumps should you take?",
      "options": [
        "3 to 5, 5 to 10 seconds apart",
        "Exactly 1",
        "100 per second",
        "One per day"
      ],
      "correct": 0,
      "explanation": "Several snapshots."
    },
    {
      "section": "Taking thread dumps",
      "question": "Why take several dumps instead of one?",
      "options": [
        "Files are small",
        "One snapshot can't show whether a thread is stuck or passing through",
        "JMeter requires it",
        "To use more disk"
      ],
      "correct": 1,
      "explanation": "Pattern over time."
    },
    {
      "section": "Taking thread dumps",
      "question": "jstack -l <pid> produces?",
      "options": [
        "A heap dump",
        "A thread dump with lock info",
        "GC stats",
        "CPU profile"
      ],
      "correct": 1,
      "explanation": "Locks included."
    },
    {
      "section": "Thread states",
      "question": "What does RUNNABLE mean?",
      "options": [
        "Waiting on a lock",
        "Sleeping",
        "Running or ready, including socket reads",
        "Terminated"
      ],
      "correct": 2,
      "explanation": "Active state."
    },
    {
      "section": "Thread states",
      "question": "What does BLOCKED mean?",
      "options": [
        "Running",
        "Sleeping with timeout",
        "Waiting to enter a synchronized lock",
        "Finished"
      ],
      "correct": 2,
      "explanation": "Monitor contention."
    },
    {
      "section": "Thread states",
      "question": "What does WAITING mean?",
      "options": [
        "Waiting indefinitely (wait or park)",
        "Running",
        "Blocked on I/O only",
        "Terminated"
      ],
      "correct": 0,
      "explanation": "No timeout."
    },
    {
      "section": "Thread states",
      "question": "What does TIMED_WAITING mean?",
      "options": [
        "Waiting forever",
        "Waiting with a timeout (sleep or timed park)",
        "Running",
        "Deadlocked"
      ],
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
      "options": [
        "A problem: pool exhaustion",
        "Healthy idle",
        "High CPU",
        "Disk full"
      ],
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
      "options": [
        "Smaller lock scope, concurrent collections or remove the lock",
        "Add more threads",
        "Increase heap",
        "Add think time"
      ],
      "correct": 0,
      "explanation": "Reduce contention."
    },
    {
      "section": "Common findings",
      "question": "What text appears in a dump with a deadlock?",
      "options": [
        "Found one Java-level deadlock",
        "OutOfMemoryError",
        "GC overhead limit",
        "Connection refused"
      ],
      "correct": 0,
      "explanation": "JVM detects it."
    },
    {
      "section": "Common findings",
      "question": "What causes a deadlock?",
      "options": [
        "Too much heap",
        "Two threads each hold a lock the other wants",
        "Too many CPUs",
        "Slow disk"
      ],
      "correct": 1,
      "explanation": "Circular wait."
    },
    {
      "section": "Common findings",
      "question": "Fix for deadlocks?",
      "options": [
        "More threads",
        "Consistent lock order and timeouts",
        "Bigger heap",
        "Faster disk"
      ],
      "correct": 1,
      "explanation": "Avoid circular waits."
    },
    {
      "section": "Common findings",
      "question": "Many threads WAITING in HikariPool.getConnection means?",
      "options": [
        "Healthy DB",
        "Deadlock",
        "Connection pool exhaustion",
        "GC pause"
      ],
      "correct": 2,
      "explanation": "No free connections."
    },
    {
      "section": "Common findings",
      "question": "First fix for pool exhaustion?",
      "options": [
        "Only raise pool size",
        "Add JMeter users",
        "Restart daily",
        "Fix slow queries, then size the pool"
      ],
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
      "options": [
        "Timeouts, caching, async calls or fixing the downstream service",
        "Bigger heap",
        "More locks",
        "Fewer timeouts"
      ],
      "correct": 0,
      "explanation": "Mitigations."
    },
    {
      "section": "Common findings",
      "question": "How do you map a high-CPU OS thread to Java code?",
      "options": [
        "Read the GC log",
        "Use Lighthouse",
        "top -H -p <pid>, convert the thread id to hex, find nid=0x... in the dump",
        "Check the HTML report"
      ],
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
      "options": [
        "More connections just pile more slow queries on the database",
        "Pools can't grow",
        "JMeter limits it",
        "It always fixes it"
      ],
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
      "options": [
        "Lighthouse and k6",
        "Excel and Word",
        "IBM TMDA, VisualVM, JDK Mission Control or grep",
        "Taurus only"
      ],
      "correct": 2,
      "explanation": "Tools."
    },
    {
      "section": "Tools and a quick summarizer",
      "question": "What does the summarizer script count?",
      "options": [
        "Heap objects",
        "Threads per state and the most contended locks",
        "HTTP requests",
        "CSS rules"
      ],
      "correct": 1,
      "explanation": "Dump summary."
    },
    {
      "section": "Tools and a quick summarizer",
      "question": "How does the script detect a deadlock?",
      "options": [
        "Checks for 'Found one Java-level deadlock'",
        "Counts RUNNABLE threads",
        "Reads GC log",
        "Checks CPU"
      ],
      "correct": 0,
      "explanation": "Text match."
    },
    {
      "section": "Hands-on lab: find the lock and the slow pool",
      "question": "Why does /lock cap at about 5 TPS?",
      "options": [
        "JMeter limits it",
        "The network is slow",
        "Each request holds one shared lock for 200 ms, so only 5 can complete per second",
        "Heap is full"
      ],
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
      "options": [
        "All threads idle",
        "A heap leak",
        "BLOCKED threads waiting on one lock held by one thread",
        "Network errors"
      ],
      "correct": 2,
      "explanation": "Contention."
    },
    {
      "section": "Hands-on lab: find the lock and the slow pool",
      "question": "What does an RCA include?",
      "options": [
        "Only the fix",
        "Only screenshots",
        "Only the symptom",
        "Symptom, evidence, root cause, fix and result after the fix"
      ],
      "correct": 3,
      "explanation": "RCA structure."
    },
    {
      "section": "Interview questions",
      "question": "How do you analyze a thread dump?",
      "options": [
        "Read one dump's first line",
        "Several dumps apart, group by state, find BLOCKED on one lock, deadlocks, pool waits, repeated RUNNABLE stacks",
        "Count lines",
        "Look at the heap"
      ],
      "correct": 1,
      "explanation": "Method."
    },
    {
      "section": "JVM basics",
      "question": "Why set -Xms equal to -Xmx often?",
      "options": [
        "Required by Java",
        "Avoids heap resizing during runtime",
        "Doubles performance always",
        "Disables GC"
      ],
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
