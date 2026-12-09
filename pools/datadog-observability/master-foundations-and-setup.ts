import type { MasterPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "datadog-observability",
  "domain": "foundations-and-setup",
  "idPrefix": "dd.m.found",
  "questions": [
    {
      "topic": "observability-fundamentals",
      "section": "The three pillars (plus one)",
      "question": "A checkout request is slow. Which signal shows where time went across services?",
      "options": [
        "Metrics only",
        "Billing data",
        "Host Map colours",
        "Traces"
      ],
      "correct": 3,
      "explanation": "Distributed traces show per-service timing."
    },
    {
      "topic": "observability-fundamentals",
      "section": "The three pillars (plus one)",
      "question": "You need the exact error message from a failed request. Which signal?",
      "options": [
        "Metrics",
        "Profiles",
        "Logs",
        "Dashboards"
      ],
      "correct": 2,
      "explanation": "Logs carry detail."
    },
    {
      "topic": "observability-fundamentals",
      "section": "The three pillars (plus one)",
      "question": "You want CPU trends for the last 30 days. Which signal?",
      "options": [
        "Logs",
        "Traces",
        "Notebooks",
        "Metrics"
      ],
      "correct": 3,
      "explanation": "Numbers over time."
    },
    {
      "topic": "observability-fundamentals",
      "section": "The three pillars (plus one)",
      "question": "Which 'plus one' signal shows which code uses CPU and memory?",
      "options": [
        "Events",
        "Monitors",
        "Profiles",
        "Tags"
      ],
      "correct": 2,
      "explanation": "Continuous profiling."
    },
    {
      "topic": "observability-fundamentals",
      "section": "The three pillars (plus one)",
      "question": "Which signal is cheapest to keep long term?",
      "options": [
        "Full logs",
        "Metrics",
        "All traces",
        "Heap dumps"
      ],
      "correct": 1,
      "explanation": "Aggregated numbers."
    },
    {
      "topic": "observability-fundamentals",
      "section": "Key ideas to remember",
      "question": "Monitoring vs observability?",
      "options": [
        "Monitoring checks known problems; observability lets you ask new questions about unknown ones",
        "Same thing",
        "Observability is only logs",
        "Monitoring is only traces"
      ],
      "correct": 0,
      "explanation": "Difference."
    },
    {
      "topic": "observability-fundamentals",
      "section": "Key ideas to remember",
      "question": "Why are consistent tags important?",
      "options": [
        "They change colours",
        "They reduce CPU",
        "They're optional decoration",
        "They connect metrics, logs and traces for the same service"
      ],
      "correct": 3,
      "explanation": "Correlation."
    },
    {
      "topic": "observability-fundamentals",
      "section": "Key ideas to remember",
      "question": "What is cardinality?",
      "options": [
        "CPU count",
        "Disk size",
        "The number of unique tag value combinations",
        "Number of dashboards"
      ],
      "correct": 2,
      "explanation": "Unique series."
    },
    {
      "topic": "observability-fundamentals",
      "section": "Key ideas to remember",
      "question": "Why avoid user_id as a metric tag?",
      "options": [
        "It's not allowed in YAML",
        "It creates huge cardinality and cost",
        "It speeds things up",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Cost."
    },
    {
      "topic": "observability-fundamentals",
      "section": "Words you will see everywhere",
      "question": "What is a 'service' in Datadog?",
      "options": [
        "A named application component like order-service",
        "A host",
        "A tag value only",
        "A dashboard"
      ],
      "correct": 0,
      "explanation": "Service."
    },
    {
      "topic": "observability-fundamentals",
      "section": "Words you will see everywhere",
      "question": "What is a 'host'?",
      "options": [
        "A service",
        "A trace",
        "A machine or VM that reports to Datadog",
        "A span"
      ],
      "correct": 2,
      "explanation": "Host."
    },
    {
      "topic": "observability-fundamentals",
      "section": "Words you will see everywhere",
      "question": "What is an 'env' tag for?",
      "options": [
        "Billing",
        "Colours",
        "Separating environments like prod and staging",
        "User IDs"
      ],
      "correct": 2,
      "explanation": "Environment."
    },
    {
      "topic": "observability-fundamentals",
      "section": "Words you will see everywhere",
      "question": "What is a 'monitor'?",
      "options": [
        "A dashboard widget",
        "A log file",
        "A rule that alerts when a condition is met",
        "A VM"
      ],
      "correct": 2,
      "explanation": "Alerting."
    },
    {
      "topic": "observability-fundamentals",
      "section": "Words you will see everywhere",
      "question": "What is a 'span'?",
      "options": [
        "One timed operation within a trace",
        "A full trace",
        "A metric",
        "A log index"
      ],
      "correct": 0,
      "explanation": "Span."
    },
    {
      "topic": "observability-fundamentals",
      "section": "How Datadog fits together",
      "question": "What collects data from your servers?",
      "options": [
        "The browser",
        "The Host Map",
        "The Datadog Agent",
        "Notebooks"
      ],
      "correct": 2,
      "explanation": "Agent."
    },
    {
      "topic": "observability-fundamentals",
      "section": "How Datadog fits together",
      "question": "Which data arrives without an Agent?",
      "options": [
        "Cloud integration metrics pulled from AWS/GCP APIs",
        "Process lists",
        "Live profiles",
        "Local log files"
      ],
      "correct": 0,
      "explanation": "Agentless."
    },
    {
      "topic": "observability-fundamentals",
      "section": "How Datadog fits together",
      "question": "Where do apps send traces first?",
      "options": [
        "To the local Agent's trace port",
        "Directly to Slack",
        "To the browser",
        "To S3"
      ],
      "correct": 0,
      "explanation": "Agent forwards."
    },
    {
      "topic": "observability-fundamentals",
      "section": "Why should you know this?",
      "question": "Why do companies want observability skills?",
      "options": [
        "To reduce code",
        "Faster detection and fixing of production issues",
        "To skip testing",
        "To replace developers"
      ],
      "correct": 1,
      "explanation": "MTTR."
    },
    {
      "topic": "observability-fundamentals",
      "section": "Why should you know this?",
      "question": "What does MTTR mean?",
      "options": [
        "Mean time to restore (recover)",
        "Max test time run",
        "Monthly traffic total rate",
        "Minimum time to release"
      ],
      "correct": 0,
      "explanation": "Recovery."
    },
    {
      "topic": "observability-fundamentals",
      "section": "How to use this course",
      "question": "Best way to follow this course?",
      "options": [
        "Do every lab and break things on purpose",
        "Only read",
        "Skip labs",
        "Copy screenshots"
      ],
      "correct": 0,
      "explanation": "Hands-on."
    },
    {
      "topic": "observability-fundamentals",
      "section": "What you need",
      "question": "What account do you need beyond Datadog for labs?",
      "options": [
        "An AWS account (and GCP for its module)",
        "A bank account API",
        "Nothing else",
        "A mainframe"
      ],
      "correct": 0,
      "explanation": "Cloud."
    },
    {
      "topic": "observability-fundamentals",
      "section": "Hands-on lab: no account needed",
      "question": "What can you do before creating any account?",
      "options": [
        "Explore the public Datadog docs and the demo concepts",
        "Install the Agent in prod",
        "Send logs",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Prep."
    },
    {
      "topic": "observability-fundamentals",
      "section": "Key ideas to remember",
      "question": "Golden signals?",
      "options": [
        "Latency, traffic, errors and saturation",
        "CPU, RAM, disk, GPU",
        "Logs, metrics, traces, profiles",
        "Cost, speed, scope, quality"
      ],
      "correct": 0,
      "explanation": "SRE signals."
    },
    {
      "topic": "observability-fundamentals",
      "section": "Key ideas to remember",
      "question": "Why correlate signals instead of using one?",
      "options": [
        "One is always enough",
        "Each signal shows a different part of the problem",
        "Saves nothing",
        "Required by law"
      ],
      "correct": 1,
      "explanation": "Context."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Concepts",
      "question": "Why start the Datadog trial on lab day rather than earlier?",
      "options": [
        "The 14-day trial clock starts at sign-up",
        "Trial lasts forever",
        "No reason",
        "It's cheaper earlier"
      ],
      "correct": 0,
      "explanation": "Timing."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Concepts",
      "question": "Which Datadog site should you pick?",
      "options": [
        "Any, then switch daily",
        "The site region closest to you, kept for all keys and URLs",
        "Always EU",
        "It doesn't matter for URLs"
      ],
      "correct": 1,
      "explanation": "Site matters."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Concepts",
      "question": "API key vs application key?",
      "options": [
        "Same",
        "App keys send data",
        "API keys send data; application keys let tools read and manage via the API",
        "API keys read dashboards only"
      ],
      "correct": 2,
      "explanation": "Keys."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Concepts",
      "question": "Where should API keys never go?",
      "options": [
        "A secrets manager",
        "Environment variables",
        "A password vault",
        "Public Git repos"
      ],
      "correct": 3,
      "explanation": "Security."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Concepts",
      "question": "Why choose a free-tier eligible EC2 instance for labs?",
      "options": [
        "Faster CPU",
        "Keeps costs near zero",
        "Required by Datadog",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Cost."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Concepts",
      "question": "Which instance size suits the Java labs?",
      "options": [
        "t2.nano",
        "One with enough memory for Java services (e.g. t3.medium) while stopped when idle",
        "x1e.32xlarge",
        "No instance"
      ],
      "correct": 1,
      "explanation": "Memory for Java."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Concepts",
      "question": "Why open only SSH (22) from your IP in the security group?",
      "options": [
        "Faster SSH",
        "Limits exposure to attacks",
        "Required by Agent",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Least exposure."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Concepts",
      "question": "What does stopping an EC2 instance save?",
      "options": [
        "Compute charges (disk still costs)",
        "Everything",
        "Nothing",
        "Only network"
      ],
      "correct": 0,
      "explanation": "Stop."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Concepts",
      "question": "Why set a billing alert on day one?",
      "options": [
        "Required by Datadog",
        "To speed labs",
        "No reason",
        "To catch unexpected cloud costs early"
      ],
      "correct": 3,
      "explanation": "Budget."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Concepts",
      "question": "Which OS does the main lab VM use?",
      "options": [
        "Ubuntu Linux",
        "Windows XP",
        "macOS",
        "DOS"
      ],
      "correct": 0,
      "explanation": "Linux."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Hands-on lab: account and VM",
      "question": "First lab step?",
      "options": [
        "Create the Datadog trial account",
        "Install Kubernetes",
        "Write monitors",
        "Buy a domain"
      ],
      "correct": 0,
      "explanation": "Account."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Hands-on lab: account and VM",
      "question": "After launching EC2, how do you connect?",
      "options": [
        "SSH with your key pair",
        "FTP",
        "Telnet",
        "Email"
      ],
      "correct": 0,
      "explanation": "Access."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Hands-on lab: account and VM",
      "question": "What do you install on the VM to run Java services?",
      "options": [
        "A JDK (e.g. OpenJDK 17)",
        "Python 2 only",
        "Nothing",
        "IIS"
      ],
      "correct": 0,
      "explanation": "Java."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Hands-on lab: account and VM",
      "question": "Where do you copy the one-line Agent install command from?",
      "options": [
        "A random blog",
        "The billing page",
        "Datadog's Agent installation page for your OS",
        "Stack Overflow only"
      ],
      "correct": 2,
      "explanation": "Official."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Hands-on lab: account and VM",
      "question": "How do you confirm the VM appears in Datadog?",
      "options": [
        "Check Slack",
        "Check the Infrastructure List or Host Map",
        "Check S3",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Verification."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Hands-on lab: account and VM",
      "question": "What should you do at the end of each study session?",
      "options": [
        "Leave it running",
        "Delete your account",
        "Stop the VM",
        "Upgrade it"
      ],
      "correct": 2,
      "explanation": "Cost."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Hands-on lab: account and VM",
      "question": "Your key pair .pem file permissions on Linux/macOS should be?",
      "options": [
        "chmod 777",
        "chmod 000",
        "No change",
        "chmod 400"
      ],
      "correct": 3,
      "explanation": "SSH requirement."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Concepts",
      "question": "Free plan after the trial includes what?",
      "options": [
        "Everything unlimited",
        "Nothing",
        "Only APM",
        "Basic infrastructure monitoring for a few hosts with short retention"
      ],
      "correct": 3,
      "explanation": "Free tier."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Concepts",
      "question": "Why tag the lab VM with env:lab?",
      "options": [
        "To filter and later clean up lab data",
        "Colour",
        "Required by AWS",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Organisation."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Hands-on lab: account and VM",
      "question": "Which region choice matters for AWS cost?",
      "options": [
        "Spread across all",
        "None",
        "Change daily",
        "Pick one region and keep all lab resources there"
      ],
      "correct": 3,
      "explanation": "Consistency."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Concepts",
      "question": "What's the risk of leaving an Elastic IP unattached?",
      "options": [
        "It incurs charges",
        "None",
        "Faster network",
        "Free storage"
      ],
      "correct": 0,
      "explanation": "Hidden cost."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Hands-on lab: account and VM",
      "question": "Command to check Java version on the VM?",
      "options": [
        "java --size",
        "java -version",
        "jdk -v",
        "javac -run"
      ],
      "correct": 1,
      "explanation": "Check."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Concepts",
      "question": "Why use your own email for the trial and not a shared one?",
      "options": [
        "Account ownership and recovery",
        "Required by AWS",
        "Faster",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Ownership."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Hands-on lab: account and VM",
      "question": "Datadog org settings page holds what?",
      "options": [
        "API keys, application keys and users",
        "EC2 instances",
        "Kubernetes pods",
        "Java code"
      ],
      "correct": 0,
      "explanation": "Organization settings."
    },
    {
      "topic": "aws-integration",
      "section": "Agentless vs Agent",
      "question": "AWS integration alone gives you what?",
      "options": [
        "Process-level detail",
        "In-app traces",
        "Live profiles",
        "CloudWatch-based metrics for AWS services without an Agent"
      ],
      "correct": 3,
      "explanation": "Agentless."
    },
    {
      "topic": "aws-integration",
      "section": "Agentless vs Agent",
      "question": "Why install the Agent on EC2 even with the AWS integration?",
      "options": [
        "Higher resolution system metrics, processes, logs and APM",
        "Not needed ever",
        "To delete CloudWatch",
        "Billing"
      ],
      "correct": 0,
      "explanation": "Depth."
    },
    {
      "topic": "aws-integration",
      "section": "Agentless vs Agent",
      "question": "Managed services like RDS or SQS are monitored how?",
      "options": [
        "Agent inside RDS",
        "Through the AWS integration (CloudWatch)",
        "Not possible",
        "Only logs"
      ],
      "correct": 1,
      "explanation": "Managed."
    },
    {
      "topic": "aws-integration",
      "section": "How it connects",
      "question": "How does Datadog access your AWS account?",
      "options": [
        "An IAM role with a read-only policy assumed by Datadog",
        "Root credentials",
        "SSH keys",
        "Email"
      ],
      "correct": 0,
      "explanation": "Cross-account role."
    },
    {
      "topic": "aws-integration",
      "section": "How it connects",
      "question": "What deploys the integration role quickly?",
      "options": [
        "Manual console clicks only",
        "Datadog's CloudFormation template",
        "Terraform impossible",
        "Email request"
      ],
      "correct": 1,
      "explanation": "CloudFormation."
    },
    {
      "topic": "aws-integration",
      "section": "How it connects",
      "question": "What protects the role trust from misuse?",
      "options": [
        "A password",
        "A cookie",
        "Nothing",
        "An external ID"
      ],
      "correct": 3,
      "explanation": "Confused deputy."
    },
    {
      "topic": "aws-integration",
      "section": "How it connects",
      "question": "Why least-privilege permissions for the role?",
      "options": [
        "Faster",
        "Datadog only needs read access to collect data",
        "Required by Java",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Security."
    },
    {
      "topic": "aws-integration",
      "section": "Metric polling vs Metric Streams",
      "question": "Default AWS metric collection method?",
      "options": [
        "Real-time streaming",
        "SNMP",
        "API polling every ~10 minutes",
        "Agent only"
      ],
      "correct": 2,
      "explanation": "Polling."
    },
    {
      "topic": "aws-integration",
      "section": "Metric polling vs Metric Streams",
      "question": "Metric Streams advantage?",
      "options": [
        "Free",
        "No AWS cost",
        "Lower latency (2-3 minutes)",
        "More history"
      ],
      "correct": 2,
      "explanation": "Speed."
    },
    {
      "topic": "aws-integration",
      "section": "Metric polling vs Metric Streams",
      "question": "Metric Streams cost concern?",
      "options": [
        "Kinesis Firehose and CloudWatch stream charges",
        "None",
        "Free always",
        "Only Datadog cost"
      ],
      "correct": 0,
      "explanation": "AWS cost."
    },
    {
      "topic": "aws-integration",
      "section": "Metric polling vs Metric Streams",
      "question": "For labs, which method is recommended?",
      "options": [
        "Default polling",
        "Metric Streams",
        "Both",
        "Neither"
      ],
      "correct": 0,
      "explanation": "Cost."
    },
    {
      "topic": "aws-integration",
      "section": "Controlling metric flow and cost",
      "question": "How do you avoid collecting metrics for unused services?",
      "options": [
        "Delete AWS",
        "Ignore",
        "Disable unused namespaces in the integration",
        "Add more"
      ],
      "correct": 2,
      "explanation": "Scope."
    },
    {
      "topic": "aws-integration",
      "section": "Controlling metric flow and cost",
      "question": "How do you limit EC2 instances collected?",
      "options": [
        "Stop CloudWatch",
        "Change region",
        "Tag filters on the integration",
        "Not possible"
      ],
      "correct": 2,
      "explanation": "Filters."
    },
    {
      "topic": "aws-integration",
      "section": "Controlling metric flow and cost",
      "question": "Why limit regions in the integration?",
      "options": [
        "Faster EC2",
        "Required",
        "Avoid API calls and data you don't use",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Cost."
    },
    {
      "topic": "aws-integration",
      "section": "CloudWatch logs",
      "question": "What ships CloudWatch logs to Datadog?",
      "options": [
        "The Datadog Forwarder Lambda (or Firehose)",
        "The Host Map",
        "S3 directly",
        "Email"
      ],
      "correct": 0,
      "explanation": "Forwarder."
    },
    {
      "topic": "aws-integration",
      "section": "CloudWatch logs",
      "question": "How are log groups connected to the Forwarder?",
      "options": [
        "Subscription filters (or automatic triggers)",
        "Cron jobs",
        "Manual copy",
        "Not possible"
      ],
      "correct": 0,
      "explanation": "Subscriptions."
    },
    {
      "topic": "aws-integration",
      "section": "CloudWatch logs",
      "question": "Lambda function logs are useful for what?",
      "options": [
        "Billing",
        "Debugging serverless errors and cold starts",
        "DNS",
        "Fonts"
      ],
      "correct": 1,
      "explanation": "Serverless."
    },
    {
      "topic": "aws-integration",
      "section": "CloudWatch logs",
      "question": "Cleanup at course end for logs?",
      "options": [
        "Leave them",
        "Delete the Forwarder and subscription filters",
        "Double them",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Cost."
    },
    {
      "topic": "aws-integration",
      "section": "Hands-on lab: connect AWS",
      "question": "Where do you start the AWS integration in Datadog?",
      "options": [
        "APM > Services",
        "Logs > Pipelines",
        "Notebooks",
        "Integrations > Amazon Web Services"
      ],
      "correct": 3,
      "explanation": "Integration tile."
    },
    {
      "topic": "aws-integration",
      "section": "Hands-on lab: connect AWS",
      "question": "After setup, where do EC2 metrics appear?",
      "options": [
        "Only Slack",
        "Nowhere",
        "Out-of-the-box AWS EC2 dashboard and Metrics Explorer",
        "Profiles"
      ],
      "correct": 2,
      "explanation": "Dashboards."
    },
    {
      "topic": "aws-integration",
      "section": "Hands-on lab: connect AWS",
      "question": "Metric prefix for EC2 CloudWatch metrics?",
      "options": [
        "aws.ec2.",
        "system.",
        "trace.",
        "jvm."
      ],
      "correct": 0,
      "explanation": "Namespace."
    },
    {
      "topic": "aws-integration",
      "section": "Hands-on lab: connect AWS",
      "question": "Agent-reported CPU metric prefix?",
      "options": [
        "aws.ec2.",
        "system.",
        "gcp.",
        "trace."
      ],
      "correct": 1,
      "explanation": "Agent metrics."
    },
    {
      "topic": "aws-integration",
      "section": "Why should you know this?",
      "question": "Why do most companies connect cloud integrations?",
      "options": [
        "To pay more",
        "Required by AWS",
        "No reason",
        "To see managed services and resources alongside app data"
      ],
      "correct": 3,
      "explanation": "Full picture."
    },
    {
      "topic": "aws-integration",
      "section": "Hands-on lab: connect AWS",
      "question": "AWS resource tags arrive in Datadog how?",
      "options": [
        "As tags on the metrics",
        "They are dropped",
        "As logs only",
        "As dashboards"
      ],
      "correct": 0,
      "explanation": "Tag sync."
    },
    {
      "topic": "gcp-integration",
      "section": "Concepts",
      "question": "How does Datadog access a GCP project?",
      "options": [
        "Your Gmail password",
        "SSH key",
        "Root account",
        "A service account with viewer-style roles"
      ],
      "correct": 3,
      "explanation": "Service account."
    },
    {
      "topic": "gcp-integration",
      "section": "Concepts",
      "question": "Modern recommended GCP auth method?",
      "options": [
        "Uploading a JSON key always",
        "Password sharing",
        "Service account impersonation (no key file)",
        "None"
      ],
      "correct": 2,
      "explanation": "Keyless."
    },
    {
      "topic": "gcp-integration",
      "section": "Concepts",
      "question": "Which roles does the Datadog service account need?",
      "options": [
        "Compute Viewer, Monitoring Viewer, Cloud Asset Viewer",
        "Owner",
        "Editor",
        "Billing Admin"
      ],
      "correct": 0,
      "explanation": "Read-only."
    },
    {
      "topic": "gcp-integration",
      "section": "Concepts",
      "question": "Which GCP API must be enabled for metrics?",
      "options": [
        "Maps API",
        "Translate API",
        "Cloud Monitoring API",
        "Gmail API"
      ],
      "correct": 2,
      "explanation": "Monitoring."
    },
    {
      "topic": "gcp-integration",
      "section": "Concepts",
      "question": "Metric prefix for GCP?",
      "options": [
        "gcp.",
        "aws.",
        "azure.",
        "system."
      ],
      "correct": 0,
      "explanation": "Namespace."
    },
    {
      "topic": "gcp-integration",
      "section": "Concepts",
      "question": "How are GCP logs sent to Datadog?",
      "options": [
        "Email",
        "FTP",
        "Not possible",
        "Log sink to Pub/Sub, then to Datadog"
      ],
      "correct": 3,
      "explanation": "Pub/Sub."
    },
    {
      "topic": "gcp-integration",
      "section": "Concepts",
      "question": "Why exclude noisy logs in the GCP sink filter?",
      "options": [
        "Faster VMs",
        "Required",
        "No reason",
        "Lower Pub/Sub and Datadog cost"
      ],
      "correct": 3,
      "explanation": "Cost."
    },
    {
      "topic": "gcp-integration",
      "section": "Concepts",
      "question": "GCP free tier VM option?",
      "options": [
        "e2-micro in eligible regions",
        "n2-highmem-96",
        "a2-megagpu",
        "None"
      ],
      "correct": 0,
      "explanation": "Free tier."
    },
    {
      "topic": "gcp-integration",
      "section": "Concepts",
      "question": "Why limit monitored projects?",
      "options": [
        "Required",
        "Faster GCP",
        "No reason",
        "Reduce noise and cost"
      ],
      "correct": 3,
      "explanation": "Scope."
    },
    {
      "topic": "gcp-integration",
      "section": "Concepts",
      "question": "Where do GCP labels show in Datadog?",
      "options": [
        "Nowhere",
        "As logs only",
        "As users",
        "As tags on metrics"
      ],
      "correct": 3,
      "explanation": "Labels."
    },
    {
      "topic": "gcp-integration",
      "section": "Concepts",
      "question": "Does the GCP integration require the Agent?",
      "options": [
        "Yes always",
        "Only for logs",
        "Only for billing",
        "No, it's agentless; the Agent adds host detail"
      ],
      "correct": 3,
      "explanation": "Agentless."
    },
    {
      "topic": "gcp-integration",
      "section": "Concepts",
      "question": "What's the GCP equivalent of CloudWatch?",
      "options": [
        "BigQuery",
        "Pub/Sub",
        "Cloud Monitoring",
        "Cloud Run"
      ],
      "correct": 2,
      "explanation": "Monitoring service."
    },
    {
      "topic": "gcp-integration",
      "section": "Hands-on lab: connect GCP",
      "question": "First lab step in GCP?",
      "options": [
        "Install Kubernetes",
        "Delete projects",
        "Create or pick a project and enable billing alerts",
        "Write monitors"
      ],
      "correct": 2,
      "explanation": "Project."
    },
    {
      "topic": "gcp-integration",
      "section": "Hands-on lab: connect GCP",
      "question": "Where do you add GCP in Datadog?",
      "options": [
        "APM > Services",
        "Logs > Archives",
        "Host Map only",
        "Integrations > Google Cloud Platform"
      ],
      "correct": 3,
      "explanation": "Integration tile."
    },
    {
      "topic": "gcp-integration",
      "section": "Hands-on lab: connect GCP",
      "question": "Which principal gets the token creator role for impersonation?",
      "options": [
        "Your personal account",
        "Everyone",
        "Nobody",
        "Datadog's principal on your service account"
      ],
      "correct": 3,
      "explanation": "Impersonation."
    },
    {
      "topic": "gcp-integration",
      "section": "Hands-on lab: connect GCP",
      "question": "How do you verify GCP metrics arrive?",
      "options": [
        "Check Slack",
        "Check AWS",
        "Check gcp.* metrics or the GCE dashboard",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Verify."
    },
    {
      "topic": "gcp-integration",
      "section": "Hands-on lab: connect GCP",
      "question": "Cleanup after the GCP module?",
      "options": [
        "Delete the VM, sink, Pub/Sub topic and service account if unused",
        "Leave all",
        "Upgrade VM",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Cost."
    },
    {
      "topic": "gcp-integration",
      "section": "Hands-on lab: connect GCP",
      "question": "Command line tool for GCP setup?",
      "options": [
        "aws",
        "kubectl only",
        "az",
        "gcloud"
      ],
      "correct": 3,
      "explanation": "CLI."
    },
    {
      "topic": "gcp-integration",
      "section": "Concepts",
      "question": "Why use one Datadog org for AWS and GCP?",
      "options": [
        "Compare and correlate multi-cloud data in one place",
        "Required",
        "Cheaper always",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Single pane."
    },
    {
      "topic": "gcp-integration",
      "section": "Concepts",
      "question": "GCP metric latency is typically?",
      "options": [
        "Real time always",
        "Days",
        "A few minutes",
        "Never arrives"
      ],
      "correct": 2,
      "explanation": "Delay."
    },
    {
      "topic": "gcp-integration",
      "section": "Hands-on lab: connect GCP",
      "question": "Which GCP resource holds logs before Datadog pulls them?",
      "options": [
        "A Pub/Sub topic and subscription",
        "BigQuery table",
        "Cloud SQL",
        "Firestore"
      ],
      "correct": 0,
      "explanation": "Queue."
    },
    {
      "topic": "gcp-integration",
      "section": "Concepts",
      "question": "Why avoid a downloaded service account key where possible?",
      "options": [
        "Keys can leak and don't expire by default",
        "They're slower",
        "Not supported",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Security."
    },
    {
      "topic": "gcp-integration",
      "section": "Hands-on lab: connect GCP",
      "question": "Where is the free tier e2-micro available?",
      "options": [
        "Specific US regions (e.g. us-central1)",
        "All regions",
        "Only Europe",
        "Nowhere"
      ],
      "correct": 0,
      "explanation": "Region."
    },
    {
      "topic": "gcp-integration",
      "section": "Concepts",
      "question": "Datadog crawls GCP metrics how?",
      "options": [
        "Via the Cloud Monitoring API on a schedule",
        "Agent in every service",
        "Email",
        "SNMP"
      ],
      "correct": 0,
      "explanation": "Crawler."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Parts of Agent 7",
      "question": "Which Agent component runs integrations and collects metrics?",
      "options": [
        "Trace Agent",
        "Process Agent only",
        "The Collector (core agent)",
        "System Probe only"
      ],
      "correct": 2,
      "explanation": "Core."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Parts of Agent 7",
      "question": "Which component receives traces from tracers?",
      "options": [
        "Trace Agent (port 8126)",
        "Collector",
        "DogStatsD",
        "Log Agent"
      ],
      "correct": 0,
      "explanation": "APM."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Parts of Agent 7",
      "question": "Which component receives custom metrics over UDP 8125?",
      "options": [
        "Trace Agent",
        "DogStatsD",
        "System Probe",
        "Forwarder"
      ],
      "correct": 1,
      "explanation": "StatsD."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Parts of Agent 7",
      "question": "Which component sends data to Datadog over HTTPS?",
      "options": [
        "DogStatsD",
        "Collector",
        "Process Agent",
        "The Forwarder"
      ],
      "correct": 3,
      "explanation": "Outbound."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Parts of Agent 7",
      "question": "Which component collects live processes and containers?",
      "options": [
        "Trace Agent",
        "DogStatsD",
        "Forwarder",
        "Process Agent"
      ],
      "correct": 3,
      "explanation": "Processes."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Parts of Agent 7",
      "question": "Which component uses eBPF for network data?",
      "options": [
        "System Probe",
        "DogStatsD",
        "Forwarder",
        "Collector"
      ],
      "correct": 0,
      "explanation": "Kernel."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Config files and checks",
      "question": "Main Agent config file on Linux?",
      "options": [
        "/etc/datadog-agent/datadog.yaml",
        "/var/log/datadog.yaml",
        "/opt/agent.conf",
        "~/.datadog"
      ],
      "correct": 0,
      "explanation": "Main config."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Config files and checks",
      "question": "Where do integration configs live?",
      "options": [
        "/etc/hosts",
        "/tmp",
        "/etc/datadog-agent/conf.d/<integration>.d/conf.yaml",
        "/usr/bin"
      ],
      "correct": 2,
      "explanation": "Checks."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Config files and checks",
      "question": "Main Agent config on Windows?",
      "options": [
        "C:\\Windows\\datadog.ini",
        "Registry only",
        "Desktop",
        "C:\\ProgramData\\Datadog\\datadog.yaml"
      ],
      "correct": 3,
      "explanation": "Windows path."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Config files and checks",
      "question": "After editing config, what must you do?",
      "options": [
        "Nothing",
        "Restart the Agent",
        "Reboot AWS",
        "Reinstall Java"
      ],
      "correct": 1,
      "explanation": "Reload."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Config files and checks",
      "question": "Setting to enable log collection?",
      "options": [
        "logs_enabled: true",
        "apm: off",
        "logs: false",
        "collect: yes"
      ],
      "correct": 0,
      "explanation": "Logs."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Config files and checks",
      "question": "Setting to enable live processes?",
      "options": [
        "processes: on",
        "ps: true",
        "process_config: process_collection: enabled: true",
        "live: 1"
      ],
      "correct": 2,
      "explanation": "Processes."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Hands-on lab: install and break the Agent",
      "question": "Command to check Agent health?",
      "options": [
        "agent --health",
        "sudo datadog-agent status",
        "datadog check",
        "systemctl agent"
      ],
      "correct": 1,
      "explanation": "Status."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Hands-on lab: install and break the Agent",
      "question": "You put a wrong API key in datadog.yaml. Symptom?",
      "options": [
        "Nothing",
        "Status shows API key invalid and the host stops reporting",
        "Faster data",
        "More hosts"
      ],
      "correct": 1,
      "explanation": "Bad key."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Hands-on lab: install and break the Agent",
      "question": "YAML indentation error in datadog.yaml. What happens?",
      "options": [
        "Works fine",
        "Auto-fixed",
        "Datadog emails you",
        "Agent fails to start or ignores settings"
      ],
      "correct": 3,
      "explanation": "YAML."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Hands-on lab: install and break the Agent",
      "question": "Blocking outbound HTTPS from the VM causes what?",
      "options": [
        "Faster Agent",
        "No effect",
        "Agent can't send data; status shows connection errors",
        "More metrics"
      ],
      "correct": 2,
      "explanation": "Network."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Hands-on lab: install and break the Agent",
      "question": "Where are Agent logs on Linux?",
      "options": [
        "/etc/datadog-agent/log",
        "/var/log/datadog/agent.log",
        "~/agent.log",
        "/dev/null"
      ],
      "correct": 1,
      "explanation": "Logs."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Agent configuration",
      "question": "Set host tags in the Agent?",
      "options": [
        "host_tags.txt",
        "In the API key",
        "tags: ['env:lab', 'team:sre'] in datadog.yaml",
        "Not possible"
      ],
      "correct": 2,
      "explanation": "Tags."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Agent configuration",
      "question": "Which setting points the Agent to a non-US1 site?",
      "options": [
        "region: eu",
        "site: datadoghq.eu (or your site)",
        "url: eu",
        "None"
      ],
      "correct": 1,
      "explanation": "Site."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Agent configuration",
      "question": "Run a single check manually for debugging?",
      "options": [
        "datadog run <name>",
        "sudo -u dd-agent datadog-agent check <name>",
        "agent test",
        "check.sh"
      ],
      "correct": 1,
      "explanation": "Check command."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Troubleshooting cheat sheet",
      "question": "Agent installed but no host in Datadog. First check?",
      "options": [
        "datadog-agent status for API key and connectivity errors",
        "Reinstall AWS",
        "Add monitors",
        "Wait a week"
      ],
      "correct": 0,
      "explanation": "Status first."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Troubleshooting cheat sheet",
      "question": "Collect a support bundle for Datadog support?",
      "options": [
        "agent zip",
        "datadog dump",
        "tar /etc",
        "datadog-agent flare"
      ],
      "correct": 3,
      "explanation": "Flare."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Troubleshooting cheat sheet",
      "question": "Integration check shows errors in status. Next?",
      "options": [
        "Ignore",
        "Delete Agent",
        "Fix the conf.yaml values (host, user, password) and restart",
        "Add RAM"
      ],
      "correct": 2,
      "explanation": "Config."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Why should you know this?",
      "question": "Why learn to break and fix the Agent?",
      "options": [
        "For fun only",
        "Required",
        "No reason",
        "Real jobs involve troubleshooting missing data"
      ],
      "correct": 3,
      "explanation": "Troubleshooting."
    }
  ]
};
