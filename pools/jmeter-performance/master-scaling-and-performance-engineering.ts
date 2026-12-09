import type { MasterPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "jmeter-performance",
  "domain": "scaling-and-performance-engineering",
  "idPrefix": "jm.m.scale",
  "questions": [
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "When one machine is not enough",
      "question": "A single generator hits 90% CPU at 800 users. What next?",
      "options": [
        "Spread load across multiple workers",
        "Add more listeners",
        "Use GUI mode",
        "Ignore"
      ],
      "correct": 0,
      "explanation": "Distributed."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "When one machine is not enough",
      "question": "Signs a load generator is saturated?",
      "options": [
        "Low server CPU only",
        "High CPU, memory pressure or network limits on the JMeter machine",
        "Fast responses",
        "Few errors"
      ],
      "correct": 1,
      "explanation": "Client limits."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "When one machine is not enough",
      "question": "Why test from multiple regions sometimes?",
      "options": [
        "Required",
        "To lower cost",
        "No reason",
        "To include real network latency from user locations"
      ],
      "correct": 3,
      "explanation": "Geography."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Distributed architecture",
      "question": "In distributed JMeter, what does the controller do?",
      "options": [
        "Generates all load itself",
        "Hosts the app",
        "Sends the test plan to workers and collects results",
        "Stores the DB"
      ],
      "correct": 2,
      "explanation": "Controller role."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Distributed architecture",
      "question": "What do workers run?",
      "options": [
        "jmeter-server, executing the plan",
        "The GUI",
        "The database",
        "The web app"
      ],
      "correct": 0,
      "explanation": "Workers."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Distributed architecture",
      "question": "Each worker runs the full thread count. 3 workers × 100 threads gives what?",
      "options": [
        "300 users in total",
        "100 users",
        "33 users",
        "3 users"
      ],
      "correct": 0,
      "explanation": "Multiplied."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Distributed architecture",
      "question": "Which protocol connects controller and workers?",
      "options": [
        "FTP",
        "Java RMI",
        "SMTP",
        "SNMP"
      ],
      "correct": 1,
      "explanation": "RMI."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Distributed architecture",
      "question": "Command to start a remote test on listed workers?",
      "options": [
        "jmeter -gui -R",
        "jmeter -x",
        "jmeter -n -t plan.jmx -R w1,w2 -l results.jtl",
        "jmeter start w1"
      ],
      "correct": 2,
      "explanation": "Remote hosts."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Distributed architecture",
      "question": "What does -r do?",
      "options": [
        "Reports",
        "Restarts",
        "Records",
        "Runs on all remote_hosts from jmeter.properties"
      ],
      "correct": 3,
      "explanation": "All remotes."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Setup rules",
      "question": "What must match on controller and workers?",
      "options": [
        "Nothing",
        "Same JMeter version, Java version and plugins",
        "Only hostnames",
        "Only colours"
      ],
      "correct": 1,
      "explanation": "Consistency."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Setup rules",
      "question": "Where must CSV data files exist?",
      "options": [
        "On each worker at the same path",
        "Only controller",
        "In S3 only",
        "Inside the JTL"
      ],
      "correct": 0,
      "explanation": "Local data."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Setup rules",
      "question": "RMI SSL keystore setup: simplest lab option?",
      "options": [
        "Expose RMI publicly",
        "Nothing needed in prod",
        "Disable firewall globally",
        "server.rmi.ssl.disable=true in a private lab network"
      ],
      "correct": 3,
      "explanation": "Lab simplicity."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Setup rules",
      "question": "Which ports must be open between controller and workers?",
      "options": [
        "Only 80",
        "Only 22",
        "None",
        "RMI ports (e.g. 1099 and a fixed server.rmi.localport)"
      ],
      "correct": 3,
      "explanation": "Firewall."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Setup rules",
      "question": "Why fix server.rmi.localport?",
      "options": [
        "Faster",
        "Required by Linux",
        "No reason",
        "So firewalls and security groups can allow a known port"
      ],
      "correct": 3,
      "explanation": "Known ports."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Setup rules",
      "question": "Results from all workers are written where by default?",
      "options": [
        "Each worker only",
        "Nowhere",
        "Email",
        "Sent back to the controller's JTL"
      ],
      "correct": 3,
      "explanation": "Aggregation."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "AWS essentials",
      "question": "Which AWS service hosts JMeter workers?",
      "options": [
        "S3 only",
        "Route 53",
        "IAM",
        "EC2 instances"
      ],
      "correct": 3,
      "explanation": "Compute."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "AWS essentials",
      "question": "Which AWS feature allows RMI between instances?",
      "options": [
        "IAM roles only",
        "Security group rules",
        "S3 policies",
        "CloudFront"
      ],
      "correct": 1,
      "explanation": "Network access."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "AWS essentials",
      "question": "Why place controller and workers in the same VPC?",
      "options": [
        "Required by Java",
        "Cheaper per hour",
        "No reason",
        "Private fast communication and simpler security"
      ],
      "correct": 3,
      "explanation": "Networking."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "AWS essentials",
      "question": "Cost control for workers?",
      "options": [
        "Leave them running",
        "Use bigger instances",
        "Ignore",
        "Stop or terminate instances after the test"
      ],
      "correct": 3,
      "explanation": "Cost."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "AWS essentials",
      "question": "How do you connect to Linux EC2 to start jmeter-server?",
      "options": [
        "SSH with a key pair (or SSM Session Manager)",
        "RDP only",
        "FTP",
        "Email"
      ],
      "correct": 0,
      "explanation": "Access."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "AWS essentials",
      "question": "Which instance family suits CPU-heavy load generation?",
      "options": [
        "Compute-optimised (c family)",
        "Storage-optimised only",
        "GPU only",
        "t2.nano"
      ],
      "correct": 0,
      "explanation": "CPU."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "AWS essentials",
      "question": "Why use AMIs or user-data scripts for workers?",
      "options": [
        "To launch identical workers quickly",
        "Required",
        "To slow setup",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Repeatability."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "AWS essentials",
      "question": "Which AWS solution offers managed distributed load testing?",
      "options": [
        "S3 Glacier",
        "Route 53",
        "Cognito",
        "Distributed Load Testing on AWS (solution) / containers on ECS"
      ],
      "correct": 3,
      "explanation": "Managed option."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Rules of engagement",
      "question": "Before load testing a cloud app, what must you get?",
      "options": [
        "Written approval from owners and awareness of provider policies",
        "Nothing",
        "Only a laptop",
        "A domain name"
      ],
      "correct": 0,
      "explanation": "Permission."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Rules of engagement",
      "question": "Why notify the network and security teams?",
      "options": [
        "Required by JMeter",
        "To get faster CPU",
        "So the test isn't mistaken for a DDoS attack",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Coordination."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Rules of engagement",
      "question": "Should you load test third-party APIs without permission?",
      "options": [
        "No",
        "Yes",
        "Only at night",
        "Only small loads"
      ],
      "correct": 0,
      "explanation": "Ethics."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Rules of engagement",
      "question": "Have what ready in case of trouble?",
      "options": [
        "Nothing",
        "More users",
        "A party",
        "A stop plan and contacts"
      ],
      "correct": 3,
      "explanation": "Abort."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Groovy: per-worker data and labels",
      "question": "Groovy: get the worker's hostname for labelling?",
      "options": [
        "vars.host",
        "InetAddress.getLocalHost().getHostName()",
        "props.ip only",
        "log.host"
      ],
      "correct": 1,
      "explanation": "Hostname.",
      "code": "def host = java.net.InetAddress.getLocalHost().getHostName()\nprev.setSampleLabel(host + \"_\" + prev.getSampleLabel())"
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Groovy: per-worker data and labels",
      "question": "Why prefix labels with the worker name?",
      "options": [
        "Required",
        "Faster",
        "No reason",
        "To compare results between workers"
      ],
      "correct": 3,
      "explanation": "Debugging."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Groovy: per-worker data and labels",
      "question": "How can each worker use different CSV rows?",
      "options": [
        "Pass a property like -Gpart=1 and pick a file by it",
        "Not possible",
        "Same file only",
        "Use GUI"
      ],
      "correct": 0,
      "explanation": "Data split."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Groovy: per-worker data and labels",
      "question": "What does -G set?",
      "options": [
        "Local property only",
        "A global property sent to all workers",
        "GUI mode",
        "Heap"
      ],
      "correct": 1,
      "explanation": "Global properties."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Hands-on lab: 1 controller plus 2 workers on EC2",
      "question": "Lab: how many instances?",
      "options": [
        "Three: one controller and two workers",
        "One",
        "Ten",
        "None"
      ],
      "correct": 0,
      "explanation": "Topology."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Hands-on lab: 1 controller plus 2 workers on EC2",
      "question": "Lab: workers start with which command?",
      "options": [
        "jmeter -gui",
        "java -jar app",
        "npm start",
        "jmeter-server (with RMI hostname set)"
      ],
      "correct": 3,
      "explanation": "Server mode."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Hands-on lab: 1 controller plus 2 workers on EC2",
      "question": "Which property sets the IP a worker advertises?",
      "options": [
        "server.port",
        "jmeter.home",
        "java.rmi.server.hostname",
        "user.dir"
      ],
      "correct": 2,
      "explanation": "RMI hostname."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Hands-on lab: 1 controller plus 2 workers on EC2",
      "question": "Lab plan has 50 threads. Total users with 2 workers?",
      "options": [
        "50",
        "25",
        "200",
        "100"
      ],
      "correct": 3,
      "explanation": "Per worker."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Hands-on lab: 1 controller plus 2 workers on EC2",
      "question": "Last lab step?",
      "options": [
        "Terminate or stop all instances",
        "Leave them on",
        "Double them",
        "Make them public"
      ],
      "correct": 0,
      "explanation": "Cleanup."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Interview questions",
      "question": "Interviewer: explain distributed JMeter.",
      "options": [
        "A controller sends the plan to workers that generate load and return results",
        "One machine only",
        "Browser farm",
        "DB replication"
      ],
      "correct": 0,
      "explanation": "Architecture."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Interview questions",
      "question": "Interviewer: common distributed JMeter problems?",
      "options": [
        "Too many listeners only",
        "Fonts",
        "None",
        "RMI ports blocked, version mismatch, missing CSV files, wrong hostname"
      ],
      "correct": 3,
      "explanation": "Troubleshooting."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Interview questions",
      "question": "Interviewer: alternatives to RMI-based distribution?",
      "options": [
        "None",
        "Only GUI",
        "FTP",
        "Running independent JMeter containers (e.g. Kubernetes) and merging results"
      ],
      "correct": 3,
      "explanation": "Containers."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Interview questions",
      "question": "Interviewer: how many users per load generator?",
      "options": [
        "Always 10,000",
        "Always 100",
        "Unlimited",
        "It depends; measure generator CPU/memory and stay below about 70-80%"
      ],
      "correct": 3,
      "explanation": "Measure."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Interview questions",
      "question": "Interviewer: why not run the controller as a worker too?",
      "options": [
        "It's required",
        "Faster",
        "No reason",
        "Collecting results adds load and can skew measurements"
      ],
      "correct": 3,
      "explanation": "Separation."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Distributed architecture",
      "question": "Mode that sends results in batches to reduce traffic?",
      "options": [
        "mode=Standard always",
        "mode=StrippedBatch (default in recent versions)",
        "mode=GUI",
        "No modes"
      ],
      "correct": 1,
      "explanation": "Sample sender."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "JVM basics",
      "question": "Where are objects stored in the JVM?",
      "options": [
        "The stack only",
        "The disk",
        "The heap",
        "CPU cache only"
      ],
      "correct": 2,
      "explanation": "Heap."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "JVM basics",
      "question": "What does each thread have of its own?",
      "options": [
        "A stack with method frames and local variables",
        "Its own heap",
        "Its own JVM",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Stack."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "JVM basics",
      "question": "What does the garbage collector do?",
      "options": [
        "Deletes files",
        "Kills threads",
        "Frees memory of objects no longer referenced",
        "Compiles code"
      ],
      "correct": 2,
      "explanation": "GC."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "JVM basics",
      "question": "What does the JIT compiler do?",
      "options": [
        "Collects garbage",
        "Takes dumps",
        "Writes logs",
        "Compiles hot bytecode into native code at run time"
      ],
      "correct": 3,
      "explanation": "Optimisation."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "JVM basics",
      "question": "Which flag sets the max heap?",
      "options": [
        "-Xss",
        "-Xmx",
        "-Xmn only",
        "-cp"
      ],
      "correct": 1,
      "explanation": "Heap max."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "JVM basics",
      "question": "Which flag sets thread stack size?",
      "options": [
        "-Xmx",
        "-Xms",
        "-Xss",
        "-D"
      ],
      "correct": 2,
      "explanation": "Stack size."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "JVM basics",
      "question": "Metaspace stores what?",
      "options": [
        "User objects",
        "Class metadata",
        "Thread stacks",
        "Logs"
      ],
      "correct": 1,
      "explanation": "Metaspace."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Taking thread dumps",
      "question": "Command to take a thread dump with JDK tools?",
      "options": [
        "jmap -heap",
        "ls -l",
        "jstack <pid> (or jcmd <pid> Thread.print)",
        "kill -9"
      ],
      "correct": 2,
      "explanation": "Thread dump."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Taking thread dumps",
      "question": "Linux signal that prints a thread dump to stdout?",
      "options": [
        "kill -9",
        "kill -15",
        "kill -1",
        "kill -3 <pid>"
      ],
      "correct": 3,
      "explanation": "SIGQUIT."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Taking thread dumps",
      "question": "How many thread dumps should you take?",
      "options": [
        "Exactly one",
        "None",
        "Several, a few seconds apart, to see patterns",
        "One per day"
      ],
      "correct": 2,
      "explanation": "Compare."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Taking thread dumps",
      "question": "Find the Java process ID quickly?",
      "options": [
        "ps only shows nothing",
        "ls",
        "pwd",
        "jps -l (or jcmd)"
      ],
      "correct": 3,
      "explanation": "PID."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Taking thread dumps",
      "question": "When should you take thread dumps in a test?",
      "options": [
        "While the problem is happening under load",
        "After the test ends",
        "Before starting",
        "Never"
      ],
      "correct": 0,
      "explanation": "Timing."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Thread states",
      "question": "A thread waiting to enter a synchronized block is in which state?",
      "options": [
        "BLOCKED",
        "RUNNABLE",
        "NEW",
        "TERMINATED"
      ],
      "correct": 0,
      "explanation": "Monitor lock."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Thread states",
      "question": "A thread in Object.wait() with no timeout is in which state?",
      "options": [
        "BLOCKED",
        "WAITING",
        "RUNNABLE",
        "NEW"
      ],
      "correct": 1,
      "explanation": "Waiting."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Thread states",
      "question": "Thread.sleep(1000) puts a thread in which state?",
      "options": [
        "BLOCKED",
        "TIMED_WAITING",
        "WAITING",
        "NEW"
      ],
      "correct": 1,
      "explanation": "Timed."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Thread states",
      "question": "A thread doing work or native I/O shows which state?",
      "options": [
        "BLOCKED",
        "WAITING",
        "TERMINATED",
        "RUNNABLE"
      ],
      "correct": 3,
      "explanation": "Running."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Thread states",
      "question": "Many threads WAITING on a connection pool suggests what?",
      "options": [
        "The pool is too small or connections are held too long",
        "CPU bound",
        "Healthy",
        "GC issue only"
      ],
      "correct": 0,
      "explanation": "Pool starvation."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Common findings",
      "question": "Many threads BLOCKED on the same lock. What is it?",
      "options": [
        "Lock contention",
        "Deadlock always",
        "Memory leak",
        "Healthy"
      ],
      "correct": 0,
      "explanation": "Contention."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Common findings",
      "question": "Two threads each hold a lock the other needs. What is it?",
      "options": [
        "Contention",
        "Leak",
        "GC pause",
        "Deadlock"
      ],
      "correct": 3,
      "explanation": "Deadlock."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Common findings",
      "question": "jstack reports 'Found one Java-level deadlock'. What next?",
      "options": [
        "Increase heap",
        "Add threads",
        "Ignore",
        "Look at the lock order in the listed stacks and fix it"
      ],
      "correct": 3,
      "explanation": "Lock order."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Common findings",
      "question": "All HTTP worker threads stuck in socket read to an external API. Meaning?",
      "options": [
        "A slow downstream dependency without timeouts",
        "CPU bound",
        "Leak",
        "Healthy"
      ],
      "correct": 0,
      "explanation": "Missing timeouts."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Common findings",
      "question": "High CPU and a thread always RUNNABLE in the same loop. Meaning?",
      "options": [
        "A hot loop or inefficient code path",
        "Lock wait",
        "Idle",
        "GC"
      ],
      "correct": 0,
      "explanation": "Hot spot."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Common findings",
      "question": "Fix for slow external calls blocking threads?",
      "options": [
        "Remove logging",
        "Bigger font",
        "Nothing",
        "Set timeouts, use bulkheads or circuit breakers"
      ],
      "correct": 3,
      "explanation": "Resilience."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Common findings",
      "question": "Synchronized method on a hot path causes contention. Fix?",
      "options": [
        "Add more synchronized",
        "Bigger heap",
        "Nothing",
        "Reduce lock scope or use concurrent data structures"
      ],
      "correct": 3,
      "explanation": "Lock scope."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Tools and a quick summarizer",
      "question": "Free online tool to analyse thread dumps?",
      "options": [
        "Lighthouse",
        "Excel",
        "fastThread",
        "Grafana only"
      ],
      "correct": 2,
      "explanation": "Analyser."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Tools and a quick summarizer",
      "question": "What can VisualVM show?",
      "options": [
        "Threads, CPU, heap and sampling of a live JVM",
        "Only HTML",
        "Only DNS",
        "Only network"
      ],
      "correct": 0,
      "explanation": "JVM monitor."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Tools and a quick summarizer",
      "question": "What does JDK Mission Control analyse?",
      "options": [
        "HTML reports",
        "Java Flight Recorder recordings",
        "JMX plans",
        "CSV data"
      ],
      "correct": 1,
      "explanation": "JFR."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Tools and a quick summarizer",
      "question": "Quick summarizer idea: count threads by what?",
      "options": [
        "Name length",
        "State and top stack frame",
        "Colour",
        "Random"
      ],
      "correct": 1,
      "explanation": "Grouping."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Tools and a quick summarizer",
      "question": "Command to start a Flight Recorder recording?",
      "options": [
        "jstack -jfr",
        "jmap -jfr",
        "jcmd <pid> JFR.start duration=60s filename=rec.jfr",
        "java -jfr"
      ],
      "correct": 2,
      "explanation": "JFR."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Hands-on lab: find the lock and the slow pool",
      "question": "Lab: you see 40 threads BLOCKED on OrderService.lock. Fix?",
      "options": [
        "Reduce the synchronized section",
        "Add threads",
        "Increase heap",
        "Restart forever"
      ],
      "correct": 0,
      "explanation": "Lab fix."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Hands-on lab: find the lock and the slow pool",
      "question": "Lab: threads waiting on HikariPool getConnection. What next?",
      "options": [
        "CPU tuning",
        "Change fonts",
        "Ignore",
        "Check pool size and slow queries holding connections"
      ],
      "correct": 3,
      "explanation": "Pool."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Hands-on lab: find the lock and the slow pool",
      "question": "How do you confirm the fix worked?",
      "options": [
        "Rerun the same load and compare response times and dumps",
        "Assume it worked",
        "Run fewer users",
        "Skip"
      ],
      "correct": 0,
      "explanation": "Verify."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Interview questions",
      "question": "Interviewer: how do you analyse a slow Java app under load?",
      "options": [
        "Restart it",
        "Add RAM only",
        "Take multiple thread dumps, group by state and stack, check locks and waits",
        "Look at logs size"
      ],
      "correct": 2,
      "explanation": "Method."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Interview questions",
      "question": "Interviewer: BLOCKED vs WAITING?",
      "options": [
        "Same",
        "WAITING is running",
        "BLOCKED waits for a monitor lock; WAITING waits for a signal like notify",
        "BLOCKED is sleep"
      ],
      "correct": 2,
      "explanation": "States."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Interview questions",
      "question": "Interviewer: how do you detect a deadlock?",
      "options": [
        "Heap dump only",
        "jstack shows deadlock detection with the locked monitors",
        "GC log",
        "HTML report"
      ],
      "correct": 1,
      "explanation": "Detection."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Interview questions",
      "question": "Interviewer: why take several dumps instead of one?",
      "options": [
        "Required",
        "Faster",
        "A single snapshot can mislead; repeats show stuck threads",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Patterns."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Interview questions",
      "question": "Interviewer: what JVM tools do you use?",
      "options": [
        "Excel",
        "Paint",
        "jcmd, jstack, jmap, VisualVM, JMC/JFR, MAT",
        "None"
      ],
      "correct": 2,
      "explanation": "Toolkit."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "JVM basics",
      "question": "Which is a common modern default GC in Java 17?",
      "options": [
        "Serial always",
        "G1",
        "No GC",
        "CMS required"
      ],
      "correct": 1,
      "explanation": "G1 default."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "JVM basics",
      "question": "Low-pause collectors for large heaps?",
      "options": [
        "ZGC or Shenandoah",
        "Serial",
        "Parallel only",
        "None"
      ],
      "correct": 0,
      "explanation": "Low latency."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Taking a heap dump",
      "question": "Command to take a heap dump of live objects?",
      "options": [
        "jstack <pid>",
        "jmap -dump:live,format=b,file=heap.hprof <pid>",
        "kill -3",
        "top"
      ],
      "correct": 1,
      "explanation": "Heap dump."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Taking a heap dump",
      "question": "jcmd equivalent for a heap dump?",
      "options": [
        "jcmd Thread.print",
        "jcmd VM.version",
        "jcmd JFR.stop",
        "jcmd <pid> GC.heap_dump heap.hprof"
      ],
      "correct": 3,
      "explanation": "jcmd."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Taking a heap dump",
      "question": "Flag to dump the heap automatically on OOM?",
      "options": [
        "-Xss",
        "-Xlog:gc",
        "-XX:+UseG1GC",
        "-XX:+HeapDumpOnOutOfMemoryError"
      ],
      "correct": 3,
      "explanation": "Auto dump."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Taking a heap dump",
      "question": "Why can heap dumps be risky in production?",
      "options": [
        "They're tiny",
        "They speed up apps",
        "No risk",
        "They pause the JVM and files can be huge and contain sensitive data"
      ],
      "correct": 3,
      "explanation": "Caution."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Taking a heap dump",
      "question": "Heap dump file extension?",
      "options": [
        ".jfr",
        ".jtl",
        ".jmx",
        ".hprof"
      ],
      "correct": 3,
      "explanation": "Format."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "The leak signature",
      "question": "Memory leak signature in a soak test?",
      "options": [
        "Heap sawtooth stays level",
        "Heap after each full GC keeps rising",
        "CPU drops",
        "Fewer errors"
      ],
      "correct": 1,
      "explanation": "Rising floor."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "The leak signature",
      "question": "A healthy heap graph looks like?",
      "options": [
        "A straight line up",
        "Flat zero",
        "Random",
        "A sawtooth that returns to a stable baseline"
      ],
      "correct": 3,
      "explanation": "Normal."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "The leak signature",
      "question": "End result of an unfixed leak?",
      "options": [
        "Faster app",
        "Smaller heap",
        "OutOfMemoryError and crash",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "OOM."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "The leak signature",
      "question": "GC runs more often and takes longer as test progresses. Suggests?",
      "options": [
        "Heap filling up, likely a leak",
        "Healthy app",
        "Network issue",
        "JMeter bug"
      ],
      "correct": 0,
      "explanation": "GC pressure."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Analysis with Eclipse MAT",
      "question": "Which MAT report finds likely leaks fast?",
      "options": [
        "Thread overview",
        "Leak Suspects report",
        "Top components only",
        "OQL only"
      ],
      "correct": 1,
      "explanation": "Leak suspects."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Analysis with Eclipse MAT",
      "question": "Shallow heap vs retained heap?",
      "options": [
        "Same",
        "Shallow is the object itself; retained is what would be freed if it were collected",
        "Retained is smaller always",
        "Shallow includes children"
      ],
      "correct": 1,
      "explanation": "Sizes."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Analysis with Eclipse MAT",
      "question": "Which MAT view shows the biggest object trees?",
      "options": [
        "Histogram only",
        "Thread view",
        "Dominator Tree",
        "Overview pie only"
      ],
      "correct": 2,
      "explanation": "Dominators."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Analysis with Eclipse MAT",
      "question": "How do you find why an object isn't collected?",
      "options": [
        "Delete it",
        "Histogram sort",
        "Path to GC Roots",
        "OQL count only"
      ],
      "correct": 2,
      "explanation": "References."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Analysis with Eclipse MAT",
      "question": "Histogram view lists what?",
      "options": [
        "Threads",
        "Object counts and sizes per class",
        "GC logs",
        "SQL queries"
      ],
      "correct": 1,
      "explanation": "Class counts."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Analysis with Eclipse MAT",
      "question": "Comparing two heap dumps helps how?",
      "options": [
        "Faster dumps",
        "Shows which objects grew between them",
        "Smaller files",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Growth."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Typical causes",
      "question": "Static HashMap used as a cache with no eviction. Risk?",
      "options": [
        "Faster forever",
        "No risk",
        "Memory leak as entries grow forever",
        "CPU spike only"
      ],
      "correct": 2,
      "explanation": "Unbounded cache."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Typical causes",
      "question": "Listeners registered but never removed. Risk?",
      "options": [
        "None",
        "Leak via retained references",
        "Faster GC",
        "Smaller heap"
      ],
      "correct": 1,
      "explanation": "Listeners."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Typical causes",
      "question": "ThreadLocal values not removed in pooled threads. Risk?",
      "options": [
        "None",
        "Faster",
        "Leaks across requests",
        "Fewer threads"
      ],
      "correct": 2,
      "explanation": "ThreadLocal."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Typical causes",
      "question": "Unclosed DB connections or streams cause what?",
      "options": [
        "Faster queries",
        "Resource leaks and pool exhaustion",
        "Nothing",
        "Smaller heap"
      ],
      "correct": 1,
      "explanation": "Close resources."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Typical causes",
      "question": "Fix for an unbounded cache?",
      "options": [
        "Bigger heap only",
        "Use a size or time limit (e.g. Caffeine with eviction)",
        "Static map",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Eviction."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Typical causes",
      "question": "Session objects storing big data per user cause?",
      "options": [
        "Lower memory",
        "Faster pages",
        "Nothing",
        "Memory growth with user count"
      ],
      "correct": 3,
      "explanation": "Session bloat."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "GC log analysis",
      "question": "Flag to enable GC logging in Java 11+?",
      "options": [
        "-Xlog:gc*:file=gc.log",
        "-verbose:class",
        "-Xss",
        "-XX:+PrintFlags"
      ],
      "correct": 0,
      "explanation": "Unified logging."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "GC log analysis",
      "question": "Free tool to analyse GC logs?",
      "options": [
        "Lighthouse",
        "GCeasy",
        "fastThread only",
        "Excel only"
      ],
      "correct": 1,
      "explanation": "GC analyser."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "GC log analysis",
      "question": "Long 'Pause Full' entries mean what?",
      "options": [
        "Healthy",
        "Network delay",
        "Stop-the-world full GCs freezing the app",
        "Disk error"
      ],
      "correct": 2,
      "explanation": "Full GC."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "GC log analysis",
      "question": "GC throughput of 85% means?",
      "options": [
        "15% in app",
        "Perfect",
        "No GC",
        "15% of time is spent in GC, which is high"
      ],
      "correct": 3,
      "explanation": "Overhead."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "GC log analysis",
      "question": "Response time spikes line up with GC pauses. Fix ideas?",
      "options": [
        "Add listeners",
        "Lower timeouts",
        "Ignore",
        "Tune heap size, choose a low-pause GC, reduce allocation"
      ],
      "correct": 3,
      "explanation": "GC tuning."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "GC log analysis",
      "question": "Allocation rate very high. What does it mean?",
      "options": [
        "Leak always",
        "Disk full",
        "Healthy",
        "Code creates many short-lived objects, causing frequent GCs"
      ],
      "correct": 3,
      "explanation": "Allocation."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "GC log analysis",
      "question": "Young GC vs full GC?",
      "options": [
        "Same",
        "Young is longer",
        "Young collects new objects quickly; full collects the whole heap and pauses longer",
        "Full is free"
      ],
      "correct": 2,
      "explanation": "Generations."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Hands-on lab: find the leak",
      "question": "Lab steps?",
      "options": [
        "Restart daily",
        "Add heap only",
        "Skip",
        "Run a soak, watch heap, take dumps, open in MAT, find the leaking class, fix, rerun"
      ],
      "correct": 3,
      "explanation": "Method."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Hands-on lab: find the leak",
      "question": "Lab: Leak Suspects shows a static List holding 2 GB of Order objects. Fix?",
      "options": [
        "Stop adding orders to the static list or bound it",
        "Add RAM",
        "Use more threads",
        "Ignore"
      ],
      "correct": 0,
      "explanation": "Root cause."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Hands-on lab: find the leak",
      "question": "How do you prove the leak is fixed?",
      "options": [
        "Look once",
        "Fewer users",
        "Rerun the soak and confirm the heap baseline stays flat",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Verify."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Interview questions",
      "question": "Interviewer: how do you find a memory leak?",
      "options": [
        "Restart servers",
        "Increase heap only",
        "Look at CPU",
        "Soak test, monitor heap after GC, take heap dumps and analyse in MAT"
      ],
      "correct": 3,
      "explanation": "Method."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Interview questions",
      "question": "Interviewer: is increasing heap a fix for a leak?",
      "options": [
        "Yes",
        "No, it only delays the crash",
        "Always",
        "Sometimes permanent"
      ],
      "correct": 1,
      "explanation": "Delay."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Interview questions",
      "question": "Interviewer: what is retained heap?",
      "options": [
        "Object header size",
        "Memory freed if that object were garbage collected",
        "Stack size",
        "Disk size"
      ],
      "correct": 1,
      "explanation": "Definition."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Interview questions",
      "question": "Interviewer: what GC data do you check after a test?",
      "options": [
        "Pause times, frequency, throughput and heap after GC",
        "Only log size",
        "Only CPU",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "GC metrics."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Interview questions",
      "question": "Interviewer: OOM: Metaspace means what?",
      "options": [
        "Heap leak only",
        "Too many classes loaded, e.g. classloader leak",
        "Stack overflow",
        "Disk full"
      ],
      "correct": 1,
      "explanation": "Metaspace."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Interview questions",
      "question": "Interviewer: StackOverflowError usually means?",
      "options": [
        "Heap leak",
        "GC pause",
        "Disk full",
        "Deep or infinite recursion"
      ],
      "correct": 3,
      "explanation": "Stack."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "The leak signature",
      "question": "Which test type is best to reveal leaks?",
      "options": [
        "Smoke test",
        "Spike test only",
        "Soak test",
        "Unit test"
      ],
      "correct": 2,
      "explanation": "Long runs."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Analysis with Eclipse MAT",
      "question": "Why give MAT enough memory?",
      "options": [
        "Not needed",
        "Faster GC",
        "Large heap dumps need lots of RAM to parse",
        "Required by license"
      ],
      "correct": 2,
      "explanation": "Parsing."
    }
  ]
};
