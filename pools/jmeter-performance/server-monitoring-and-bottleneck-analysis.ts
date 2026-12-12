import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "server-monitoring-and-bottleneck-analysis",
  "idPrefix": "jm.monitor",
  "questions": [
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
    }
  ]
};
