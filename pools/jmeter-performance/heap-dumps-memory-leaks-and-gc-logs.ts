import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "heap-dumps-memory-leaks-and-gc-logs",
  "idPrefix": "jm.heap",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Taking a heap dump","question":"Which of these commands write a heap dump file?","options":["2 and 4 only","1 and 2 only","4 only","All four, as each writes .hprof"],"correct":0,"explanation":"GC.heap_dump and jmap -dump write heap dumps. Thread.print and jstack print thread dumps; naming the output file .hprof does not turn it into a heap dump.","code":"1)  jcmd 7781 Thread.print > /tmp/app.hprof\n2)  jcmd 7781 GC.heap_dump /tmp/app.hprof\n3)  jstack -l 7781 > /tmp/app.hprof\n4)  jmap -dump:live,format=b,file=/tmp/app.hprof 7781\n(the app under test is pid 7781)"},
    {"section":"Taking a heap dump","question":"Which two problems does this incident log show?","options":["The dump crashed the JVM, and the file is far too small","jcmd took a thread dump, and it went to a public share","The dump paused requests, and it went to a public share","Nothing; heap dumps are free and safe to share widely"],"correct":2,"explanation":"Writing a dump pauses the app (every request in flight waits), and the file may hold passwords or personal data, so it must be handled securely, not put on a public share.","code":"14:05:00  jcmd 7781 GC.heap_dump /tmp/app.hprof   (heap in use: 24 GB)\n14:05:00  p99 jumps from 300 ms to 41 s, no errors\n14:05:41  dump written: /tmp/app.hprof (24 GB)\n14:05:42  p99 back to 300 ms\n14:06:10  dump copied to the company-wide public share"},
    {"section":"Taking a heap dump","question":"The app died with OutOfMemoryError overnight, but /dumps is empty. Why?","options":["-XX:+HeapDumpOnOutOfMemoryError was never set","HeapDumpPath only works when it points at /tmp","GC logging with -Xlog switches heap dumps off","A 2 GB heap is too small to be dumped at all"],"correct":0,"explanation":"HeapDumpPath only says where to write; the automatic dump on OutOfMemoryError needs -XX:+HeapDumpOnOutOfMemoryError.","code":"$ ps -o args= -p 7781\njava -Xmx2g -Xlog:gc*:file=gc.log -XX:HeapDumpPath=/dumps -jar app.jar\n$ ls /dumps\n$ tail -1 app.log\njava.lang.OutOfMemoryError: Java heap space"},
    {"section":"Taking a heap dump","question":"A team plans a heap dump of a busy service using 16 GB of heap. What should they expect?","options":["No impact, and a file of a few megabytes","Only the GC thread pauses, and a file of about 1 GB","The JVM restarts, and a file of about 16 MB","Requests stall while it is written, and a file of about 16 GB"],"correct":3,"explanation":"A dump pauses the app while it is written (seconds or more on a big heap), and the file is about the size of the heap."},
    {"section":"Taking a heap dump","question":"Why does the lesson say heap dumps must be handled securely?","options":["They contain only class names, which reveal the code","They can be run as programs on the server","Objects in them may hold passwords or personal data","Opening one deletes data from the live system"],"correct":2,"explanation":"A heap dump is a copy of every object in memory, so any passwords or personal data in those objects end up in the file."},
    {"section":"Taking a heap dump","question":"What is the problem with this plan?","options":["jcmd can only write dumps to the current folder","The dump will be about 7.5 GB and will not fit in /tmp","The dump compresses to a few MB, so /tmp is far too big","GC.heap_dump needs -XX:+HeapDumpOnOutOfMemoryError"],"correct":1,"explanation":"The dump file is about the size of the heap, so 7.5 GB will not fit in 5 GB of free space. Write it to a volume with room.","code":"$ df -h /tmp\nFilesystem  Size  Used  Avail\n/dev/sda2    20G   15G    5G\n# JVM: -Xmx8g, heap in use about 7.5 GB\n# plan: jcmd 7781 GC.heap_dump /tmp/app.hprof"},
    {"section":"The leak signature","question":"What does this soak test show, and what comes next?","options":["A healthy sawtooth; nothing to worry about","A deadlock; the app will freeze with idle CPU","Too little load; add users to see the limit","A leak; OutOfMemoryError: Java heap space soon"],"correct":3,"explanation":"Heap after each full GC rising like a staircase, GC getting more frequent and response times growing are the leak signature. Near the 512 MB limit the JVM will throw OutOfMemoryError: Java heap space.","code":"hour  heap after full GC   full GCs per 10 min   p95\n1     310 MB               2                     420 ms\n2     365 MB               4                     510 ms\n3     420 MB               7                     690 ms\n4     478 MB               12                    1.4 s\n(JVM started with -Xmx512m)"},
    {"section":"The leak signature","question":"Is this a leak?","options":["Yes; the heap reaches about 490 MB, close to the limit","Yes; GC is running, so objects must be leaking","No; heap after GC returns to the same baseline","No; the heap never goes above 512 MB"],"correct":2,"explanation":"The leak signal is heap after GC rising over time. Here it comes back to about 300 MB every hour, a healthy sawtooth; a high peak before GC is normal.","code":"hour  heap before GC   heap after GC\n1     490 MB           302 MB\n2     495 MB           298 MB\n3     488 MB           305 MB\n4     492 MB           300 MB\n(JVM started with -Xmx512m)"},
    {"section":"The leak signature","question":"Which handler leaks memory in a soak test?","options":["handlerB, because SEEN keeps every user forever","handlerA, because tmp grows on every call","Both, because the GC cannot free either one","Neither, because Java's GC frees both"],"correct":0,"explanation":"tmp is unreachable once handlerA returns, so the GC frees it. SEEN is static and still references every user, so the GC can never free them: a leak.","code":"static void handlerA(Request r) {\n    List<String> tmp = new ArrayList<>();\n    tmp.add(r.id());\n}\nstatic final Map<String, User> SEEN = new HashMap<>();\nstatic void handlerB(Request r) {\n    SEEN.put(r.id(), r.user());\n}"},
    {"section":"The leak signature","question":"Which statement about Java memory leaks is false?","options":["Leaked objects are still referenced, so the GC must keep them","Heap after full GC rising in steps is a leak sign","GC runs more often as a leak fills the heap","The GC frees any object the code no longer needs"],"correct":3,"explanation":"The GC can only free objects that are no longer referenced. Objects the code no longer needs but still references (for example in a static map) stay forever; that is a leak."},
    {"section":"The leak signature","question":"The soak test ends like this. What is the next step the lesson gives?","options":["Raise -Xmx and rerun the soak until it passes","Open the dump in MAT and run Leak Suspects","Take thread dumps to find the deadlock","Upload the .hprof file to fastThread.io"],"correct":1,"explanation":"The app died of heap exhaustion with a dump on OOM. Open the .hprof in Eclipse MAT, run Leak Suspects, then use the Dominator Tree and Path to GC Roots to find what holds the memory.","code":"14:52:10 WARN  GC pause (Full) 2.8 s\n14:52:31 WARN  GC pause (Full) 3.1 s\n14:52:49 ERROR java.lang.OutOfMemoryError: Java heap space\n14:52:49 INFO  Dumping heap to /dumps/java_pid7781.hprof\n14:53:20 INFO  Heap dump file created"},
    {"section":"The leak signature","question":"Why do response times grow during a soak test with a leak, before the OOM?","options":["Threads deadlock as the heap fills up","The heap dump pauses the app every few minutes","JMeter slows down as the app's heap fills","GC runs more and more often as free heap shrinks"],"correct":3,"explanation":"As leaked objects fill the old generation, each GC frees less, so GC runs more and more often and steals time from requests, until OutOfMemoryError."},
    {"section":"Analysis with Eclipse MAT","question":"Which object in this Dominator Tree keeps the most memory alive?","options":["com.shop.PriceCache, retaining about 1.9 GB","The HashMap$Node array, with the biggest shallow heap","The byte[100000] array, the biggest single value","java.lang.String, since there are many strings"],"correct":0,"explanation":"Retained heap is what matters for leaks. PriceCache has only 24 bytes of its own but keeps about 1.9 GB alive, including the node array below it.","code":"Class Name                                Shallow Heap   Retained Heap\ncom.shop.PriceCache @ 0x7a1                         24   1,912,402,112\njava.util.HashMap$Node[262144] @ 0x7b3       1,048,592   1,912,300,000\nbyte[100000] @ 0x9f0                           100,016         100,016\njava.lang.String @ 0x8c2                            24              72"},
    {"section":"Analysis with Eclipse MAT","question":"What is A's retained heap?","options":["40","3,040","8,040","8,000"],"correct":2,"explanation":"Retained heap is the memory freed if A were collected. B, C and D are only reachable through A, so 40 + 1,000 + 2,000 + 5,000 = 8,040 bytes are freed.","code":"Object graph, sizes are shallow heap in bytes\nA (40)  -> B (1,000)\nA (40)  -> C (2,000)\nC       -> D (5,000)\nNothing else references B, C or D."},
    {"section":"Analysis with Eclipse MAT","question":"Now a static field also references D. What is A's retained heap?","options":["3,040","8,040","7,040","40"],"correct":0,"explanation":"If A is collected, D stays alive through the static field, so only A, B and C are freed: 40 + 1,000 + 2,000 = 3,040 bytes.","code":"Object graph, sizes are shallow heap in bytes\nA (40)  -> B (1,000)\nA (40)  -> C (2,000)\nC       -> D (5,000)\nstatic field LOOKUP -> D"},
    {"section":"Analysis with Eclipse MAT","question":"What keeps this byte array alive?","options":["The request thread that allocated it","A weak reference the GC will soon clear","The JMeter sampler that called /leak","The static CACHE list in LeakController"],"correct":3,"explanation":"Read the path from the object up to the root: the array sits inside the ArrayList that the static field CACHE points to, so it can never be collected.","code":"Path to GC Roots (excluding weak references)\nbyte[100000] @ 0x9f0\n  '- [41233] java.lang.Object[] @ 0x7c0\n     '- elementData java.util.ArrayList @ 0x7b8\n        '- CACHE  com.shop.LeakController  (static field)"},
    {"section":"Analysis with Eclipse MAT","question":"Two dumps were taken an hour apart in a soak test. What grew?","options":["byte[], the biggest entry in both dumps","java.lang.Object[], which changes the least","Nothing; all rows are stable between dumps","com.shop.SessionData, up by about 283 MB"],"correct":3,"explanation":"Comparing two dumps shows what grew. byte[] is the biggest but almost flat; SessionData grew from 35 MB to 318 MB in an hour.","code":"Class                    dump 1 (10:00)   dump 2 (11:00)\nbyte[]                   410 MB           412 MB\ncom.shop.SessionData     35 MB            318 MB\njava.lang.Object[]       60 MB            61 MB\njava.util.HashMap$Node   22 MB            24 MB"},
    {"section":"Analysis with Eclipse MAT","question":"In what order does the lesson use MAT on a .hprof file?","options":["Path to GC Roots, then Leak Suspects, then Dominator Tree","Leak Suspects, then Dominator Tree, then Path to GC Roots","Dominator Tree, then Path to GC Roots, then Leak Suspects","Leak Suspects, then Path to GC Roots, then Dominator Tree"],"correct":1,"explanation":"Run Leak Suspects first, read the Dominator Tree for retained heap, then use Path to GC Roots to see who holds the big object."},
    {"section":"Typical causes","question":"Every request creates a Page. What leaks?","options":["Nothing; each Page is freed when its request ends","Only the last Page, since add replaces the old one","The PriceFeed thread, which deadlocks on the list","Every Page stays reachable through LISTENERS"],"correct":3,"explanation":"Listeners that are never removed are a typical leak: the static list references each listener, which references its Page, so no Page can ever be collected.","code":"static final List<Listener> LISTENERS = new ArrayList<>();\nstatic void subscribe(Listener l) { LISTENERS.add(l); }\n\nPage() {\n    PriceFeed.subscribe(this::onPrice);\n}\n// no code ever removes a listener"},
    {"section":"Typical causes","question":"Tomcat runs 200 pooled threads. After a long load test, roughly how much does BUF still hold?","options":["Nothing; ThreadLocal is cleared after each request","About 5 MB; all threads share one value","About 1 GB; one value per pooled thread","More each request, with no upper limit"],"correct":2,"explanation":"Pooled threads never die, so each keeps its last ThreadLocal value: 200 x 5 MB is about 1 GB. Each set replaces that thread's previous value, so it stops at one per thread.","code":"static final ThreadLocal<byte[]> BUF = new ThreadLocal<>();\n\nvoid handle(Request r) {\n    BUF.set(new byte[5_000_000]);   // about 5 MB per call\n    process(r, BUF.get());\n    // BUF.remove() is never called\n}"},
    {"section":"Typical causes","question":"How many messages are waiting after 10 minutes?","options":["18,000","180,000","540,000","0"],"correct":1,"explanation":"The queue grows by 1,200 - 900 = 300 messages per second, so 300 x 600 s = 180,000. An unbounded queue keeps growing like this until the heap runs out.","code":"producer   1,200 messages per second\nqueue      LinkedBlockingQueue, no capacity limit\nconsumer   900 messages per second\nstart      queue empty\nafter      10 minutes"},
    {"section":"Typical causes","question":"Which typical leak cause from the lesson is this?","options":["Loading a whole result set into memory","A static map used as a cache with no eviction","A listener that is never removed","A ThreadLocal value on a pooled thread"],"correct":0,"explanation":"All 5 million rows are loaded into one list on the heap just to count some of them, which the lesson lists as a typical cause of memory problems.","code":"// orders has 5 million rows\nList<Order> all = jdbc.query(\"SELECT * FROM orders\", mapper);\nlong late = all.stream()\n               .filter(Order::isLate)\n               .count();"},
    {"section":"Typical causes","question":"Roughly how much heap do these sessions take?","options":["About 1.2 MB, well within the heap","About 600 MB, a third of the heap","About 2.4 GB, more than the 2 GB heap","About 240 MB, an eighth of the heap"],"correct":2,"explanation":"600 sessions x about 4 MB is about 2.4 GB, more than the whole heap. Session objects that are too large are a typical cause; keep the catalog out of the session.","code":"per session:  cart              2 KB\n              catalog copy      4 MB\nactive sessions during soak:    600\nJVM:          -Xmx2g\n(sessions live until the user logs out)"},
    {"section":"Typical causes","question":"Which fix addresses a static map cache with no eviction?","options":["Raise -Xmx so the map has more room","Store the map's values in a ThreadLocal","Call System.gc() after every request","Give the cache a size limit or expiry"],"correct":3,"explanation":"The map leaks because entries are never removed. Bounding it with a size limit or expiry lets old entries go; more heap only delays the OOM."},
    {"section":"GC log analysis","question":"Which reading of this GCeasy summary is right?","options":["Too much time in GC, and a leak trend","Healthy; throughput over 80% is the target","Healthy apart from one long pause","Too little GC; the heap is barely used"],"correct":0,"explanation":"The aim is over 95% throughput; 81.4% means about 19% of time in GC. Heap after GC rising toward -Xmx is the leak staircase.","code":"Throughput           81.4%\nMax pause            4.2 s\nAvg pause            310 ms\nHeap after GC        rising from 1.1 GB to 1.9 GB\nJVM                  -Xmx2g, 3-hour soak test"},
    {"section":"GC log analysis","question":"What is the GC throughput, and does it meet the lesson's aim?","options":["8%; well below the aim","92%; above the aim","92%; below the 95% aim","95%; exactly on the aim"],"correct":2,"explanation":"Throughput is the time not spent in GC: (600 - 48) / 600 = 92%, below the over-95% aim.","code":"test duration           600 s\ntotal time in GC         48 s\nlongest pause           0.9 s\nheap after GC           flat\nJVM                     -Xmx1g, G1"},
    {"section":"GC log analysis","question":"What do these GC log lines show?","options":["Healthy GC; each full GC frees most of the heap","Pauses are short, so throughput is fine","The heap is set too large and GC never runs","Heap after full GC climbs to the 512M limit: a leak"],"correct":3,"explanation":"Heap after each full GC goes 402M, 455M, 497M, 509M, the staircase toward the 512M limit; full GCs also come faster and pause longer. OutOfMemoryError is close.","code":"fields: heap before -> heap after (heap size), pause time\n[3600.1s] GC(210) Pause Full (G1 Compaction Pause) 505M->402M(512M) 1210.4ms\n[5400.7s] GC(388) Pause Full (G1 Compaction Pause) 508M->455M(512M) 1655.0ms\n[7200.3s] GC(601) Pause Full (G1 Compaction Pause) 511M->497M(512M) 2380.9ms\n[7310.9s] GC(640) Pause Full (G1 Compaction Pause) 511M->509M(512M) 2911.2ms"},
    {"section":"GC log analysis","question":"Where does the lesson tell you to analyse a gc.log file?","options":["fastThread.io or IBM TMDA","GCeasy.io or GCViewer","Eclipse MAT or jmap","JMeter's HTML report"],"correct":1,"explanation":"Upload gc.log to GCeasy.io or open it in GCViewer, then check throughput, maximum pause and the heap-after-GC trend."},
    {"section":"GC log analysis","question":"Which run is healthiest for a latency-sensitive API?","options":["Run A","Run B","Run C","Run D"],"correct":1,"explanation":"B is over the 95% aim, has short pauses and a flat heap-after-GC trend. A freezes requests for 4.8 s, C shows a leak staircase and D spends 9% of its time in GC.","code":"run   GC throughput   max pause   heap after GC\nA     98.6%           4.8 s       flat\nB     96.0%           180 ms      flat\nC     97.5%           150 ms      rising every hour\nD     91.0%           120 ms      flat"},
    {"section":"GC log analysis","question":"What does this engineer's note miss?","options":["A 6.3 s max pause freezes requests in flight","Throughput is below the 95% aim","Heap after GC shows a leak staircase","The average pause is far too high"],"correct":0,"explanation":"The lesson says to check the maximum pause too: a 6.3 s pause stops every request in flight, even though the average and throughput look fine.","code":"GCeasy summary for gc.log (4-hour soak)\nThroughput        97.9%\nAvg pause         22 ms\nMax pause         6.3 s\nHeap after GC     flat at about 300 MB\nEngineer's note: \"GC is fine, the average pause is 22 ms.\""},
    {"section":"Hands-on lab: find the leak","question":"Roughly how many /leak calls fill the 512 MB heap?","options":["About 500","About 5,000","About 50,000","About 512,000"],"correct":1,"explanation":"Each call keeps another 100 KB forever, so 512 MB / 100 KB is about 5,000 calls (a little fewer, since the app needs some heap of its own).","code":"// /leak: memory that is never released\nstatic final List<byte[]> CACHE = new ArrayList<>();\n@GetMapping(\"/leak\") String leak() {\n    CACHE.add(new byte[100_000]);\n    return \"ok\";\n}\n// app started with -Xmx512m"},
    {"section":"Hands-on lab: find the leak","question":"Which change fixes /leak (the data is not needed after the response)?","options":["Raise -Xmx to 4g so CACHE has room to grow","Make CACHE a LinkedList instead of an ArrayList","Remove the final keyword from the CACHE field","Stop adding to the static CACHE list at all"],"correct":3,"explanation":"The static list references every array, so the GC can never free them. A bigger heap only delays the OOM, and the list type or final keyword does not change what is referenced.","code":"static final List<byte[]> CACHE = new ArrayList<>();\n@GetMapping(\"/leak\") String leak() {\n    CACHE.add(new byte[100_000]);\n    return \"ok\";\n}\n// app started with -Xmx512m"},
    {"section":"Hands-on lab: find the leak","question":"Which startup flags match step 1 of the lab?","options":["-Xmx512m -XX:+UseG1GC -XX:MaxGCPauseMillis=200","-Xmx4g -Xlog:gc*:file=gc.log -XX:+HeapDumpOnOutOfMemoryError","-Xmx512m -Xlog:gc*:file=gc.log -XX:HeapDumpPath=/tmp","-Xmx512m -Xlog:gc*:file=gc.log -XX:+HeapDumpOnOutOfMemoryError"],"correct":3,"explanation":"Step 1 starts the app with -Xmx512m, GC logging and HeapDumpOnOutOfMemoryError, so it fails fast and leaves both a GC log and a heap dump."},
    {"section":"Hands-on lab: find the leak","question":"Which line belongs under Evidence in this RCA?","options":["We restarted the app and it was fast again","JMeter ran 20 users on /leak until it failed","MAT: CACHE retains 480 MB; GC log shows a staircase","We raised -Xmx to 1g and the errors stopped"],"correct":2,"explanation":"Evidence is what proves the root cause: the heap dump shows CACHE holding the memory and the GC log shows the leak staircase. The others are actions or the test setup.","code":"Symptom:     /leak p95 grew from 20 ms to 2 s, then OutOfMemoryError after 9 min\nEvidence:    ?\nRoot cause:  static CACHE list keeps every 100 KB array forever\nFix:         removed CACHE (the data is not needed after the response)\nResult:      30-minute retest: heap after GC flat, no OutOfMemoryError"},
    {"section":"Hands-on lab: find the leak","question":"What should you do next with this MAT result?","options":["Raise -Xmx, since the list only needs more room","Delete the .hprof file and take a thread dump","Rerun JMeter with more users to confirm the error","Follow the list's path to GC roots to see who holds it"],"correct":3,"explanation":"Leak Suspects points at one ArrayList holding 95% of the heap. Step 3 of the lab is to find CACHE there and follow its path to GC roots.","code":"Problem Suspect 1\nOne instance of \"java.util.ArrayList\"\noccupies 489,214,032 (95.3%) bytes.\nThe instance is referenced by com.shop.LeakController.\nKeywords: java.util.ArrayList, byte[]"},
    {"section":"Hands-on lab: find the leak","question":"Run with -Xmx64m, how does this end?","options":["It runs forever; the GC frees the old arrays","java.lang.StackOverflowError","java.lang.OutOfMemoryError: Java heap space","java.lang.OutOfMemoryError: Metaspace"],"correct":2,"explanation":"Every array stays referenced by the static list, so the GC cannot free any of them and the heap fills up: OutOfMemoryError: Java heap space.","code":"import java.util.*;\npublic class Main {\n    static final List<byte[]> CACHE = new ArrayList<>();\n    public static void main(String[] args) {\n        for (int i = 0; ; i++) {\n            CACHE.add(new byte[100_000]);\n        }\n    }\n}"},
    {"section":"Interview questions","question":"What would the lesson add to this candidate's answer?","options":["Heap-after-GC trend, two dumps compared, retained heap","A thread dump only, since heap is not the cause","More users, so the slowdown fails sooner","Restarting the app nightly instead of analysing"],"correct":0,"explanation":"The lesson's answer checks heap after GC and the GC logs for a staircase, compares two dumps in MAT, uses retained (not shallow) heap and also checks thread dumps.","code":"Interviewer: Response time grows over a 6-hour soak. How do you investigate?\nCandidate:   I take one heap dump at the end of the test\n             and look at the object with the biggest shallow heap.\n             If nothing stands out, I add more memory.\n(end of answer)"},
    {"section":"Interview questions","question":"Response time grows over a soak test, but heap after GC is flat. What else does the lesson's answer check?","options":["Thread dumps, for growing pools or contention","A heap dump at the start of the test only","The JMeter HTML report for error codes only","Metaspace, by raising -Xmx and retesting"],"correct":0,"explanation":"The lesson's investigation also checks thread dumps for growing pools or contention; a flat heap after GC means a memory leak is unlikely."},
    {"section":"Interview questions","question":"How do an object's shallow and retained heap compare?","options":["Retained is always at least its shallow size","Shallow is always bigger than retained","They are always equal for every object","Retained leaves out the object's own size"],"correct":0,"explanation":"Retained heap is everything freed if the object were collected, and that includes the object itself, so it can never be smaller than the shallow size."},
    {"section":"Interview questions","question":"An interviewer asks for three things that commonly keep leaked objects referenced. Which answer fits?","options":["Local variables, method parameters and loops","Static collections, listeners and ThreadLocals","Weak references, finished threads and Eden","Short-lived objects, minor GC and Survivor"],"correct":1,"explanation":"The lesson names static collections, listeners and ThreadLocals as what keeps unneeded objects referenced, so the GC cannot free them."},
  ] as SeedQuestion[]).map(retireAt([5,6,8,12,21,26,32,33,35,41,42,43,44,45,48])),
};
