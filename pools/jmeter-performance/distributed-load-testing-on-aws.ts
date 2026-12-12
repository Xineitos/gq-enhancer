import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "distributed-load-testing-on-aws",
  "idPrefix": "jm.dist",
  "questions": [
    {
      "section": "When one machine is not enough",
      "question": "Roughly how many threads can one tuned load generator handle?",
      "options": ["Millions, given enough RAM", "A few hundred to a couple of thousand", "Exactly 10 per CPU core", "Unlimited in CLI mode with tuning"],
      "correct": 1,
      "explanation": "Depends on script weight."
    },
    {
      "section": "When one machine is not enough",
      "question": "Which sign shows a single generator is saturated?",
      "options": [
        "JMeter CPU over 70 to 80%",
        "Server idle and fast",
        "Low JMeter CPU",
        "Zero errors"
      ],
      "correct": 0,
      "explanation": "Generator limit."
    },
    {
      "section": "When one machine is not enough",
      "question": "Target TPS isn't reached while the server is idle. What's likely?",
      "options": ["The load generator is the bottleneck", "The server is overloaded already", "The test is running perfectly", "Think time is set to zero"],
      "correct": 0,
      "explanation": "Scale out generators."
    },
    {
      "section": "When one machine is not enough",
      "question": "Which other generator signs indicate saturation?",
      "options": ["Low memory use on the generator", "Its own GC pauses, network saturation", "Fast response times from the app", "Only a few active threads"],
      "correct": 1,
      "explanation": "Generator health."
    },
    {
      "section": "Distributed architecture",
      "question": "What is the controller's role?",
      "options": ["Runs the database for the test", "Hosts the application under test", "Records the scripts for workers", "Sends the plan, collects results"],
      "correct": 3,
      "explanation": "Formerly master."
    },
    {
      "section": "Distributed architecture",
      "question": "What protocol connects controller and workers?",
      "options": [
        "FTP",
        "Java RMI",
        "SMTP",
        "WebSocket"
      ],
      "correct": 1,
      "explanation": "Remote Method Invocation."
    },
    {
      "section": "Distributed architecture",
      "question": "3 workers × 200 threads gives how many users?",
      "options": [
        "200",
        "3",
        "203",
        "600"
      ],
      "correct": 3,
      "explanation": "Each worker runs the full count."
    },
    {
      "section": "Distributed architecture",
      "question": "4 workers and 250 threads per Thread Group give?",
      "options": [
        "250",
        "1,000",
        "62",
        "254"
      ],
      "correct": 1,
      "explanation": "4 × 250."
    },
    {
      "section": "Distributed architecture",
      "question": "5 workers × 1,000 threads gives?",
      "options": [
        "1,000",
        "200",
        "6,000",
        "5,000"
      ],
      "correct": 3,
      "explanation": "5 × 1,000."
    },
    {
      "section": "Distributed architecture",
      "question": "What were controller and worker formerly called?",
      "options": [
        "Client and host",
        "Leader and follower",
        "Master and slave",
        "Server and agent"
      ],
      "correct": 2,
      "explanation": "Old names."
    },
    {
      "section": "Distributed architecture",
      "question": "Where do results go in distributed mode?",
      "options": [
        "Lost",
        "To each worker only",
        "Back to the controller",
        "To the target server"
      ],
      "correct": 2,
      "explanation": "Streamed back."
    },
    {
      "section": "Setup rules",
      "question": "Must all machines run the same JMeter and Java versions?",
      "options": [
        "Yes, plus the same plugins",
        "No",
        "Only Java must match",
        "Only plugins must match"
      ],
      "correct": 0,
      "explanation": "Avoid mismatches."
    },
    {
      "section": "Setup rules",
      "question": "Are CSV files copied from controller to workers?",
      "options": ["Yes — copied automatically", "Only files under 1 MB", "Only when running on AWS", "No — copy them to each worker"],
      "correct": 3,
      "explanation": "Common mistake."
    },
    {
      "section": "Setup rules",
      "question": "Why split CSV data across workers?",
      "options": ["To save disk on each worker", "JMeter requires split files", "So workers don't reuse users", "To speed up RMI traffic"],
      "correct": 2,
      "explanation": "Unique data."
    },
    {
      "section": "Setup rules",
      "question": "Default RMI registry port?",
      "options": [
        "8080",
        "22",
        "443",
        "1099"
      ],
      "correct": 3,
      "explanation": "RMI port."
    },
    {
      "section": "Setup rules",
      "question": "Which properties fix the RMI ports?",
      "options": ["server.rmi.localport, client.rmi.localport", "http.port and https.port in properties", "jmeter.port and jmeter.rmi.port", "rmi.random=false on each worker"],
      "correct": 0,
      "explanation": "Fixed ports for firewalls."
    },
    {
      "section": "Setup rules",
      "question": "How do you create the RMI keystore?",
      "options": [
        "keytool only on workers",
        "bin/create-rmi-keystore.sh",
        "It isn't needed ever",
        "Download from AWS"
      ],
      "correct": 1,
      "explanation": "Then copy to all machines."
    },
    {
      "section": "Setup rules",
      "question": "When is server.rmi.ssl.disable=true acceptable?",
      "options": [
        "Inside a private network only",
        "Always",
        "On the public internet",
        "In production always"
      ],
      "correct": 0,
      "explanation": "Security."
    },
    {
      "section": "Setup rules",
      "question": "Which command starts a worker?",
      "options": [
        "bin/jmeter -n",
        "bin/jmeter-server",
        "jmeter-gui",
        "java -jar worker"
      ],
      "correct": 1,
      "explanation": "Server mode."
    },
    {
      "section": "Setup rules",
      "question": "How does the controller target workers?",
      "options": [
        "-W workers",
        "-R ip1,ip2,ip3",
        "-t workers",
        "--hosts"
      ],
      "correct": 1,
      "explanation": "Remote hosts."
    },
    {
      "section": "Setup rules",
      "question": "Difference between -J and -G?",
      "options": ["-J sets locally; -G sends to workers", "They're identical options", "-G sets locally; -J sends to workers", "-J is only for GUI mode"],
      "correct": 0,
      "explanation": "Global properties."
    },
    {
      "section": "Setup rules",
      "question": "Why use private IPs in the same VPC?",
      "options": ["Lower latency, fewer firewall issues, not exposed", "They're shorter and easier to type in commands", "JMeter refuses to use public IP addresses", "Public IPs are billed per test that's run"],
      "correct": 0,
      "explanation": "Network design."
    },
    {
      "section": "Setup rules",
      "question": "Why set -Djava.rmi.server.hostname on workers?",
      "options": ["So RMI advertises a reachable address", "To set the worker's heap size", "To pick the Java version", "To set the thread count"],
      "correct": 0,
      "explanation": "Hostname issues."
    },
    {
      "section": "AWS essentials",
      "question": "Which EC2 family suits load generators?",
      "options": [
        "Storage optimized only",
        "Burstable t2.nano",
        "Compute optimized (c6i/c7i)",
        "GPU instances"
      ],
      "correct": 2,
      "explanation": "CPU-heavy."
    },
    {
      "section": "AWS essentials",
      "question": "Why build an AMI with JMeter installed?",
      "options": ["Launch identical generators fast", "To store the test results", "To run the app under test", "To tighten security"],
      "correct": 0,
      "explanation": "Golden image."
    },
    {
      "section": "AWS essentials",
      "question": "Where do you watch generator health on AWS?",
      "options": [
        "S3",
        "CloudWatch",
        "IAM",
        "Route 53"
      ],
      "correct": 1,
      "explanation": "Metrics."
    },
    {
      "section": "AWS essentials",
      "question": "Where can scripts and results be stored?",
      "options": [
        "CloudWatch only",
        "IAM",
        "S3",
        "VPC"
      ],
      "correct": 2,
      "explanation": "Object storage."
    },
    {
      "section": "AWS essentials",
      "question": "What should you do right after the test?",
      "options": ["Stop or terminate them", "Leave them running", "Delete only the VPC", "Nothing — they auto-stop"],
      "correct": 0,
      "explanation": "Cost control."
    },
    {
      "section": "AWS essentials",
      "question": "Are Elastic IPs usually needed for generators?",
      "options": [
        "Yes always",
        "Only for workers",
        "No",
        "Only for RMI"
      ],
      "correct": 2,
      "explanation": "Use private IPs."
    },
    {
      "section": "AWS essentials",
      "question": "Name alternatives to EC2 for distributed tests.",
      "options": ["ECS/Kubernetes, Taurus, BlazeMeter, Azure Load Testing", "AWS Lambda functions each running a JMeter thread", "CloudWatch Synthetics canaries at high frequency", "A single larger EC2 instance in GUI mode"],
      "correct": 0,
      "explanation": "Options."
    },
    {
      "section": "Rules of engagement",
      "question": "Which systems may you load test?",
      "options": ["Any public site, if it's reachable", "Competitor sites, for benchmarking", "Anything that's hosted on AWS", "Ones you own or are approved for"],
      "correct": 3,
      "explanation": "Permission."
    },
    {
      "section": "Rules of engagement",
      "question": "Who should you tell before a large cloud test?",
      "options": ["Nobody — it's your account", "Infrastructure and security", "Only the customers", "Only the CEO"],
      "correct": 1,
      "explanation": "Coordination."
    },
    {
      "section": "Rules of engagement",
      "question": "What else must you have before starting?",
      "options": [
        "A new laptop",
        "A larger heap only",
        "A GUI session",
        "A stop plan"
      ],
      "correct": 3,
      "explanation": "Abort safely."
    },
    {
      "section": "Rules of engagement",
      "question": "Why check the cloud provider's policies?",
      "options": ["Some restrict load-like traffic", "To get volume discounts", "For faster instances", "No real reason"],
      "correct": 0,
      "explanation": "Compliance."
    },
    {
      "section": "Groovy: per-worker data and labels",
      "question": "How does the snippet choose a data file per worker?",
      "options": ["A random choice", "The thread number", "The worker's hostname", "The current time"],
      "correct": 2,
      "explanation": "users_${host}.csv."
    },
    {
      "section": "Groovy: per-worker data and labels",
      "question": "How is the file name passed to the CSV Data Set Config?",
      "options": [
        "${dataFile} variable only",
        "${__P(dataFile)}",
        "A header",
        "A timer"
      ],
      "correct": 1,
      "explanation": "Property read."
    },
    {
      "section": "Groovy: per-worker data and labels",
      "question": "Why only tag result labels with worker names in debug runs?",
      "options": [
        "It breaks RMI",
        "It's illegal",
        "It slows the server",
        "It multiplies report rows"
      ],
      "correct": 3,
      "explanation": "Report clutter."
    },
    {
      "section": "Hands-on lab: 1 controller plus 2 workers on EC2",
      "question": "What do you set before launching instances?",
      "options": [
        "A new domain",
        "A GPU",
        "A database",
        "A billing alarm"
      ],
      "correct": 3,
      "explanation": "Cost safety."
    },
    {
      "section": "Hands-on lab: 1 controller plus 2 workers on EC2",
      "question": "Which instance types does the lab use?",
      "options": ["Three t2.nano instances", "One x1e.32xlarge instance", "Lambda functions for workers", "t3.medium + two c6i.large"],
      "correct": 3,
      "explanation": "Lab sizing."
    },
    {
      "section": "Hands-on lab: 1 controller plus 2 workers on EC2",
      "question": "Which ports open between group members in the lab?",
      "options": [
        "Only 80",
        "All ports to the internet",
        "TCP 1099 and 50000 to 50003",
        "Only 22"
      ],
      "correct": 2,
      "explanation": "1099 is the RMI registry; 50000 is the worker's port and 50001–50003 are the controller's result ports (it opens up to three starting at client.rmi.localport)."
    },
    {
      "section": "Hands-on lab: 1 controller plus 2 workers on EC2",
      "question": "SSH should be allowed from where?",
      "options": [
        "Everywhere",
        "Nowhere",
        "Only workers",
        "Your IP only"
      ],
      "correct": 3,
      "explanation": "Least access."
    },
    {
      "section": "Hands-on lab: 1 controller plus 2 workers on EC2",
      "question": "With -Gusers=100 on 2 workers, total users?",
      "options": [
        "200",
        "100",
        "50",
        "400"
      ],
      "correct": 0,
      "explanation": "Each worker runs 100."
    },
    {
      "section": "Hands-on lab: 1 controller plus 2 workers on EC2",
      "question": "What do you record at the end of the lab?",
      "options": ["The cost and time spent", "Only the instance IDs", "The worker heap dumps", "Only the AMI name"],
      "correct": 0,
      "explanation": "Learn cost."
    },
    {
      "section": "Interview questions",
      "question": "How do you run 5,000 users with JMeter?",
      "options": ["One laptop running it all in GUI mode", "Set think time to zero to push harder", "Use View Results Tree to watch it live", "Tune in CLI, then spread across workers"],
      "correct": 3,
      "explanation": "Standard answer."
    },
    {
      "section": "Interview questions",
      "question": "Common distributed-mode problems?",
      "options": ["Too few errors at very high load", "Responses that are suspiciously fast", "Costs that stay too low to track", "RMI/firewall, versions, CSVs, controller"],
      "correct": 3,
      "explanation": "Typical issues."
    },
    {
      "section": "Interview questions",
      "question": "How do you keep cloud tests cheap?",
      "options": ["Run them 24/7 so they're always ready", "Use the largest instances for headroom", "Prebuilt images, spot, short runs, alarms", "Skip billing alarms to keep setup short"],
      "correct": 2,
      "explanation": "Cost habits."
    },
    {
      "section": "Distributed architecture",
      "question": "Can the controller itself become a bottleneck?",
      "options": ["Never — it only coordinates", "Yes, from processing results", "Only on Windows machines", "Only with a single worker"],
      "correct": 1,
      "explanation": "Write results in CSV format."
    },
    {
      "section": "Setup rules",
      "question": "A worker shows 'connection refused' to the controller. Likely cause?",
      "options": ["Too much heap on the worker", "Wrong test plan name", "Firewall or RMI port/hostname", "Too few threads configured"],
      "correct": 2,
      "explanation": "Network setup."
    },
    {
      "section": "AWS essentials",
      "question": "Why place generators in the same region as the target?",
      "options": ["To keep data-transfer costs predictable", "To avoid measuring cross-region latency", "RMI only works within a single region", "AWS bills less for same-region traffic"],
      "correct": 1,
      "explanation": "Representative network."
    },
    {
      "section": "When one machine is not enough",
      "question": "What should you do before scaling out?",
      "options": ["Add more listeners", "Switch to the GUI", "Tune it; run in CLI", "Add more assertions"],
      "correct": 2,
      "explanation": "Optimize first."
    }
  ]
};
