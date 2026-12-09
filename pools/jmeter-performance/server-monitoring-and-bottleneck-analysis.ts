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
      "options": [
        "Swapping, or steady growth that never drops",
        "Stable usage",
        "Free memory available",
        "Low page faults"
      ],
      "correct": 0,
      "explanation": "Memory pressure."
    },
    {
      "section": "Server-side metrics to watch",
      "question": "Which JVM signal suggests a memory leak?",
      "options": [
        "Young gen filling quickly",
        "Old gen climbing after each full GC",
        "Stable heap after GC",
        "Few threads"
      ],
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
      "options": [
        "Low IOPS",
        "Idle disk",
        "High free space",
        "Await rising and utilization near 100%"
      ],
      "correct": 3,
      "explanation": "Disk saturation."
    },
    {
      "section": "Server-side metrics to watch",
      "question": "Which network signs are worrying?",
      "options": [
        "Low bandwidth use",
        "Saturated NIC or connection errors",
        "Few connections",
        "No retransmits"
      ],
      "correct": 1,
      "explanation": "Network saturation."
    },
    {
      "section": "Server-side metrics to watch",
      "question": "Which app server sign means trouble?",
      "options": [
        "Idle threads",
        "Thread pool full and requests queuing",
        "Empty queue",
        "Low memory"
      ],
      "correct": 1,
      "explanation": "Pool exhaustion."
    },
    {
      "section": "Server-side metrics to watch",
      "question": "Which database signs are worrying?",
      "options": [
        "High cache hit ratio",
        "Exhausted pool, lock waits and full table scans",
        "Few connections",
        "Fast queries"
      ],
      "correct": 1,
      "explanation": "DB bottlenecks."
    },
    {
      "section": "Server-side metrics to watch",
      "question": "High % system CPU suggests what?",
      "options": [
        "Healthy app",
        "Kernel overhead such as I/O or context switching",
        "Idle server",
        "Low load"
      ],
      "correct": 1,
      "explanation": "System time."
    },
    {
      "section": "Server-side metrics to watch",
      "question": "What is load average?",
      "options": [
        "Average response time",
        "Requests per second",
        "Memory usage",
        "Average number of processes running or waiting for CPU"
      ],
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
      "options": [
        "jps -l",
        "jstat -gcutil <pid> 5000",
        "javac",
        "jar tf"
      ],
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
      "options": [
        "Prometheus, node_exporter and Grafana",
        "Excel and Word",
        "JMeter only",
        "Lighthouse and MAT"
      ],
      "correct": 0,
      "explanation": "Open source."
    },
    {
      "section": "Monitoring tools",
      "question": "Name APM tools from the course.",
      "options": [
        "Taurus and k6",
        "Dynatrace, AppDynamics, New Relic, Datadog, Elastic APM",
        "Groovy and Java",
        "VisualVM only"
      ],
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
      "options": [
        "View Results Tree",
        "Summary Report",
        "Backend Listener (InfluxdbBackendListenerClient)",
        "Debug Sampler"
      ],
      "correct": 2,
      "explanation": "Live streaming."
    },
    {
      "section": "Live results with InfluxDB and Grafana",
      "question": "Benefit of InfluxDB + Grafana during a test?",
      "options": [
        "It replaces assertions",
        "It increases load",
        "See JMeter results next to server graphs on one timeline",
        "It records scripts"
      ],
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
      "options": [
        "Throughput and response time both drop",
        "Errors vanish",
        "Throughput flattens while response time climbs sharply",
        "CPU drops to zero"
      ],
      "correct": 2,
      "explanation": "The knee."
    },
    {
      "section": "The classic bottleneck pattern",
      "question": "What is the knee?",
      "options": [
        "The start of the test",
        "The load point where a resource saturates",
        "The ramp-down",
        "The first request"
      ],
      "correct": 1,
      "explanation": "Saturation point."
    },
    {
      "section": "The classic bottleneck pattern",
      "question": "How do you find which resource caused the knee?",
      "options": [
        "Guess",
        "Look at the test name",
        "Match the knee time to server graphs",
        "Check the JMeter version"
      ],
      "correct": 2,
      "explanation": "Correlate."
    },
    {
      "section": "The classic bottleneck pattern",
      "question": "Throughput flattens while response time rises. What does it tell you?",
      "options": [
        "A resource has saturated; you've reached capacity",
        "The test is perfect",
        "There are too few users",
        "The network is idle"
      ],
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
      "options": [
        "Confirm the test was valid",
        "Write the report",
        "Tune the database",
        "Add more users"
      ],
      "correct": 0,
      "explanation": "No generator overload or script errors."
    },
    {
      "section": "Analysis method",
      "question": "Why change only one thing between runs?",
      "options": [
        "So you know which change caused the difference",
        "It's faster",
        "JMeter requires it",
        "To save disk"
      ],
      "correct": 0,
      "explanation": "Controlled experiment."
    },
    {
      "section": "Analysis method",
      "question": "Where do you drill into the slowest transaction?",
      "options": [
        "The HTML colour scheme",
        "APM traces and the database slow log",
        "The CSV file",
        "The JMeter GUI"
      ],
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
      "options": [
        "Delete results",
        "Change one thing and retest",
        "Add listeners",
        "Stop monitoring"
      ],
      "correct": 1,
      "explanation": "Verify."
    },
    {
      "section": "Analysis method",
      "question": "What makes a test result invalid?",
      "options": [
        "Low response times",
        "Load generator overload or script errors",
        "Stable throughput",
        "Zero errors"
      ],
      "correct": 1,
      "explanation": "Validity."
    },
    {
      "section": "Analysis method",
      "question": "How do you know the load generator isn't the bottleneck?",
      "options": [
        "Monitor its CPU, memory and network and keep CPU under about 70%",
        "Assume it's fine",
        "Use the GUI",
        "Add listeners"
      ],
      "correct": 0,
      "explanation": "Generator health."
    },
    {
      "section": "Hands-on lab: full picture test",
      "question": "Which load profile does the lab use?",
      "options": [
        "1,000 users instantly",
        "1 user",
        "Steps of 10, 25, 50, 100 and 150 users, 3 minutes each",
        "Random users"
      ],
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
      "options": [
        "Only raw JTL",
        "Summary, NFR pass/fail table, key graphs, bottleneck and recommendations",
        "Only screenshots",
        "Source code"
      ],
      "correct": 1,
      "explanation": "Report contents."
    },
    {
      "section": "Server-side metrics to watch",
      "question": "Many connections in TIME_WAIT indicate what?",
      "options": [
        "Lots of short-lived connections, possibly no keep-alive",
        "Healthy reuse",
        "Disk issues",
        "GC pressure"
      ],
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
      "options": [
        "Historical system activity reports",
        "Heap dumps",
        "Script recording",
        "Report generation"
      ],
      "correct": 0,
      "explanation": "System activity."
    },
    {
      "section": "Server-side metrics to watch",
      "question": "Low cache hit ratio in the database suggests?",
      "options": [
        "Faster queries",
        "Healthy DB",
        "More disk reads and slower queries",
        "No load"
      ],
      "correct": 2,
      "explanation": "Cache misses."
    },
    {
      "section": "Reading the HTML report",
      "question": "Transactions per Second graph shows what?",
      "options": [
        "CPU",
        "Throughput over time per transaction",
        "Heap",
        "Disk"
      ],
      "correct": 1,
      "explanation": "TPS trend."
    },
    {
      "section": "Interview questions",
      "question": "How do you identify a bottleneck?",
      "options": [
        "Guess from code",
        "Only read averages",
        "Add users until it crashes",
        "Step the load, find the knee, line it up with server metrics, drill into traces and queries"
      ],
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
      "options": [
        "Delete the results",
        "Correlate it with server metrics",
        "Double the users",
        "Ignore it"
      ],
      "correct": 1,
      "explanation": "Find the resource."
    },
    {
      "section": "Monitoring tools",
      "question": "jcmd is a…",
      "options": [
        "Load generator",
        "Browser",
        "JDK diagnostic command tool",
        "CSS tool"
      ],
      "correct": 2,
      "explanation": "JVM diagnostics."
    }
  ]
};
