import type { MasterPool, MasterSeedQuestion } from "../types";

// 2026-12-12: all 120 original questions retired (kept so ids keep their positions) and replaced by
// harder, lesson-only questions — two thirds code snippets, verified by running them.
const retireFirst = (n: number) => (q: MasterSeedQuestion, i: number): MasterSeedQuestion =>
  i < n ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "jmeter-performance",
  "domain": "scaling-and-performance-engineering",
  "idPrefix": "jm.m.scale",
  "questions": ([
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
    },

    // 2026-12-12: replacement set.
    {"topic":"distributed-load-testing-on-aws","section":"Distributed architecture","question":"How many virtual users hit the target in this distributed run?","options":["250","1,000","62","1,250"],"correct":1,"explanation":"-G sends users=250 to every worker, and each worker runs the full thread count: 4 × 250 = 1,000. The controller itself runs no threads.","code":"# plan.jmx: Thread Group threads = ${__P(users,1)}, duration = ${__P(duration,60)}\n\n# on each of the four workers (10.0.1.11 to 10.0.1.14)\nbin/jmeter-server -Djava.rmi.server.hostname=<its private ip>\n\n# on the controller\njmeter -n -t plan.jmx \\\n  -R 10.0.1.11,10.0.1.12,10.0.1.13,10.0.1.14 \\\n  -Gusers=250 -Gduration=900 \\\n  -l out.jtl -e -o report"},
    {"topic":"distributed-load-testing-on-aws","section":"Setup rules","question":"A teammate types -J instead of -G. How many virtual users does this run start in total?","options":["1,000","250","0","4"],"correct":3,"explanation":"-J only sets the property on the controller; the workers never receive it, so each falls back to the default of 1 user: 4 in total. -G is what sends properties to the workers.","code":"# plan.jmx: Thread Group threads = ${__P(users,1)}\n# (__P returns the second argument when the property is not set)\n\n# on each of the four workers\nbin/jmeter-server -Djava.rmi.server.hostname=<its private ip>\n\n# on the controller\njmeter -n -t plan.jmx \\\n  -R 10.0.1.11,10.0.1.12,10.0.1.13,10.0.1.14 \\\n  -Jusers=250 -l out.jtl -e -o report"},
    {"topic":"distributed-load-testing-on-aws","section":"Hands-on lab: 1 controller plus 2 workers on EC2","question":"The workers start the test, but the controller never receives any results. Which inbound rule is missing?","options":["TCP 1099 from 0.0.0.0/0, the whole internet","TCP 50001 to 50003 from sg-jmeter-lab","TCP 22 from sg-jmeter-lab for the workers","TCP 50000 from 0.0.0.0/0, the whole internet"],"correct":1,"explanation":"The controller opens up to three ports starting at its client.rmi.localport (50001 to 50003) and the workers send results back to them. The lab allows TCP 1099 and 50000 to 50003 between members of the group.","code":"Security group sg-jmeter-lab, inbound rules\n  TCP 22       from 203.0.113.7/32 (my IP)\n  TCP 1099     from sg-jmeter-lab\n  TCP 50000    from sg-jmeter-lab\n\nuser.properties\n  workers ......... server.rmi.localport=50000\n  controller ...... client.rmi.localport=50001\nAll three machines are in sg-jmeter-lab"},
    {"topic":"distributed-load-testing-on-aws","section":"Setup rules","question":"The controller fails with this error. Which change fixes it?","options":["Open TCP 1099 to the whole internet on the worker","Run the controller with -J instead of -G for the users","Start jmeter-server with -Djava.rmi.server.hostname=10.0.1.11","Replace the private IP in -R with the worker's public IP"],"correct":2,"explanation":"Without java.rmi.server.hostname the worker advertises a loopback address (127.0.1.1), so the controller tries to call itself. The lesson starts every worker with its private IP.","code":"# worker 10.0.1.11, started with\nbin/jmeter-server\n\n# controller\njmeter -n -t plan.jmx -R 10.0.1.11 -Gusers=100 -l out.jtl\nConfiguring remote engine: 10.0.1.11\njava.rmi.ConnectException: Connection refused to host: 127.0.1.1\nFailed to configure 10.0.1.11\n# security group allows 1099 and 50000-50003 inside the group"},
    {"topic":"distributed-load-testing-on-aws","section":"Setup rules","question":"The run starts but every request on the workers fails. What is the fix?","options":["Copy the CSV to every worker at the same path; it isn't sent","Start the controller with -Gusers so the file is sent along","Give the controller a larger heap so it can stream the CSV","Move the CSV into the JMeter bin folder on the controller"],"correct":0,"explanation":"The controller sends the test plan, not its CSV files. Each worker needs the data at the same path, ideally its own split of the users.","code":"# controller: /opt/perf/plan.jmx and /opt/perf/data/users.csv exist\njmeter -n -t /opt/perf/plan.jmx -R 10.0.1.11,10.0.1.12 -Gusers=100 -l out.jtl\n\n# jmeter-server.log on worker 10.0.1.11\nERROR o.a.j.s.FileServer: Failed to open /opt/perf/data/users.csv\njava.io.FileNotFoundException: /opt/perf/data/users.csv (No such file or directory)\n\n# ls /opt/perf on the worker\nplan.jmx  user.properties"},
    {"topic":"distributed-load-testing-on-aws","section":"Groovy: per-worker data and labels","question":"On worker 10.0.1.11 the hostname is ip-10-0-1-11. Which file must exist there for this setUp script's naming to work?","options":["users_w1.csv","users_ip-10-0-1-11.csv","users_10.0.1.11.csv","users_host.csv"],"correct":1,"explanation":"The name is built from the hostname, not the IP or a worker number, so worker 1 looks for users_ip-10-0-1-11.csv. The copied users_w1.csv would not be found.","code":"// JSR223 Sampler in a setUp Thread Group\ndef host = InetAddress.getLocalHost().getHostName()\nprops.put(\"dataFile\", \"users_\" + host + \".csv\")\nlog.info(\"Worker \" + host + \" uses \" + props.get(\"dataFile\"))\n// CSV Data Set Config filename: ${__P(dataFile)}\n\n// Files copied to the workers last week:\n//   10.0.1.11  ->  users_w1.csv\n//   10.0.1.12  ->  users_w2.csv"},
    {"topic":"distributed-load-testing-on-aws","section":"Groovy: per-worker data and labels","question":"The plan has 6 samplers and runs on 3 workers with this debug PostProcessor left in. How many rows does the report's Statistics table show, not counting Total?","options":["6","9","3","18"],"correct":3,"explanation":"Each label gets the worker name appended, so each of the 6 samplers appears once per worker: 6 × 3 = 18 rows. That's why the lesson keeps it for debug runs only.","code":"// JSR223 PostProcessor at Test Plan level (debug runs only)\nprev.setSampleLabel(prev.getSampleLabel() + \" [\" +\n    InetAddress.getLocalHost().getHostName() + \"]\")\n\n// Samplers: 01_home, 02_login, 03_search, 04_product,\n//           05_cart, 06_checkout\n// Workers:  ip-10-0-1-11, ip-10-0-1-12, ip-10-0-1-13\n// Controller: jmeter -n -t shop.jmx -R <3 workers> -l out.jtl -e -o report\n// Every sampler ran on every worker"},
    {"topic":"distributed-load-testing-on-aws","section":"When one machine is not enough","question":"What does this single-generator run tell you?","options":["The app servers are the bottleneck and need tuning","The generator is the limit; scale out to more workers","The network is saturated, so the test is invalid","The target is reached, so one machine is enough"],"correct":1,"explanation":"JMeter CPU over 70 to 80%, its own GC pauses and a TPS target missed while the servers are mostly idle are the lesson's signs that one generator is not enough.","code":"Target: 900 transactions per second\nGenerator (c6i.xlarge, JMeter CLI)\n  CPU ...................... 88% sustained\n  JMeter GC pauses ......... up to 1.2 s\n  Network out .............. 35% of link\nApplication servers\n  CPU ...................... 25%\n  DB pool .................. 6 of 40 in use\nAchieved: 610 transactions per second, p95 rising"},
    {"topic":"distributed-load-testing-on-aws","section":"Interview questions","question":"A trial shows one tuned worker handles 800 users at 68% CPU. What is the fewest workers that can run 5,000 users without any worker going over 800?","options":["5","7","6","8"],"correct":1,"explanation":"5,000 ÷ 800 = 6.25, so 6 workers would need about 834 users each; 7 workers (about 715 each) stay under 800.","code":"Trial run, one worker (c6i.xlarge)\n  users ........... 800\n  worker CPU ...... 68%\n  p95 ............. 420 ms\n  errors .......... 0.0%\nGoal\n  total users ..... 5,000\n  rule ............ no worker above the trial's 800 users\n  data ............ one CSV split per worker"},
    {"topic":"distributed-load-testing-on-aws","section":"Interview questions","question":"With 12 workers the controller sits at 96% CPU while the workers idle at about 40%. Which change from the lesson helps most?","options":["Add four more workers so each one sends fewer results","Run the controller in the JMeter GUI to watch the results","Send -Gusers=800 so fewer workers are needed for the load","Save results in the compact CSV format to shrink the stream"],"correct":3,"explanation":"Every result streams back to the controller. XML with response data makes that stream huge; the lesson's fix for an overloaded controller is the compact CSV result format.","code":"# controller jmeter.properties\njmeter.save.saveservice.output_format=xml\njmeter.save.saveservice.response_data=true\njmeter.save.saveservice.samplerData=true\n\n# controller: c6i.large, 2 vCPU\n# 12 workers x 400 users, results streamed back to the controller\n# controller CPU 96%, workers 38-44%\n# report shows throughput flat after 8 workers"},
    {"topic":"distributed-load-testing-on-aws","section":"Setup rules","question":"Worker 2 fails to load the plan with this error. What is the root cause?","options":["Worker 2 differs in JMeter, Java and plugins from the others","Worker 2 has no CSV file at the expected path","The controller must also run jmeter-server to share plugins","The RMI keystore on worker 2 is older than the controller's"],"correct":0,"explanation":"The lesson requires the same JMeter version, Java version and plugins on every machine. Worker 2 lacks the plugin that provides the thread group, so it can't even read the plan; one shared AMI avoids this.","code":"Controller:  JMeter 5.6.3, Java 17, plugins: Custom Thread Groups, PerfMon\nWorker 1:    JMeter 5.6.3, Java 17, plugins: Custom Thread Groups, PerfMon\nWorker 2:    JMeter 5.5,   Java 11, plugins: (none)\n\n# jmeter-server.log on worker 2\nERROR o.a.j.e.RemoteJMeterEngineImpl: Failed to configure test plan\ncom.thoughtworks.xstream.converters.ConversionException\n  (CannotResolveClassException: kg.apc.jmeter.threads.UltimateThreadGroup)\n# worker 2 was installed by hand, not from the team AMI"},
    {"topic":"distributed-load-testing-on-aws","section":"Setup rules","question":"Each worker logs this error at start-up. Which fix follows the lesson?","options":["Run bin/create-rmi-keystore.sh separately on each worker","Set server.rmi.ssl.disable=true on the public internet","Copy the controller's rmi_keystore.jks to every worker","Open TCP 443 between the controller and the workers"],"correct":2,"explanation":"The keystore is created once with bin/create-rmi-keystore.sh and copied to every machine, so they all share it. Disabling SSL is only acceptable inside a private network.","code":"# jmeter-server.log on 10.0.1.11 and 10.0.1.12\nERROR o.a.j.r.SSLRMIServerSocketFactory:\n  Failed to load keystore rmi_keystore.jks\njava.io.FileNotFoundException: rmi_keystore.jks (No such file or directory)\n\n# controller\nls /opt/apache-jmeter-5.6.3/bin/rmi_keystore.jks   -> present\n# workers\nls /opt/apache-jmeter-5.6.3/bin/rmi_keystore.jks   -> not found"},
    {"topic":"distributed-load-testing-on-aws","section":"Setup rules","question":"What is wrong with this set-up?","options":["The worker and controller ports must be the same number","RMI SSL is off while traffic crosses the internet on public IPs","server.rmi.localport must be 1099 on every machine","SSL should be off only on the controller, not on workers"],"correct":1,"explanation":"The lesson allows server.rmi.ssl.disable=true only inside a private network. Here unencrypted RMI crosses the internet with ports open to everyone; keep all machines in one VPC on private IPs, or use the keystore.","code":"# user.properties on all machines\nserver.rmi.ssl.disable=true\nserver.rmi.localport=50000\nclient.rmi.localport=50001\n\n# machines\ncontroller   laptop at home         public IP 198.51.100.20\nworker 1     EC2 us-east-1          public IP 203.0.113.11\nworker 2     EC2 us-east-1          public IP 203.0.113.12\n# security group: 1099 and 50000-50003 open to 0.0.0.0/0"},
    {"topic":"distributed-load-testing-on-aws","section":"Setup rules","question":"Which change brings this set-up in line with the lesson?","options":["Run controller and workers in the target's VPC and region on private IPs","Use Elastic IPs on the workers so their addresses stay fixed","Add a third worker in us-east-1 to spread the load","Raise the security group limits so more traffic can pass"],"correct":0,"explanation":"The lesson puts all machines in the same VPC and region as (or near) the target and uses private IPs. Cross-ocean traffic adds latency the users near the target never see.","code":"Target app ..... VPC vpc-prod-test, eu-central-1, private IP 10.20.4.15\nController ..... laptop in the office, Lisbon\nWorker 1 ....... EC2 us-east-1, public IP 203.0.113.11\nWorker 2 ....... EC2 us-east-1, public IP 203.0.113.12\nWorkers reach the target through its public load balancer\np95 from workers: 690 ms\np95 measured inside eu-central-1: 140 ms\nLatency us-east-1 to eu-central-1: about 90 ms each way"},
    {"topic":"distributed-load-testing-on-aws","section":"AWS essentials","question":"Which change follows the lesson's advice for these generators?","options":["Use bigger t3 instances and install JMeter by hand","Keep t3.small but add Elastic IPs to every instance","Use compute-optimized c6i or c7i from one prebuilt AMI","Move the generators to S3 so they scale on their own"],"correct":2,"explanation":"The lesson uses compute-optimized types (c6i or c7i) for generators and one AMI with JMeter installed, so every copy is identical. Burstable instances ran out of CPU credits mid-test.","code":"Planned generator fleet\n  10 x t3.small (2 vCPU burstable, 2 GB)\n  Amazon Linux, JMeter installed by a script at boot\n  latest JMeter downloaded at boot time\nLast week's run\n  CPU credits ran out after 25 minutes\n  generator CPU then capped, TPS fell by half\n  two workers had a different JMeter version"},
    {"topic":"distributed-load-testing-on-aws","section":"AWS essentials","question":"The fleet was left running after the Friday test. What did the weekend cost, and which lesson practice prevents it?","options":["$68.00; tag every instance with an owner","$210.80; switch the fleet to spot instances","$6.80; stop the instances after each test","$421.60; terminate right after the test"],"correct":3,"explanation":"Friday 18:00 to Monday 08:00 is 62 hours; 20 × $0.34 = $6.80 per hour, × 62 = $421.60. The lesson stops or terminates instances right after the test and sets a billing alarm.","code":"Fleet left running after Friday's test\n  20 x c6i.2xlarge workers at $0.34 per hour each\n  stopped by hand on Monday at 08:00\n  last test ended on Friday at 18:00\nNo billing alarm was set\nController already terminated on Friday\nPrices are on-demand, no other charges\nNobody checked the console over the weekend"},
    {"topic":"distributed-load-testing-on-aws","section":"Rules of engagement","question":"Based on this checklist, may the team start the test?","options":["Yes, because the target is the team's own system","Yes, because the billing alarm limits any damage","No, because there is no stop plan yet","No, because staging needs no load testing"],"correct":2,"explanation":"The lesson's rules of engagement are: a system you own or have written approval for, infrastructure and security informed, provider policies checked, and a stop plan. The stop plan is still missing.","code":"Load test checklist: payments API, Thursday 14:00\n  [x] Target is our own staging payments API\n  [x] Scripts and data reviewed\n  [x] Infrastructure and security teams informed\n  [x] Cloud provider policy checked\n  [ ] Stop plan: who stops the test, and how\n  [x] Billing alarm set\n  [x] Workers and controller in the target's VPC"},
    {"topic":"distributed-load-testing-on-aws","section":"Hands-on lab: 1 controller plus 2 workers on EC2","question":"Why does the lab open TCP 50000 to 50003, not just 50000 and 50001?","options":["The controller opens up to three ports from 50001 upwards","Port 50002 and 50003 carry the CSV data to the workers","Each worker needs two ports of its own for SSL","The registry moves from 1099 to 50002 after start-up"],"correct":0,"explanation":"The controller opens up to three ports starting at its client.rmi.localport, so 50001 to 50003; the workers use 50000, and the RMI registry stays on 1099.","code":"user.properties\n  workers ......... server.rmi.localport=50000\n  controller ...... client.rmi.localport=50001\nSecurity group (between members of the group)\n  TCP 1099\n  TCP 50000-50003\nTest command on the controller\n  jmeter -n -t shop.jmx -R 10.0.1.11,10.0.1.12 -Gusers=100 -Gduration=600"},
    {"topic":"distributed-load-testing-on-aws","section":"Hands-on lab: 1 controller plus 2 workers on EC2","question":"The lab's run uses this command. How many users should the report show, and for how long?","options":["200 users for 10 minutes","100 users for 600 minutes","100 users for 10 minutes","200 users for 60 minutes"],"correct":0,"explanation":"Each of the 2 workers runs 100 threads, so 200 users in total, for 600 seconds (10 minutes). Lab step 9 asks you to confirm the 200 users in the report.","code":"# controller (t3.medium)\njmeter -n -t shop.jmx \\\n  -R 10.0.1.11,10.0.1.12 \\\n  -Gusers=100 -Gduration=600 \\\n  -l dist.jtl -e -o report\n\n# shop.jmx Thread Group\n#   threads  = ${__P(users)}\n#   duration = ${__P(duration)}"},
    {"topic":"distributed-load-testing-on-aws","section":"Groovy: per-worker data and labels","question":"Half the logins fail with this error during a 2-worker run. What is the fix from the lesson?","options":["Increase the CSV to 800 rows and keep one file on both","Add a Once Only Controller around the login request","Use -J instead of -G so each worker reads fewer rows","Split the data so each worker gets its own set of users"],"correct":3,"explanation":"Both workers read the same rows in the same order, so every user is logged in twice at once. The lesson splits the CSV so workers never reuse the same users (for example with a per-worker file name).","code":"# both workers\n/opt/perf/data/users.csv   (same 400 rows on each)\nCSV Data Set Config: filename /opt/perf/data/users.csv, recycle on EOF\n\n# controller\njmeter -n -t shop.jmx -R 10.0.1.11,10.0.1.12 -Gusers=200 -l out.jtl\n\n# response of POST /login, about 50% of samples\n409 Conflict  {\"error\":\"user already has an active session\"}"},
    {"topic":"distributed-load-testing-on-aws","section":"Setup rules","question":"The CSV Data Set Config fails on every Linux worker. What is wrong?","options":["Workers look for the plan's path, which doesn't exist on them","The controller must send the CSV with the test plan","CSV files can't be used in distributed mode at all","The variable names must be sent with -G to the workers"],"correct":0,"explanation":"Each worker opens the file at the path in the plan, and it must exist there. Use the same path on every machine and a property for the file name, as the lab does.","code":"# CSV Data Set Config in plan.jmx (saved on the controller)\nFilename ............ C:\\perf\\data\\users_w1.csv\nVariable names ...... username,password\n\n# controller: Windows laptop, file exists at C:\\perf\\data\n# workers: Amazon Linux, files copied to /opt/perf/data/\n#   10.0.1.11: /opt/perf/data/users_w1.csv\n#   10.0.1.12: /opt/perf/data/users_w2.csv"},
    {"topic":"distributed-load-testing-on-aws","section":"AWS essentials","question":"Which item in this AWS plan does the lesson say is usually NOT needed?","options":["Item 1, the shared AMI","Item 5, CloudWatch for generator health","Item 4, an Elastic IP on every worker","Item 6, the S3 bucket"],"correct":2,"explanation":"Inside one VPC the machines talk over private IPs, so fixed public addresses are usually unnecessary. The AMI, CloudWatch, S3 and terminating afterwards are all on the lesson's list.","code":"AWS plan for the load test\n  1  One AMI with JMeter, Java and plugins installed\n  2  c7i.xlarge workers launched from that AMI\n  3  A security group allowing 1099 and 50000-50003 internally\n  4  An Elastic IP attached to every worker\n  5  CloudWatch dashboards for generator CPU and network\n  6  An S3 bucket for scripts and results\n  7  Terminate everything after the test"},
    {"topic":"distributed-load-testing-on-aws","section":"Distributed architecture","question":"How many times does this setUp Thread Group's script run in a distributed test with 3 workers?","options":["Once, on the controller, before it sends the plan","Three times, once on each worker","600 times, once per user","Never, because setUp groups don't run remotely"],"correct":1,"explanation":"Each worker runs the full test plan, setUp group included, so the script runs once per worker. That is exactly why it can pick a data file per worker host.","code":"setUp Thread Group (1 thread, 1 loop)\n  JSR223 Sampler\n    def host = InetAddress.getLocalHost().getHostName()\n    props.put(\"dataFile\", \"users_\" + host + \".csv\")\nThread Group (${__P(users)} threads)\n  CSV Data Set Config: ${__P(dataFile)}\n  HTTP Requests ...\n\njmeter -n -t plan.jmx -R 10.0.1.11,10.0.1.12,10.0.1.13 -Gusers=200"},
    {"topic":"distributed-load-testing-on-aws","section":"Distributed architecture","question":"How many users per second start across the whole test while ramping up?","options":["6 users per second","2 users per second","0.67 users per second","200 users per second"],"correct":0,"explanation":"Each worker runs the full plan: 200 users over 100 s is 2 per second per worker, and three workers ramp in parallel, so 6 per second (600 users in total).","code":"Thread Group\n  threads ......... 200\n  ramp-up ......... 100 s\n  duration ........ 900 s\n\njmeter -n -t plan.jmx -R 10.0.1.11,10.0.1.12,10.0.1.13 -l out.jtl\n# three workers, no -G properties used\n# each worker runs the Thread Group as saved in plan.jmx"},
    {"topic":"distributed-load-testing-on-aws","section":"When one machine is not enough","question":"Which reading on the generator is NOT one of the lesson's signs that you need more machines?","options":["A, CPU over 70 to 80%","B, JMeter's own GC pauses","F, an 8 KB average response","C, network saturation"],"correct":2,"explanation":"The lesson's signs are generator CPU over 70 to 80%, its own GC pauses, network saturation, or target TPS missed while the server is idle (D with E). Response size changes how many threads a box can run, but it is not a warning sign by itself.","code":"Generator readings during the 400-user step\n  A  JMeter CPU ................ 84% sustained\n  B  JMeter's own GC pauses .... 0.9 s every minute\n  C  Network out ............... 97% of the link\n  D  Target TPS ................ 520 of 800 reached\n  E  Application server CPU .... 22%\n  F  Response size ............. 8 KB average\nGenerator: c6i.large, one machine"},
    {"topic":"distributed-load-testing-on-aws","section":"Setup rules","question":"In this lab command sequence, which step breaks a lesson rule?","options":["Step 4, because every machine needs the same plugins","Step 3, because hostname must be the public IP","Step 2, because CSV files are sent by the controller","Step 7, because instances should only be stopped"],"correct":0,"explanation":"Every machine must run the same JMeter version, Java version and plugins. Adding plugins to one worker breaks that; everything else follows the lab.","code":"1  launch 1 controller + 2 workers from ami-jmeter-563 in vpc-lab\n2  copy users_w1.csv to worker 1, users_w2.csv to worker 2, same path\n3  workers:    bin/jmeter-server -Djava.rmi.server.hostname=<private ip>\n4  worker 2:   sudo dnf install jmeter-plugins-newest   (extra plugins)\n5  controller: jmeter -n -t shop.jmx -R 10.0.1.11,10.0.1.12 -Gusers=100\n6  watch worker CPU in CloudWatch\n7  terminate all three instances\n8  note cost and time spent"},
    {"topic":"distributed-load-testing-on-aws","section":"Distributed architecture","question":"Which statement about this distributed run is correct?","options":["900 users run, and results stream back to the controller over RMI","Each worker sends its results to S3 for the report","The controller splits 300 users into 100 per worker","The controller also runs 300 users, so 1,200 run in total"],"correct":0,"explanation":"The controller sends the plan to the workers over Java RMI, each worker runs the full 300 threads (900 in total), and results stream back to the controller, which writes out.jtl and the report.","code":"Controller 10.0.1.10   (formerly \"master\")\nWorkers    10.0.1.11, 10.0.1.12, 10.0.1.13   (formerly \"slaves\")\n\nThread Group: 300 threads, duration 1800 s\nCommand on the controller:\n  jmeter -n -t plan.jmx -R 10.0.1.11,10.0.1.12,10.0.1.13 -l out.jtl -e -o report\nWorkers started with jmeter-server, RMI registry on 1099\nout.jtl and the report are written on the controller"},
    {"topic":"distributed-load-testing-on-aws","section":"Interview questions","question":"Which problem in this list is NOT one of the lesson's typical distributed-mode problems?","options":["Issue 1, the RMI hostname","Issue 6, the report's theme","Issue 5, the overloaded controller","Issue 2, the version mismatch"],"correct":1,"explanation":"RMI hostname and firewall issues, version mismatches, missing CSVs, duplicate data and an overloaded controller are the lesson's list. The report's look is not a distributed-mode problem.","code":"Issues found in the last 3 distributed runs\n  1  workers registered with 127.0.1.1 instead of their private IP\n  2  worker 3 still on JMeter 5.5\n  3  users.csv missing on worker 2\n  4  the same users logged in from two workers\n  5  controller at 95% CPU receiving results\n  6  the HTML report uses a dark theme on Linux\nFixes are to be chosen per issue"},
    {"topic":"distributed-load-testing-on-aws","section":"Setup rules","question":"Why does the lesson put the controller and workers in the same VPC and region as the target and use private IPs?","options":["Because RMI only works between two EC2 instances in AWS","Because public IPs can't receive HTTP traffic from JMeter","To avoid extra network latency and keep RMI traffic private","Because CloudWatch can only monitor machines on private IPs"],"correct":2,"explanation":"Generators far from the target add latency real users don't see, and private IPs keep RMI traffic inside the network (which is also when disabling RMI SSL is acceptable)."},
    {"topic":"distributed-load-testing-on-aws","section":"Setup rules","question":"Which statement about -G and -J is correct?","options":["-G sends a property to the workers; -J only sets it locally","-J sends a property to every worker; -G sets it locally","-G and -J are the same; -G is the older spelling","-J works in distributed runs only when SSL is disabled"],"correct":0,"explanation":"The lesson: use -G to send properties to the workers; -J only sets them on the machine where you type it."},
    {"topic":"distributed-load-testing-on-aws","section":"Interview questions","question":"Which practice is NOT on the lesson's list for keeping cloud tests cheap?","options":["Leaving workers running between tests","Spot instances where safe","Terminating right after the test","A prebuilt AMI or containers"],"correct":0,"explanation":"The lesson starts instances only for the test window, terminates them right after, uses a prebuilt AMI or containers, spot instances where safe, and billing alarms."},
    {"topic":"distributed-load-testing-on-aws","section":"AWS essentials","question":"Which statement about alternatives to a self-built EC2 fleet is FALSE?","options":["Docker containers on ECS or Kubernetes can run the generators","Azure Load Testing runs JMeter scripts","\"Distributed Load Testing on AWS\" is an open-source solution","Taurus and BlazeMeter can only run on a single machine"],"correct":3,"explanation":"The lesson lists ECS or Kubernetes, Taurus, BlazeMeter, Azure Load Testing and the open-source \"Distributed Load Testing on AWS\" solution as alternatives for distributed load."},
    {"topic":"distributed-load-testing-on-aws","section":"Hands-on lab: 1 controller plus 2 workers on EC2","question":"Why is setting a billing alarm the very first step of the lab?","options":["AWS refuses to launch c6i instances without one","A forgotten fleet can quietly cost hundreds of dollars","It sets the controller's client.rmi.localport for you","It stops the workers when the test ends at 600 seconds"],"correct":1,"explanation":"The lesson's use case 3: a cloud test left running over the weekend costs hundreds of dollars. The alarm warns you before the bill grows."},
    {"topic":"distributed-load-testing-on-aws","section":"When one machine is not enough","question":"How many threads can one tuned load generator handle, according to the lesson?","options":["Always exactly 1,000 threads for every vCPU it has","Up to 200 threads, the same as Tomcat's default","As many as the target server is able to accept","A few hundred to a couple of thousand, by script"],"correct":3,"explanation":"It depends on script weight, think time and response size: roughly a few hundred to a couple of thousand threads. Beyond that, watch the generator's signs and scale out."},
    {"topic":"distributed-load-testing-on-aws","section":"Rules of engagement","question":"A manager asks you to load test a competitor's public shop \"just to compare\". What does the lesson say?","options":["Fine, if the test runs at night when traffic is low","No: only systems you own or have written approval for","Fine, if the load stays below 100 users","Fine, if the cloud provider's policy allows it"],"correct":1,"explanation":"Only test systems you own or have written approval for, inform infrastructure and security teams, check provider policies, and have a stop plan."},
    {"topic":"distributed-load-testing-on-aws","section":"AWS essentials","question":"What does the lesson use CloudWatch and S3 for in a distributed test?","options":["CloudWatch stores the .jmx; S3 runs the workers","CloudWatch replaces the HTML report; S3 holds the RMI keystore","CloudWatch watches generator health; S3 keeps scripts and results","CloudWatch opens the ports; S3 starts jmeter-server"],"correct":2,"explanation":"Watch the generators' health in CloudWatch, and keep scripts and results in S3."},
    {"topic":"distributed-load-testing-on-aws","section":"Setup rules","question":"When is server.rmi.ssl.disable=true acceptable, according to the lesson?","options":["Always, because RMI traffic is already encrypted","Only on the controller, never on the workers","Only when the workers use Elastic IPs","Only inside a private network, such as one VPC"],"correct":3,"explanation":"The lesson creates and copies rmi_keystore.jks, or disables RMI SSL inside a private network only."},
    {"topic":"distributed-load-testing-on-aws","section":"Distributed architecture","question":"Why should each worker get its own slice of the test data?","options":["Because workers can't open a file with the same name as others","Because the controller merges any duplicate rows on its own","Each worker runs all its threads and would reuse the same users","Because CSV files larger than 1 MB can't be sent over RMI"],"correct":2,"explanation":"Each worker runs the full thread count and reads its CSV from the top, so with one shared file the same users run several times at once."},
    {"topic":"distributed-load-testing-on-aws","section":"AWS essentials","question":"Why does the lesson build one AMI with JMeter installed and launch copies of it?","options":["Copies of an AMI start without needing a security group","AMIs remove the need for jmeter-server on the workers","An AMI makes the controller send CSV files automatically","Every generator gets the same JMeter, Java and plugins"],"correct":3,"explanation":"Identical images prevent the version and plugin mismatches the lesson warns about, and new generators start quickly."},
    {"topic":"distributed-load-testing-on-aws","section":"When one machine is not enough","question":"The target is 5,000 users and a laptop tops out at 800 threads. What is the lesson's next step?","options":["Raise the think time until 800 threads look like 5,000 users","Lower the goal to 800 users, since that is the hardware limit","Run five laptops in the JMeter GUI at the same time","Tune the script, run in CLI, then distribute across several workers"],"correct":3,"explanation":"Tune the script and run in CLI mode, then distribute across several workers in the cloud near the target, with split data and generator monitoring."},
    {"topic":"distributed-load-testing-on-aws","section":"Interview questions","question":"Why does the lesson recommend the compact CSV result format in distributed runs?","options":["It is the only format that the HTML report can read","It encrypts results on their way back to the controller","It keeps the stream of results back to the controller small","It lets every worker write its own separate report"],"correct":2,"explanation":"All results stream back to the controller; a compact CSV format keeps that stream small so the controller doesn't become the bottleneck."},
    {"topic":"distributed-load-testing-on-aws","section":"When one machine is not enough","question":"A test misses its TPS target while the servers sit at 20% CPU. What should you check first?","options":["The database's slow query log","The load generator's own CPU, GC and network","The application's thread dumps","The Lighthouse score of the home page"],"correct":1,"explanation":"A missed target with idle servers is the lesson's sign that the generator, not the system, is the limit. Check its CPU, GC pauses and network before blaming the application."},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Thread states","question":"What does this program print?","options":["RUNNABLE BLOCKED WAITING","TIMED_WAITING BLOCKED WAITING","TIMED_WAITING WAITING BLOCKED","BLOCKED BLOCKED TIMED_WAITING"],"correct":1,"explanation":"holder sleeps with a timeout while holding the lock (TIMED_WAITING), waiter is trying to enter the synchronized block (BLOCKED), and idle called wait() with no timeout (WAITING).","code":"public class Main {\n    static final Object LOCK = new Object();\n    public static void main(String[] args) throws Exception {\n        Thread holder = new Thread(() -> { synchronized (LOCK) { pause(5000); } }, \"holder\");\n        Thread waiter = new Thread(() -> { synchronized (LOCK) { } }, \"waiter\");\n        Thread idle = new Thread(() -> {\n            synchronized (Main.class) { try { Main.class.wait(); } catch (InterruptedException e) { } }\n        }, \"idle\");\n        holder.start(); Thread.sleep(200);\n        waiter.start(); idle.start(); Thread.sleep(500);\n        System.out.println(holder.getState() + \" \" + waiter.getState() + \" \" + idle.getState());\n        System.exit(0);\n    }\n    static void pause(long ms) { try { Thread.sleep(ms); } catch (InterruptedException e) { } }\n}"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Common findings","question":"What does this program print, and what would a thread dump taken at that moment report?","options":["WAITING WAITING, and the dump shows two idle pool threads","BLOCKED BLOCKED, and the dump says \"Found one Java-level deadlock\"","TERMINATED TERMINATED, because both blocks finish in 100 ms","TIMED_WAITING TIMED_WAITING, because both threads call sleep"],"correct":1,"explanation":"t1 holds A and wants B, t2 holds B and wants A, so both stay BLOCKED forever. A dump prints \"Found one Java-level deadlock\"; the fix is one consistent lock order (and timeouts).","code":"public class Main {\n    static final Object A = new Object(), B = new Object();\n    public static void main(String[] args) throws Exception {\n        Thread t1 = new Thread(() -> { synchronized (A) { pause(); synchronized (B) { } } }, \"t1\");\n        Thread t2 = new Thread(() -> { synchronized (B) { pause(); synchronized (A) { } } }, \"t2\");\n        t1.setDaemon(true); t2.setDaemon(true);\n        t1.start(); t2.start();\n        Thread.sleep(1000);\n        System.out.println(t1.getState() + \" \" + t2.getState());\n    }\n    static void pause() { try { Thread.sleep(100); } catch (InterruptedException e) { } }\n}"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Hands-on lab: find the lock and the slow pool","question":"50 JMeter users call /lock with no think time. Using Little's Law, what average response time do they see?","options":["200 ms","10 s","250 ms","5 s"],"correct":1,"explanation":"Only one request at a time can hold the lock for 200 ms, so throughput is capped at 5 per second. With no think time, R = N ÷ X = 50 ÷ 5 = 10 s.","code":"// /lock: every request waits on one shared lock\nstatic final Object LOCK = new Object();\n@GetMapping(\"/lock\") String lock() throws Exception {\n    synchronized (LOCK) { Thread.sleep(200); }\n    return \"ok\";\n}\n\n// Tomcat maxThreads=200, so all 50 requests get a thread\n// JMeter: 50 users, no timers, 3 minutes\n// Network and other code take almost no time"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Hands-on lab: find the lock and the slow pool","question":"The lock is now held for 50 ms. 30 users each wait 1 s of think time between calls. What average response time does Little's Law give?","options":["50 ms","30 ms","1.5 s","0.5 s"],"correct":3,"explanation":"The lock caps throughput at 1 ÷ 0.05 s = 20 per second, which is what was measured. R = N ÷ X − Z = 30 ÷ 20 − 1 = 0.5 s: most of it is queueing for the lock.","code":"static final Object LOCK = new Object();\n@GetMapping(\"/lock\") String lock() throws Exception {\n    synchronized (LOCK) { Thread.sleep(50); }\n    return \"ok\";\n}\n\n// JMeter: 30 users, Constant Timer 1000 ms, 10 minutes\n// Measured throughput: 20.0 requests per second (flat)\n// Server CPU 6%, no errors"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Common findings","question":"48 more threads in this dump look exactly like exec-17. What is the finding, and which fix fits?","options":["Deadlock; restart the app and add timeouts to every lock","Lock contention; shrink the lock scope or use a concurrent map","Connection pool exhaustion; raise the pool size first","A hot loop; exec-3 is burning CPU, so add more CPUs"],"correct":1,"explanation":"49 threads wait for one monitor that exec-3 holds while it makes a slow remote call. That is lock contention on a synchronized cache; do the remote call outside the lock or use a concurrent structure.","code":"\"http-nio-8080-exec-17\" #58 daemon prio=5 nid=0x2f1a waiting for monitor entry\n   java.lang.Thread.State: BLOCKED (on object monitor)\n        at com.shop.PriceCache.get(PriceCache.java:41)\n        - waiting to lock <0x00000000e1a2b3c8> (a com.shop.PriceCache)\n        at com.shop.CartService.total(CartService.java:88)\n\n\"http-nio-8080-exec-3\" #44 daemon prio=5 nid=0x2f0c runnable\n   java.lang.Thread.State: RUNNABLE\n        at java.net.SocketInputStream.socketRead0(Native Method)\n        at com.shop.PriceClient.fetch(PriceClient.java:22)\n        at com.shop.PriceCache.get(PriceCache.java:44)\n        - locked <0x00000000e1a2b3c8> (a com.shop.PriceCache)\nPriceCache.java:41   synchronized (this) {   // the block ends after line 44"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Common findings","question":"140 threads in the dump look like this while p95 climbs. Which fix does the lesson put first?","options":["Fix the slow query first, then review the pool size","Raise maximumPoolSize to 150 so every thread gets a connection","Add more Tomcat threads so requests stop waiting","Restart the database to release the stuck connections"],"correct":0,"explanation":"Threads waiting in HikariPool.getConnection mean the pool is exhausted, and here it's because each query holds a connection for 3.8 s. The lesson fixes slow queries first, then the pool size.","code":"\"http-nio-8080-exec-112\" #170 daemon prio=5 nid=0x3a11 waiting on condition\n   java.lang.Thread.State: TIMED_WAITING (parking)\n        at jdk.internal.misc.Unsafe.park(Native Method)\n        at java.util.concurrent.locks.LockSupport.parkNanos(LockSupport.java:269)\n        at com.zaxxer.hikari.util.ConcurrentBag.borrow(ConcurrentBag.java:151)\n        at com.zaxxer.hikari.pool.HikariPool.getConnection(HikariPool.java:180)\n        at com.shop.OrderRepository.findByUser(OrderRepository.java:57)\n\nHikari: maximumPoolSize=10, active=10, idle=0, pending=140\nDB slow log: findByUser 3.8 s average, full table scan"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Common findings","question":"Three dumps 5 seconds apart show about 90 threads like this one. Which finding and fix match the lesson?","options":["A hot loop; profile ShippingClient for CPU usage","Lock contention; make ShippingClient.quote synchronized","A slow downstream call; add timeouts, caching or async calls","Pool exhaustion; raise the database pool size to 90"],"correct":2,"explanation":"RUNNABLE includes socket reads. Many threads stuck reading from the same host while CPU is low point to a slow downstream service: add timeouts, cache, call it asynchronously or fix the service.","code":"\"http-nio-8080-exec-61\" #119 daemon prio=5 nid=0x39c2 runnable\n   java.lang.Thread.State: RUNNABLE\n        at sun.nio.ch.SocketDispatcher.read0(Native Method)\n        at java.net.SocketInputStream.read(SocketInputStream.java:182)\n        at org.apache.http.impl.io.SessionInputBufferImpl.fillBuffer(...)\n        at com.shop.ShippingClient.quote(ShippingClient.java:40)\n        (remote host shipping.partner.test:443)\n\nApp CPU 18%, DB pool 4 of 30 in use\nSame thread, same frame in all three dumps"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Common findings","question":"CPU is pinned at 100%. Which Java thread is burning it?","options":["report-builder-3","report-builder-2","http-nio-8080-exec-4","None; nid values are process ids"],"correct":0,"explanation":"23456 in hex is 5ba0, which matches nid=0x5ba0 in the dump, so report-builder-3 is the busy thread; its stack shows the exact code.","code":"$ top -H -p 4211\n  PID   USER   %CPU  COMMAND\n23456   app    97.3  java\n23401   app     1.1  java\n23460   app     0.4  java\n\n$ printf '%x\\n' 23456   # convert the busiest thread id to hex\n\nThread dump headers\n\"report-builder-2\"       #61 nid=0x5b9f runnable\n\"report-builder-3\"       #62 nid=0x5ba0 runnable\n\"http-nio-8080-exec-4\"   #40 nid=0x5ba1 runnable"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Taking thread dumps","question":"Which line of this runbook breaks the lesson's advice on taking thread dumps?","options":["Line 1, because jps -l can't find the pid","Line 5, because fastThread.io only reads heap dumps","Line 2, because dumps must be taken after the slowdown","Line 3, because one dump can't show what is stuck"],"correct":3,"explanation":"Take 3 to 5 dumps, 5 to 10 seconds apart, during the slowdown. One dump is a photo; only several show whether a thread is stuck or just passing through.","code":"Runbook: checkout slowdown\n  1  find the pid: jps -l\n  2  confirm the slowdown is happening right now (p95 in Grafana)\n  3  take one dump: jcmd <pid> Thread.print > td1.txt\n  4  wait for the slowdown to end, then restart the app\n  5  upload td1.txt to fastThread.io\n  6  write the RCA from td1.txt alone\n  7  attach the dump to the incident ticket"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Taking thread dumps","question":"The engineer ran kill -3 on the app and nothing appeared in the terminal. Where is the dump?","options":["In the app's stdout, here logs/catalina.out","Nowhere; kill -3 stopped the dump because the app is busy","In td1.txt in the current folder","In the GC log, next to the heap usage"],"correct":0,"explanation":"kill -3 makes the JVM print the dump to its own stdout, not to your terminal. jcmd <pid> Thread.print or jstack write it where you redirect them.","code":"$ jps -l\n4211 org.apache.catalina.startup.Bootstrap\n5120 jdk.jcmd/sun.tools.jps.Jps\n\n$ kill -3 4211\n$\n# no output at all in this terminal\n# Tomcat was started with: bin/startup.sh (stdout to logs/catalina.out)\n# the app is still running and serving requests"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Taking thread dumps","question":"JMeter and the app under test run on the same box. Which command takes the dump the lesson wants?","options":["jcmd 6033 Thread.print > td1.txt","kill -3 6033","jstack -l 5120","jcmd 4211 Thread.print > td1.txt"],"correct":3,"explanation":"The dump must come from the application's JVM (Tomcat, pid 4211). 6033 is JMeter itself and 5120 is the jps tool that just ran.","code":"$ jps -l\n4211 org.apache.catalina.startup.Bootstrap\n5120 jdk.jcmd/sun.tools.jps.Jps\n6033 org.apache.jmeter.NewDriver\n\n# 4211 = the shop app in Tomcat\n# 6033 = JMeter running the load test in CLI mode\n# the slowdown is happening right now"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Thread states","question":"The app is fast and quiet when this dump is taken. What do the 180 WAITING threads mean?","options":["Normal idle pool threads waiting for work","A deadlock between the pool's threads","Pool exhaustion waiting for database connections","Lock contention on LinkedBlockingQueue"],"correct":0,"explanation":"Pool threads parked in getTask are simply waiting for the next task, which the lesson calls normal. Threads WAITING in a connection pool's getConnection would be the problem.","code":"$ groovy tdsummary.groovy td1.txt\nWAITING         180\nRUNNABLE        12\nTIMED_WAITING   8\n\nTypical WAITING stack (180 threads)\n   java.lang.Thread.State: WAITING (parking)\n        at java.util.concurrent.LinkedBlockingQueue.take(LinkedBlockingQueue.java:435)\n        at java.util.concurrent.ThreadPoolExecutor.getTask(ThreadPoolExecutor.java:1070)\n        at java.util.concurrent.ThreadPoolExecutor.runWorker(ThreadPoolExecutor.java:1130)"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Thread states","question":"Many threads show this stack in every dump. What does the lesson tell you to look for?","options":["A retry loop, here retrying failing inventory calls","A deadlock between OrderService and InventoryClient","An idle pool thread, which is normal in any dump","A hot loop burning CPU inside Thread.sleep"],"correct":0,"explanation":"TIMED_WAITING means waiting with a timeout (sleep or timed park); the lesson says to look for retry loops and polling. These threads keep sleeping between retries while the inventory API returns 503.","code":"\"order-sync-14\" #88 prio=5 nid=0x4c21 waiting on condition\n   java.lang.Thread.State: TIMED_WAITING (sleeping)\n        at java.lang.Thread.sleep(Native Method)\n        at com.shop.util.Retry.withBackoff(Retry.java:31)\n        at com.shop.InventoryClient.reserve(InventoryClient.java:64)\n        at com.shop.OrderService.place(OrderService.java:120)\n\nRetry.java:31   Thread.sleep(2000 * attempt);\nInventory API errors in the same minutes: 503 Service Unavailable"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Thread states","question":"The same thread shows the same top frames in all three dumps, 5 seconds apart, while CPU is high. What does it suggest?","options":["An idle thread; RUNNABLE threads are always fine","A hot loop in PromoParser.parse burning CPU","A deadlock; the thread can't leave PromoParser","Lock contention on the Pattern class monitor"],"correct":1,"explanation":"RUNNABLE with the same stack in every dump means a hot loop or slow I/O; here it is pure CPU work in a regex. Several dumps show it is stuck there, not just passing through.","code":"td1  \"pricing-job\" nid=0x51e0 RUNNABLE\n       at java.util.regex.Pattern$Loop.match(Pattern.java:5061)\n       at com.shop.PromoParser.parse(PromoParser.java:77)\ntd2  \"pricing-job\" nid=0x51e0 RUNNABLE\n       at java.util.regex.Pattern$Loop.match(Pattern.java:5061)\n       at com.shop.PromoParser.parse(PromoParser.java:77)\ntd3  \"pricing-job\" nid=0x51e0 RUNNABLE\n       at java.util.regex.Pattern$Loop.match(Pattern.java:5061)\n       at com.shop.PromoParser.parse(PromoParser.java:77)"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Tools and a quick summarizer","question":"The lesson's summarizer prints this for a dump taken during a slowdown. What is the main finding?","options":["A deadlock between the two locks listed","Pool exhaustion, because 181 threads are WAITING","Lock contention: 44 threads wait for the same monitor","A hot loop, because 14 threads are RUNNABLE"],"correct":2,"explanation":"Most BLOCKED threads wait for one lock address, which is the lesson's lock contention pattern. No deadlock line was printed, and many WAITING threads are often just idle pool threads.","code":"$ groovy tdsummary.groovy td2.txt\nRUNNABLE        14\nTIMED_WAITING   9\nWAITING         181\nBLOCKED         46\nLock 0x00000000e1a2b3c8: 44 threads waiting\nLock 0x00000000e7f00a10: 2 threads waiting\n\n# no \"DEADLOCK FOUND\" line was printed"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Tools and a quick summarizer","question":"Run on this dump text, what does the summarizer's lock section print?","options":["0x0a: 3, then 0x0b: 7, then 0x0d: 4","0x0b: 7, then 0x0d: 4, then 0x0a: 2","0x0b: 7, then 0x0d: 4, then 0x0a: 2, then 0x0c: 1","0x0a: 2, then 0x0b: 7, then 0x0c: 1"],"correct":1,"explanation":"Only \"waiting to lock\" lines count (the \"locked\" line doesn't match), the counts are sorted from most to fewest, and take(3) keeps the top three.","code":"def text = new File(args[0]).text\ndef locks = (text =~ /waiting to lock <(0x[0-9a-f]+)>/).collect { it[1] }\nlocks.countBy { it }.sort { -it.value }.take(3).each { l, n ->\n    println \"Lock ${l}: ${n} threads waiting\"\n}\n// td3.txt contains these lines (among others):\n//   - waiting to lock <0x0a> (x 2)\n//   - waiting to lock <0x0b> (x 7)\n//   - waiting to lock <0x0c> (x 1)\n//   - waiting to lock <0x0d> (x 4)\n//   - locked <0x0a> (x 1)"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"JVM basics","question":"Which statement about this start command is correct?","options":["G1 must be switched on here, because Java 21 defaults to another GC","The 120 MB of class metadata counts against the 512 MB heap","The heap is fixed at 512 MB, and GC events go to gc.log","MaxGCPauseMillis=200 guarantees that no pause exceeds 200 ms"],"correct":2,"explanation":"-Xms and -Xmx are equal, so the heap is 512 MB from the start; -Xlog:gc* writes the GC log. G1 has been the default since Java 9, Metaspace is outside the heap, and the pause setting is a goal, not a guarantee.","code":"java -Xms512m -Xmx512m \\\n     -XX:+UseG1GC -XX:MaxGCPauseMillis=200 \\\n     -Xlog:gc*:file=gc.log \\\n     -XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/tmp \\\n     -jar shop.jar\n\n# Java 21, Tomcat embedded, maxThreads=200\n# heap usage peaks at about 430 MB under load\n# class metadata uses about 120 MB"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"JVM basics","question":"The team raised -Xmx from 1g to 4g, yet the app still dies with this error. Why?","options":["The young generation is full, so a larger Eden space is needed","4 GB is still too small; the heap must be at least 8 GB for reports","Metaspace is part of the old generation, which G1 never collects","Metaspace holds class metadata outside the heap, so -Xmx doesn't cover it"],"correct":3,"explanation":"Metaspace holds class metadata outside the heap. With the heap at 22% after GC, more heap does nothing; the template compiler keeps defining classes.","code":"Exception in thread \"http-nio-8080-exec-9\"\njava.lang.OutOfMemoryError: Metaspace\n    at java.base/java.lang.ClassLoader.defineClass1(Native Method)\n    at java.base/java.lang.ClassLoader.defineClass(ClassLoader.java:1027)\n    at com.shop.reports.TemplateCompiler.compile(TemplateCompiler.java:52)\n\nStart flags before: -Xms1g -Xmx1g\nStart flags after:  -Xms4g -Xmx4g\nHeap after GC at the crash: 22% of 4 GB"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"JVM basics","question":"Which statement about these GC log lines is correct?","options":["The young pauses are the problem, because there are more of them","The full GCs pause the app for almost 2 s and free very little","The heap is too large, because full GCs only happen on big heaps","G1 is not the default collector, so the flag is missing"],"correct":1,"explanation":"Young (minor) collections clean Eden quickly (about 11 ms). The full GCs collect the whole heap, stop the app for about 1.9 s each and leave over 450 MB in use: a heap that is nearly full of live objects.","code":"[12.301s][info][gc] GC(41) Pause Young (Normal) (G1 Evacuation Pause) 412M->98M(512M) 11.204ms\n[13.950s][info][gc] GC(42) Pause Young (Normal) (G1 Evacuation Pause) 410M->101M(512M) 10.877ms\n[15.602s][info][gc] GC(43) Pause Young (Normal) (G1 Evacuation Pause) 409M->99M(512M) 11.530ms\n[95.112s][info][gc] GC(97) Pause Full (G1 Compaction Pause) 508M->455M(512M) 1843.551ms\n[96.020s][info][gc] GC(98) Pause Full (G1 Compaction Pause) 510M->461M(512M) 1910.204ms\n\n# start flags: -Xms512m -Xmx512m -Xlog:gc*:file=gc.log\n# Java 21, G1 (the default collector)\n# 50 JMeter users during the whole log"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Hands-on lab: find the lock and the slow pool","question":"In lab step 2 you take a dump while 50 users hit /lock. How many threads hold the lock, and how many are BLOCKED on it?","options":["All 50 hold it at once, and none are BLOCKED","1 holds it and the other 199 pool threads are BLOCKED","1 holds it (TIMED_WAITING) and 49 are BLOCKED","None hold it, and all 50 threads are WAITING"],"correct":2,"explanation":"Only one thread at a time can be inside the synchronized block, sleeping (TIMED_WAITING) while it holds the lock. The other 49 request threads are BLOCKED waiting to enter; the pool's other threads are idle.","code":"static final Object LOCK = new Object();\n@GetMapping(\"/lock\") String lock() throws Exception {\n    synchronized (LOCK) { Thread.sleep(200); }\n    return \"ok\";\n}\n\n// Tomcat maxThreads=200\n// JMeter: 50 users, no think time, all requests in flight\n// The dump is taken in the middle of the 3-minute run"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Hands-on lab: find the lock and the slow pool","question":"30 users call /db and the dump shows 25 threads waiting in getConnection. Why is raising the pool size alone not the real fix?","options":["The slow query holds each connection; more connections only load the DB more","Hikari ignores maximumPoolSize while a query is running","The pool can never be bigger than Tomcat's maxThreads","Waiting threads release their connections when they time out"],"correct":0,"explanation":"The bottleneck is the 2.4 s full-scan query on a database already at 96% CPU. A bigger pool lets more slow queries run at once; fix the query first, then size the pool.","code":"Hikari maximumPoolSize=5\n/db runs: SELECT * FROM orders WHERE note LIKE '%gift%'   (2.4 s, full scan)\n\nDump summary during the 30-user run\n  5 threads RUNNABLE in the JDBC driver, reading results\n  25 threads TIMED_WAITING in HikariPool.getConnection\n  0 threads BLOCKED\nDB CPU 96%"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Common findings","question":"Which change fixes the contention this code causes under load, following the lesson?","options":["Add a second synchronized method for the database call","Raise Tomcat's maxThreads so more threads can wait in line","Use a ConcurrentHashMap and drop the method-wide synchronized","Take more thread dumps until the BLOCKED threads go away"],"correct":2,"explanation":"One lock around a 300 ms database call serializes every request. Removing the method-wide lock and using a concurrent collection (or a smaller lock scope) is the lesson's fix for lock contention.","code":"static final Map<String, Price> CACHE = new HashMap<>();\n\nstatic synchronized Price price(String sku) {\n    Price p = CACHE.get(sku);\n    if (p == null) {\n        p = loadFromDb(sku);        // about 300 ms\n        CACHE.put(sku, p);\n    }\n    return p;\n}\n// dump: 60 threads BLOCKED waiting to lock the class monitor of PriceService"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Common findings","question":"Which fix matches the lesson for this deadlock?","options":["Make the transfer method static so it uses one class lock","Add Thread.sleep before the second lock to give the other thread time","Raise the thread pool size so a third worker can break the cycle","Always lock the two accounts in one fixed order, for example by id"],"correct":3,"explanation":"A transfer from A to B and one from B to A lock in opposite orders. Locking in a consistent order (plus timeouts) is the lesson's fix; sleeping or more threads doesn't remove the cycle.","code":"Found one Java-level deadlock:\n\"order-worker-1\":\n  waiting to lock monitor (object 0x00000000e1000010, a com.shop.Account),\n  which is held by \"order-worker-2\"\n\"order-worker-2\":\n  waiting to lock monitor (object 0x00000000e1000020, a com.shop.Account),\n  which is held by \"order-worker-1\"\n\nvoid transfer(Account from, Account to, long cents) {\n    synchronized (from) {\n        synchronized (to) { from.debit(cents); to.credit(cents); }\n    }\n}"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"JVM basics","question":"Tomcat runs with maxThreads=200. At one moment 260 requests are in progress, each taking about 1 s. How many are waiting in the queue?","options":["0","200","60","260"],"correct":2,"explanation":"Each request runs on a thread from the pool. 200 threads are busy, so the other 60 requests queue until a thread frees up.","code":"server.tomcat.threads.max=200\nserver.tomcat.accept-count=500\n\nLoad at 10:15:00\n  requests in progress ...... 260\n  service time per request .. about 1 s\n  CPU ....................... 63%\nEach request runs on one pool thread from start to end"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Hands-on lab: find the lock and the slow pool","question":"Which part is missing from this RCA, compared with the lab's template?","options":["The symptom of the problem","The evidence from the dumps","The result after the fix","The root cause of the cap"],"correct":2,"explanation":"The lab's RCA has symptom, evidence, root cause, fix and the result after the fix. Without the retest numbers you can't show the fix worked.","code":"RCA: /lock endpoint caps at 5 TPS\n  Symptom ..... p95 9.8 s and 5 TPS with 50 users\n  Evidence .... 3 dumps, 49 BLOCKED on <0x...c8>, held by exec-3\n  Root cause .. synchronized block around a 200 ms sleep\n  Fix ......... removed the lock, used a ConcurrentHashMap\nReviewed by: team lead\nNext review: after the release\nStatus: closed"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Common findings","question":"Many threads are BLOCKED in this dump while CPU is low. Which finding does it show?","options":["A deadlock between AuditLog and CheckoutController","Connection pool exhaustion in the audit database","Lock contention on a synchronized logger","A hot loop inside AuditLog.write"],"correct":2,"explanation":"Dozens of threads wait for one monitor, a synchronized logger that syncs to a slow disk while holding the lock. The lesson's example of contention is exactly a synchronized cache or logger.","code":"\"http-nio-8080-exec-77\" #134 daemon prio=5 nid=0x41aa waiting for monitor entry\n   java.lang.Thread.State: BLOCKED (on object monitor)\n        at com.shop.audit.AuditLog.write(AuditLog.java:19)\n        - waiting to lock <0x00000000e3c4d5e6> (a com.shop.audit.AuditLog)\n        at com.shop.CheckoutController.pay(CheckoutController.java:55)\n\nAuditLog.java:19   public synchronized void write(String line) { file.append(line); fsync(); }\nThreads waiting to lock <0x00000000e3c4d5e6>: 73\nDisk await on the app host: 45 ms"},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Interview questions","question":"Why does the lesson take several thread dumps instead of one?","options":["One snapshot can't show whether a thread is stuck or just passing","Each dump only shows a quarter of the threads","One dump is too big to open in fastThread.io","The JVM needs a few dumps to warm up its dump writer"],"correct":0,"explanation":"A single dump is a photo. Taking 3 to 5, 5 to 10 seconds apart, shows which threads stay in the same place, which is what \"stuck\" means."},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Thread states","question":"Which statement about thread states is FALSE?","options":["A thread reading from a socket shows as RUNNABLE","BLOCKED means waiting to enter a synchronized lock","WAITING threads always mean a problem in the app","TIMED_WAITING covers sleep and timed park"],"correct":2,"explanation":"Idle pool threads are WAITING and that is normal; threads WAITING on a connection pool are the problem. The other three statements are from the lesson."},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Common findings","question":"In what order does the lesson map a high-CPU OS thread to Java code?","options":["jps -l, then jstat -gcutil, then read the GC log","top -H -p <pid>, hex of the thread id, then match nid in a dump","kill -3, then top, then convert the nid to decimal","jcmd GC.heap_dump, then open the dump in Eclipse MAT"],"correct":1,"explanation":"top -H -p <pid> finds the busiest thread, printf converts its id to hex, and the matching nid=0x... in the thread dump shows the exact code."},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"JVM basics","question":"Which statement about the heap and garbage collection is correct?","options":["New objects go straight into the old generation","Metaspace is the largest part of the heap","Minor GC cleans the young generation quickly","Full GC never pauses the application"],"correct":2,"explanation":"New objects start in the young generation (Eden and Survivor), minor GC cleans it quickly, and major or full GC cleans the old generation more slowly and may pause the app. Metaspace is outside the heap."},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"JVM basics","question":"A trading app needs very short GC pauses. Which collectors does the lesson name for that?","options":["G1, because it has been the default since Java 9","ZGC and Shenandoah, which give very short pauses","Parallel and Serial, which stop all threads at once","Minor GC and full GC, which are two separate collectors"],"correct":1,"explanation":"G1 is the default collector since Java 9; the lesson names ZGC and Shenandoah for very short pauses."},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Tools and a quick summarizer","question":"You want a quick automatic analysis of a dump without installing anything. Which option from the lesson fits?","options":["Uploading the dump to fastThread.io","Eclipse MAT's Leak Suspects report","Running jstat -gcutil on the dump file","Opening it in GCViewer"],"correct":0,"explanation":"fastThread.io analyses an uploaded thread dump. IBM TMDA, VisualVM, JDK Mission Control or plain grep also work; MAT and GCViewer are for heap dumps and GC logs."},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Common findings","question":"Throughput caps at 5 TPS no matter how many users you add. What do the thread dumps most likely show?","options":["Every thread RUNNABLE in a different method","\"Found one Java-level deadlock\" in each dump","Every thread WAITING idle in the pool","Every thread BLOCKED on one synchronized method"],"correct":3,"explanation":"A fixed TPS cap that doesn't move with more users is a serialized resource; the lesson's use case 1 shows every thread BLOCKED on one synchronized method."},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Interview questions","question":"Which approach matches the lesson's answer to \"How do you analyze a thread dump?\"","options":["Take several dumps, group by state, look for locks, deadlocks, pool waits, repeated stacks","Read one dump top to bottom and fix the first stack trace you see","Count the threads, and if there are more than 200, raise the heap size","Upload it to GCeasy and read the throughput and pause figures"],"correct":0,"explanation":"Take several dumps a few seconds apart, group threads by state, look for BLOCKED threads on one lock, deadlocks, pool waits and repeated RUNNABLE stacks, then map them to code."},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Taking thread dumps","question":"Which statement about taking thread dumps is FALSE?","options":["jcmd <pid> Thread.print writes the dump to your redirect","jstack -l <pid> also prints lock information","kill -3 prints to the application's stdout","A thread dump stops the app for minutes and holds all objects"],"correct":3,"explanation":"A thread dump is a snapshot of every thread's state and stack. Copying every object is what a heap dump does; thread dumps are quick and cheap."},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Thread states","question":"Under load, 120 threads are WAITING in HikariPool.getConnection. How does the lesson classify this?","options":["Normal idle pool threads, nothing to do","A problem: threads waiting on a connection pool","A deadlock between the pool and Tomcat","A hot loop inside the Hikari driver code"],"correct":1,"explanation":"The lesson separates idle pool threads (normal) from threads waiting on a connection pool (a problem: pool exhaustion, usually caused by slow queries)."},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Common findings","question":"A dump shows about 90 threads RUNNABLE in SocketInputStream.read to the same partner host. Which fix is NOT on the lesson's list?","options":["Making the call synchronized","Caching the partner's answers","Adding timeouts to the call","Fixing the partner service itself"],"correct":0,"explanation":"For slow downstream calls the lesson lists timeouts, caching, async calls or fixing the downstream service. A synchronized call would add lock contention on top."},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"Taking thread dumps","question":"What does the lesson say thread dumps add to a performance tester's toolbox?","options":["They replace load testing, because they show capacity directly","They measure the client-side page time under load","They show how much memory each object keeps alive","They turn \"it is slow\" into \"this lock is why\""],"correct":3,"explanation":"Thread dumps are the fastest way to see what a slow Java application is actually doing, taking you from \"it is slow\" to the exact lock, pool or call."},
    {"topic":"jvm-basics-and-thread-dump-analysis","section":"JVM basics","question":"How does the lesson describe request handling in a typical Java web server?","options":["Every request starts its own JVM, which exits when it is done","Each request gets its own heap, so requests can't affect each other","All requests share one thread, which handles them in strict order","Each request runs on a pool thread; when all are busy, requests queue"],"correct":3,"explanation":"A web server such as Tomcat has a thread pool (for example maxThreads=200). Each request runs on one of its threads, and when they are all busy new requests wait in a queue."},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Typical causes","question":"A pool of 2 threads runs these 10 tasks and then sits idle. How many of the 1 MB arrays are still reachable?","options":["10, all held by the two threads' lists","2, one per pool thread","0, because each task has finished","5, half of them after the first GC"],"correct":0,"explanation":"Pooled threads never die, so their ThreadLocal lists live on and keep every array added to them: all 10 MB stay reachable. ThreadLocal values in pooled threads are one of the lesson's typical leak causes.","code":"import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    static final ThreadLocal<List<byte[]>> BUF = ThreadLocal.withInitial(ArrayList::new);\n\n    public static void main(String[] args) throws Exception {\n        ExecutorService pool = Executors.newFixedThreadPool(2);\n        for (int i = 0; i < 10; i++) {\n            pool.submit(() -> { BUF.get().add(new byte[1_000_000]); });\n        }\n        // no task ever calls BUF.remove(); the pool threads stay alive\n    }\n}"},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Typical causes","question":"Each call to /watch subscribes a listener. Roughly how much memory do the listeners keep alive after 10,000 calls?","options":["About 500 MB, 50 KB for each of the 10,000 listeners","About 50 KB, only the last request's context","Nothing, because each context dies with its request","About 5 MB, because the GC frees nine in every ten"],"correct":0,"explanation":"Each lambda captures its 50 KB context and the static list keeps every lambda: 10,000 × 50,000 bytes = 500 MB. Listeners that are never removed are a typical leak cause.","code":"class PriceFeed {\n    static final List<Consumer<Double>> LISTENERS = new ArrayList<>();\n    static void subscribe(Consumer<Double> l) { LISTENERS.add(l); }\n}\n\n@GetMapping(\"/watch\") String watch() {\n    byte[] context = new byte[50_000];          // per-request context\n    PriceFeed.subscribe(price -> render(context, price));\n    return \"ok\";\n}\n// nothing ever calls LISTENERS.remove(...)"},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Hands-on lab: find the leak","question":"The lab app runs with -Xmx512m. About how many /leak calls does it take for CACHE alone to fill the whole heap?","options":["About 5,400","About 512","About 54,000","About 5,100,000"],"correct":0,"explanation":"512 × 1024 × 1024 = 536,870,912 bytes ÷ 100,000 ≈ 5,369 calls. In practice the error comes a little earlier, because the rest of the app also needs heap.","code":"// /leak: memory that is never released\nstatic final List<byte[]> CACHE = new ArrayList<>();\n@GetMapping(\"/leak\") String leak() { CACHE.add(new byte[100_000]); return \"ok\"; }\n\n// start flags\n// -Xmx512m -Xlog:gc*:file=gc.log -XX:+HeapDumpOnOutOfMemoryError\n// 512 MB here means 512 x 1024 x 1024 bytes\n// JMeter: 20 users on /leak until OutOfMemoryError"},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Analysis with Eclipse MAT","question":"In this Dominator Tree, which object should the leak investigation start from?","options":["char[] @ 0xf000, because its shallow heap is by far the largest","ArrayList @ 0xe1a0, because it keeps about 432 MB alive","byte[100000] @ 0xe2c0, because it is the first byte array listed","SessionStore, because session objects are a typical cause"],"correct":1,"explanation":"Retained heap is what matters for leaks: the 24-byte ArrayList keeps about 432 MB alive. The char[] is big on its own but retains only itself.","code":"Dominator Tree (sorted by Retained Heap)\nClass Name                                   Shallow Heap   Retained Heap\njava.util.ArrayList @ 0xe1a0  (CACHE)                  24     431,882,280\n  java.lang.Object[] @ 0xe1b0                      21,616     431,882,256\n    byte[100000] @ 0xe2c0                         100,016         100,016\n    byte[100000] @ 0xe2d8                         100,016         100,016\nchar[] @ 0xf000  (one large String)            48,000,016      48,000,016\ncom.shop.SessionStore @ 0xe9f0                         32      12,400,120\norg.apache.catalina.loader.ParallelWebappClassLoader       96       9,120,448"},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Analysis with Eclipse MAT","question":"What is the retained heap of A, in bytes?","options":["3,540","1,540","40","3,556"],"correct":1,"explanation":"Collecting A frees A, B and E (40 + 1,000 + 500 = 1,540). C stays alive because D still references it; 40 is A's shallow heap.","code":"Object graph (shallow sizes in bytes)\n  A (40)  -> B (1,000)\n  A (40)  -> C (2,000)\n  B       -> E (500)\n  D (16)  -> C\n\nD is reachable from a GC root through another path.\nNothing else points to A, B, C or E.\nRetained heap = memory freed if that object were collected."},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"GC log analysis","question":"What GC throughput does this GCeasy summary show, and does it meet the lesson's goal?","options":["97%, so it meets the over-95% goal","93%, which is below the over-95% goal","7%, which is below the 10% warning level","99%, because only full GCs count"],"correct":1,"explanation":"Throughput is the time not spent in GC: 1 − 252 ÷ 3,600 = 0.93, so 93%, under the lesson's over-95% target. The rising heap after GC also shows a leak staircase.","code":"GCeasy summary, soak test, 1 hour\n  Duration of the log ........... 3,600 s\n  Total GC pause time ........... 252 s\n  Max pause ..................... 1.9 s\n  Number of full GCs ............ 41\n  Heap after GC ................. rising from 210 MB to 470 MB\n  Heap max ...................... 512 MB\n  Collector ..................... G1"},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"The leak signature","question":"These are the full GC lines of a soak test at constant load. What do they show, and what comes next?","options":["Normal tuning noise; the heap will settle down soon","A healthy app; full GCs are freeing hundreds of MB","A leak: heap after GC climbs, GCs come faster, OOM is next","A disk problem, because each pause takes longer"],"correct":2,"explanation":"The heap after each full GC rises in a staircase (210 to 509 MB), the gaps between full GCs shrink and response times grow: the lesson's leak signature. The next step is OutOfMemoryError: Java heap space.","code":"[ 600s] Pause Full (G1 Compaction Pause) 498M->210M(512M) 0.61s\n[1500s] Pause Full (G1 Compaction Pause) 505M->262M(512M) 0.74s\n[2200s] Pause Full (G1 Compaction Pause) 507M->318M(512M) 0.88s\n[2700s] Pause Full (G1 Compaction Pause) 509M->371M(512M) 1.02s\n[3050s] Pause Full (G1 Compaction Pause) 510M->428M(512M) 1.21s\n[3250s] Pause Full (G1 Compaction Pause) 511M->486M(512M) 1.43s\n[3330s] Pause Full (G1 Compaction Pause) 512M->509M(512M) 1.70s\nJMeter: response times grew from 300 ms to 2.4 s over the same hour"},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Taking a heap dump","question":"An engineer plans to take this heap dump in production during the evening peak. Which statement is correct?","options":["The dump is small and instant, so peak time is fine","The dump holds only class names, so sharing it is safe","The app pauses while a heap-sized file is written, and /tmp lacks room","jcmd can't dump a heap larger than 8 GB, so jmap is needed"],"correct":2,"explanation":"A dump pauses the app while it is written (every in-flight request waits), the file is about the size of the heap (around 14 GB here, more than /tmp has), and it holds sensitive data, so it shouldn't go to a shared drive.","code":"$ jcmd 4211 GC.heap_dump /tmp/app.hprof\n\nApp JVM ............. -Xmx16g, heap in use about 14 GB\nDisk free on /tmp ... 9 GB\nTraffic ............. evening peak, 1,800 requests per second\nApp data ............ customers' names, addresses and card tokens\nPlan ................ copy app.hprof to a shared team drive\nGoal ................ find what fills the heap at peak"},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Analysis with Eclipse MAT","question":"What does this Path to GC Roots tell you?","options":["The list is only reachable through weak references","The JVM has a bug, because a static list should be collected","The thread \"main\" created the arrays and must be stopped","A static field CACHE holds the list, so the GC can't free it"],"correct":3,"explanation":"A static field keeps the list reachable from a GC root for as long as the class is loaded, so every array added stays alive. Bounding it or adding eviction is the fix.","code":"Path to GC Roots (excluding weak references)\njava.util.ArrayList @ 0xe1a0                                  retained 431,882,280\n'- CACHE  class com.shop.LeakController @ 0xc0f0   (static field)\n   '- <classes> of org.apache.catalina.loader.ParallelWebappClassLoader\n      '- contextClassLoader of Thread \"main\"   (GC root)\n\nLeakController.java\n   static final List<byte[]> CACHE = new ArrayList<>();\n   CACHE.add(new byte[100_000]);   // in every /leak call, never removed"},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Analysis with Eclipse MAT","question":"Two dumps were taken an hour apart during a soak test. What grew?","options":["OrderDto, about 600,000 more, held in HashMap entries","byte[], because it uses the most memory in both dumps","String, because there are the most String objects","Nothing; the totals are within normal noise"],"correct":0,"explanation":"Comparing two dumps shows what grew: 600,000 more OrderDto objects (+150 MB) and 600,000 more HashMap nodes, so a map is keeping orders. byte[] is large but almost flat.","code":"Class histogram (load was the same in both hours)\n   10:00 dump          11:00 dump\nobjects      MB     objects      MB    type\n 41,200     180      41,900     185    byte[]\n 12,000       3     612,000     153    com.shop.OrderDto\n150,000       7     750,000      36    java.util.HashMap$Node\n 20,100       9      20,300       9    java.lang.Object[]\n300,000      24     302,000      24    java.lang.String"},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Typical causes","question":"Events arrive at 1,000 per second, but the consumer handles only 600 per second. How many events are queued after 60 seconds?","options":["600","36,000","24,000","60,000"],"correct":2,"explanation":"The queue grows by 1,000 − 600 = 400 events per second, so 24,000 after 60 s, and it keeps growing with no limit. Unbounded queues are a typical leak cause.","code":"static final BlockingQueue<Event> QUEUE = new LinkedBlockingQueue<>();   // no capacity\n\n@PostMapping(\"/events\") String receive(@RequestBody Event e) {\n    QUEUE.add(e);                 // 1,000 per second under load\n    return \"accepted\";\n}\n\n// one consumer thread\nwhile (true) { handle(QUEUE.take()); }   // 600 per second\n// the queue starts empty"},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Typical causes","question":"Memory spikes every time this endpoint is called. Which typical cause from the lesson is it?","options":["A static map used as a cache with no eviction","A ThreadLocal value left in a pooled thread","A listener that is registered and never removed","Loading a whole result set into memory per request"],"correct":3,"explanation":"Every call loads 2.1 million orders to return 20. Heap after GC stays flat, so it isn't a leak, but loading whole result sets into memory is on the lesson's list of memory problems.","code":"@GetMapping(\"/users/{id}/orders\")\nList<Order> recentOrders(@PathVariable long id) {\n    List<Order> all = orderRepository.findAll();     // 2.1 million rows\n    return all.stream()\n              .filter(o -> o.getUserId() == id)\n              .sorted(Comparator.comparing(Order::getCreatedAt).reversed())\n              .limit(20)\n              .toList();\n}\n// heap after GC is flat between calls"},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Typical causes","question":"Each login stores the full catalog in the session. How much heap do 3,000 active sessions hold for it?","options":["About 12 GB, a separate copy per session","About 4 MB, because the catalog is shared","About 6 MB, the 2 KB users times 3,000","About 120 GB, because of the 30-minute timeout"],"correct":0,"explanation":"Each session holds its own catalog: 3,000 × 4 MB = 12,000 MB, about 12 GB (the users add only about 6 MB). Session objects that are too large are a typical cause.","code":"@PostMapping(\"/login\")\nString login(HttpSession session, @RequestBody Credentials c) {\n    User u = auth.check(c);\n    session.setAttribute(\"user\", u);                         // about 2 KB\n    session.setAttribute(\"catalog\", catalogService.loadAll()); // about 4 MB\n    return \"redirect:/home\";\n}\n// session timeout: 30 minutes\n// active sessions at peak: 3,000"},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Taking a heap dump","question":"The app died overnight but there is no .hprof file anywhere. Which change makes the next crash leave one?","options":["Add -Xlog:gc*:file=gc.log so the dump is logged","Change HeapDumpPath to /tmp, the only allowed folder","Raise -Xmx to 4g so the dump fits in the heap","Add -XX:+HeapDumpOnOutOfMemoryError to the flags"],"correct":3,"explanation":"HeapDumpPath only says where a dump goes; -XX:+HeapDumpOnOutOfMemoryError is what writes one automatically on OutOfMemoryError.","code":"# start command\njava -Xms2g -Xmx2g -XX:+UseG1GC -Xlog:gc*:file=gc.log \\\n     -XX:HeapDumpPath=/var/dumps -jar shop.jar\n\n# last lines of the app log\njava.lang.OutOfMemoryError: Java heap space\n    at java.base/java.util.Arrays.copyOf(Arrays.java:3512)\n\n$ ls /var/dumps\n$"},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"GC log analysis","question":"Which statement fits this GCeasy report?","options":["A leak: the heap after GC staircase is clear","No leak, but a few long pauses that hit the users at that moment","Throughput is below the 95% goal, so GC is the main problem","The heap is too small, because it is only 300 MB used"],"correct":1,"explanation":"Throughput is over 95% and heap after GC is flat, so there's no leak. The lesson also checks the maximum pause: 3.2 s full GCs during the report job cause the spikes.","code":"GCeasy report, 4-hour soak test\n  Throughput ............. 98.6%\n  Max pause .............. 3.2 s\n  Avg pause .............. 45 ms\n  Heap after GC .......... flat at about 300 MB of 2 GB\n  Full GCs ............... 3, all during the nightly report job\n  Response times ......... stable, except spikes during those 3 pauses\n  Collector .............. G1, -Xmx2g"},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Analysis with Eclipse MAT","question":"MAT's Leak Suspects report says this. What is the next step in the lesson's method?","options":["Restart the app, because the suspect is gone after a restart","Open Path to GC Roots for the list to see who holds it","Sort by shallow heap to find the biggest single object","Delete the .hprof file, because suspects are always false alarms"],"correct":1,"explanation":"The suspect says what is big; Path to GC Roots (excluding weak references) shows who holds it, for example a static field. Shallow heap would hide the problem.","code":"Problem Suspect 1\nOne instance of \"java.util.ArrayList\" loaded by \"jdk.internal.loader.ClassLoaders$AppClassLoader\"\noccupies 431,882,280 (84.36%) bytes.\nThe memory is accumulated in one instance of \"java.lang.Object[]\",\nloaded by the same loader, which occupies 431,882,256 (84.36%) bytes.\n\nKeywords\n  java.util.ArrayList\n  java.lang.Object[]"},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Typical causes","question":"Why does this report cache leak, even though the code looks like a normal cache?","options":["HashMap can't hold more than 65,536 entries, so it overflows","computeIfAbsent builds the report again on every call","Each day adds a key per user and nothing ever evicts old ones","LocalDate keys are weak, so the map is cleared too often"],"correct":2,"explanation":"The key includes the date, so every user gets a new entry every day, and a static map with no eviction keeps them all: about 4 GB a day (200,000 × 20 KB). Bound the size or evict old entries.","code":"static final Map<String, Report> CACHE = new HashMap<>();\n\nReport daily(String userId, LocalDate day) {\n    return CACHE.computeIfAbsent(userId + \":\" + day, k -> build(userId, day));\n}\n\n// 200,000 users open their daily report once a day\n// the app is restarted once a month\n// a Report is about 20 KB"},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Hands-on lab: find the leak","question":"A bounded version of the lab's CACHE is tried on its own. What does this program print?","options":["5000 true true","1000 true false","1000 false true","1001 false true"],"correct":2,"explanation":"removeEldestEntry drops the oldest entry once the size passes 1,000, so only k4000 to k4999 remain. Unlike the lab's CACHE, this cache has eviction, so its memory is bounded.","code":"import java.util.*;\n\npublic class Main {\n    static final int MAX = 1000;\n    static final Map<String, String> CACHE = new LinkedHashMap<>(16, 0.75f, true) {\n        @Override protected boolean removeEldestEntry(Map.Entry<String, String> e) { return size() > MAX; }\n    };\n    public static void main(String[] args) {\n        for (int i = 0; i < 5000; i++) CACHE.put(\"k\" + i, \"v\" + i);\n        CACHE.get(\"k4000\");\n        System.out.println(CACHE.size() + \" \" + CACHE.containsKey(\"k3999\") + \" \" + CACHE.containsKey(\"k4000\"));\n    }\n}"},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Typical causes","question":"An unbounded event queue is replaced with this. What does it print?","options":["10000 15000 10000","25000 0 25000","10000 15000 0","25000 0 10000"],"correct":0,"explanation":"The queue holds at most 10,000 items; with no consumer, offer() returns false for the other 15,000 instead of letting the queue grow without limit.","code":"import java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        BlockingQueue<String> queue = new ArrayBlockingQueue<>(10_000);\n        int accepted = 0, rejected = 0;\n        for (int i = 0; i < 25_000; i++) {\n            if (queue.offer(\"event-\" + i)) accepted++; else rejected++;\n        }\n        System.out.println(accepted + \" \" + rejected + \" \" + queue.size());\n    }\n}"},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Taking a heap dump","question":"At minute 30 of the load test every request stalls for about 8 seconds. What explains it?","options":["A full GC that the heap dump avoided","The heap dump paused the app while it was written","JMeter's own GC, because its results file grew","A leak, because response times went up"],"correct":1,"explanation":"A heap dump pauses the app while it is written, seconds or more on a big heap, so every request in flight waits. Here the 6 GB dump took about 8 seconds.","code":"JMeter, Response Times Over Time (p95, 10 s buckets)\n  29:40   310 ms\n  29:50   320 ms\n  30:00   8,240 ms\n  30:10   7,900 ms\n  30:20   330 ms\nOps log 30:01  jcmd 4211 GC.heap_dump /data/app.hprof   (heap 6 GB)\nOps log 30:09  Dumped heap: 6.1 GB written to /data/app.hprof"},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"GC log analysis","question":"Within this 20-second window, roughly what is the GC throughput?","options":["70%, which meets the over-95% goal","93%, just below the over-95% goal","35%, which is the share of GC time","65%, far below the over-95% goal"],"correct":3,"explanation":"The pauses add up to 1 + 0.5 + 2 + 0.5 + 2 + 1 = 7 s of 20 s, so throughput is 13 ÷ 20 = 65%. 35% is the GC share, the opposite number.","code":"[100.0s] Pause Young (Normal) 1.0s\n[103.0s] Pause Young (Normal) 0.5s\n[106.0s] Pause Full (G1 Compaction Pause) 2.0s\n[110.0s] Pause Young (Normal) 0.5s\n[113.0s] Pause Full (G1 Compaction Pause) 2.0s\n[117.0s] Pause Young (Normal) 1.0s\nWindow: 100.0 s to 120.0 s, no other pauses\nThroughput = time not spent in GC"},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Hands-on lab: find the leak","question":"These are the heap values right after each GC, watched in VisualVM. Which run shows a leak?","options":["Run A, because the values go up and down","Run C, because it uses the most heap","Run B, because the floor keeps climbing","None, since all stay under 512 MB"],"correct":2,"explanation":"A leak shows as heap after GC that keeps rising and never drops. Run B grows about 46 MB a minute and will hit 512 MB soon; A wobbles and C is high but flat.","code":"Heap after GC (MB), one value per minute, 20 users\n           1    2    3    4    5    6    7    8\nRun A:   120  135  118  131  122  129  119  133\nRun B:   120  168  214  259  306  351  399  446\nRun C:   300  302  301  303  300  302  301  302\n-Xmx512m in every run\nRuns A and C use /home; run B uses /leak\nLoad is the same in all three runs"},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Typical causes","question":"Which version stops this ThreadLocal from leaking in pooled request threads?","options":["Version 1, because the next request overwrites the value","Version 2, because remove() runs even when process throws","Version 3, because setting null clears the value at once","None, because ThreadLocals in pools can't be cleaned up"],"correct":1,"explanation":"Pooled threads live on, so their ThreadLocal values stay unless removed. Only version 2 removes it on every path; version 3 skips the clean-up when process throws.","code":"static final ThreadLocal<UserContext> CTX = new ThreadLocal<>();\n\n// Version 1\nvoid handle(Request r) { CTX.set(load(r)); process(r); }\n\n// Version 2\nvoid handle(Request r) { CTX.set(load(r)); try { process(r); } finally { CTX.remove(); } }\n\n// Version 3\nvoid handle(Request r) { CTX.set(load(r)); process(r); CTX.set(null); }\n// process(r) can throw an exception"},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Hands-on lab: find the leak","question":"The crash produced no usable dump. Why?","options":["The flag only works when -Xms and -Xmx differ","Heap dumps are never written for \"Java heap space\" errors","A dump is about the size of the heap, and /tmp has only 1.9 GB free","The GC log flag stops the heap dump from being written"],"correct":2,"explanation":"The file is about the size of the heap (up to 4 GB here), so the dump path needs that much free space. Point HeapDumpPath at a disk with room.","code":"java -Xms4g -Xmx4g -Xlog:gc*:file=gc.log \\\n     -XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/tmp -jar shop.jar\n\n$ df -h /tmp\nFilesystem  Size  Used  Avail  Mounted on\ntmpfs       2.0G  0.1G  1.9G   /tmp\n\nApp log: java.lang.OutOfMemoryError: Java heap space\nApp log: Dumping heap to /tmp/java_pid4211.hprof ... (failed: No space left on device)"},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"GC log analysis","question":"Which before/after pair proves the leak fix in the lab's RCA?","options":["Max pause fell, which proves the CACHE list was removed","Heap after GC turned flat and the run finished without an OOM","Throughput went up, which proves the heap was increased","Full GCs went to zero, so the GC log is no longer needed"],"correct":1,"explanation":"The leak's evidence was heap after GC rising until OutOfMemoryError; the fix is proven when that trend turns flat and the soak test completes. Better throughput and pauses follow from it.","code":"GCeasy, 2-hour soak, same load       Before fix        After fix\n  Throughput .....................     88.4%             98.7%\n  Max pause ......................     2.9 s             0.21 s\n  Heap after GC trend ............     rising            flat\n  Full GCs .......................     214               0\n  Run ended with .................     OutOfMemoryError  normal finish\nHeap -Xmx512m in both runs\nFix: CACHE replaced by a bounded cache with eviction"},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Interview questions","question":"What is a memory leak in Java, given that it has a garbage collector?","options":["Objects the GC forgets to scan because they are too old","Objects allocated faster than the young generation can be cleaned","Memory used by native code, which the JVM can never see","Objects no longer needed but still referenced, so they can't be freed"],"correct":3,"explanation":"The GC only frees unreachable objects. Static collections, listeners and ThreadLocals keep unneeded objects referenced, so they pile up."},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Interview questions","question":"Shallow or retained heap: which one matters when hunting a leak, and why?","options":["Shallow, because it is the object's own size in bytes","Retained, because it counts only the object's own fields","Shallow, because MAT sorts the Dominator Tree by it","Retained, because it shows how much memory an object keeps alive"],"correct":3,"explanation":"Shallow heap is the object's own size; retained heap is what would be freed if it were collected. A small list can retain gigabytes."},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Interview questions","question":"Response time grows steadily through a soak test. Which plan matches the lesson's answer?","options":["Check heap after GC and GC logs, compare two heap dumps, check thread dumps","Raise -Xmx and rerun; if it lasts longer, the problem is solved","Take one heap dump at the very start of the test and open it in MAT","Restart the app every hour so the slowdown never becomes visible"],"correct":0,"explanation":"Look for the leak staircase in heap after GC and the GC logs, take heap dumps at two points and compare them in MAT, and check thread dumps for growing pools or contention."},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Analysis with Eclipse MAT","question":"In which order does the lesson work through a heap dump in MAT?","options":["Path to GC Roots, then Leak Suspects, then delete the dump","Compare with a thread dump, then sort strings by length","Dominator Tree by shallow heap, then the GC log, then restart","Leak Suspects, Dominator Tree by retained heap, Path to GC Roots"],"correct":3,"explanation":"Run Leak Suspects, read the Dominator Tree for retained heap, then use Path to GC Roots (excluding weak references) to see who holds the big object; compare two dumps to see what grew."},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Analysis with Eclipse MAT","question":"Why does the lesson exclude weak references when using Path to GC Roots?","options":["Weakly held objects can be freed, so they don't explain the leak","Weak references are the main cause of memory leaks","Weak references make MAT crash on large dumps","Weak references are stored outside the heap in Metaspace"],"correct":0,"explanation":"The point is to find the strong reference chain keeping the object alive. Weak references don't stop the GC, so they would only add noise."},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Taking a heap dump","question":"Which statement about heap dumps is FALSE?","options":["jcmd <pid> GC.heap_dump writes one to a file you name","The file is about the size of the heap","It may contain passwords and personal data","Taking one has no effect on requests in flight"],"correct":3,"explanation":"The app pauses while the dump is written, seconds or more on a big heap, so every in-flight request waits."},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"The leak signature","question":"Which pattern is the lesson's leak signature in a soak test?","options":["Heap usage that rises and falls in a regular sawtooth","One long GC pause at the start, then flat memory","Heap after each full GC rising in a staircase, with GC more frequent","High CPU from the first minute, with flat response times"],"correct":2,"explanation":"The staircase in heap after full GC, GC running more and more often, growing response times and finally OutOfMemoryError: Java heap space."},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Typical causes","question":"Which of these is NOT on the lesson's list of typical leak causes?","options":["Static maps used as caches with no eviction","ThreadLocal values in pooled threads","Short-lived objects in the young generation","Unbounded queues"],"correct":2,"explanation":"Short-lived objects are what minor GC cleans up quickly; they're normal. Static caches, listeners, ThreadLocals, unbounded queues, large sessions and whole result sets are the listed causes."},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"GC log analysis","question":"What three things does the lesson check in a GC log in GCeasy or GCViewer?","options":["Thread states, lock addresses and any deadlocks","Throughput, the maximum pause and the heap-after-GC trend","Retained heap, shallow heap and the paths to GC roots","LCP, INP and CLS for each page under the test load"],"correct":1,"explanation":"Throughput (time not in GC, aim for over 95%), the maximum pause, and the heap-after-GC trend. Thread states belong to thread dumps and retained heap to heap dumps."},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Analysis with Eclipse MAT","question":"Why compare two heap dumps taken an hour apart in a soak test?","options":["To see which objects grew between the two points","MAT can only open dumps in pairs","One dump is always corrupted, so two are needed","To average the shallow heap of all objects"],"correct":0,"explanation":"A single dump shows what is big; two dumps an hour apart show what is growing, which is what a leak does."},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"The leak signature","question":"The app throws OutOfMemoryError: Java heap space after 5 hours of a soak test. Which statement is correct?","options":["Likely a leak: unneeded objects stayed referenced until the heap filled","The heap was simply too small; more -Xmx always fixes it","The garbage collector stopped running after a few hours","Only Metaspace can cause this message, not the heap"],"correct":0,"explanation":"In a soak test this is the end of the leak signature: referenced but unneeded objects pile up until the heap is full. More heap only delays it."},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Taking a heap dump","question":"Which flag makes the JVM write a heap dump on its own when it runs out of heap?","options":["-Xlog:gc*:file=gc.log","-XX:MaxGCPauseMillis=200","-XX:+UseG1GC","-XX:+HeapDumpOnOutOfMemoryError"],"correct":3,"explanation":"-XX:+HeapDumpOnOutOfMemoryError writes the dump on OutOfMemoryError (to HeapDumpPath). The others set GC logging, the pause goal and the collector."},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Typical causes","question":"Why can a Java app with a garbage collector still run out of memory in production?","options":["The garbage collector is turned off in production by default","The GC can't free objects that are still referenced, needed or not","The garbage collector only runs while the app is idle","Java frees memory only when the app is restarted"],"correct":1,"explanation":"The GC frees only unreachable objects. A static map holding every entry keeps 2 GB alive forever, as in the lesson's use case 2."},
    {"topic":"heap-dumps-memory-leaks-and-gc-logs","section":"Hands-on lab: find the leak","question":"Which root-cause line belongs in the lab's RCA for the /leak endpoint?","options":["\"The heap is too small; 512 MB can't serve 20 users\"","\"The garbage collector failed to free the byte arrays\"","\"Static CACHE list keeps every 100 KB array; nothing removes them\"","\"Too many full GCs; G1 should be replaced by ZGC\""],"correct":2,"explanation":"The evidence (Leak Suspects, Path to GC Roots, the GC staircase) points to the static CACHE holding every array. The GC is working correctly; it may not free referenced objects."},
  ] as MasterSeedQuestion[]).map(retireFirst(120)),
};
