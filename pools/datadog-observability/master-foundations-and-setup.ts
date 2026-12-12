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
      "options": ["Monitoring checks known problems; observability explores unknown ones", "They're the same practice described with two different words", "Observability is only logs, while monitoring covers everything else", "Monitoring is only traces, while observability adds metrics and logs"],
      "correct": 0,
      "explanation": "Difference."
    },
    {
      "topic": "observability-fundamentals",
      "section": "Key ideas to remember",
      "question": "Why are consistent tags important?",
      "options": ["They change the colours used on dashboards", "They reduce CPU usage on every host", "They're optional decoration for filtering", "They link a service's metrics, logs and traces"],
      "correct": 3,
      "explanation": "Correlation."
    },
    {
      "topic": "observability-fundamentals",
      "section": "Key ideas to remember",
      "question": "What is cardinality?",
      "options": ["The number of CPUs on a host", "The disk size of a host", "Unique tag value combinations", "The number of dashboards in use"],
      "correct": 2,
      "explanation": "Unique series."
    },
    {
      "topic": "observability-fundamentals",
      "section": "Key ideas to remember",
      "question": "Why avoid user_id as a metric tag?",
      "options": ["It's not allowed in YAML tag lists", "It creates huge cardinality and cost", "It speeds queries up too much", "There's no real reason to avoid it"],
      "correct": 1,
      "explanation": "Cost."
    },
    {
      "topic": "observability-fundamentals",
      "section": "Words you will see everywhere",
      "question": "What is a 'service' in Datadog?",
      "options": ["A named app component, like order-service", "A machine that reports to Datadog", "A tag value with no other meaning", "A dashboard for an application"],
      "correct": 0,
      "explanation": "Service."
    },
    {
      "topic": "observability-fundamentals",
      "section": "Words you will see everywhere",
      "question": "What is a 'host'?",
      "options": ["A named application component", "A trace through several services", "A machine or VM that reports to Datadog", "A span inside a request"],
      "correct": 2,
      "explanation": "Host."
    },
    {
      "topic": "observability-fundamentals",
      "section": "Words you will see everywhere",
      "question": "What is an 'env' tag for?",
      "options": ["Splitting the bill by team", "Colouring graphs by environment", "Separating prod, staging and other envs", "Tracking individual user IDs"],
      "correct": 2,
      "explanation": "Environment."
    },
    {
      "topic": "observability-fundamentals",
      "section": "Words you will see everywhere",
      "question": "What is a 'monitor'?",
      "options": ["A widget placed on a dashboard", "A log file written by the Agent", "A rule that alerts on a condition", "A VM that runs the Agent"],
      "correct": 2,
      "explanation": "Alerting."
    },
    {
      "topic": "observability-fundamentals",
      "section": "Words you will see everywhere",
      "question": "What is a 'span'?",
      "options": ["One timed operation within a trace", "A full trace from start to end", "A metric sampled every second", "A log index for one service"],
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
      "options": ["Cloud metrics pulled from AWS/GCP APIs", "Process lists from every monitored host", "Live profiles from each running service", "Local log files written on each host"],
      "correct": 0,
      "explanation": "Agentless."
    },
    {
      "topic": "observability-fundamentals",
      "section": "How Datadog fits together",
      "question": "Where do apps send traces first?",
      "options": ["To the local Agent's trace port", "Directly to a Slack channel", "To the user's browser", "To an S3 bucket in AWS"],
      "correct": 0,
      "explanation": "Agent forwards."
    },
    {
      "topic": "observability-fundamentals",
      "section": "Why should you know this?",
      "question": "Why do companies want observability skills?",
      "options": ["To reduce the amount of code written", "Faster detection and fixing of incidents", "To skip testing before releases", "To replace developers with tools"],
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
      "options": ["Do every lab and break things on purpose", "Only read the lessons carefully", "Skip the labs to save time", "Copy screenshots from others"],
      "correct": 0,
      "explanation": "Hands-on."
    },
    {
      "topic": "observability-fundamentals",
      "section": "What you need",
      "question": "What account do you need beyond Datadog for labs?",
      "options": ["An AWS account (and GCP for its module)", "A bank account API for billing", "Nothing else at all", "A mainframe for the Java labs"],
      "correct": 0,
      "explanation": "Cloud."
    },
    {
      "topic": "observability-fundamentals",
      "section": "Hands-on lab: no account needed",
      "question": "What can you do before creating any account?",
      "options": ["Explore Datadog's public docs and concepts", "Install the Agent on production servers", "Send logs from your laptop to Datadog", "Nothing at all until the accounts exist"],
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
      "options": ["One signal is always enough to debug", "Each signal shows a different part", "It saves nothing compared with one", "Correlation is required by law"],
      "correct": 1,
      "explanation": "Context."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Concepts",
      "question": "Why start the Datadog trial on lab day rather than earlier?",
      "options": ["The 14-day trial clock starts at sign-up", "The trial lasts forever once started", "There's no real reason to wait", "It's cheaper to start it earlier"],
      "correct": 0,
      "explanation": "Timing."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Concepts",
      "question": "Which Datadog site should you pick?",
      "options": ["Any site, switching between them daily", "The region closest to you, used everywhere", "Always the EU site, for privacy", "It doesn't matter for keys or URLs"],
      "correct": 1,
      "explanation": "Site matters."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Concepts",
      "question": "API key vs application key?",
      "options": ["They're the same key with two names", "App keys send data; API keys manage it", "API keys send data; app keys manage via the API", "API keys only read dashboards"],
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
      "options": ["A t2.nano, to keep costs as low as possible", "A t3.medium-class VM with enough memory, stopped when idle", "An x1e.32xlarge, so nothing ever runs out of memory", "No instance — the Java labs run only on a laptop"],
      "correct": 1,
      "explanation": "Memory for Java."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Concepts",
      "question": "Why open only SSH (22) from your IP in the security group?",
      "options": ["It makes SSH connections faster", "Limits exposure to attacks", "The Agent requires port 22 only", "There's no real reason to limit it"],
      "correct": 1,
      "explanation": "Least exposure."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Concepts",
      "question": "What does stopping an EC2 instance save?",
      "options": ["Compute charges (disk still costs)", "Everything, including disk storage", "Nothing — billing continues", "Only network transfer charges"],
      "correct": 0,
      "explanation": "Stop."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Concepts",
      "question": "Why set a billing alert on day one?",
      "options": ["Datadog requires one to start", "It speeds up the labs", "There's no real reason for it", "To catch unexpected cloud costs early"],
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
      "options": ["Create the Datadog trial account", "Install Kubernetes on the VM", "Write the first monitors", "Buy a domain for the shop"],
      "correct": 0,
      "explanation": "Account."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Hands-on lab: account and VM",
      "question": "After launching EC2, how do you connect?",
      "options": ["SSH with your key pair", "FTP with your password", "Telnet on port 23", "Email to the instance"],
      "correct": 0,
      "explanation": "Access."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Hands-on lab: account and VM",
      "question": "What do you install on the VM to run Java services?",
      "options": ["A JDK (e.g. OpenJDK 17)", "Python 2 only", "Nothing at all", "IIS for Windows"],
      "correct": 0,
      "explanation": "Java."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Hands-on lab: account and VM",
      "question": "Where do you copy the one-line Agent install command from?",
      "options": ["A random blog post about Datadog", "The billing page for the account", "Datadog's Agent install page for your OS", "A Stack Overflow answer only"],
      "correct": 2,
      "explanation": "Official."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Hands-on lab: account and VM",
      "question": "How do you confirm the VM appears in Datadog?",
      "options": ["Check Slack for a welcome message", "Check the Infrastructure List or Host Map", "Check S3 for an Agent file", "Nothing — it appears on its own"],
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
      "options": ["Everything, unlimited, forever", "Nothing at all after the trial", "Only APM for a single service", "Basic infra monitoring for a few hosts"],
      "correct": 3,
      "explanation": "Free tier."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Concepts",
      "question": "Why tag the lab VM with env:lab?",
      "options": ["To filter and later clean up lab data", "To colour the host on the map", "AWS requires an env tag", "There's no real reason for it"],
      "correct": 0,
      "explanation": "Organisation."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Hands-on lab: account and VM",
      "question": "Which region choice matters for AWS cost?",
      "options": ["Spread resources across all regions", "None — region doesn't matter", "Change region every day", "One region for all lab resources"],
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
      "options": ["Account ownership and recovery", "AWS requires a personal email", "It makes sign-up faster", "There's no real reason for it"],
      "correct": 0,
      "explanation": "Ownership."
    },
    {
      "topic": "lab-setup-aws-vm-and-datadog-account",
      "section": "Hands-on lab: account and VM",
      "question": "Datadog org settings page holds what?",
      "options": ["API keys, application keys and users", "EC2 instances for the account", "Kubernetes pods for the cluster", "Java code for the services"],
      "correct": 0,
      "explanation": "Organization settings."
    },
    {
      "topic": "aws-integration",
      "section": "Agentless vs Agent",
      "question": "AWS integration alone gives you what?",
      "options": ["Process-level detail for each host", "In-app traces from each service", "Live profiles from each service", "CloudWatch metrics for AWS services"],
      "correct": 3,
      "explanation": "Agentless."
    },
    {
      "topic": "aws-integration",
      "section": "Agentless vs Agent",
      "question": "Why install the Agent on EC2 even with the AWS integration?",
      "options": ["Higher-resolution metrics, processes, logs, APM", "It isn't needed at all alongside AWS", "To delete old CloudWatch data for you", "It's needed for billing purposes only"],
      "correct": 0,
      "explanation": "Depth."
    },
    {
      "topic": "aws-integration",
      "section": "Agentless vs Agent",
      "question": "Managed services like RDS or SQS are monitored how?",
      "options": ["The Agent installed inside RDS", "Through the AWS integration (CloudWatch)", "It isn't possible to monitor them", "Only through their logs"],
      "correct": 1,
      "explanation": "Managed."
    },
    {
      "topic": "aws-integration",
      "section": "How it connects",
      "question": "How does Datadog access your AWS account?",
      "options": ["A read-only IAM role that Datadog assumes", "Your AWS root account's credentials", "SSH keys to each of your instances", "An email link that AWS sends to Datadog"],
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
      "options": ["It makes collection faster", "Datadog only needs read access", "Java requires a read-only role", "There's no real reason for it"],
      "correct": 1,
      "explanation": "Security."
    },
    {
      "topic": "aws-integration",
      "section": "Metric polling vs Metric Streams",
      "question": "Default AWS metric collection method?",
      "options": ["Real-time streaming of every metric", "SNMP polling from each host", "API polling every ~10 minutes", "Only through the Agent"],
      "correct": 2,
      "explanation": "Polling."
    },
    {
      "topic": "aws-integration",
      "section": "Metric polling vs Metric Streams",
      "question": "Metric Streams advantage?",
      "options": ["It's free to run", "There's no AWS cost", "Lower latency (2-3 minutes)", "It keeps more history"],
      "correct": 2,
      "explanation": "Speed."
    },
    {
      "topic": "aws-integration",
      "section": "Metric polling vs Metric Streams",
      "question": "Metric Streams cost concern?",
      "options": ["Firehose and CloudWatch stream charges", "None — the stream is completely free", "It's free on every Datadog plan, always", "Only the Datadog side adds any cost"],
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
      "options": ["Delete the unused AWS services", "Ignore them and pay for the metrics", "Disable unused namespaces in the integration", "Add more namespaces to compensate"],
      "correct": 2,
      "explanation": "Scope."
    },
    {
      "topic": "aws-integration",
      "section": "Controlling metric flow and cost",
      "question": "How do you limit EC2 instances collected?",
      "options": ["Stop CloudWatch for those instances", "Move them to another region", "Tag filters on the integration", "It isn't possible to limit them"],
      "correct": 2,
      "explanation": "Filters."
    },
    {
      "topic": "aws-integration",
      "section": "Controlling metric flow and cost",
      "question": "Why limit regions in the integration?",
      "options": ["It makes EC2 instances faster", "AWS requires region limits", "Avoid API calls and data you don't use", "There's no real reason to limit them"],
      "correct": 2,
      "explanation": "Cost."
    },
    {
      "topic": "aws-integration",
      "section": "CloudWatch logs",
      "question": "What ships CloudWatch logs to Datadog?",
      "options": ["The Datadog Forwarder Lambda or Firehose", "The Host Map, from each instance", "S3 directly, with no Lambda involved", "Email reports sent by AWS each day"],
      "correct": 0,
      "explanation": "Forwarder."
    },
    {
      "topic": "aws-integration",
      "section": "CloudWatch logs",
      "question": "How are log groups connected to the Forwarder?",
      "options": ["Subscription filters or auto triggers", "Cron jobs that copy the logs over", "Manual copies made each morning", "It isn't possible to connect them"],
      "correct": 0,
      "explanation": "Subscriptions."
    },
    {
      "topic": "aws-integration",
      "section": "CloudWatch logs",
      "question": "Lambda function logs are useful for what?",
      "options": ["Billing for each function call made", "Debugging serverless errors and cold starts", "DNS lookups made by the functions", "Fonts used by the functions' output"],
      "correct": 1,
      "explanation": "Serverless."
    },
    {
      "topic": "aws-integration",
      "section": "CloudWatch logs",
      "question": "Cleanup at course end for logs?",
      "options": ["Leave them running after the course", "Delete the Forwarder and subscription filters", "Double them for redundancy", "Nothing — they cost nothing"],
      "correct": 1,
      "explanation": "Cost."
    },
    {
      "topic": "aws-integration",
      "section": "Hands-on lab: connect AWS",
      "question": "Where do you start the AWS integration in Datadog?",
      "options": ["APM > Services > Add AWS", "Logs > Pipelines > Add AWS", "Notebooks > New > AWS", "Integrations > Amazon Web Services"],
      "correct": 3,
      "explanation": "Integration tile."
    },
    {
      "topic": "aws-integration",
      "section": "Hands-on lab: connect AWS",
      "question": "After setup, where do EC2 metrics appear?",
      "options": ["Only in Slack notifications", "Nowhere until a dashboard is built", "The AWS EC2 dashboard and Metrics Explorer", "In the Continuous Profiler"],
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
      "options": ["To pay more for monitoring", "AWS requires an integration", "There's no real reason to connect", "To see managed services beside app data"],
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
      "options": ["Your Gmail password for the project", "An SSH key stored on the VM", "The project's root account login", "A service account with viewer roles"],
      "correct": 3,
      "explanation": "Service account."
    },
    {
      "topic": "gcp-integration",
      "section": "Concepts",
      "question": "Modern recommended GCP auth method?",
      "options": ["Uploading a JSON key file every time", "Sharing a user's password with Datadog", "Service account impersonation (no key file)", "None — no auth is needed"],
      "correct": 2,
      "explanation": "Keyless."
    },
    {
      "topic": "gcp-integration",
      "section": "Concepts",
      "question": "Which roles does the Datadog service account need?",
      "options": ["Compute, Monitoring and Cloud Asset Viewer", "Owner on the whole of the project", "Editor on the whole of the project", "Billing Account Administrator role"],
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
      "options": ["Email exports from Cloud Logging", "FTP uploads of log files", "It isn't possible to send them", "Log sink to Pub/Sub, then to Datadog"],
      "correct": 3,
      "explanation": "Pub/Sub."
    },
    {
      "topic": "gcp-integration",
      "section": "Concepts",
      "question": "Why exclude noisy logs in the GCP sink filter?",
      "options": ["It makes the VMs faster", "GCP requires sink filters", "There's no real reason to filter", "Lower Pub/Sub and Datadog cost"],
      "correct": 3,
      "explanation": "Cost."
    },
    {
      "topic": "gcp-integration",
      "section": "Concepts",
      "question": "GCP free tier VM option?",
      "options": ["e2-micro in eligible regions", "n2-highmem-96 in any region", "a2-megagpu-16g for testing", "None — there's no free VM"],
      "correct": 0,
      "explanation": "Free tier."
    },
    {
      "topic": "gcp-integration",
      "section": "Concepts",
      "question": "Why limit monitored projects?",
      "options": ["GCP requires a project limit", "It makes GCP faster to use", "There's no real reason to limit", "Reduce noise and cost"],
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
      "options": ["Yes, always, on every single VM", "Only for logs, not for any metrics", "Only for collecting billing data", "No — it's agentless; the Agent adds detail"],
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
      "options": ["Install Kubernetes in the project", "Delete the default projects first", "Pick a project and set billing alerts", "Write the monitors before anything"],
      "correct": 2,
      "explanation": "Project."
    },
    {
      "topic": "gcp-integration",
      "section": "Hands-on lab: connect GCP",
      "question": "Where do you add GCP in Datadog?",
      "options": ["APM > Services > Add GCP", "Logs > Archives > Add GCP", "Infrastructure > Host Map only", "Integrations > Google Cloud Platform"],
      "correct": 3,
      "explanation": "Integration tile."
    },
    {
      "topic": "gcp-integration",
      "section": "Hands-on lab: connect GCP",
      "question": "Which principal gets the token creator role for impersonation?",
      "options": ["Your personal Google account", "Everyone in the organisation", "Nobody — no role is needed", "Datadog's principal, on your account"],
      "correct": 3,
      "explanation": "Impersonation."
    },
    {
      "topic": "gcp-integration",
      "section": "Hands-on lab: connect GCP",
      "question": "How do you verify GCP metrics arrive?",
      "options": ["Check Slack for a confirmation message", "Check the AWS integration's status page", "Check gcp.* metrics or the GCE dashboard", "Nothing — arrival is confirmed automatically"],
      "correct": 2,
      "explanation": "Verify."
    },
    {
      "topic": "gcp-integration",
      "section": "Hands-on lab: connect GCP",
      "question": "Cleanup after the GCP module?",
      "options": ["Delete the VM, sink, topic and unused account", "Leave everything running for later modules", "Upgrade the VM so it can be kept long term", "Nothing — GCP cleans up unused resources"],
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
      "options": ["Correlate multi-cloud data in one place", "Datadog only allows a single org", "It's always cheaper than two orgs", "There's no real reason to do so"],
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
      "options": ["A Pub/Sub topic and subscription", "A BigQuery dataset and table", "A Cloud SQL database instance", "A Firestore document collection"],
      "correct": 0,
      "explanation": "Queue."
    },
    {
      "topic": "gcp-integration",
      "section": "Concepts",
      "question": "Why avoid a downloaded service account key where possible?",
      "options": ["Keys can leak and never expire by default", "Key files are slower to authenticate", "Key files aren't supported by Datadog", "There's no real reason to avoid them"],
      "correct": 0,
      "explanation": "Security."
    },
    {
      "topic": "gcp-integration",
      "section": "Hands-on lab: connect GCP",
      "question": "Where is the free tier e2-micro available?",
      "options": ["Specific US regions, e.g. us-central1", "Every GCP region around the world", "Only regions inside the European Union", "Nowhere — the free VM was removed"],
      "correct": 0,
      "explanation": "Region."
    },
    {
      "topic": "gcp-integration",
      "section": "Concepts",
      "question": "Datadog crawls GCP metrics how?",
      "options": ["The Cloud Monitoring API, on a schedule", "An Agent running inside every GCP service", "Email exports that GCP sends each day", "SNMP polling of each VM on the network"],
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
      "options": ["Trace Agent (port 8126)", "Collector (port 8125)", "DogStatsD (port 8125)", "Log Agent (port 10516)"],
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
      "options": ["/etc/datadog-agent/datadog.yaml", "/var/log/datadog/datadog.yaml", "/opt/datadog/agent.conf", "~/.datadog/config.yaml"],
      "correct": 0,
      "explanation": "Main config."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Config files and checks",
      "question": "Where do integration configs live?",
      "options": ["/etc/hosts on the machine", "/tmp/datadog/<name>.yaml", "conf.d/<integration>.d/conf.yaml", "/usr/bin/datadog/conf"],
      "correct": 2,
      "explanation": "Checks."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Config files and checks",
      "question": "Main Agent config on Windows?",
      "options": ["C:\\Windows\\datadog.ini", "The registry only, no file", "On the Desktop as datadog.yaml", "C:\\ProgramData\\Datadog\\datadog.yaml"],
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
      "options": ["processes: enabled: true", "ps_enabled: true (datadog.yaml)", "process_collection: enabled: true", "live_processes: 1 (datadog.yaml)"],
      "correct": 2,
      "explanation": "Processes."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Hands-on lab: install and break the Agent",
      "question": "Command to check Agent health?",
      "options": ["datadog-agent --health", "sudo datadog-agent status", "datadog-agent check all", "systemctl status agent-dd"],
      "correct": 1,
      "explanation": "Status."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Hands-on lab: install and break the Agent",
      "question": "You put a wrong API key in datadog.yaml. Symptom?",
      "options": ["Nothing — data keeps flowing as normal", "Status shows an invalid key; host stops reporting", "Data arrives faster than it did before", "More hosts start appearing in the list"],
      "correct": 1,
      "explanation": "Bad key."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Hands-on lab: install and break the Agent",
      "question": "YAML indentation error in datadog.yaml. What happens?",
      "options": ["It works fine anyway", "It's fixed automatically", "Datadog emails a correction", "The Agent fails or ignores settings"],
      "correct": 3,
      "explanation": "YAML."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Hands-on lab: install and break the Agent",
      "question": "Blocking outbound HTTPS from the VM causes what?",
      "options": ["The Agent runs faster while offline", "No effect on data delivery at all", "The Agent can't send; status shows errors", "More metrics are collected locally"],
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
      "options": ["A host_tags.txt file beside the config", "Inside the API key itself", "tags: ['env:lab', 'team:sre'] in datadog.yaml", "It isn't possible to set host tags"],
      "correct": 2,
      "explanation": "Tags."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Agent configuration",
      "question": "Which setting points the Agent to a non-US1 site?",
      "options": ["region: eu in datadog.yaml", "site: datadoghq.eu (or your site)", "url: eu.datadog.com in datadog.yaml", "None — the Agent detects it"],
      "correct": 1,
      "explanation": "Site."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Agent configuration",
      "question": "Run a single check manually for debugging?",
      "options": ["datadog run <name> --once --verbose", "sudo -u dd-agent datadog-agent check <name>", "agent test <name> --verbose --all", "./check.sh <name> from the conf.d folder"],
      "correct": 1,
      "explanation": "Check command."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Troubleshooting cheat sheet",
      "question": "Agent installed but no host in Datadog. First check?",
      "options": ["datadog-agent status, for key/network errors", "Reinstall the AWS integration from scratch", "Add monitors for the host and wait", "Wait a week for the host to appear"],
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
      "options": ["Ignore it until the next restart", "Delete and reinstall the Agent", "Fix conf.yaml values, then restart", "Add more RAM to the host"],
      "correct": 2,
      "explanation": "Config."
    },
    {
      "topic": "datadog-agent-on-linux-and-windows",
      "section": "Why should you know this?",
      "question": "Why learn to break and fix the Agent?",
      "options": ["For fun only, nothing more", "Datadog requires it for the trial", "There's no real reason to learn it", "Real jobs mean fixing missing data"],
      "correct": 3,
      "explanation": "Troubleshooting."
    }
  ]
};
