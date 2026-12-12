import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "jvm-basics-and-thread-dump-analysis",
  "idPrefix": "jm.thread",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"JVM basics","question":"What do these startup flags give this app?","options":["A 512 MB start heap with no upper limit","A fixed 512 MB heap and a thread dump in /tmp on OOM","A 200 MB heap limit and a heap dump in /tmp on OOM","A fixed 512 MB heap and a heap dump in /tmp on OOM"],"correct":3,"explanation":"-Xms and -Xmx are both 512m, so the heap is fixed at 512 MB; HeapDumpOnOutOfMemoryError writes a heap dump (not a thread dump) to HeapDumpPath. 200 is the G1 pause goal in milliseconds, not a size.","code":"java -Xms512m -Xmx512m \\\n  -XX:+UseG1GC -XX:MaxGCPauseMillis=200 \\\n  -Xlog:gc*:file=gc.log \\\n  -XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/tmp \\\n  -jar shop.jar"},
    {"section":"JVM basics","question":"What happens to these requests?","options":["Tomcat starts 260 threads, one per request","200 run and the other 60 are rejected at once","200 run at once and the other 60 queue for a thread","All 260 queue until the JVM can grow the pool"],"correct":2,"explanation":"maxThreads caps how many requests run at once; when all threads are busy, new requests queue, so the extra 60 wait and their response time includes that wait.","code":"Tomcat maxThreads           = 200\nrequests arriving together  = 260\ntime each request holds a thread = 0.5 s\nno other limits are configured\n(all 260 arrive in the same instant)"},
    {"section":"JVM basics","question":"Where does each item live?","options":["A young generation, B old generation, C Metaspace","A old generation, B young generation, C Metaspace","A young generation, B Metaspace, C old generation","A Metaspace, B old generation, C young generation"],"correct":0,"explanation":"New objects start in the young generation (Eden and Survivor), long-lived ones end up in the old generation, and class metadata sits in Metaspace outside the heap.","code":"item                                       memory area\nA  An Order object created for one request    ?\nB  A product cache entry kept for hours       ?\nC  Class metadata for OrderService            ?\n(pick the area the lesson gives for each)"},
    {"section":"JVM basics","question":"Which statement about JVM memory and GC is false?","options":["Metaspace holds class metadata outside the heap","Minor GC cleans the young generation quickly","G1 has been the default collector since Java 9","Full GC only cleans Eden and never pauses the app"],"correct":3,"explanation":"Major or full GC cleans the old generation, is slower and may pause the app. Minor GC is the one that cleans the young generation (Eden and Survivor)."},
    {"section":"JVM basics","question":"The goal is a GC log plus a heap dump if the heap runs out. What must be added?","options":["-XX:MaxGCPauseMillis=200 -XX:HeapDumpPath=/tmp","-XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/tmp","-Xlog:gc*:file=heap.hprof -XX:+UseG1GC","-Xms2g -Xmx2g -XX:HeapDumpPath=/tmp"],"correct":1,"explanation":"GC logging is already on via -Xlog:gc*. HeapDumpPath alone only says where to write; HeapDumpOnOutOfMemoryError is the flag that actually takes the dump on OutOfMemoryError.","code":"java -Xms1g -Xmx1g \\\n  -XX:+UseG1GC \\\n  -Xlog:gc*:file=gc.log \\\n  -jar orders.jar\n# goal: GC log, plus a heap dump when the heap runs out"},
    {"section":"JVM basics","question":"Since which Java version has G1 been the default garbage collector?","options":["Java 9","Java 8","Java 11","Java 17"],"correct":0,"explanation":"The lesson states that G1 has been the default collector since Java 9; ZGC and Shenandoah are the options for very short pauses."},
    {"section":"Taking thread dumps","question":"You need a thread dump of the slow app. Which command is right?","options":["jcmd 9050 Thread.print > td1.txt","jcmd 4120 Thread.print > td1.txt","jcmd 7781 Thread.print > td1.txt","jcmd 7781 GC.heap_dump td1.txt"],"correct":2,"explanation":"jps -l lists Java processes with their main class or jar; the app is pid 7781 and Thread.print is the jcmd command for a thread dump. 9050 is JMeter itself and 4120 is jps.","code":"$ jps -l\n4120 jdk.jcmd/sun.tools.jps.Jps\n7781 /opt/shop/orders.jar\n9050 /opt/jmeter/bin/ApacheJMeter.jar\n# the slow application under test is orders.jar"},
    {"section":"Taking thread dumps","question":"The file is empty and the app is still running. Where did the thread dump go?","options":["Nowhere, because kill -3 stops the app first","Into td1.txt, which fills in after a few seconds","To the app's own stdout, such as its console log","To /tmp, the folder set by HeapDumpPath"],"correct":2,"explanation":"kill -3 prints the thread dump to the application's stdout, not to the shell that sent the signal, so redirecting kill's output captures nothing. The process is still alive.","code":"$ kill -3 7781 > td1.txt\n$ wc -c td1.txt\n0 td1.txt\n$ ps -p 7781 -o pid,stat\n  PID STAT\n 7781 Sl"},
    {"section":"Taking thread dumps","question":"Which capture plan follows the lesson?","options":["Plan A","Plan B","Plan C","Plan D"],"correct":1,"explanation":"Take 3 to 5 dumps, 5 to 10 seconds apart, during the slowdown. Plan C is after the slowdown is over, Plan A is a single photo and Plan D is far too spread out.","code":"Slowdown window: 14:02 to 14:06\nPlan A: one dump at the worst moment, 14:04\nPlan B: 4 dumps, 8 seconds apart, starting 14:03\nPlan C: 4 dumps, 8 seconds apart, starting 15:10\nPlan D: 20 dumps, one per minute, starting 14:02"},
    {"section":"Taking thread dumps","question":"What is wrong with this capture script?","options":["It takes too many dumps; one is enough","The dumps are only 1 second apart, not 5 to 10","Thread.print writes a heap dump, not threads","jcmd needs jstack -l to print thread states"],"correct":1,"explanation":"Five dumps is fine, but at 1 second apart they barely span 4 seconds, so a thread that passes through slowly can look stuck. The lesson says 5 to 10 seconds apart.","code":"# run during the slowdown\nfor i in 1 2 3 4 5; do\n  jcmd 7781 Thread.print > td$i.txt\n  sleep 1\ndone"},
    {"section":"Taking thread dumps","question":"Which of these is NOT a way the lesson gives to take a thread dump?","options":["kill -3 <pid>","jstack -l <pid>","JDK Mission Control","kill -9 <pid>"],"correct":3,"explanation":"kill -3 asks the JVM to print a thread dump; kill -9 kills the process outright and gives you nothing to analyse."},
    {"section":"Thread states","question":"What does this print?","options":["WAITING","BLOCKED","TIMED_WAITING","RUNNABLE"],"correct":0,"explanation":"lock.wait() with no timeout waits indefinitely, which is WAITING. It is inside a synchronized block, but the thread got the lock and is not waiting to enter one, so it is not BLOCKED.","code":"Object lock = new Object();\nThread t = new Thread(() -> {\n    synchronized (lock) {\n        try { lock.wait(); } catch (InterruptedException e) { }\n    }\n});\nt.start();\nThread.sleep(200);\nSystem.out.println(t.getState());"},
    {"section":"Thread states","question":"What does this print?","options":["WAITING","TIMED_WAITING","RUNNABLE","BLOCKED"],"correct":3,"explanation":"main still holds LOCK while it sleeps, so the second thread is stuck waiting to enter a synchronized block, which is the BLOCKED state.","code":"static final Object LOCK = new Object();\n// in main:\nsynchronized (LOCK) {\n    Thread t = new Thread(() -> { synchronized (LOCK) { } });\n    t.start();\n    Thread.sleep(200);\n    System.out.println(t.getState());\n}"},
    {"section":"Thread states","question":"What does this print?","options":["TIMED_WAITING","WAITING","BLOCKED","RUNNABLE"],"correct":0,"explanation":"wait(5000) waits with a timeout, so the thread is TIMED_WAITING. Without the timeout it would be WAITING.","code":"Object lock = new Object();\nThread t = new Thread(() -> {\n    synchronized (lock) {\n        try { lock.wait(5000); } catch (InterruptedException e) { }\n    }\n});\nt.start();\nThread.sleep(200);\nSystem.out.println(t.getState());"},
    {"section":"Thread states","question":"40 threads look like this while the site is quiet. What does it show?","options":["Connection pool exhaustion","Lock contention on one monitor","A Java-level deadlock","Idle pool threads waiting for work"],"correct":3,"explanation":"Request threads parked on the pool's task queue are idle pool threads, which the lesson calls normal. A problem would be threads waiting on a connection pool or BLOCKED on a lock.","code":"\"http-nio-8080-exec-12\" #52 daemon prio=5 waiting on condition\n   java.lang.Thread.State: WAITING (parking)\n\tat jdk.internal.misc.Unsafe.park(Native Method)\n\tat java.util.concurrent.locks.LockSupport.park(LockSupport.java:371)\n\tat java.util.concurrent.LinkedBlockingQueue.take(LinkedBlockingQueue.java:435)\n\tat org.apache.tomcat.util.threads.TaskQueue.take(TaskQueue.java:141)"},
    {"section":"Thread states","question":"Which statement about thread states is false?","options":["A thread reading from a socket shows as BLOCKED","TIMED_WAITING covers sleep and timed park","BLOCKED means waiting to enter a synchronized lock","WAITING covers wait and park with no timeout"],"correct":0,"explanation":"Socket reads show as RUNNABLE, which is why slow downstream calls appear as many RUNNABLE threads in SocketInputStream.read rather than as BLOCKED threads."},
    {"section":"Thread states","question":"What does this pattern across four dumps suggest?","options":["A healthy thread passing through quickly","A deadlock between the report workers","A hot loop in Report.build at line 88","Lock contention on the Report class"],"correct":2,"explanation":"The same RUNNABLE stack in every dump means a hot loop or slow I/O; with one core pinned at 99%, it is a hot loop. Nothing is BLOCKED, so it is not lock contention or a deadlock.","code":"td1 14:02:00  \"report-worker-1\"  RUNNABLE  at com.shop.Report.build(Report.java:88)\ntd2 14:02:08  \"report-worker-1\"  RUNNABLE  at com.shop.Report.build(Report.java:88)\ntd3 14:02:16  \"report-worker-1\"  RUNNABLE  at com.shop.Report.build(Report.java:88)\ntd4 14:02:24  \"report-worker-1\"  RUNNABLE  at com.shop.Report.build(Report.java:88)\nCPU: this thread uses 99% of one core (top -H)"},
    {"section":"Thread states","question":"35 of 50 request threads show this in all three dumps. Where should you look first?","options":["A deadlock between the payment threads","Idle pool threads, so nothing is wrong","A lock held inside RetryHelper","The retry loop around PaymentClient.charge"],"correct":3,"explanation":"TIMED_WAITING in sleep inside a retry helper, on most request threads and in every dump, points to a retry loop, which is exactly what the lesson says to look for in TIMED_WAITING threads.","code":"\"http-nio-8080-exec-5\" #45 daemon prio=5 waiting on condition\n   java.lang.Thread.State: TIMED_WAITING (sleeping)\n\tat java.lang.Thread.sleep(Native Method)\n\tat com.shop.RetryHelper.retry(RetryHelper.java:27)\n\tat com.shop.PaymentClient.charge(PaymentClient.java:52)\n\tat com.shop.CheckoutController.pay(CheckoutController.java:31)"},
    {"section":"Common findings","question":"Which thread should you investigate first?","options":["exec-3, which holds the lock while it reloads","exec-7, the first thread waiting for the lock","exec-9, the last thread waiting for the lock","None; BLOCKED threads are a normal idle state"],"correct":0,"explanation":"For lock contention, find the many threads waiting to lock one address and then the single thread that holds it. exec-3 has locked 0x...c8 and is doing the slow work in reload.","code":"\"exec-3\" RUNNABLE\n\tat com.shop.PriceCache.reload(PriceCache.java:57)\n\t- locked <0x00000000c1a2b3c8> (a java.util.HashMap)\n\"exec-7\" BLOCKED (on object monitor)\n\tat com.shop.PriceCache.get(PriceCache.java:31)\n\t- waiting to lock <0x00000000c1a2b3c8> (a java.util.HashMap)\n\"exec-9\" BLOCKED (on object monitor)\n\t- waiting to lock <0x00000000c1a2b3c8> (a java.util.HashMap)"},
    {"section":"Common findings","question":"30 request threads look like this in every dump. What is the finding?","options":["A retry loop sleeping in OrderRepository","Lock contention; use a concurrent collection","Idle pool threads; nothing needs fixing","Connection pool exhaustion; fix slow queries first"],"correct":3,"explanation":"Many threads parked in HikariPool.getConnection are waiting for a free database connection: pool exhaustion. The lesson's fix is to fix the slow queries first, then the pool size.","code":"\"http-nio-8080-exec-22\" #62 daemon prio=5 waiting on condition\n   java.lang.Thread.State: TIMED_WAITING (parking)\n\tat jdk.internal.misc.Unsafe.park(Native Method)\n\tat java.util.concurrent.locks.LockSupport.parkNanos(LockSupport.java:269)\n\tat com.zaxxer.hikari.pool.HikariPool.getConnection(HikariPool.java:181)\n\tat com.shop.OrderRepository.find(OrderRepository.java:44)"},
    {"section":"Common findings","question":"Which fix does the lesson recommend for this?","options":["Raise the thread pool so another thread can finish","Restart the app each time a dump shows this","Take the locks in one consistent order, with timeouts","Give the JVM a larger heap with a higher -Xmx"],"correct":2,"explanation":"Each thread holds a lock the other wants, so neither can move. The fix is a consistent lock order and timeouts; more threads or more heap change nothing.","code":"Found one Java-level deadlock:\n\n\"worker-1\":\n  waiting to lock monitor 0x00000124e3ea5e20 (object 0x000000062242b5c0, a java.lang.Object),\n  which is held by \"worker-2\"\n\"worker-2\":\n  waiting to lock monitor 0x00000124e3ea6ec0 (object 0x000000062242b5d0, a java.lang.Object),\n  which is held by \"worker-1\""},
    {"section":"Common findings","question":"Two threads call these at the same moment. What happens?","options":["Both finish, because sleep releases the outer lock","One thread is BLOCKED briefly, then both finish","The JVM detects it and throws an exception","Both hang for good; a dump reports a deadlock"],"correct":3,"explanation":"Each thread takes its first lock, then waits for the lock the other holds, so both stay BLOCKED forever and a thread dump prints \"Found one Java-level deadlock\". Taking A then B in both methods would fix it.","code":"static final Object A = new Object(), B = new Object();\nvoid moveAtoB() {\n    synchronized (A) { sleep(50); synchronized (B) { /* move */ } }\n}\nvoid moveBtoA() {\n    synchronized (B) { sleep(50); synchronized (A) { /* move */ } }\n}"},
    {"section":"Common findings","question":"Which line do you search for in the thread dump?","options":["nid=0x7802","nid=0x1e7a","tid=0x1e7a","nid=0x1e8a"],"correct":1,"explanation":"top -H shows thread 7802 is the busy one; converted to hex it is 1e7a, and the dump's nid field (not tid) is the OS thread id to match.","code":"$ top -H -p 7781\n  PID USER  %CPU  COMMAND\n 7802 app   98.7  java\n 7790 app    1.2  java\n$ printf '%x\\n' 7802\n1e7a"},
    {"section":"Common findings","question":"42 threads show this, all connected to fraud-api.internal:443. What is the finding and fix?","options":["A slow downstream call; add timeouts or fix fraud-api","Lock contention; replace the lock with a concurrent map","Pool exhaustion; raise the Hikari maximum pool size","Idle threads waiting on the network; nothing to fix"],"correct":0,"explanation":"Many RUNNABLE threads in SocketInputStream.read to the same host mean a slow downstream service. Fix with timeouts, caching, async calls or by fixing the downstream service.","code":"\"http-nio-8080-exec-14\" #54 daemon prio=5 runnable\n   java.lang.Thread.State: RUNNABLE\n\tat java.net.SocketInputStream.socketRead0(Native Method)\n\tat java.net.SocketInputStream.read(SocketInputStream.java:168)\n\tat com.shop.FraudClient.check(FraudClient.java:40)\n\tat com.shop.CheckoutController.pay(CheckoutController.java:29)"},
    {"section":"Common findings","question":"60 threads are BLOCKED on one synchronized logger and throughput is capped. Which change fits the lesson?","options":["Raise Tomcat maxThreads from 200 to 400","Raise -Xmx so the waiting threads have more heap","Shrink the lock scope or use a lock-free logger","Add longer socket timeouts to the logger calls"],"correct":2,"explanation":"Lock contention is fixed with a smaller lock scope, concurrent collections or removing the lock. More threads just add more waiters on the same monitor."},
    {"section":"Common findings","question":"For which finding does the lesson have you start with top -H -p <pid>?","options":["Connection pool exhaustion","A Java-level deadlock","High CPU in one Java method","Slow downstream calls"],"correct":2,"explanation":"For high CPU you run top -H -p <pid>, take the busiest thread id, convert it to hex with printf and find that nid in the dump to see the exact code."},
    {"section":"Tools and a quick summarizer","question":"What is the main finding in this summarizer output?","options":["A deadlock between two threads","Connection pool exhaustion","A hot loop in the RUNNABLE threads","Lock contention on monitor 0x...b3c8"],"correct":3,"explanation":"61 BLOCKED threads, 58 of them waiting on one lock address, is classic lock contention. A deadlock would print \"DEADLOCK FOUND\", and the RUNNABLE count is small.","code":"RUNNABLE        12\nBLOCKED         61\nWAITING         20\nTIMED_WAITING   7\nLock 0x00000000c1a2b3c8: 58 threads waiting\nLock 0x00000000c1a2f010: 3 threads waiting"},
    {"section":"Tools and a quick summarizer","question":"What does this Groovy print?","options":["BLOCKED 1, then RUNNABLE 1, then BLOCKED 1","BLOCKED 2, then RUNNABLE 1","RUNNABLE 1, then BLOCKED 2","BLOCKED (on object monitor) 2, then RUNNABLE 1"],"correct":1,"explanation":"The regex captures only the word after \"State: \", and countBy groups equal values in first-seen order, so BLOCKED (2) comes first, then RUNNABLE (1).","code":"def text = '''\n   java.lang.Thread.State: BLOCKED (on object monitor)\n   java.lang.Thread.State: RUNNABLE\n   java.lang.Thread.State: BLOCKED (on object monitor)\n'''\ndef states = (text =~ /java.lang.Thread.State: (\\w+)/).collect { it[1] }\nstates.countBy { it }.each { s, n -> println \"${s} ${n}\" }"},
    {"section":"Tools and a quick summarizer","question":"What does this Groovy print?","options":["Lock 0x0a1: 1, then Lock 0x0b2: 3","Lock 0x0d4: 1, then Lock 0x0a1: 1","Lock 0x0b2: 3 only","Lock 0x0b2: 3, then Lock 0x0c3: 2"],"correct":3,"explanation":"countBy gives 0x0a1=1, 0x0b2=3, 0x0c3=2, 0x0d4=1; sorting by -value puts the biggest first and take(2) keeps the two most contended locks.","code":"def locks = ['0x0a1', '0x0b2', '0x0b2', '0x0c3',\n             '0x0b2', '0x0c3', '0x0d4']\nlocks.countBy { it }.sort { -it.value }.take(2).each { l, n ->\n    println \"Lock ${l}: ${n} threads waiting\"\n}"},
    {"section":"Tools and a quick summarizer","question":"Three threads are involved with lock 0x00a1. Why does the script print only 2?","options":["The regex skips the first thread in the file","The holder shows \"locked\", not \"waiting to lock\"","countBy drops threads that are RUNNABLE","take(3) cuts the list short at two entries"],"correct":1,"explanation":"The script's regex only matches \"waiting to lock <...>\". The thread that holds the lock shows \"- locked <...>\", so it is not counted as a waiter, which is correct.","code":"\"exec-1\" RUNNABLE\n\t- locked <0x00a1> (a java.util.HashMap)\n\"exec-2\" BLOCKED\n\t- waiting to lock <0x00a1> (a java.util.HashMap)\n\"exec-3\" BLOCKED\n\t- waiting to lock <0x00a1> (a java.util.HashMap)\n// script output: Lock 0x00a1: 2 threads waiting"},
    {"section":"Tools and a quick summarizer","question":"What do these grep counts across three dumps show?","options":["Sustained contention on one lock in every dump","A short spike that has already cleared","A deadlock between exactly two threads","Idle threads that are waiting for requests"],"correct":0,"explanation":"Almost all BLOCKED threads wait on the same address in all three dumps taken over time, so the contention is sustained, not a thread just passing through.","code":"$ grep -c 'java.lang.Thread.State: BLOCKED' td1.txt td2.txt td3.txt\ntd1.txt:58\ntd2.txt:61\ntd3.txt:60\n$ grep -c 'waiting to lock <0x00000000c1a2b3c8>' td1.txt td2.txt td3.txt\ntd1.txt:57\ntd2.txt:59\ntd3.txt:58"},
    {"section":"Hands-on lab: find the lock and the slow pool","question":"The sleep is changed to 100 ms. With 50 users, roughly what is the most /lock can reach?","options":["About 5 TPS","About 10 TPS","About 50 TPS","About 500 TPS"],"correct":1,"explanation":"Only one thread can hold LOCK at a time, so at most 1 / 0.1 s = 10 requests per second get through, no matter how many users you add.","code":"static final Object LOCK = new Object();\n@GetMapping(\"/lock\") String lock() throws Exception {\n    synchronized (LOCK) { Thread.sleep(100); }\n    return \"ok\";\n}\n// JMeter: 50 users, no think time"},
    {"section":"Hands-on lab: find the lock and the slow pool","question":"Users go from 50 to 100 on the original /lock (200 ms in the lock). What fills the last row?","options":["About 5 TPS and about 20 s","About 10 TPS and about 10 s","About 5 TPS and about 10 s","About 10 TPS and about 20 s"],"correct":0,"explanation":"The lock caps throughput at 5 TPS, so by Little's Law 100 users = 5 TPS x R gives R of about 20 s. More users only add queueing time.","code":"endpoint  users  throughput  avg response\n/lock     50     5.0 TPS     10.0 s\n/lock     100    ?           ?\n(the lock still allows one request at a time)\n(no think time; Little's Law: users = TPS x response)"},
    {"section":"Hands-on lab: find the lock and the slow pool","question":"Which fix follows the lesson and stays thread safe?","options":["Keep the lock but raise Tomcat maxThreads to 400","Drop synchronized but keep the plain HashMap","Use a ConcurrentHashMap and drop the synchronized block","Move Thread.sleep inside the lock to slow the callers"],"correct":2,"explanation":"The lab's fix is to remove the lock or use a concurrent structure. Dropping the lock while keeping a plain HashMap is not thread safe, and more threads only add waiters.","code":"static final Map<String, Integer> HITS = new HashMap<>();\n@GetMapping(\"/count\") String count(@RequestParam String page) {\n    synchronized (HITS) {\n        HITS.merge(page, 1, Integer::sum);\n    }\n    return \"ok\";\n}"},
    {"section":"Hands-on lab: find the lock and the slow pool","question":"Roughly what can /db reach, and where do the other threads wait?","options":["About 30 TPS; no thread has to wait","About 5 TPS; the others are BLOCKED on a monitor","About 25 TPS; the others wait in getConnection","About 5 TPS; the others wait in getConnection"],"correct":3,"explanation":"Five connections each busy for 1 s allow about 5 queries per second; the remaining request threads wait for a connection in HikariPool.getConnection, not on a synchronized lock.","code":"endpoint                /db\nHikari maximumPoolSize  5\nquery time              1.0 s\nJMeter users            30\nthink time              0"},
    {"section":"Hands-on lab: find the lock and the slow pool","question":"What does this RCA still need, following the lab's format?","options":["A screenshot of the JVM heap usage","The result after the fix, from a retest","The number of CPUs on the server","A list of every thread in the dumps"],"correct":1,"explanation":"The lab's RCA has symptom, evidence, root cause, fix and the result after the fix. Without retest numbers you cannot show the fix worked.","code":"Symptom:     /lock caps at 5 TPS; p95 of 10 s with 50 users\nEvidence:    3 dumps, 5 s apart: 49 threads BLOCKED on <0x...b3c8>\nRoot cause:  one shared lock held for 200 ms on every request\nFix:         replaced the lock with a concurrent structure\n(end of RCA)"},
    {"section":"Interview questions","question":"Which answer maps a high-CPU OS thread to Java code, step by step?","options":["jps -l, hex the pid, find tid in the GC log","top -H -p <pid>, match the decimal id to nid","top -H -p <pid>, hex the thread id, match nid","Take a heap dump and sort the classes by size"],"correct":2,"explanation":"Use top -H -p <pid> to find the busiest thread, convert its id to hex with printf and match nid=0x... in the thread dump."},
    {"section":"Interview questions","question":"What are the two gaps in this candidate's answer?","options":["Only one dump, and RUNNABLE can hide hot loops or slow I/O","Should use a heap dump, and RUNNABLE always means healthy","Too many states counted, and BLOCKED threads are normal","Should read the GC log, and one dump is always enough"],"correct":0,"explanation":"You need several dumps to tell stuck threads from ones passing through, and the same RUNNABLE stack in every dump means a hot loop or slow I/O, not health.","code":"Interviewer: How do you analyze a thread dump?\nCandidate:   I take one dump at the peak of the test.\n             I count threads per state.\n             If most threads are RUNNABLE, the app is healthy.\n             After that I check the heap size."},
    {"section":"Interview questions","question":"Throughput stays at 5 TPS whatever users you add and CPU is low. What do you check first?","options":["The heap size, to see if -Xmx is too small","More load generators, in case JMeter is the limit","Thread dumps, for BLOCKED threads on one lock","The GC log, for a long full GC pause"],"correct":2,"explanation":"This is the lesson's first use case: a hard throughput cap with every thread BLOCKED on one synchronized method. Thread dumps show the lock directly."},
    {"section":"Interview questions","question":"The app freezes completely and CPU drops near zero. What do you expect a thread dump to print?","options":["OutOfMemoryError: Java heap space","Found one Java-level deadlock","GC overhead limit exceeded","Connection refused by host"],"correct":1,"explanation":"A full freeze with idle CPU fits the lesson's second use case: two threads each hold a lock the other wants, and the dump prints \"Found one Java-level deadlock\"."},
  ] as SeedQuestion[]).map(retireAt([1,2,3,6,7,10,14,25,26,27,39,44,45,46,47])),
};
