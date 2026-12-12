import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "distributed-load-testing-on-aws",
  "idPrefix": "jm.dist",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"When one machine is not enough","question":"What is the right next step?","options":["Scale out to more load generators","Accept 260 TPS as the system's capacity","Tune the app server, which is the bottleneck","Add more threads to this one generator"],"correct":0,"explanation":"JMeter CPU over 70 to 80%, its own GC pauses and the target TPS missed while the server is mostly idle all say the generator is the limit, so scale out.","code":"Single generator, target 400 TPS\nJMeter host CPU        88%\nJMeter GC pauses       frequent, up to 1.2 s\nThroughput reached     260 TPS\nApp server CPU         22%"},
    {"section":"When one machine is not enough","question":"The target TPS was missed. What does this readout say?","options":["Scale out, because the target TPS wasn't reached","The generator is the bottleneck at 45% CPU","The server is saturated, so more generators won't help","The network link is the bottleneck at 20%"],"correct":2,"explanation":"The generator is healthy, and the server is near 100% CPU. Scaling out only helps when the generator is the limit and the server is idle.","code":"Single generator, target 400 TPS\nJMeter host CPU        45%\nJMeter network         20% of the link\nThroughput reached     260 TPS\nApp server CPU         96%"},
    {"section":"When one machine is not enough","question":"Which generator reading here is a sign you need more machines?","options":["The CPU at 52%","The network at 960 Mbps of 1 Gbps","The GC pauses under 50 ms","The app server CPU at 31%"],"correct":1,"explanation":"Network saturation on the generator is one of the lesson's signs to scale out; 960 of 1,000 Mbps is 96% of the link. CPU and GC are fine.","code":"Single generator during the 600-thread step\nJMeter host CPU        52%\nJMeter network         960 Mbps on a 1 Gbps link\nJMeter GC pauses       rare, under 50 ms\nApp server CPU         31%"},
    {"section":"When one machine is not enough","question":"The lesson says one tuned generator handles a few hundred to a couple of thousand threads. What does the exact number depend on?","options":["The number of workers, the region and the VPC","The JMeter version, the Java version and plugins","The report format, listeners and log level","Script weight, think time and response size"],"correct":3,"explanation":"How many threads one generator handles depends on script weight, think time and response size."},
    {"section":"Distributed architecture","question":"How many users run in total?","options":["200","600","800","50"],"correct":2,"explanation":"Each worker runs the full thread count of the plan (150 + 50 = 200), and there are 4 workers, so 4 × 200 = 800 users.","code":"Test plan\n  Thread Group \"Browse\"   150 threads\n  Thread Group \"Buy\"      50 threads\nController\n  jmeter -n -t shop.jmx -R 10.0.1.11,10.0.1.12,10.0.1.13,10.0.1.14 -l out.jtl"},
    {"section":"Distributed architecture","question":"The team wants 1,200 users in total. How many actually run?","options":["3,600","1,200","400","1,203"],"correct":0,"explanation":"-G sends users=1200 to every worker, and each worker runs the full thread count, so 3 × 1,200 = 3,600 users. For 1,200 in total use -Gusers=400.","code":"# Thread Group threads: ${__P(users)}\njmeter -n -t shop.jmx \\\n  -R 10.0.1.11,10.0.1.12,10.0.1.13 \\\n  -Gusers=1200 -Gduration=600 \\\n  -l out.jtl -e -o report"},
    {"section":"Distributed architecture","question":"Which -Gusers value gives 1,000 users in total?","options":["1,000","4,000","996","250"],"correct":3,"explanation":"Each of the 4 workers runs the full thread count, so 1,000 ÷ 4 = 250 per worker.","code":"# Thread Group threads: ${__P(users)}\n# target: 1,000 users in total\njmeter -n -t shop.jmx \\\n  -R 10.0.1.11,10.0.1.12,10.0.1.13,10.0.1.14 \\\n  -Gusers=<value> -Gduration=600 -l out.jtl"},
    {"section":"Distributed architecture","question":"10.0.1.13 was just launched from the AMI. What is most likely missing on it?","options":["A copy of shop.jmx, which workers need locally","A running bin/jmeter-server process","A second controller to send it the plan","An Elastic IP so the controller can find it"],"correct":1,"explanation":"Workers run jmeter-server and wait for the controller, which sends them the plan over Java RMI. A worker with no jmeter-server can't be configured.","code":"$ jmeter -n -t shop.jmx -R 10.0.1.11,10.0.1.12,10.0.1.13 -l out.jtl\nConfiguring remote engine: 10.0.1.11\nConfiguring remote engine: 10.0.1.12\nConfiguring remote engine: 10.0.1.13\nFailed to configure 10.0.1.13"},
    {"section":"Distributed architecture","question":"In distributed mode, which machines run jmeter-server?","options":["The workers","The controller only","The target servers","Every machine, controller included"],"correct":0,"explanation":"Workers run jmeter-server; the controller runs the test with -R and the list of worker IPs."},
    {"section":"Distributed architecture","question":"Which statement about distributed mode is false?","options":["The controller was formerly called the master","Results stream back to the controller","The controller splits the thread count across workers","Workers were formerly called slaves"],"correct":2,"explanation":"The thread count isn't split: each worker runs the full thread count you set, so 3 workers × 200 threads = 600 users."},
    {"section":"Setup rules","question":"What problem does this setup cause?","options":["worker-2 can't find the file, as it isn't sent","Both workers log in as the same users","The controller merges the files into one","The path must differ on each worker"],"correct":1,"explanation":"Each worker reads its own copy, so both use rows 1 to 1,000 at the same time. The lesson says to split the data so workers don't reuse the same users.","code":"worker-1   /home/ec2-user/shop/users.csv   rows 1 to 1000\nworker-2   /home/ec2-user/shop/users.csv   rows 1 to 1000 (same copy)\nPlan       CSV Data Set Config reads users.csv\nThreads    500 per worker\nRun        both workers at once"},
    {"section":"Setup rules","question":"The workers don't get users=100. Why?","options":["-J must come after -R for workers to receive it","Workers only read properties from the CSV files","The users property must be set in the .jmx itself","-J sets it only locally; -G sends it to workers"],"correct":3,"explanation":"-J sets properties only locally. Use -G (for example -Gusers=100) to send properties to the workers.","code":"# Thread Group threads: ${__P(users)}\njmeter -n -t plan.jmx \\\n  -R 10.0.1.11,10.0.1.12 \\\n  -Jusers=100 -Jduration=600 \\\n  -l out.jtl -e -o report"},
    {"section":"Setup rules","question":"The controller reaches port 1099 but then the connection fails. Why?","options":["SSL is disabled, so RMI refuses to connect","Port 1099 must be closed for RMI to work","No fixed RMI port is set and allowed besides 1099","The workers need a public IP for RMI"],"correct":2,"explanation":"Besides the 1099 registry, RMI needs fixed ports set with server.rmi.localport and client.rmi.localport, and those must be allowed in the security groups.","code":"# worker user.properties\nserver.rmi.ssl.disable=true\n# (no server.rmi.localport set)\n\n# security group, between members: TCP 1099 only"},
    {"section":"Setup rules","question":"Which machines break the setup rules?","options":["worker-2 and worker-3","worker-2 only","worker-3 only","None, because the plugins all match"],"correct":0,"explanation":"Every machine needs the same JMeter version, Java version and plugins. worker-2 has JMeter 5.6.2 and worker-3 has Java 21.","code":"Machine      JMeter   Java   Plugins\ncontroller   5.6.3    17     Custom Thread Groups\nworker-1     5.6.3    17     Custom Thread Groups\nworker-2     5.6.2    17     Custom Thread Groups\nworker-3     5.6.3    21     Custom Thread Groups"},
    {"section":"Setup rules","question":"RMI SSL connections fail. What is the fix?","options":["Create a separate keystore on each worker","Disable SSL while testing over the internet","Run create-rmi-keystore.sh on the target","Copy rmi_keystore.jks to every worker"],"correct":3,"explanation":"The keystore is created once with bin/create-rmi-keystore.sh and copied to every machine. Disabling SSL is only acceptable inside a private network.","code":"# on the controller\nbin/create-rmi-keystore.sh      # creates rmi_keystore.jks\n\n# on each worker (SSL left on, nothing copied)\nbin/jmeter-server -Djava.rmi.server.hostname=10.0.1.11"},
    {"section":"Setup rules","question":"Controller and workers are in the same VPC. What would the lesson change?","options":["Replace -R with -G and the public IPs","Use the workers' private IPs in both places","Remove the hostname setting on the worker","Give each worker an Elastic IP as well"],"correct":1,"explanation":"Machines in the same VPC should talk over private IPs, both in java.rmi.server.hostname and in the -R list.","code":"# worker w1 (private 10.0.1.11, public 3.120.4.7)\nbin/jmeter-server -Djava.rmi.server.hostname=3.120.4.7\n\n# controller\njmeter -n -t plan.jmx -R 3.120.4.7,3.120.4.8 -l out.jtl -e -o report"},
    {"section":"Setup rules","question":"In the lab, which file holds server.rmi.localport and client.rmi.localport?","options":["user.properties","jmeter.log","shop.jmx","rmi_keystore.jks"],"correct":0,"explanation":"Lab step 4 sets server.rmi.localport=50000 on the workers and client.rmi.localport=50001 on the controller in user.properties."},
    {"section":"AWS essentials","question":"Which item in this plan does the lesson say is usually not needed?","options":["The compute-optimized c6i.large type","Launching every generator from one AMI","An Elastic IP on each generator","CloudWatch and S3 for health and results"],"correct":2,"explanation":"Elastic IPs are usually not needed; the generators talk over private IPs in the same VPC.","code":"Generator plan\nInstances       c6i.large × 4, launched from one AMI with JMeter\nNetwork         same VPC and region as the target, private IPs\nExtras          an Elastic IP on each generator\nMonitoring      CloudWatch, with scripts and results in S3"},
    {"section":"AWS essentials","question":"What do these forgotten instances cost?","options":["$21.08","$126.48","$146.88","$2.04"],"correct":1,"explanation":"Friday 18:00 to Monday 08:00 is 62 hours. 6 × $0.34 = $2.04 per hour, and 2.04 × 62 = $126.48. Stop or terminate instances right after the test.","code":"Instances left running after a Friday test\nType          c6i.2xlarge × 6\nPrice         $0.34 per hour each\nRunning       Friday 18:00 to Monday 08:00\nAction        terminated Monday 08:00"},
    {"section":"AWS essentials","question":"Which of these is NOT among the lesson's alternatives to running JMeter on EC2?","options":["Azure Load Testing","BlazeMeter","Docker containers on ECS or Kubernetes","Amazon RDS read replicas"],"correct":3,"explanation":"The alternatives listed are containers on ECS or Kubernetes, Taurus, BlazeMeter, Azure Load Testing and the Distributed Load Testing on AWS solution."},
    {"section":"AWS essentials","question":"Workers built by hand keep ending up with different plugins. Which AWS habit from the lesson prevents this?","options":["Giving each worker its own Elastic IP address","Storing scripts and results in an S3 bucket","Building one AMI with JMeter and launching copies","Watching each worker's health in CloudWatch"],"correct":2,"explanation":"One AMI with JMeter installed gives identical generators, which also meets the rule of the same JMeter, Java and plugins everywhere."},
    {"section":"Rules of engagement","question":"Which rule of engagement does this request break?","options":["Only test systems you own or have written approval for","Always use 5,000 users or more for a useful test","Never run a load test from EC2 workers","Never stop a test from the controller"],"correct":0,"explanation":"Being public doesn't make a site yours to test. You need to own the system or have written approval for it.","code":"Load test request\nTarget        www.rival-shop.example (a competitor's public site)\nApproval      none, as the site is public\nLoad          2,000 users from 4 EC2 workers\nStop plan     Ctrl+C on the controller"},
    {"section":"Rules of engagement","question":"Which rule of engagement is missing from this checklist?","options":["Written approval for the system","Telling infrastructure and security","Checking the provider's policies","Having a stop plan"],"correct":3,"explanation":"The rules are: own the system or have written approval, tell infrastructure and security, check the provider's policies, and have a stop plan.","code":"Pre-test checklist\nSystem owner         written approval from the shop team\nTeams told           infrastructure and security, on Monday\nCloud provider       load-testing policy checked\nLoad                 1,000 users from 2 workers"},
    {"section":"Rules of engagement","question":"A manager says \"go ahead\" in a hallway chat to test a partner's API. Is that enough?","options":["Yes, any manager's word counts as approval","No, you need to own it or have written approval","Yes, if the test runs outside business hours","No, partner APIs can never be load tested"],"correct":1,"explanation":"Only test systems you own or have written approval for, and tell the infrastructure and security teams."},
    {"section":"Groovy: per-worker data and labels","question":"This runs on worker w2 (hostname w2). What does it log?","options":["Worker w2 uses users_w2.csv","Worker w2 uses users_${host}.csv","Worker controller uses users_controller.csv","Worker w2 uses users_w1.csv"],"correct":0,"explanation":"The script runs on each worker, so getHostName() returns w2 and the GString builds users_w2.csv.","code":"// setUp Thread Group, JSR223 Sampler\ndef host = InetAddress.getLocalHost().getHostName()\nprops.put(\"dataFile\", \"users_${host}.csv\".toString())  // a plain String: getProperty/__P ignore Groovy GStrings\nlog.info(\"Worker ${host} uses ${props.get('dataFile')}\")\n// CSV Data Set Config filename: ${__P(dataFile)}"},
    {"section":"Groovy: per-worker data and labels","question":"The CSV Data Set Config can't find its file. What is wrong?","options":["props.put must be replaced by log.info","getHostName() returns an IP address, not a name","dataFile is a property, so the filename needs ${__P(dataFile)}","The setUp Thread Group runs only on the controller"],"correct":2,"explanation":"props.put sets a JMeter property, which is read with ${__P(dataFile)}; ${dataFile} looks for a variable that was never set.","code":"// setUp Thread Group\ndef host = InetAddress.getLocalHost().getHostName()\nprops.put(\"dataFile\", \"users_${host}.csv\".toString())  // a plain String: getProperty/__P ignore Groovy GStrings\n\n// CSV Data Set Config filename: ${dataFile}"},
    {"section":"Groovy: per-worker data and labels","question":"The worker's hostname is ip-10-0-1-12 and its data file is users_w2.csv. Which file does the CSV config look for?","options":["users_w2.csv","users_ip-10-0-1-12.csv","users_10.0.1.12.csv","users_${host}.csv"],"correct":1,"explanation":"The file name is built from the hostname, so it looks for users_ip-10-0-1-12.csv. Either name the files after the hostnames or set the hostnames to match the files.","code":"// setUp Thread Group\ndef host = InetAddress.getLocalHost().getHostName()\nprops.put(\"dataFile\", \"users_${host}.csv\".toString())  // a plain String: getProperty/__P ignore Groovy GStrings\nlog.info(\"Worker ${host} uses ${props.get('dataFile')}\")\n// CSV Data Set Config filename: ${__P(dataFile)}"},
    {"section":"Groovy: per-worker data and labels","question":"What is the sample label after this runs on worker w1?","options":["[w1] 02_Search","02_Search w1","02_Search [host]","02_Search [w1]"],"correct":3,"explanation":"The new label is the old label, a space and the hostname in square brackets: 02_Search [w1].","code":"// JSR223 PostProcessor at Test Plan level (debug runs only)\n// Original sample label: 02_Search\ndef host = InetAddress.getLocalHost().getHostName()   // w1\nprev.setSampleLabel(prev.getSampleLabel() + \" [\" + host + \"]\")\nlog.info(prev.getSampleLabel())"},
    {"section":"Groovy: per-worker data and labels","question":"With this PostProcessor on, how many transaction rows does the report's Statistics table get (not counting Total)?","options":["3","5","6","9"],"correct":2,"explanation":"Every transaction gets one label per worker: 3 transactions × 2 workers = 6 rows. That's why the lesson says it multiplies report rows and should be removed after debugging.","code":"// JSR223 PostProcessor at Test Plan level (debug run)\nprev.setSampleLabel(prev.getSampleLabel() + \" [\" + InetAddress.getLocalHost().getHostName() + \"]\")\n\n// Transactions: 01_Home, 02_Search, 03_Cart\n// Workers: w1, w2"},
    {"section":"Groovy: per-worker data and labels","question":"Where does the lesson run the script that gives each worker its own data file?","options":["In a setUp Thread Group","In a tearDown Thread Group","In the CSV Data Set Config itself","On the controller before -R"],"correct":0,"explanation":"In a setUp Thread Group, each worker picks its own data file from its hostname and puts the name in the dataFile property."},
    {"section":"Hands-on lab: 1 controller plus 2 workers on EC2","question":"Workers can't send results back to the controller. What is missing?","options":["TCP 50000 must be replaced by TCP 50001","TCP 1099 must be removed from the group","TCP 22 from anywhere for the RMI traffic","TCP 50001 to 50003 for the controller's ports"],"correct":3,"explanation":"The controller opens up to three ports starting at client.rmi.localport, so 50001 to 50003 must be allowed too; the lab opens TCP 1099 and 50000 to 50003.","code":"Inbound rules, sg-jmeter (source: sg-jmeter)\nTCP 1099      RMI registry\nTCP 50000     server.rmi.localport on the workers\n\nController user.properties: client.rmi.localport=50001"},
    {"section":"Hands-on lab: 1 controller plus 2 workers on EC2","question":"What is wrong with these lab settings?","options":["The two workers must use different port numbers","The property names are swapped between the roles","50000 and 50001 are too close together","The ports belong in jmeter.log, not user.properties"],"correct":1,"explanation":"Workers set server.rmi.localport=50000 and the controller sets client.rmi.localport=50001.","code":"# worker-1 user.properties\nclient.rmi.localport=50000\n# worker-2 user.properties\nclient.rmi.localport=50000\n# controller user.properties\nserver.rmi.localport=50001"},
    {"section":"Hands-on lab: 1 controller plus 2 workers on EC2","question":"Which rule would the lab change?","options":["SSH must be allowed from your IP only","RMI on 1099 must be open to anywhere","50000-50003 must be open to anywhere","SSH must be allowed only from sg-jmeter"],"correct":0,"explanation":"Lab step 2 allows SSH from your IP only, and TCP 1099 and 50000 to 50003 between the group's own members.","code":"Inbound rules, sg-jmeter\nSSH    TCP 22             source 0.0.0.0/0 (anywhere)\nRMI    TCP 1099           source sg-jmeter\nRMI    TCP 50000-50003    source sg-jmeter\n(attached to the controller and both workers)"},
    {"section":"Hands-on lab: 1 controller plus 2 workers on EC2","question":"worker-2's threads fail to read their data. Why?","options":["worker-2's file name doesn't match its property","CSV files must be sent from the controller instead","worker-2's file isn't at the same path as the plan expects","Both workers must read the same users file"],"correct":2,"explanation":"CSV files are not sent; they must exist on each worker at the same path. worker-2's file is under /opt/shop instead of /home/ec2-user/shop.","code":"CSV Data Set Config filename:  /home/ec2-user/shop/${__P(dataFile)}\nworker-1 file:   /home/ec2-user/shop/users_w1.csv\nworker-2 file:   /opt/shop/users_w2.csv\ndataFile on w1:  users_w1.csv\ndataFile on w2:  users_w2.csv"},
    {"section":"Hands-on lab: 1 controller plus 2 workers on EC2","question":"What is wrong with this launch plan compared with the lab?","options":["The controller must be a c7i.large instead","Swapped types: workers should be c6i.large","All three machines must be t3.medium","The workers must sit in a second VPC"],"correct":1,"explanation":"The lab uses one t3.medium controller and two c6i.large workers; generators should be compute-optimized because they produce the load.","code":"Lab launch plan (one VPC, Amazon Linux)\ncontroller   c6i.large\nworker-1     t3.medium\nworker-2     t3.medium\nBilling alarm set first"},
    {"section":"Hands-on lab: 1 controller plus 2 workers on EC2","question":"Which Java and JMeter versions does lab step 3 install on each machine?","options":["Java 11 and JMeter 5.5","Java 21 and JMeter 5.6.2","Java 17 and JMeter 5.4.1","Java 17 and JMeter 5.6.3"],"correct":3,"explanation":"Step 3: install Java 17, download and unzip JMeter 5.6.3 and install the same plugins on each machine."},
    {"section":"Interview questions","question":"Which line of this plan matches the lesson's model answer?","options":["Generators","Region","Run mode","Data"],"correct":2,"explanation":"The model answer: tune the script and run in CLI, spread across several workers (for example 5 × 1,000) near the target, with split data and generator monitoring.","code":"Plan for 5,000 users\nGenerators    2 workers × 2,500 threads\nRegion        us-east-1 (target in eu-west-1)\nData          one users.csv copied to both workers\nRun mode      CLI (non-GUI)"},
    {"section":"Interview questions","question":"Which fix does the lesson point to for this error?","options":["Set java.rmi.server.hostname=10.0.1.11 on it","Open port 1099 on the worker to the internet","Run the controller with -J instead of -R","Give the worker an Elastic IP and use it"],"correct":0,"explanation":"RMI is advertising an address the controller can't reach, an RMI hostname issue. Setting -Djava.rmi.server.hostname to the worker's private IP fixes it.","code":"$ jmeter -n -t shop.jmx -R 10.0.1.11 -l out.jtl\nConfiguring remote engine: 10.0.1.11\nConnection refused to host: 172.17.0.1\n(10.0.1.11 is the worker's private IP;\n 172.17.0.1 is a local bridge address on the worker)"},
    {"section":"Interview questions","question":"Which fix does the lesson give for a controller overloaded by the results stream?","options":["Send every sample with full response data","Add a View Results Tree on the controller","Turn on worker labels for every run","Use the compact CSV result format"],"correct":3,"explanation":"The compact CSV result format keeps the stream of results back to the controller small."},
    {"section":"Interview questions","question":"Which is NOT in the model answer for keeping cloud tests cheap?","options":["Spot instances where safe","Keeping generators running between tests","Billing alarms","Terminating right after the test"],"correct":1,"explanation":"Cheap cloud tests use a prebuilt AMI or containers, spot instances where safe, start only for the test window, terminate right after and set billing alarms."},
  ] as SeedQuestion[]).map(retireAt([6,9,11,15,17,18,19,20,26,27,29,32,33,38,41])),
};
