import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "server-monitoring-and-bottleneck-analysis",
  "idPrefix": "jm.monitor",
  "questions": ([
    {
      "section": "Server-side metrics to watch",
      "question": "When is sustained CPU a warning sign?",
      "options": [
        "Above 5%",
        "Above 70 to 80%",
        "Below 10%",
        "Never"
      ],
      "correct": 1,
      "explanation": "Saturation."
    },
    {
      "section": "Server-side metrics to watch",
      "question": "Which memory sign is worrying?",
      "options": ["Swapping, or growth that never drops", "Usage that stays flat under load", "Plenty of free memory available", "A low rate of minor page faults"],
      "correct": 0,
      "explanation": "Memory pressure."
    },
    {
      "section": "Server-side metrics to watch",
      "question": "Which JVM signal suggests a memory leak?",
      "options": ["Young gen filling up quickly", "Old gen climbing after each full GC", "Heap returning to a stable level", "A low, steady thread count"],
      "correct": 1,
      "explanation": "Leak staircase."
    },
    {
      "section": "Server-side metrics to watch",
      "question": "GC time above what share of time is a warning?",
      "options": [
        "5 to 10%",
        "0.01%",
        "50% only",
        "It never matters"
      ],
      "correct": 0,
      "explanation": "GC overhead."
    },
    {
      "section": "Server-side metrics to watch",
      "question": "Which disk sign is worrying?",
      "options": ["Low IOPS during the run", "An idle disk most of the time", "Lots of free space left", "Await rising, utilisation ~100%"],
      "correct": 3,
      "explanation": "Disk saturation."
    },
    {
      "section": "Server-side metrics to watch",
      "question": "Which network signs are worrying?",
      "options": ["Low bandwidth use overall", "Saturated NIC or connection errors", "Few open connections at a time", "No TCP retransmits at all"],
      "correct": 1,
      "explanation": "Network saturation."
    },
    {
      "section": "Server-side metrics to watch",
      "question": "Which app server sign means trouble?",
      "options": ["Many idle threads in the pool", "Thread pool full, requests queuing", "An empty request queue", "Low heap usage on the server"],
      "correct": 1,
      "explanation": "Pool exhaustion."
    },
    {
      "section": "Server-side metrics to watch",
      "question": "Which database signs are worrying?",
      "options": ["A high buffer cache hit ratio", "Exhausted pool, lock waits, full scans", "Few active connections in use", "Queries returning in milliseconds"],
      "correct": 1,
      "explanation": "DB bottlenecks."
    },
    {
      "section": "Server-side metrics to watch",
      "question": "High % system CPU suggests what?",
      "options": ["A healthy, CPU-bound app", "Kernel overhead like I/O or switching", "An idle server with spare capacity", "Low load with few requests"],
      "correct": 1,
      "explanation": "System time."
    },
    {
      "section": "Server-side metrics to watch",
      "question": "What is load average?",
      "options": ["Average response time per request", "Requests handled per second", "Memory in use across processes", "Processes running or waiting for CPU"],
      "correct": 3,
      "explanation": "Run queue indicator."
    },
    {
      "section": "Monitoring tools",
      "question": "Which command shows memory, CPU and run queue every 5 seconds?",
      "options": [
        "ls -l",
        "vmstat 5",
        "cat /etc/hosts",
        "ping 5"
      ],
      "correct": 1,
      "explanation": "System stats."
    },
    {
      "section": "Monitoring tools",
      "question": "Which command shows disk statistics?",
      "options": [
        "vmstat -d only",
        "top -c",
        "iostat -x 5",
        "free -m"
      ],
      "correct": 2,
      "explanation": "Disk I/O."
    },
    {
      "section": "Monitoring tools",
      "question": "Which JDK tool prints GC stats every 5 seconds?",
      "options": ["jps -l <pid> 5000", "jstat -gcutil <pid> 5000", "jcmd <pid> GC.run 5000", "jmap -heap <pid> 5000"],
      "correct": 1,
      "explanation": "GC utilization."
    },
    {
      "section": "Monitoring tools",
      "question": "Which commands show network connections?",
      "options": [
        "df",
        "du",
        "chmod",
        "netstat or ss"
      ],
      "correct": 3,
      "explanation": "Sockets."
    },
    {
      "section": "Monitoring tools",
      "question": "Name an open monitoring stack.",
      "options": ["Prometheus, node_exporter, Grafana", "Excel charts built from JTL files", "JMeter listeners and nothing else", "Lighthouse with Eclipse MAT"],
      "correct": 0,
      "explanation": "Open source."
    },
    {
      "section": "Monitoring tools",
      "question": "Name APM tools from the course.",
      "options": ["Taurus, k6, Gatling and Locust", "Dynatrace, AppDynamics, New Relic, Datadog", "JConsole, jstat, jcmd and jmap", "VisualVM, MAT and GCeasy together"],
      "correct": 1,
      "explanation": "APM."
    },
    {
      "section": "Monitoring tools",
      "question": "How is the PerfMon plugin described?",
      "options": [
        "The best modern option",
        "Required for JMeter",
        "A database",
        "Simple but dated"
      ],
      "correct": 3,
      "explanation": "Uses ServerAgent."
    },
    {
      "section": "Live results with InfluxDB and Grafana",
      "question": "Which listener streams results to InfluxDB?",
      "options": ["View Results Tree in CLI mode", "Summary Report with a save file", "Backend Listener (InfluxDB client)", "Simple Data Writer to a JTL file"],
      "correct": 2,
      "explanation": "Live streaming."
    },
    {
      "section": "Live results with InfluxDB and Grafana",
      "question": "Benefit of InfluxDB + Grafana during a test?",
      "options": ["It replaces the need for assertions", "It increases the load you can generate", "JMeter and server graphs on one timeline", "It records new scripts while running"],
      "correct": 2,
      "explanation": "Correlation."
    },
    {
      "section": "Live results with InfluxDB and Grafana",
      "question": "What do you import into Grafana?",
      "options": [
        "The .jmx file",
        "A JMeter dashboard",
        "The heap dump",
        "The CSV data"
      ],
      "correct": 1,
      "explanation": "Prebuilt dashboard."
    },
    {
      "section": "Reading the HTML report",
      "question": "Where should you start in the HTML report?",
      "options": [
        "The colour legend",
        "The Statistics table",
        "The JMeter version",
        "The footer"
      ],
      "correct": 1,
      "explanation": "Per-transaction stats."
    },
    {
      "section": "Reading the HTML report",
      "question": "Which graph shows how many users were running?",
      "options": [
        "Response Time Percentiles",
        "Bytes Throughput",
        "Active Threads Over Time",
        "Latency vs Request"
      ],
      "correct": 2,
      "explanation": "Load applied."
    },
    {
      "section": "Reading the HTML report",
      "question": "Which section lists the most common errors?",
      "options": [
        "Statistics only",
        "Top 5 errors",
        "APDEX",
        "Summary"
      ],
      "correct": 1,
      "explanation": "Error analysis."
    },
    {
      "section": "Reading the HTML report",
      "question": "Which graph relates response time to load?",
      "options": [
        "Bytes Throughput",
        "Codes per second",
        "Hits per second only",
        "Response Time vs Threads"
      ],
      "correct": 3,
      "explanation": "Scalability view."
    },
    {
      "section": "The classic bottleneck pattern",
      "question": "What is the classic bottleneck pattern?",
      "options": ["Throughput and latency both drop", "Errors vanish at higher load", "Throughput flattens; latency spikes", "CPU drops to near zero"],
      "correct": 2,
      "explanation": "The knee."
    },
    {
      "section": "The classic bottleneck pattern",
      "question": "What is the knee?",
      "options": ["The start of the test run", "Where a resource saturates", "The ramp-down period", "The very first request"],
      "correct": 1,
      "explanation": "Saturation point."
    },
    {
      "section": "The classic bottleneck pattern",
      "question": "How do you find which resource caused the knee?",
      "options": ["Guess from the code", "Look at the test name", "Match the knee to server graphs", "Check the JMeter version"],
      "correct": 2,
      "explanation": "Correlate."
    },
    {
      "section": "The classic bottleneck pattern",
      "question": "Throughput flattens while response time rises. What does it tell you?",
      "options": ["A resource saturated — you're at capacity", "The test is perfect and can be closed", "There are too few users to see anything", "The network is idle and underused"],
      "correct": 0,
      "explanation": "Capacity reached."
    },
    {
      "section": "The classic bottleneck pattern",
      "question": "Which law explains the knee behaviour?",
      "options": [
        "Moore's Law",
        "Murphy's Law",
        "Little's Law",
        "Ohm's Law"
      ],
      "correct": 2,
      "explanation": "N = X × (R + Z)."
    },
    {
      "section": "Analysis method",
      "question": "First step of the analysis method?",
      "options": ["Confirm the test was valid", "Write up the report", "Tune the database", "Add more users"],
      "correct": 0,
      "explanation": "No generator overload or script errors."
    },
    {
      "section": "Analysis method",
      "question": "Why change only one thing between runs?",
      "options": ["To know which change made the difference", "It makes each run go faster", "JMeter requires one change per run", "To save disk space on results"],
      "correct": 0,
      "explanation": "Controlled experiment."
    },
    {
      "section": "Analysis method",
      "question": "Where do you drill into the slowest transaction?",
      "options": ["The HTML report's colour scheme", "APM traces and the DB slow log", "The raw CSV data file", "The JMeter GUI listeners"],
      "correct": 1,
      "explanation": "Root cause."
    },
    {
      "section": "Analysis method",
      "question": "What should you state before changing anything?",
      "options": [
        "Five fixes at once",
        "A new test plan",
        "One root cause hypothesis",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Focused."
    },
    {
      "section": "Analysis method",
      "question": "What ends the analysis cycle?",
      "options": ["Delete old results", "Change one thing, retest", "Add more listeners", "Stop the monitoring"],
      "correct": 1,
      "explanation": "Verify."
    },
    {
      "section": "Analysis method",
      "question": "What makes a test result invalid?",
      "options": ["Low, steady response times", "Overloaded generator or script errors", "Stable throughput through the run", "Zero errors on every sampler"],
      "correct": 1,
      "explanation": "Validity."
    },
    {
      "section": "Analysis method",
      "question": "How do you know the load generator isn't the bottleneck?",
      "options": ["Watch its CPU, memory and network; CPU < ~70%", "Assume it's fine — generators rarely limit", "Run it in GUI mode to watch it live", "Add more listeners to measure it"],
      "correct": 0,
      "explanation": "Generator health."
    },
    {
      "section": "Hands-on lab: full picture test",
      "question": "Which load profile does the lab use?",
      "options": ["1,000 users all at once", "A single user throughout", "Steps: 10, 25, 50, 100, 150", "Random user counts"],
      "correct": 2,
      "explanation": "Step load."
    },
    {
      "section": "Hands-on lab: full picture test",
      "question": "Which thread group runs the step load?",
      "options": [
        "setUp Thread Group",
        "Concurrency Thread Group",
        "Standard with 1 loop",
        "tearDown"
      ],
      "correct": 1,
      "explanation": "Stepped concurrency."
    },
    {
      "section": "Hands-on lab: full picture test",
      "question": "What should you note at the knee?",
      "options": [
        "Only the time",
        "The report colour",
        "The script name",
        "User count, TPS and p95"
      ],
      "correct": 3,
      "explanation": "Key numbers."
    },
    {
      "section": "Hands-on lab: full picture test",
      "question": "What goes into the 1-page test report?",
      "options": ["Only the raw JTL result files, zipped", "Summary, NFR table, graphs, bottleneck, advice", "Only screenshots of the Grafana graphs", "The test plan source code and properties"],
      "correct": 1,
      "explanation": "Report contents."
    },
    {
      "section": "Server-side metrics to watch",
      "question": "Many connections in TIME_WAIT indicate what?",
      "options": ["Many short-lived connections, maybe no keep-alive", "Healthy connection reuse under heavy load", "A disk I/O issue on the database server", "GC pressure building up inside the JVM"],
      "correct": 0,
      "explanation": "Connection churn."
    },
    {
      "section": "Server-side metrics to watch",
      "question": "Busy threads equal max threads in the app server. What happens to new requests?",
      "options": [
        "They queue",
        "They're served instantly",
        "They're cached",
        "They're dropped silently always"
      ],
      "correct": 0,
      "explanation": "Pool exhaustion."
    },
    {
      "section": "Monitoring tools",
      "question": "What does sar provide?",
      "options": ["Historical system activity", "Heap dumps on demand", "Script recording", "HTML report generation"],
      "correct": 0,
      "explanation": "System activity."
    },
    {
      "section": "Server-side metrics to watch",
      "question": "Low cache hit ratio in the database suggests?",
      "options": ["Faster queries thanks to the cache", "A healthy, well-tuned database", "More disk reads, slower queries", "No real load on the database"],
      "correct": 2,
      "explanation": "Cache misses."
    },
    {
      "section": "Reading the HTML report",
      "question": "Transactions per Second graph shows what?",
      "options": ["CPU usage over time", "Throughput per transaction", "Heap usage over time", "Disk I/O per second"],
      "correct": 1,
      "explanation": "TPS trend."
    },
    {
      "section": "Interview questions",
      "question": "How do you identify a bottleneck?",
      "options": ["Read through the code and guess the cause", "Compare the averages between two runs", "Add users until the app finally crashes", "Step load, find the knee, match metrics, drill in"],
      "correct": 3,
      "explanation": "Method."
    },
    {
      "section": "Server-side metrics to watch",
      "question": "Run queue growing with CPU near 100% indicates?",
      "options": [
        "Disk saturation",
        "Healthy server",
        "Network idle",
        "CPU saturation"
      ],
      "correct": 3,
      "explanation": "CPU bound."
    },
    {
      "section": "Live results with InfluxDB and Grafana",
      "question": "Which component stores the streamed results?",
      "options": [
        "InfluxDB",
        "MAT",
        "Lighthouse",
        "Taurus"
      ],
      "correct": 0,
      "explanation": "Time series DB."
    },
    {
      "section": "Analysis method",
      "question": "After finding the knee, what's next?",
      "options": ["Delete the results and rerun", "Correlate it with server metrics", "Double the users to confirm", "Report it as the max capacity"],
      "correct": 1,
      "explanation": "Find the resource."
    },
    {
      "section": "Monitoring tools",
      "question": "jcmd is a…",
      "options": ["A load generator", "A headless browser", "A JDK diagnostic tool", "A CSS build tool"],
      "correct": 2,
      "explanation": "JVM diagnostics."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Server-side metrics to watch","question":"Which resource is the first bottleneck in this readout?","options":["The app server thread pool","The database connection pool","The CPU, at 44% in total","The disk, at 20% utilization"],"correct":0,"explanation":"A full thread pool with queued requests is the app server warning sign. CPU is well under 70 to 80%, the DB pool has 38 free connections and the disk is mostly idle.","code":"Server dashboard, 150 users, 14:20\nCPU             user 38%, system 6%\nMemory          swap used 0 MB\nApp threads     busy 200 of max 200, queue 85\nDB connections  active 12 of 50\nDisk            Await 3 ms, utilization 20%"},
    {"section":"Server-side metrics to watch","question":"What does this soak-test readout point to?","options":["A healthy heap, since each full GC frees about 80 MB","A disk problem, since memory is being swapped out","A memory leak, since old gen climbs after every full GC","A young generation that is simply sized too small"],"correct":2,"explanation":"Old gen after GC rises by 80 MB every cycle (310 to 630 MB) and never falls back, which the lesson names as the sign of a leak.","code":"Soak test: old gen used after each full GC\nFull GC 1   310 MB\nFull GC 2   390 MB\nFull GC 3   470 MB\nFull GC 4   550 MB\nFull GC 5   630 MB"},
    {"section":"Server-side metrics to watch","question":"What share of time is spent in GC, and is it a warning sign?","options":["1.5% of the time, well under the warning level","15% of the time, above the 5 to 10% warning level","9% of the time, inside the band, so still healthy","64% of the time (9 s over 14 pauses), far above it"],"correct":1,"explanation":"9.0 s of GC in a 60 s window is 9 ÷ 60 = 15%, above the 5 to 10% warning level. 9 ÷ 14 = 0.64 s is the average pause, not a share of time.","code":"JVM, 60-second window at peak load\nGC pauses          14\nTotal pause time   9.0 s\nHeap after GC      stable\nThreads            180"},
    {"section":"Server-side metrics to watch","question":"Which resource saturates as the load rises?","options":["CPU, because it nearly triples from 10 to 150 users","Nothing, because every value is still below 100% at 100 users","The network, because await is measured in ms","The disk, with await rising and utilization near 100%"],"correct":3,"explanation":"Disk await jumps from 4 to 120 ms while utilization reaches 96 to 100%, the lesson's disk warning signs. CPU stays at about a third, far from 70 to 80%.","code":"Users   Disk Await (ms)   Disk util (%)   CPU (%)\n10      2                 18              12\n50      4                 41              25\n100     35                96              31\n150     120               100             33"},
    {"section":"Server-side metrics to watch","question":"Which database reading is NOT one of the lesson's warning signs?","options":["Active connections at 50 of 50","340 lock waits per minute","A 99% cache hit ratio","A full table scan on orders"],"correct":2,"explanation":"The lesson's database warning signs are an exhausted pool, lock waits and full table scans. A 99% cache hit ratio means almost every read is served from memory.","code":"Database panel at peak load\nActive connections   50 of 50 (pool max)\nLock waits           340 per minute\nSlow query log       full table scan on orders\nCache hit ratio      99%"},
    {"section":"Server-side metrics to watch","question":"Total CPU is only 55%. Is there a CPU warning sign here?","options":["Yes, because system time is high for the work done","No, because total CPU is under the 70 to 80% level","No, because only user time counts towards CPU load","Yes, because idle should be at 0% under load"],"correct":0,"explanation":"The lesson lists two CPU warning signs: above 70 to 80% sustained, or high system time. Here system time (30%) is higher than user time (25%).","code":"App host, sustained through the 100-user step\nCPU user      25%\nCPU system    30%\nCPU idle      45%\nLoad steady across the whole step"},
    {"section":"Monitoring tools","question":"Which of these commands reports the JVM's garbage-collection utilisation every 5 seconds?","options":["vmstat, on line 2","iostat, on line 3","top, on line 1","jstat, on line 4"],"correct":3,"explanation":"jstat -gcutil <pid> 5000 is the JDK tool for GC stats, sampled every 5,000 ms. vmstat and iostat also sample every 5 s, but they report OS-level CPU, memory and disk figures.","code":"$ top\n$ vmstat 5\n$ iostat -x 5\n$ jstat -gcutil 4312 5000\n$ ss"},
    {"section":"Monitoring tools","question":"What would a reviewer change in this monitoring plan?","options":["Swap the Backend Listener for the PerfMon plugin","Swap PerfMon for a maintained stack such as Prometheus","Swap Grafana for the JMeter HTML report during runs","Nothing, PerfMon is the best choice for long-lived use"],"correct":1,"explanation":"PerfMon with ServerAgent is simple but dated and no longer actively developed, so for anything long-lived the lesson prefers Prometheus, node_exporter and Grafana or an APM tool.","code":"Monitoring plan (draft)\nLoad tests        8-hour soak, repeated every release\nServer metrics    JMeter PerfMon plugin with ServerAgent\nJMeter metrics    Backend Listener to InfluxDB\nDashboards        Grafana"},
    {"section":"Monitoring tools","question":"You need to see which call inside the slowest transaction takes the time. Which kind of tool fits?","options":["An APM tool such as Dynatrace or Elastic APM","iostat -x 5 on the database host","vmstat 5 on the app host","The PerfMon plugin with ServerAgent"],"correct":0,"explanation":"The analysis method drills into the slowest transaction with APM traces (and the database slow log). OS tools only show host-level CPU, memory and disk figures."},
    {"section":"Monitoring tools","question":"Which of these is NOT one of the APM tools the lesson lists?","options":["Dynatrace","Elastic APM","node_exporter","New Relic"],"correct":2,"explanation":"The APM tools listed are Dynatrace, AppDynamics, New Relic, Datadog and Elastic APM. node_exporter is part of the open stack with Prometheus and Grafana."},
    {"section":"Monitoring tools","question":"What does JMeter's PerfMon plugin use on each server to collect metrics?","options":["node_exporter","ServerAgent","InfluxDB","jcmd"],"correct":1,"explanation":"The lesson describes JMeter's PerfMon plugin with ServerAgent as simple but dated."},
    {"section":"Live results with InfluxDB and Grafana","question":"This element is added to the shop script. What does it give you?","options":["CPU and memory metrics from the app host","An HTML report at the end of the run","A recording of the browser's traffic","Live JMeter results in InfluxDB, graphed in Grafana"],"correct":3,"explanation":"The Backend Listener (InfluxdbBackendListenerClient) streams response times, throughput and errors to InfluxDB, and the imported Grafana dashboard shows them live.","code":"Backend Listener\n  Implementation   InfluxdbBackendListenerClient\n  influxdbUrl      http://localhost:8086/write?db=jmeter\n  application      shop\n  (Grafana has a JMeter dashboard imported)"},
    {"section":"Live results with InfluxDB and Grafana","question":"What does lining up these Grafana panels on one timeline show?","options":["CPU saturation caused the jump in p95 at 14:06","The test was invalid because CPU went down","The DB connection pool hit its maximum as p95 jumped","p95 rose before any resource reached a limit"],"correct":2,"explanation":"At 14:06 p95 leaps from 450 to 2,300 ms exactly as the DB pool reaches 50 of 50, while CPU stays in the 40s. Seeing JMeter and server graphs together is the point of the setup.","code":"Time    Users   p95 (ms)   DB pool   CPU\n14:02   60      410        31/50     41%\n14:05   90      450        48/50     47%\n14:06   100     2,300      50/50     44%\n14:09   120     3,900      50/50     43%"},
    {"section":"Live results with InfluxDB and Grafana","question":"The JMeter panels in Grafana fill up, but the app host's CPU and memory panels stay empty. What is missing?","options":["Server monitoring such as node_exporter with Prometheus","A second Backend Listener in the JMeter script","The JMeter Grafana dashboard import","A View Results Tree listener to send the data"],"correct":0,"explanation":"The Backend Listener only sends JMeter's own results. Server metrics come from node_exporter and Prometheus (or vmstat and jstat in a terminal), as in lab step 2."},
    {"section":"Live results with InfluxDB and Grafana","question":"With InfluxDB and Grafana in place, what can you see on one timeline?","options":["Heap dumps next to the JMeter test plan","Recorded scripts next to the CSV data","The HTML report next to the JTL file","JMeter results next to the server graphs"],"correct":3,"explanation":"You see response times, throughput and errors next to the server graphs on one timeline."},
    {"section":"Live results with InfluxDB and Grafana","question":"Both containers are running. What must be added to the JMeter script to see live results?","options":["A View Results Tree listener","A Backend Listener pointed at InfluxDB","The PerfMon plugin's ServerAgent","A Concurrency Thread Group"],"correct":1,"explanation":"Lab step 1: start InfluxDB and Grafana with Docker Compose and add the Backend Listener to the script; it streams results into InfluxDB for Grafana.","code":"services:\n  influxdb:\n    image: influxdb:1.8\n    ports: [\"8086:8086\"]\n  grafana:\n    image: grafana/grafana\n    ports: [\"3000:3000\"]"},
    {"section":"Reading the HTML report","question":"The NFR is p95 under 1,000 ms per transaction. Which transaction fails it?","options":["02_Search only","02_Search and 04_Pay","02_Search, 03_Cart and 04_Pay","None of them"],"correct":0,"explanation":"Only 02_Search has a p95 over 1,000 ms (1,040). 04_Pay's p95 is 990 ms, and the higher numbers for 03_Cart and 04_Pay are p99 values.","code":"Label       Samples   p90 (ms)   p95 (ms)   p99 (ms)   Error %\n01_Home     6000      310        380        910        0.00\n02_Search   6000      720        1,040      2,450      0.10\n03_Cart     3000      640        890        1,980      0.00\n04_Pay      3000      880        990        1,600      0.40"},
    {"section":"Reading the HTML report","question":"The plan was 150 users. What should you conclude from this report?","options":["The system passed at 150 users with no errors","90 is the knee, because the threads stopped there","The planned load was never reached, so 150 users wasn't tested","Errors at 0.0% prove the system handles 150 users"],"correct":2,"explanation":"Active Threads Over Time shows the run only reached 90 users. The actual load applied vs planned is one of the checks before trusting any result.","code":"HTML report, run 9\nActive Threads Over Time   peaks at 90, still climbing at the end\nTransactions per Second    rising until the end\nStatistics                 p95 within NFRs, errors 0.0%\nPlanned load               150 users"},
    {"section":"Reading the HTML report","question":"After the Statistics table, what does the lesson read next in the HTML report?","options":["Response Time vs Threads","Errors and Top 5 errors","Active Threads Over Time","Transactions per Second"],"correct":1,"explanation":"The order is Statistics, then Errors and Top 5 errors, then Response Times Over Time, Active Threads Over Time, Transactions per Second and Response Time vs Threads."},
    {"section":"Reading the HTML report","question":"Where is the knee in this Response Time vs Threads data?","options":["Between 10 and 25 threads","Between 25 and 50 threads","Between 50 and 100 threads","Between 100 and 150 threads"],"correct":3,"explanation":"Response time stays nearly flat up to 100 threads (210 to 260 ms) and then climbs sharply to 1,900 ms at 150.","code":"Response Time vs Threads (average)\n10 threads     210 ms\n25 threads     220 ms\n50 threads     240 ms\n100 threads    260 ms\n150 threads    1,900 ms"},
    {"section":"Reading the HTML report","question":"Which HTML report graph confirms that throughput stopped growing at the knee?","options":["Active Threads Over Time","Response Times Over Time","Transactions per Second","Top 5 errors"],"correct":2,"explanation":"Transactions per Second is the throughput graph; at the knee it flattens while response time climbs."},
    {"section":"The classic bottleneck pattern","question":"Using the lesson's formula, what is the average response time?","options":["1 s","3 s","5 s","0.33 s"],"correct":0,"explanation":"R = 120 ÷ 40 − 2 = 3 − 2 = 1 s. Forgetting the think time gives 3 s, adding it gives 5 s, and 40 ÷ 120 = 0.33 inverts the ratio.","code":"Step load at the knee\nUsers (N)          120\nThroughput (X)     40 tx/s, no longer rising\nThink time (Z)     2 s\nFormula            R = N ÷ X − Z"},
    {"section":"The classic bottleneck pattern","question":"Think time is 1 s. If a 200-user step keeps throughput at 50 tx/s, what average response time does Little's Law predict?","options":["2,000 ms","2,667 ms","4,000 ms","3,000 ms"],"correct":3,"explanation":"Once X can't grow, R = N ÷ X − Z = 200 ÷ 50 − 1 = 3 s. Leaving out Z gives 4,000 ms; scaling 2,000 ms by 200/150 gives 2,667 ms.","code":"Users   Throughput (tx/s)   Avg response (ms)\n10      8.3                 200\n25      20.8                200\n50      41.3                210\n100     50.0                1,000\n150     50.0                2,000"},
    {"section":"The classic bottleneck pattern","question":"Between which steps does the knee occur?","options":["Between 10 and 25 users","Between 50 and 100 users","Between 25 and 50 users","Between 100 and 150 users"],"correct":1,"explanation":"Up to 50 users TPS grows in step with users and p95 is flat. From 50 to 100 users TPS only rises from 93 to 118 (not about 186) and p95 jumps to 900 ms, so a resource saturated in that range.","code":"Users   TPS   p95 (ms)\n10      19    160\n25      47    170\n50      93    185\n100     118   900\n150     119   2,400"},
    {"section":"The classic bottleneck pattern","question":"Past the knee, why does each extra user only add waiting time?","options":["Throughput can't grow, so R = N ÷ X − Z rises with N","Each extra user sends larger requests to the server","JMeter slows itself down once the knee is passed","Think time shrinks as more users are added"],"correct":0,"explanation":"Once a resource saturates, X is fixed; in R = N ÷ X − Z, adding users (N) can only raise the response time R."},
    {"section":"The classic bottleneck pattern","question":"Which statement about the classic bottleneck pattern is false?","options":["Response time stays flat and then climbs sharply","The knee is where a resource saturates","Throughput keeps rising with users after the knee","You match the knee's time to the server graphs"],"correct":2,"explanation":"After the knee throughput flattens; it no longer rises with users, which is why response time climbs."},
    {"section":"Analysis method","question":"Which step of the analysis method did this team skip?","options":["Confirm the test was valid","Change one thing and retest","Find the knee","Correlate the knee with server metrics"],"correct":1,"explanation":"Four changes went in at once, so nobody can tell which one fixed it. The method ends with one root cause hypothesis and changing one thing before retesting.","code":"Run 7 notes\nKnee at 100 users; DB pool at 50/50 at the same moment\nChanges made before run 8: DB pool 50 to 100, heap 2 GB to 4 GB,\n  an index on orders.created_at, and an app server upgrade\nRun 8 result: p95 at 100 users fell from 900 ms to 300 ms"},
    {"section":"Analysis method","question":"What is the right next move?","options":["Report the app server as the bottleneck","Add 50 users to confirm where the knee is","Tune the app's database pool and retest","Treat the run as invalid, fix the generator and rerun"],"correct":3,"explanation":"Step 1 is to confirm the test was valid. A JMeter host at 100% CPU invalidates the result (use case 2), so the rising p95 may come from the generator, not the app.","code":"Load generator (JMeter host), 140-user step\nCPU                   100%\nMemory                71%\nNetwork               35%\nApp server CPU        38%, p95 rising"},
    {"section":"Analysis method","question":"Following the analysis method, what should happen first with this run?","options":["Compare the p95 values against the NFRs","Find the knee in the response-time graph","Fix the script error and rerun before any analysis","Raise the app server's thread pool size"],"correct":2,"explanation":"Step 1 is to confirm the test was valid with no script errors. Every request after login is rejected, so the script (for example the token handling) must be fixed first.","code":"Statistics excerpt, run 12\nLabel          Samples   Error %\n00_Login       500       0.00\n01_GetOrders   9,000     100.00   (401 Unauthorized)\n02_GetOrder    9,000     100.00   (401 Unauthorized)"},
    {"section":"Analysis method","question":"In the analysis method, what comes right after comparing the results against the NFRs?","options":["Find the knee","Correlate with server metrics","State one root cause hypothesis","Drill into the slowest transaction"],"correct":0,"explanation":"The order is: confirm validity, compare against NFRs, find the knee, correlate with server metrics, drill in, state one hypothesis, change one thing and retest."},
    {"section":"Analysis method","question":"What does step 2 of the analysis method compare?","options":["The new run against last month's run","The generator's CPU against 70%","The p95 against the p99","The results against the NFRs"],"correct":3,"explanation":"Step 1 confirms the test was valid; step 2 compares the results against the NFRs."},
    {"section":"Hands-on lab: full picture test","question":"Ignoring ramp time, how long does this step load hold its steps in total?","options":["3 minutes","15 minutes","12 minutes","18 minutes"],"correct":1,"explanation":"Five steps of 3 minutes each hold for 5 × 3 = 15 minutes.","code":"Concurrency Thread Group schedule (lab)\nStep 1   10 users    3 min\nStep 2   25 users    3 min\nStep 3   50 users    3 min\nStep 4   100 users   3 min\nStep 5   150 users   3 min"},
    {"section":"Hands-on lab: full picture test","question":"Lab step 4 asks you to note three numbers at the knee. Which is missing from this finding?","options":["The TPS at the knee","The user count at the knee","The p95 at the knee","The resource that saturated"],"correct":0,"explanation":"Step 4 notes the user count, TPS and p95 at the knee. The finding gives 100 users and 900 ms but no throughput figure.","code":"Finding\nKnee at 100 users; p95 rose from 185 ms to 900 ms.\nDB connection pool hit 50 of 50 at the same time.\nCPU, disk and heap stayed normal.\nRecommendation: raise the pool and fix the slow orders query."},
    {"section":"Hands-on lab: full picture test","question":"Compared with lab step 6, what is missing from this 1-page report?","options":["The summary","The key graphs","The NFR pass/fail table","The recommendations"],"correct":2,"explanation":"The 1-page report has a summary, an NFR pass/fail table, key graphs, the bottleneck and recommendations.","code":"Test report (1 page)\n1. Summary\n2. Key graphs: p95 over time, TPS, active threads\n3. Bottleneck: DB connection pool at 100 users\n4. Recommendations"},
    {"section":"Hands-on lab: full picture test","question":"In lab step 2, what is the simpler alternative to node_exporter and Prometheus?","options":["The JMeter GUI with extra listeners","vmstat 5 and jstat -gcutil in terminals","The PerfMon plugin with ServerAgent","The HTML report's Statistics table"],"correct":1,"explanation":"Step 2: run node_exporter and Prometheus, or simply vmstat 5 and jstat -gcutil in terminals, on the app host."},
    {"section":"Interview questions","question":"What does this generator readout mean for the results?","options":["Both are fine, as neither is at 100% CPU","gen-1 is overloaded, as its memory is over 50%","The network on both generators is the bottleneck","gen-2 is over about 70% CPU, so it may skew results"],"correct":3,"explanation":"The lesson says to keep the JMeter machine under about 70% CPU. gen-2 at 91% may itself be the bottleneck; gen-1 at 62% is fine.","code":"Load generators during the 150-user step\ngen-1   CPU 62%   memory 58%   network 30%\ngen-2   CPU 91%   memory 60%   network 33%\nPlan    150 users split across both generators\nApp host CPU 40%"},
    {"section":"Interview questions","question":"Which pre-trust check fails for this run?","options":["Generator health","Script errors","A stable environment","Actual load vs planned"],"correct":2,"explanation":"Before trusting a result check generator health, script errors, actual vs planned load and a stable environment. A deployment mid-test breaks the last one.","code":"Before trusting run 21\nGenerator CPU        peak 58%\nScript errors        0\nPlanned vs actual    150 users planned, 150 reached\nEnvironment          another team deployed to the app at 14:30, mid-test"},
    {"section":"Interview questions","question":"Which is NOT on the lesson's list of things to check before trusting a result?","options":["The p95 of the slowest transaction","Load generator health","Script errors","Actual load applied vs planned"],"correct":0,"explanation":"The checks are generator health, script errors, actual vs planned load and a stable environment. The p95 is a result to analyse after the run is trusted."},
    {"section":"Interview questions","question":"Besides watching it, how do you keep the load generator from becoming the bottleneck?","options":["Run the JMeter GUI with extra listeners","Raise the generator's CPU to 100%","Turn off server monitoring during runs","Use CLI mode or distributed generators"],"correct":3,"explanation":"Monitor the JMeter machine's CPU, memory and network, keep it under about 70% CPU, and use CLI mode or distributed generators."},
    {"section":"Interview questions","question":"What does the lesson's model answer include that this candidate leaves out?","options":["Stepping the load up in stages","Lining the knee up with server metrics","Finding the knee in the graphs","Drilling into traces and queries"],"correct":1,"explanation":"The model answer: step the load, find the knee, line it up with server metrics to see which resource saturated, then drill into traces and database queries.","code":"Candidate: \"How I find a bottleneck\"\n1. Step the load up in stages.\n2. Find the knee: response time rises, throughput flattens.\n3. Drill into APM traces and database queries.\n4. Report the slowest transaction."},
  ] as SeedQuestion[]).map(retireAt([1,4,11,14,17,20,21,23,29,33,39,41,43,48,50])),
};
