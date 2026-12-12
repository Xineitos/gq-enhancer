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
      "options": ["Spread the load across more workers", "Add listeners to see what's slow", "Switch to GUI mode to watch it", "Ignore it — 90% is still fine"],
      "correct": 0,
      "explanation": "Distributed."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "When one machine is not enough",
      "question": "Signs a load generator is saturated?",
      "options": ["Low server CPU, and nothing more", "High CPU, memory or network on the JMeter box", "Faster responses than in earlier runs", "Fewer errors than the last run"],
      "correct": 1,
      "explanation": "Client limits."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "When one machine is not enough",
      "question": "Why test from multiple regions sometimes?",
      "options": ["Load tools require it", "To lower the cost of the test", "It makes no real difference", "To include real user latency"],
      "correct": 3,
      "explanation": "Geography."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Distributed architecture",
      "question": "In distributed JMeter, what does the controller do?",
      "options": ["Generates all the load by itself, alone", "Hosts the application that's under test", "Sends the plan to workers; collects results", "Stores the test database for the workers"],
      "correct": 2,
      "explanation": "Controller role."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Distributed architecture",
      "question": "What do workers run?",
      "options": ["jmeter-server, running the plan", "The JMeter GUI for each user", "The database for the test", "The web app being tested"],
      "correct": 0,
      "explanation": "Workers."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Distributed architecture",
      "question": "Each worker runs the full thread count. 3 workers × 100 threads gives what?",
      "options": ["300 users in total", "100 users in total", "33 users per worker", "3 users in total"],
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
      "options": ["jmeter -gui -t plan.jmx -R w1,w2", "jmeter -n -t plan.jmx -r w1,w2 -l out", "jmeter -n -t plan.jmx -R w1,w2 -l results.jtl", "jmeter-server -t plan.jmx -R w1,w2"],
      "correct": 2,
      "explanation": "Remote hosts."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Distributed architecture",
      "question": "What does -r do?",
      "options": ["Generates the report", "Restarts the workers", "Records the traffic", "Uses all remote_hosts"],
      "correct": 3,
      "explanation": "All remotes."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Setup rules",
      "question": "What must match on controller and workers?",
      "options": ["Nothing needs to match", "Same JMeter, Java and plugins", "Only the hostnames", "Only the OS versions"],
      "correct": 1,
      "explanation": "Consistency."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Setup rules",
      "question": "Where must CSV data files exist?",
      "options": ["On each worker, same path", "Only on the controller", "Only in an S3 bucket", "Inside the JTL file"],
      "correct": 0,
      "explanation": "Local data."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Setup rules",
      "question": "RMI SSL keystore setup: simplest lab option?",
      "options": ["Expose RMI publicly to simplify setup", "Generate a fresh keystore on each run", "Disable the firewall on every machine", "server.rmi.ssl.disable=true on a private lab net"],
      "correct": 3,
      "explanation": "Lab simplicity."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Setup rules",
      "question": "Which ports must be open between controller and workers?",
      "options": ["Only port 80 for HTTP", "Only port 22 for SSH", "No ports — RMI tunnels itself", "RMI ports (1099 + a fixed localport)"],
      "correct": 3,
      "explanation": "Firewall."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Setup rules",
      "question": "Why fix server.rmi.localport?",
      "options": ["It makes RMI traffic faster", "Linux requires a fixed port", "There's no real reason to", "So firewalls can allow a known port"],
      "correct": 3,
      "explanation": "Known ports."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Setup rules",
      "question": "Results from all workers are written where by default?",
      "options": ["On each worker, separately", "Nowhere unless configured", "Emailed to the tester", "Back in the controller's JTL"],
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
      "options": ["Java RMI only works inside a shared VPC", "Instances in one VPC are cheaper per hour", "It has no real effect on the test results", "Fast private traffic, simpler security"],
      "correct": 3,
      "explanation": "Networking."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "AWS essentials",
      "question": "Cost control for workers?",
      "options": ["Leave them running for next time", "Use bigger instances to finish faster", "Ignore it — workers are cheap", "Stop or terminate them afterwards"],
      "correct": 3,
      "explanation": "Cost."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "AWS essentials",
      "question": "How do you connect to Linux EC2 to start jmeter-server?",
      "options": ["SSH with a key pair (or SSM)", "RDP with a password only", "FTP with anonymous login", "By emailing the instance"],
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
      "options": ["To launch identical workers fast", "AWS requires them for EC2", "To slow down setup on purpose", "There's no real reason"],
      "correct": 0,
      "explanation": "Repeatability."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "AWS essentials",
      "question": "Which AWS solution offers managed distributed load testing?",
      "options": ["S3 Glacier with scheduled batch jobs", "Route 53 health checks at high rates", "Cognito user pools with load scripts", "Distributed Load Testing on AWS / ECS"],
      "correct": 3,
      "explanation": "Managed option."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Rules of engagement",
      "question": "Before load testing a cloud app, what must you get?",
      "options": ["Written approval and the provider's policies", "Nothing — it's your cloud account", "Only a powerful laptop to run it from", "A domain name pointed at the test"],
      "correct": 0,
      "explanation": "Permission."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Rules of engagement",
      "question": "Why notify the network and security teams?",
      "options": ["JMeter requires the notification", "To get faster CPUs assigned", "So it isn't mistaken for a DDoS", "There's no real reason"],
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
      "options": ["Nothing — it'll be fine", "More users to push harder", "A party to celebrate", "A stop plan and contacts"],
      "correct": 3,
      "explanation": "Abort."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Groovy: per-worker data and labels",
      "question": "Groovy: get the worker's hostname for labelling?",
      "options": ["vars.get(\"host\") in the script", "InetAddress.getLocalHost().getHostName()", "props.get(\"ip\") set by JMeter", "log.getHostName() from the logger"],
      "correct": 1,
      "explanation": "Hostname.",
      "code": "def host = java.net.InetAddress.getLocalHost().getHostName()\nprev.setSampleLabel(host + \"_\" + prev.getSampleLabel())"
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Groovy: per-worker data and labels",
      "question": "Why prefix labels with the worker name?",
      "options": ["JMeter requires prefixes", "It makes the run faster", "There's no real reason", "To compare workers' results"],
      "correct": 3,
      "explanation": "Debugging."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Groovy: per-worker data and labels",
      "question": "How can each worker use different CSV rows?",
      "options": ["Pass -Gpart=1 and choose a file by it", "It isn't possible with distributed tests", "All workers must share one file", "Use GUI mode to assign rows"],
      "correct": 0,
      "explanation": "Data split."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Groovy: per-worker data and labels",
      "question": "What does -G set?",
      "options": ["A local-only property", "A global property for workers", "It turns on GUI mode", "It sets the heap size"],
      "correct": 1,
      "explanation": "Global properties."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Hands-on lab: 1 controller plus 2 workers on EC2",
      "question": "Lab: how many instances?",
      "options": ["Three: a controller and two workers", "One instance doing everything", "Ten workers and a controller", "None — it runs locally"],
      "correct": 0,
      "explanation": "Topology."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Hands-on lab: 1 controller plus 2 workers on EC2",
      "question": "Lab: workers start with which command?",
      "options": ["jmeter -gui -t plan.jmx", "java -jar ApacheJMeter.jar", "jmeter -n -t plan.jmx -r", "jmeter-server (RMI hostname set)"],
      "correct": 3,
      "explanation": "Server mode."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Hands-on lab: 1 controller plus 2 workers on EC2",
      "question": "Which property sets the IP a worker advertises?",
      "options": ["server.rmi.localport", "jmeter.home.address", "java.rmi.server.hostname", "remote_hosts.address"],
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
      "options": ["Terminate or stop all the instances", "Leave them on for the next lab", "Double them for a bigger test", "Make them public for sharing"],
      "correct": 0,
      "explanation": "Cleanup."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Interview questions",
      "question": "Interviewer: explain distributed JMeter.",
      "options": ["A controller sends the plan to workers, which load and report back", "One machine runs every thread, with no coordination at all", "A browser farm that clicks through the pages in real browsers", "A database replication setup for the test data"],
      "correct": 0,
      "explanation": "Architecture."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Interview questions",
      "question": "Interviewer: common distributed JMeter problems?",
      "options": ["Too many listeners, and nothing else", "Font and encoding differences", "None — it works out of the box", "Blocked RMI ports, versions, CSVs, hostnames"],
      "correct": 3,
      "explanation": "Troubleshooting."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Interview questions",
      "question": "Interviewer: alternatives to RMI-based distribution?",
      "options": ["None — RMI is the only supported way", "Only the GUI can distribute load", "Copying each worker's JTL over FTP", "Independent containers, results merged"],
      "correct": 3,
      "explanation": "Containers."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Interview questions",
      "question": "Interviewer: how many users per load generator?",
      "options": ["Always about 10,000 per machine", "Always exactly 100 per machine", "Unlimited, as long as it's CLI mode", "It depends — keep CPU under ~70–80%"],
      "correct": 3,
      "explanation": "Measure."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Interview questions",
      "question": "Interviewer: why not run the controller as a worker too?",
      "options": ["JMeter requires it for remote tests", "It makes the whole test faster", "There's no real reason to avoid it", "Collecting results adds load and skews it"],
      "correct": 3,
      "explanation": "Separation."
    },
    {
      "topic": "distributed-load-testing-on-aws",
      "section": "Distributed architecture",
      "question": "Mode that sends results in batches to reduce traffic?",
      "options": ["mode=Standard, always", "mode=StrippedBatch (default now)", "mode=GUI for remote runs", "There are no sending modes"],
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
      "options": ["Its own stack frames and locals", "Its own private section of heap", "Its own JVM process and memory", "Its own copy of every static field"],
      "correct": 0,
      "explanation": "Stack."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "JVM basics",
      "question": "What does the garbage collector do?",
      "options": ["Deletes temporary files", "Kills idle threads", "Frees unreferenced objects", "Compiles hot code"],
      "correct": 2,
      "explanation": "GC."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "JVM basics",
      "question": "What does the JIT compiler do?",
      "options": ["Collects garbage in the background", "Takes heap and thread dumps", "Writes the JVM's logs", "Compiles hot bytecode to native code"],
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
      "options": ["jmap -heap <pid> > dump.txt", "jstat -gcutil <pid> 1000 10", "jstack <pid> (or jcmd Thread.print)", "jmap -histo:live <pid> | head"],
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
      "options": ["Exactly one, at peak", "None — logs are enough", "Several, seconds apart", "One per day of testing"],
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
      "options": ["While the problem is happening under load", "After the test ends and load has stopped", "Before starting, as a clean baseline", "Never — dumps affect the results"],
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
      "options": ["Pool too small or connections held too long", "The app is CPU bound under load", "Healthy — threads wait between requests", "A GC problem and nothing else"],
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
      "options": ["Increase the heap so they can proceed", "Add threads so others can get through", "Ignore it — deadlocks clear on their own", "Check the lock order in the stacks; fix it"],
      "correct": 3,
      "explanation": "Lock order."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Common findings",
      "question": "All HTTP worker threads stuck in socket read to an external API. Meaning?",
      "options": ["A slow downstream with no timeouts", "The app is CPU bound", "A memory leak in the client", "Healthy — reads are normal"],
      "correct": 0,
      "explanation": "Missing timeouts."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Common findings",
      "question": "High CPU and a thread always RUNNABLE in the same loop. Meaning?",
      "options": ["A hot loop or inefficient path", "Threads waiting on a lock", "An idle application", "GC running constantly"],
      "correct": 0,
      "explanation": "Hot spot."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Common findings",
      "question": "Fix for slow external calls blocking threads?",
      "options": ["Remove logging from the client", "Increase the font size in logs", "Nothing — it's the API's problem", "Timeouts, bulkheads, circuit breakers"],
      "correct": 3,
      "explanation": "Resilience."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Common findings",
      "question": "Synchronized method on a hot path causes contention. Fix?",
      "options": ["Synchronise more of the code", "Give the JVM a bigger heap", "Nothing — contention is normal", "Smaller lock scope or concurrent types"],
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
      "options": ["Threads, CPU, heap and sampling of a live JVM", "Only the HTML reports from JMeter runs", "Only DNS lookups made by the app", "Only network packets sent by the JVM"],
      "correct": 0,
      "explanation": "JVM monitor."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Tools and a quick summarizer",
      "question": "What does JDK Mission Control analyse?",
      "options": ["JMeter HTML dashboard reports", "Java Flight Recorder recordings", "JMX test plan files from JMeter", "GC logs written with -Xlog:gc"],
      "correct": 1,
      "explanation": "JFR."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Tools and a quick summarizer",
      "question": "Quick summarizer idea: count threads by what?",
      "options": ["Thread name length", "State and top stack frame", "Colour in the viewer", "Random sampling"],
      "correct": 1,
      "explanation": "Grouping."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Tools and a quick summarizer",
      "question": "Command to start a Flight Recorder recording?",
      "options": ["jstack -jfr <pid> duration=60s file=rec.jfr", "jmap -jfr:duration=60s,file=rec.jfr <pid>", "jcmd <pid> JFR.start duration=60s filename=rec.jfr", "java -XX:StartFlightRecording=rec.jfr -p <pid>"],
      "correct": 2,
      "explanation": "JFR."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Hands-on lab: find the lock and the slow pool",
      "question": "Lab: you see 40 threads BLOCKED on OrderService.lock. Fix?",
      "options": ["Shrink the synchronised section", "Add more threads to the pool", "Increase the heap size", "Restart it on a schedule"],
      "correct": 0,
      "explanation": "Lab fix."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Hands-on lab: find the lock and the slow pool",
      "question": "Lab: threads waiting on HikariPool getConnection. What next?",
      "options": ["Tune the CPU governor on the host", "Raise the log level to see more detail", "Ignore it — some waiting is normal", "Check pool size and slow queries holding them"],
      "correct": 3,
      "explanation": "Pool."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Hands-on lab: find the lock and the slow pool",
      "question": "How do you confirm the fix worked?",
      "options": ["Rerun the same load; compare times and dumps", "Assume it worked if the code changed", "Run with fewer users to check", "Skip it — the fix is obvious"],
      "correct": 0,
      "explanation": "Verify."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Interview questions",
      "question": "Interviewer: how do you analyse a slow Java app under load?",
      "options": ["Restart it and check whether it's faster", "Add RAM, and nothing else", "Several dumps; group by state and stack; check locks", "Look at how big the log files are"],
      "correct": 2,
      "explanation": "Method."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Interview questions",
      "question": "Interviewer: BLOCKED vs WAITING?",
      "options": ["They're the same state with two names", "WAITING means the thread is running", "BLOCKED waits for a lock; WAITING for a signal", "BLOCKED means it's sleeping for a set time"],
      "correct": 2,
      "explanation": "States."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Interview questions",
      "question": "Interviewer: how do you detect a deadlock?",
      "options": ["A heap dump, analysed in MAT", "jstack reports it, with the locked monitors", "The GC log shows a deadlock pause", "The HTML report flags it as an error"],
      "correct": 1,
      "explanation": "Detection."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Interview questions",
      "question": "Interviewer: why take several dumps instead of one?",
      "options": ["JMeter needs several to build a report", "Several small dumps are faster than one big one", "One snapshot can mislead; repeats show stuck ones", "Each dump only captures some of the threads"],
      "correct": 2,
      "explanation": "Patterns."
    },
    {
      "topic": "jvm-basics-and-thread-dump-analysis",
      "section": "Interview questions",
      "question": "Interviewer: what JVM tools do you use?",
      "options": ["top, htop and vmstat only", "Grafana and Prometheus only", "jcmd, jstack, jmap, VisualVM, JFR, MAT", "JMeter listeners and the HTML report"],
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
      "options": ["jstack -l <pid> > heap.hprof", "jmap -dump:live,format=b,file=heap.hprof <pid>", "jmap -histo:live,format=b,file=heap.hprof <pid>", "jcmd <pid> Thread.print > heap.hprof"],
      "correct": 1,
      "explanation": "Heap dump."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Taking a heap dump",
      "question": "jcmd equivalent for a heap dump?",
      "options": ["jcmd <pid> Thread.print heap.hprof", "jcmd <pid> GC.class_histogram heap.hprof", "jcmd <pid> JFR.dump heap.hprof", "jcmd <pid> GC.heap_dump heap.hprof"],
      "correct": 3,
      "explanation": "jcmd."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Taking a heap dump",
      "question": "Flag to dump the heap automatically on OOM?",
      "options": ["-XX:+ExitOnOutOfMemoryError", "-Xlog:gc*:file=heap.log", "-XX:+UseG1GC -XX:+DumpHeap", "-XX:+HeapDumpOnOutOfMemoryError"],
      "correct": 3,
      "explanation": "Auto dump."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Taking a heap dump",
      "question": "Why can heap dumps be risky in production?",
      "options": ["They're tiny and quick, so there's no impact", "They speed the app up by freeing memory", "There's no real risk if taken at night", "They pause the JVM; huge files with sensitive data"],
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
      "options": ["The heap sawtooth stays level", "Heap after each full GC keeps rising", "CPU drops over the run", "Errors decrease over time"],
      "correct": 1,
      "explanation": "Rising floor."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "The leak signature",
      "question": "A healthy heap graph looks like?",
      "options": ["A straight line going up", "A flat line at zero", "Random spikes and drops", "A sawtooth to a steady baseline"],
      "correct": 3,
      "explanation": "Normal."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "The leak signature",
      "question": "End result of an unfixed leak?",
      "options": ["A faster app over time", "A smaller heap after GC", "OutOfMemoryError and a crash", "Nothing — GC copes with it"],
      "correct": 2,
      "explanation": "OOM."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "The leak signature",
      "question": "GC runs more often and takes longer as test progresses. Suggests?",
      "options": ["The heap is filling — likely a leak", "A healthy, busy application", "A network issue on the server", "A bug in JMeter's timers"],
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
      "options": ["They're the same measure", "Shallow: the object; retained: what it frees", "Retained is always smaller than shallow", "Shallow includes its children"],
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
      "options": ["Threads grouped by state", "Counts and sizes per class", "GC events from the log", "SQL queries the app ran"],
      "correct": 1,
      "explanation": "Class counts."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Analysis with Eclipse MAT",
      "question": "Comparing two heap dumps helps how?",
      "options": ["It makes dumps faster", "It shows which objects grew", "It makes files smaller", "It doesn't help"],
      "correct": 1,
      "explanation": "Growth."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Typical causes",
      "question": "Static HashMap used as a cache with no eviction. Risk?",
      "options": ["It stays fast forever, no matter what", "No risk as long as keys are strings", "A leak as entries grow forever", "Only a short CPU spike on writes"],
      "correct": 2,
      "explanation": "Unbounded cache."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Typical causes",
      "question": "Listeners registered but never removed. Risk?",
      "options": ["None at all", "A leak via references", "Faster GC cycles", "A smaller heap"],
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
      "options": ["Faster queries over time", "Resource leaks, pool exhaustion", "Nothing noticeable", "A smaller heap"],
      "correct": 1,
      "explanation": "Close resources."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Typical causes",
      "question": "Fix for an unbounded cache?",
      "options": ["A bigger heap, and nothing else", "A size or time limit (e.g. Caffeine)", "Switch it to a static map", "Nothing — caches are fine"],
      "correct": 1,
      "explanation": "Eviction."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Typical causes",
      "question": "Session objects storing big data per user cause?",
      "options": ["Lower memory use", "Faster pages", "No effect at all", "Growth with user count"],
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
      "options": ["A healthy, routine collection", "A network delay to the GC log", "Stop-the-world pauses freezing it", "A disk error writing the log"],
      "correct": 2,
      "explanation": "Full GC."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "GC log analysis",
      "question": "GC throughput of 85% means?",
      "options": ["15% of time in the app", "Perfect GC tuning", "No GC is happening", "15% of time in GC — high"],
      "correct": 3,
      "explanation": "Overhead."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "GC log analysis",
      "question": "Response time spikes line up with GC pauses. Fix ideas?",
      "options": ["Add more listeners to the test plan", "Lower the client timeouts in JMeter", "Ignore them — GC spikes are normal", "Tune heap, low-pause GC, less allocation"],
      "correct": 3,
      "explanation": "GC tuning."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "GC log analysis",
      "question": "Allocation rate very high. What does it mean?",
      "options": ["It's always a memory leak in the code", "The disk holding the heap is full", "It's healthy, with no side effects", "Many short-lived objects, frequent GCs"],
      "correct": 3,
      "explanation": "Allocation."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "GC log analysis",
      "question": "Young GC vs full GC?",
      "options": ["They're the same collection with two names", "Young GC always pauses longer than a full GC", "Young is quick for new objects; full pauses longer", "Full GC costs nothing; only young GC pauses"],
      "correct": 2,
      "explanation": "Generations."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Hands-on lab: find the leak",
      "question": "Lab steps?",
      "options": ["Restart the app every day to clear it", "Add heap, and nothing else after that", "Skip analysis and rewrite the cache code", "Soak, watch heap, dump, MAT, fix, rerun"],
      "correct": 3,
      "explanation": "Method."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Hands-on lab: find the leak",
      "question": "Lab: Leak Suspects shows a static List holding 2 GB of Order objects. Fix?",
      "options": ["Stop adding to the static list, or bound it", "Add RAM so the list can keep growing", "Use more threads to process orders faster", "Ignore it — the list is cleared on restart"],
      "correct": 0,
      "explanation": "Root cause."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Hands-on lab: find the leak",
      "question": "How do you prove the leak is fixed?",
      "options": ["Look at the heap graph once afterwards", "Rerun it with fewer users to compare", "Rerun the soak; baseline stays flat", "Nothing — trust the code change"],
      "correct": 2,
      "explanation": "Verify."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Interview questions",
      "question": "Interviewer: how do you find a memory leak?",
      "options": ["Restart the servers regularly", "Increase the heap, and nothing else", "Look at CPU usage during the run", "Soak, heap after GC, dumps, MAT"],
      "correct": 3,
      "explanation": "Method."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Interview questions",
      "question": "Interviewer: is increasing heap a fix for a leak?",
      "options": ["Yes — it fixes it", "No — it only delays the crash", "Always, if it's big enough", "Sometimes, permanently"],
      "correct": 1,
      "explanation": "Delay."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Interview questions",
      "question": "Interviewer: what is retained heap?",
      "options": ["The size of the object's header", "Memory freed if it were collected", "The size of the thread's stack", "The object's size once on disk"],
      "correct": 1,
      "explanation": "Definition."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Interview questions",
      "question": "Interviewer: what GC data do you check after a test?",
      "options": ["Pauses, frequency, throughput, heap after GC", "Only the size of the GC log file itself", "Only CPU usage during each collection", "Nothing — GC tuning is automatic now"],
      "correct": 0,
      "explanation": "GC metrics."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Interview questions",
      "question": "Interviewer: OOM: Metaspace means what?",
      "options": ["A heap leak, and nothing more", "Too many classes, e.g. a classloader leak", "A stack overflow inside one thread", "The disk holding the JVM is full"],
      "correct": 1,
      "explanation": "Metaspace."
    },
    {
      "topic": "heap-dumps-memory-leaks-and-gc-logs",
      "section": "Interview questions",
      "question": "Interviewer: StackOverflowError usually means?",
      "options": ["A leak in the heap", "A long GC pause", "A full disk", "Deep or infinite recursion"],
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
      "options": ["It isn't needed at all", "It makes GC faster", "Big dumps need lots of RAM", "The licence requires it"],
      "correct": 2,
      "explanation": "Parsing."
    }
  ]
};
