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
      "options": [
        "Millions",
        "A few hundred to a couple of thousand",
        "Exactly 10",
        "Unlimited"
      ],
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
      "options": [
        "The load generator is the bottleneck",
        "The server is overloaded",
        "The test is perfect",
        "Think time is zero"
      ],
      "correct": 0,
      "explanation": "Scale out generators."
    },
    {
      "section": "When one machine is not enough",
      "question": "Which other generator signs indicate saturation?",
      "options": [
        "Low memory use",
        "Its own GC pauses and network saturation",
        "Fast responses",
        "Few threads"
      ],
      "correct": 1,
      "explanation": "Generator health."
    },
    {
      "section": "Distributed architecture",
      "question": "What is the controller's role?",
      "options": [
        "Runs the database",
        "Hosts the app",
        "Records scripts",
        "Sends the test plan to workers and collects results"
      ],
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
      "options": [
        "Yes, automatically",
        "Only small files",
        "Only on AWS",
        "No, copy them to each worker at the same path"
      ],
      "correct": 3,
      "explanation": "Common mistake."
    },
    {
      "section": "Setup rules",
      "question": "Why split CSV data across workers?",
      "options": [
        "To save disk",
        "JMeter requires it",
        "So workers don't reuse the same users",
        "To speed RMI"
      ],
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
      "options": [
        "server.rmi.localport and client.rmi.localport",
        "http.port and https.port",
        "jmeter.port",
        "rmi.random"
      ],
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
      "options": [
        "-J sets a property locally; -G sends it to all workers",
        "Same",
        "-G is local",
        "-J is for GUI"
      ],
      "correct": 0,
      "explanation": "Global properties."
    },
    {
      "section": "Setup rules",
      "question": "Why use private IPs in the same VPC?",
      "options": [
        "Lower latency, fewer firewall issues and no public exposure",
        "They're faster to type",
        "Required by JMeter",
        "Public IPs are free"
      ],
      "correct": 0,
      "explanation": "Network design."
    },
    {
      "section": "Setup rules",
      "question": "Why set -Djava.rmi.server.hostname on workers?",
      "options": [
        "So RMI advertises the correct reachable address",
        "To set heap",
        "To pick Java version",
        "To set threads"
      ],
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
      "options": [
        "Launch identical generators quickly",
        "To store results",
        "To run the app",
        "To reduce security"
      ],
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
      "options": [
        "Stop or terminate the instances",
        "Leave them running",
        "Delete the VPC only",
        "Nothing"
      ],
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
      "options": [
        "ECS/Kubernetes containers, Taurus, BlazeMeter, Azure Load Testing",
        "Excel",
        "Lighthouse",
        "MAT"
      ],
      "correct": 0,
      "explanation": "Options."
    },
    {
      "section": "Rules of engagement",
      "question": "Which systems may you load test?",
      "options": [
        "Any public site",
        "Competitors",
        "Anything on AWS",
        "Ones you own or have written approval for"
      ],
      "correct": 3,
      "explanation": "Permission."
    },
    {
      "section": "Rules of engagement",
      "question": "Who should you tell before a large cloud test?",
      "options": [
        "Nobody",
        "Infrastructure and security teams",
        "Only customers",
        "Only the CEO"
      ],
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
      "options": [
        "Some providers restrict load and penetration-like traffic",
        "To get discounts",
        "For speed",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Compliance."
    },
    {
      "section": "Groovy: per-worker data and labels",
      "question": "How does the snippet choose a data file per worker?",
      "options": [
        "Random choice",
        "Thread number",
        "Using the worker's hostname",
        "Current time"
      ],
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
      "options": [
        "Three t2.nano",
        "One x1e.32xlarge",
        "Lambda functions",
        "t3.medium controller and two c6i.large workers"
      ],
      "correct": 3,
      "explanation": "Lab sizing."
    },
    {
      "section": "Hands-on lab: 1 controller plus 2 workers on EC2",
      "question": "Which ports open between group members in the lab?",
      "options": [
        "Only 80",
        "All ports to the internet",
        "TCP 1099 and 50000 to 50001",
        "Only 22"
      ],
      "correct": 2,
      "explanation": "RMI ports."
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
      "options": [
        "The cost and time spent",
        "Nothing",
        "The heap dump",
        "The CSS"
      ],
      "correct": 0,
      "explanation": "Learn cost."
    },
    {
      "section": "Interview questions",
      "question": "How do you run 5,000 users with JMeter?",
      "options": [
        "One laptop in GUI",
        "Increase think time to zero",
        "Use View Results Tree",
        "Tune in CLI, then distribute across several workers near the target with split data and monitoring"
      ],
      "correct": 3,
      "explanation": "Standard answer."
    },
    {
      "section": "Interview questions",
      "question": "Common distributed-mode problems?",
      "options": [
        "Too few errors",
        "Fast responses",
        "Low cost",
        "RMI hostname/firewall issues, version mismatches, missing CSVs, duplicate data, overloaded controller"
      ],
      "correct": 3,
      "explanation": "Typical issues."
    },
    {
      "section": "Interview questions",
      "question": "How do you keep cloud tests cheap?",
      "options": [
        "Run 24/7",
        "Use the largest instances",
        "Prebuilt AMI or containers, spot where safe, start only for the test, terminate after, billing alarms",
        "Skip alarms"
      ],
      "correct": 2,
      "explanation": "Cost habits."
    },
    {
      "section": "Distributed architecture",
      "question": "Can the controller itself become a bottleneck?",
      "options": [
        "Never",
        "Yes, from processing streamed results",
        "Only on Windows",
        "Only with 1 worker"
      ],
      "correct": 1,
      "explanation": "Write results in CSV format."
    },
    {
      "section": "Setup rules",
      "question": "A worker shows 'connection refused' to the controller. Likely cause?",
      "options": [
        "Too much heap",
        "Wrong test name",
        "Firewall or RMI port/hostname misconfiguration",
        "Too few threads"
      ],
      "correct": 2,
      "explanation": "Network setup."
    },
    {
      "section": "AWS essentials",
      "question": "Why place generators in the same region as the target?",
      "options": [
        "To pay more",
        "To avoid measuring cross-region network latency",
        "It's required by RMI",
        "For SEO"
      ],
      "correct": 1,
      "explanation": "Representative network."
    },
    {
      "section": "When one machine is not enough",
      "question": "What should you do before scaling out?",
      "options": [
        "Add listeners",
        "Use GUI",
        "Tune the script and run in CLI mode",
        "Add more assertions"
      ],
      "correct": 2,
      "explanation": "Optimize first."
    }
  ]
};
