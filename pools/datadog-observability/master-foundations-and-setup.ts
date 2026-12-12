import type { MasterPool, MasterSeedQuestion } from "../types";

// 2026-12-12: all 120 original questions retired (kept so ids keep their positions) and replaced by
// harder, lesson-only questions — two thirds code snippets, verified by running them.
const retireFirst = (n: number) => (q: MasterSeedQuestion, i: number): MasterSeedQuestion =>
  i < n ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "datadog-observability",
  "domain": "foundations-and-setup",
  "idPrefix": "dd.m.found",
  "questions": ([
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
    },

    // 2026-12-12: replacement set.
    {"topic":"observability-fundamentals","section":"The three pillars (plus one)","question":"An on-call engineer wrote down four needs during an outage. Which mapping of needs to signals matches the lesson?","options":["A metrics, B logs, C traces, D profiles","A logs, B metrics, C traces, D profiles","A metrics, B traces, C logs, D profiles","A metrics, B logs, C profiles, D traces"],"correct":0,"explanation":"Metrics answer \"is something wrong?\", logs \"what exactly happened?\", traces \"where is it slow?\" and profiles \"which line of code?\".","code":"Incident 4127 - checkout degraded\nOwner: on-call (payments team)\nNeed A: is the error rate above normal right now?\nNeed B: the exact exception text for order 88812\nNeed C: which hop of checkout > payment > DB adds 2 s\nNeed D: which method burns 60% of CPU in payment\nStatus: investigating\nNext update: 02:30"},
    {"topic":"observability-fundamentals","section":"Words you will see everywhere","question":"A learner wrote this week-1 glossary. Which correction does it need?","options":["Metric and Log definitions are swapped","Host should say Datadog's collector program","Trace and Span definitions are swapped","Agent should say a server or VM"],"correct":2,"explanation":"A trace is the path one request takes through your services; a span is one step inside that trace.","code":"My glossary - week 1\nHost:   a server or VM\nAgent:  Datadog's collector program\nMetric: a number over time\nLog:    a text line an app writes\nTrace:  one step inside a request\nSpan:   the path a request takes through services\nTag:    a key:value label such as env:prod"},
    {"topic":"observability-fundamentals","section":"Key ideas to remember","question":"What is wrong with the intern's note in this reliability review?","options":["Nothing; the SLO is whatever was measured last","The labels are reversed: 99.2% is the SLI, 99% the SLO","SLIs are targets, so the 99% must be the SLI","Both numbers are SLOs because they cover 30 days"],"correct":1,"explanation":"An SLI is a measurement (99.2% of requests under 500 ms); an SLO is the target (99% over 30 days).","code":"Reliability review - checkout service\nMeasured over the last 30 days:\n  requests under 500 ms: 99.2%\nAgreed target:\n  99% of requests under 500 ms over 30 days\nNote from intern:\n  \"Our SLO is 99.2% and our SLI is 99%.\"\nReviewer: ?"},
    {"topic":"observability-fundamentals","section":"Key ideas to remember","question":"Which golden signal has no panel in this dashboard plan?","options":["Latency","Traffic","Saturation","Errors"],"correct":3,"explanation":"Duration covers latency, requests per second covers traffic and CPU used vs limit covers saturation; nothing tracks errors.","code":"Dashboard plan: orders-api\nPanel 1: p95 request duration (ms)\nPanel 2: requests per second\nPanel 3: CPU saturation (used vs limit)\nPanel 4: deploy markers\nPanel 5: host count\nPanel 6: build number\nPanel 7: top 10 log sources by volume"},
    {"topic":"observability-fundamentals","section":"Key ideas to remember","question":"Why is the payment service missing from this filtered result?","options":["Tag filters only match services that have a team tag","env:prod only matches hosts, never services","It uses different tag keys, so env:prod never matches it","Payment sends too few tags to be stored at all"],"correct":2,"explanation":"Tags are the glue only when they are consistent; payment uses environment:/svc: instead of env:/service:, so the env:prod filter cannot find it. Bad tagging is the number one beginner mistake.","code":"Tags each service sends:\ncheckout:  env:prod, service:checkout, team:payments\npayment:   environment:production, svc:payment\ninventory: env:prod, service:inventory, team:stock\nDashboard filter:\nquery:  env:prod\nresult: checkout, inventory\nNote: payment is running and healthy"},
    {"topic":"observability-fundamentals","section":"Key ideas to remember","question":"Which situation needs observability rather than plain monitoring?","options":["Only iPhone users in Brazil are slow and no alert covers it","A disk fills to 100% and the disk-full alert fires","CPU passes 90% and the known CPU threshold alert pages","A host stops reporting and the host-down check fires"],"correct":0,"explanation":"Monitoring tells you a known thing broke; observability helps with unknown problems nobody wrote an alert for."},
    {"topic":"observability-fundamentals","section":"How Datadog fits together","question":"Which line of this team wiki puts an item in the wrong stage?","options":["Java tracer, which belongs to storing","Notebook for the post-mortem, which belongs to acting","Workflow that restarts a pod, which belongs to visualizing","Alert that pages on-call, which belongs to acting"],"correct":3,"explanation":"Visualizing is dashboards and notebooks; acting is monitors, alerts and automation, so an alert belongs to acting.","code":"Team wiki: where things live\nCollecting:  Datadog Agent\nCollecting:  GCP integration\nCollecting:  Java tracer\nVisualizing: notebook for the post-mortem\nVisualizing: service dashboard\nActing:      error-rate monitor\nActing:      workflow that restarts a pod\nVisualizing: alert that pages on-call"},
    {"topic":"observability-fundamentals","section":"How to use this course","question":"Which line of this study plan goes against the course's advice?","options":["Trial: started on the day of the lab setup module","Mon: skip the APM lab, watch a video of it instead","Pace: 7 hours a week for 8 weeks","Tue: notebook - what I did, what broke, how I fixed it"],"correct":1,"explanation":"The course says do the lab in your own environment and do not skip it; Datadog is learned by clicking and breaking things.","code":"My plan - week 3\nMon: read APM concepts (25 min)\nMon: skip the APM lab, watch a video of it instead\nTue: take the APM topic test\nTue: notebook - what I did, what broke, how I fixed it\nThu: read profiler concepts (20 min)\nTrial: started on the day of the lab setup module\nPace: 7 hours a week for 8 weeks"},
    {"topic":"observability-fundamentals","section":"How to use this course","question":"A learner starts the 14-day Datadog trial on day one, while still reading the fundamentals. What risk does the lesson point to?","options":["The trial may end before the APM, profiler, logs and Synthetics labs","The trial cannot start until an AWS integration is connected","Fundamentals data counts against the AWS free tier allowance","The account gets locked to the US1 site if started too early"],"correct":0,"explanation":"Starting the trial on the lab setup day keeps the trial-heavy modules (APM, profiler, logs, Synthetics) inside the 14 days."},
    {"topic":"observability-fundamentals","section":"What you need","question":"Apart from the optional GCP module, which labs can this learner NOT do yet?","options":["APM and profiler labs","CI/CD and AIOps labs","Kubernetes labs","Custom metric labs"],"correct":2,"explanation":"Docker plus kind or minikube is what the Kubernetes labs need; Java/Maven covers APM, profiler and custom metrics, and GitHub covers CI/CD and AIOps.","code":"Laptop setup checklist\n[x] Datadog account (trial)\n[x] AWS account (free tier)\n[ ] GCP account\n[x] Terminal\n[x] Java 17 + Maven\n[ ] Docker and kind or minikube\n[x] GitHub account"},
    {"topic":"observability-fundamentals","section":"Why should you know this?","question":"Leadership asks: \"Is checkout meeting its reliability target?\" Which answer does the lesson point to?","options":["A flame graph of the slowest checkout request","An SLO, which answers the question in one number","A list of every ERROR log line from this month","The Host Map coloured by CPU usage per host"],"correct":1,"explanation":"Use case 3: an SLO answers whether the service meets its reliability target in one number."},
    {"topic":"observability-fundamentals","section":"Hands-on lab: no account needed","question":"Which item from the lab's step 2 list is missing from these notes?","options":["A metric you would want during an outage","A log line you would want during an outage","Three tags to put on everything","A trace you would want during an outage"],"correct":3,"explanation":"Step 2 asks for one metric, one log line and one trace; the notes have no trace.","code":"Lab notes: hobby app \"recipe-box\"\nStages: collect -> store -> visualize -> act (drawn)\nMetric: requests per second on /search\nLog:    ERROR Recipe import failed: timeout\nTags:   env, service, team\nBasics: ran top, df -h, systemctl status\nBasics: mvn spring-boot:run hello-world\nDone:   yes"},
    {"topic":"observability-fundamentals","section":"The three pillars (plus one)","question":"In this incident timeline, which question did the 09:07 entry answer?","options":["Is something wrong?","What exactly happened?","Which line of code?","Where is it slow?"],"correct":2,"explanation":"Profiles show which code uses CPU and memory, answering \"which line of code?\".","code":"Incident timeline - checkout\n09:00 page     on-call acknowledged\n09:02 metric   p95 latency 2.9 s (normal 0.4 s)\n09:03 trace    checkout > payment > DB, 2.6 s in DB span\n09:05 log      ERROR Payment failed: timeout\n09:07 profile  PaymentService.retry() at 55% CPU\n09:15 fix      retry backoff deployed\n09:30 metric   p95 latency back to 0.4 s"},
    {"topic":"observability-fundamentals","section":"Key ideas to remember","question":"Which statement about tags is false?","options":["Tags help dashboards but cannot be used to filter data","Bad tagging is the number one beginner mistake","A tag such as env:prod is a key:value label","Tags such as team:payments let you group data by owner"],"correct":0,"explanation":"Tags are the glue: env:prod, service:checkout and team:payments let you filter and group everything."},
    {"topic":"observability-fundamentals","section":"Words you will see everywhere","question":"How many traces and spans does this excerpt show?","options":["6 traces and 2 spans","1 trace and 8 spans","2 traces and 8 spans","2 traces and 6 spans"],"correct":3,"explanation":"Each trace is one request end to end (two here); each span is one step inside a trace (four plus two).","code":"Trace 7f3a  GET /checkout  2.4 s\n  span  checkout   handle request\n  span  payment    charge card\n  span  DB         INSERT payment row\n  span  email      send receipt\nTrace 7f3b  GET /cart  0.1 s\n  span  cart       handle request\n  span  DB         SELECT cart items"},
    {"topic":"observability-fundamentals","section":"Key ideas to remember","question":"A team can afford only four alerts for a new service. Which set follows the lesson?","options":["CPU, memory, disk and network usage","Latency, traffic, errors and saturation","Metrics, logs, traces and profiles","Collecting, storing, visualizing and acting"],"correct":1,"explanation":"The golden signals are latency, traffic, errors and saturation: if you monitor nothing else, monitor these."},
    {"topic":"observability-fundamentals","section":"How Datadog fits together","question":"Using the four-stage model, where is the problem in this ticket?","options":["Collecting: nothing gathers billing's data at all","Visualizing: the billing dashboards are misconfigured","Acting: the billing monitors have the wrong thresholds","Storing: Datadog dropped billing's indexed data"],"correct":0,"explanation":"Nothing anywhere and no Agent or tracer on the hosts means the collecting stage (Agent, integrations, tracers) is missing.","code":"Ticket 311: service \"billing\" missing everywhere\n- No metrics on any dashboard\n- No logs in Logs > Explorer\n- No traces in APM\n- Monitors for billing show \"no data\"\n- Other services look normal\n- Billing hosts have no Agent or tracer installed\nOpened by on-call at 02:10"},
    {"topic":"observability-fundamentals","section":"Words you will see everywhere","question":"Which statement about the core words is false?","options":["A host can be a server or a VM","A span is one step inside a trace","A log is a number sampled over time","The Agent is Datadog's collector program"],"correct":2,"explanation":"A metric is a number over time; a log is a text line an app writes."},
    {"topic":"observability-fundamentals","section":"Why should you know this?","question":"Grouping latency by the device and country tags, which slice stands out?","options":["device:iphone in every country","device:iphone with country:BR","country:BR on every device","device:android with country:US"],"correct":1,"explanation":"Only iPhone requests from Brazil are slow (r1, r4, r6); iPhones in the US and Androids in Brazil are fast. Tags let you slice data to find this.","code":"req  device   country  latency\nr1   iphone   BR       3.1 s\nr2   android  BR       0.3 s\nr3   iphone   US       0.4 s\nr4   iphone   BR       2.8 s\nr5   android  US       0.3 s\nr6   iphone   BR       3.4 s\nr7   iphone   US       0.5 s"},
    {"topic":"observability-fundamentals","section":"The three pillars (plus one)","question":"A metric shows 340 requests/sec and CPU at 92%. What can it NOT tell you by itself?","options":["Whether something looks wrong right now","How busy the service is at this moment","How the CPU trend changed over the hour","Which hop of a request path is slow"],"correct":3,"explanation":"Metrics answer \"is something wrong?\"; \"where is it slow?\" along a request's path is what traces answer."},
    {"topic":"observability-fundamentals","section":"What you need","question":"A learner has no GCP account and no budget for one. Which statement is true?","options":["They cannot finish the course without GCP","GCP is needed for the Kubernetes labs on kind","Only the GCP module needs it, and that module is optional","GCP is required for the CI/CD and AIOps labs"],"correct":2,"explanation":"The GCP account is optional and only used in the GCP module; new users would get $300 credit."},
    {"topic":"observability-fundamentals","section":"How to use this course","question":"Which two options match the lesson's study plans?","options":["B and C","A and C","B and D","A and D"],"correct":0,"explanation":"The lesson plans 6 to 8 hours a week over 8 weeks, or 12 to 15 hours a week on a 4-week fast track.","code":"Study plan options (pick one)\nOption A: 3 hours a week for 8 weeks\nOption B: 7 hours a week for 8 weeks\nOption C: 13 hours a week for 4 weeks\nOption D: 20 hours a week for 2 weeks\nEach module: concepts, lab, topic test, notebook\nTrial: 14 days from the lab setup module\nGoal: finish all 17 sections"},
    {"topic":"observability-fundamentals","section":"Key ideas to remember","question":"A team has only threshold alerts: disk full, CPU high, host down. What does the lesson say this gives them?","options":["Observability: it explains unknown problems as well","An SLO: a target such as 99% over 30 days","Tracing: the path each request takes through services","Monitoring: it tells them when a known thing broke"],"correct":3,"explanation":"Monitoring tells you a known thing broke (disk full); observability helps with the unknown problems those alerts never cover."},
    {"topic":"observability-fundamentals","section":"Hands-on lab: no account needed","question":"For lab step 3, which proposal follows the lesson's tag advice?","options":["B, because short values are easier to type","A, because it covers env, service and team","C, because one tag avoids confusion","D, because it identifies each host exactly"],"correct":1,"explanation":"The lab asks for three tags on everything, such as env, service and team, written as key:value labels like env:prod.","code":"Proposals for \"tags on everything\"\nA: env:prod, service:checkout, team:payments\nB: prod, checkout, payments\nC: environment=production only\nD: host-ip:10.0.4.17, build:8812\nReviewer notes:\n  must filter by environment, service and owner\n  must match the key:value style"},
    {"topic":"lab-setup-aws-vm-and-datadog-account","section":"Concepts","question":"Thirty minutes after this install, the Datadog home page still shows no hosts. What is the most likely cause?","options":["DD_SITE points at US1 but the account lives on the EU site","The EU site needs a separate install script per region","An application key is needed for the Agent to send data","Inbound port 443 on the VM must be opened for Datadog"],"correct":0,"explanation":"Every install command must use your site; the account URL is datadoghq.eu, so data sent to datadoghq.com is rejected or lands in the wrong region.","code":"# logged in at https://app.datadoghq.eu\n# Organization Settings > API Keys > lab-key created\n$ DD_API_KEY=<lab-key> DD_SITE=\"datadoghq.com\" \\\n  bash -c \"$(curl -L https://install.datadoghq.com/scripts/install_script_agent7.sh)\"\n...\nInstallation completed successfully\n$ sudo datadog-agent status\n# 30 minutes later: Datadog home page shows no hosts"},
    {"topic":"lab-setup-aws-vm-and-datadog-account","section":"Hands-on lab: account and VM","question":"Which change brings this security group in line with the lab?","options":["Keep both rules; Datadog connects in on port 443","Remove the outbound rule; the Agent only listens","Limit SSH to My IP and remove the inbound 443 rule","Open 8126 inbound so Datadog can pull the traces"],"correct":2,"explanation":"The lab allows SSH from My IP only, and the Agent only makes outbound HTTPS calls, so no inbound port is needed for Datadog.","code":"Security group: lab-sg\nInbound rules:\n  Type   Port  Source\n  SSH    22    0.0.0.0/0\n  HTTPS  443   0.0.0.0/0   (note: \"for Datadog\")\nOutbound rules:\n  All traffic  0.0.0.0/0\nInstance: t3.small, Ubuntu 24.04"},
    {"topic":"lab-setup-aws-vm-and-datadog-account","section":"Concepts","question":"The Agent installed with this file cannot send data. Why?","options":["DD_SITE must be the full URL https://app.datadoghq.com","The Agent got an application key; agents need an API key","Application keys work only once the Agent is installed","The scripts and the Agent cannot share one Datadog site"],"correct":1,"explanation":"The API key lets agents send data; the application key lets scripts read and change the account. Pasting an application key where the API key belongs is the classic mistake.","code":"# lab.env (kept out of Git)\nDD_SITE=datadoghq.com\n# used by the Agent installer\nDD_API_KEY=<value copied from the Application Keys page>\n# used by the dashboard-builder script\nDD_APP_KEY=<value copied from the Application Keys page>\n# used by the monitor-sync script\nDD_APP_KEY_2=<value copied from the Application Keys page>"},
    {"topic":"lab-setup-aws-vm-and-datadog-account","section":"Hands-on lab: account and VM","question":"Which setting in this launch summary should change before you launch?","options":["AMI: Ubuntu 22.04 is too old; only 24.04 works","Security group: SSH must be open to 0.0.0.0/0","Tags: env=lab should be written env:lab in AWS","Instance type: t2.micro is too small, use t3.small"],"correct":3,"explanation":"The lab uses t3.small (2 GB RAM); t2.micro is too small for the Agent plus a Java app. Ubuntu 22.04 or 24.04 are both fine.","code":"Launch summary\nName:            dd-lab-vm\nAMI:             Ubuntu Server 22.04 LTS\nInstance type:   t2.micro\nKey pair:        lab (created, lab.pem downloaded)\nSecurity group:  SSH 22 from My IP\nTags:            env=lab, team=learning\nStorage:         default"},
    {"topic":"lab-setup-aws-vm-and-datadog-account","section":"Hands-on lab: account and VM","question":"Which lab step did this learner skip?","options":["Creating the key pair used for SSH","Allowing SSH from My IP in the security group","Installing Java and Maven for the later labs","Adding env=lab and team=learning tags in AWS"],"correct":2,"explanation":"SSH worked, so the key pair and security group are fine; step 5 (install Java and Maven) was skipped.","code":"$ ssh -i lab.pem ubuntu@3.91.20.14\nWelcome to Ubuntu 24.04 LTS\nubuntu@ip-172-31-5-9:~$ java -version\nCommand 'java' not found, but can be installed with:\nsudo apt install openjdk-17-jre-headless\nubuntu@ip-172-31-5-9:~$ mvn -v\nCommand 'mvn' not found, but can be installed with:\nsudo apt install maven"},
    {"topic":"lab-setup-aws-vm-and-datadog-account","section":"Concepts","question":"A colleague wants to open inbound port 443 on the lab VM \"so Datadog can reach the Agent\". What is the best reply?","options":["Not needed: the Agent only makes outbound HTTPS calls","Open it, but only to Datadog's IP ranges","Open 8126 instead, since that is the Agent's port","Open it until the first host appears, then close it"],"correct":0,"explanation":"Agents only make outbound HTTPS calls, so you do not need any inbound ports for Datadog."},
    {"topic":"lab-setup-aws-vm-and-datadog-account","section":"Concepts","question":"Which statement about the lab's EC2 basics is false?","options":["The security group acts as the VM's firewall","The key pair is what you use to SSH into the VM","No inbound ports are needed for Datadog itself","The key pair decides which ports are open to whom"],"correct":3,"explanation":"The key pair is for SSH; the security group is the firewall that decides which traffic may reach the VM."},
    {"topic":"lab-setup-aws-vm-and-datadog-account","section":"Concepts","question":"This deploy script was pushed to a public repository. Which leaked value lets a stranger change your dashboards and monitors?","options":["DD_SITE, since the site acts as the account password","DD_APP_KEY, since it lets scripts read and change the account","DD_API_KEY, since agents use it to edit dashboards","None, since keys only work from the original VM"],"correct":1,"explanation":"The application key lets scripts read and change your account (dashboards, monitors). Both keys should be treated like passwords and never committed.","code":"# deploy.sh\nexport DD_SITE=\"datadoghq.com\"\nexport DD_API_KEY=\"3f9c...e21\"\nexport DD_APP_KEY=\"a71b...90c\"\n./install-agent.sh\n./create-monitors.py\n./create-dashboards.py\necho \"done\""},
    {"topic":"lab-setup-aws-vm-and-datadog-account","section":"Hands-on lab: account and VM","question":"The learner added the note at the bottom. What is right?","options":["Nothing is broken: nothing sends data to Datadog yet","The API key is wrong, so the VM was rejected","The site is wrong, so data went to another region","The security group blocks Datadog from the VM"],"correct":0,"explanation":"The lab's own check says the Datadog home page shows no hosts yet; the Agent and integrations come in later modules.","code":"Check yourself after lab setup\n[ok] ssh -i lab.pem ubuntu@<ip> works\n[ok] java -version prints 17\n[ok] mvn -v prints a Maven version\n[??] Datadog home page shows no hosts yet\n[ok] EC2 tags env=lab, team=learning set\n[ok] lab-key stored in a password manager\nNote: \"Something is broken, no hosts!\""},
    {"topic":"lab-setup-aws-vm-and-datadog-account","section":"Concepts","question":"Which statement about Datadog keys is false?","options":["The API key lets agents send data to your account","The application key lets scripts read and change your account","The API key lets scripts change dashboards and monitors","Both keys should be treated like passwords"],"correct":2,"explanation":"Scripts that read and change the account (dashboards, monitors) use the application key; the API key is what agents use to send data."},
    {"topic":"lab-setup-aws-vm-and-datadog-account","section":"Hands-on lab: account and VM","question":"Why does the lab add these tags to the instance in AWS?","options":["The Agent refuses to start on untagged instances","Datadog picks them up in the AWS module, e.g. env:lab","AWS needs them to let SSH in from My IP","They select which Datadog site receives the data"],"correct":1,"explanation":"The env=lab and team=learning tags are imported by the AWS integration, so the VM shows env:lab in the Host Map and can be selected by a tag filter.","code":"Instance dd-lab-vm > Tags\nKey     Value\nName    dd-lab-vm\nenv     lab\nteam    learning\nInstance state: running\nInstance type:  t3.small\nPlatform:       Ubuntu 24.04"},
    {"topic":"lab-setup-aws-vm-and-datadog-account","section":"Concepts","question":"Why must every Agent install command use your own Datadog site?","options":["Otherwise the Agent cannot open any outbound connection","Otherwise the API key is turned into an application key","Otherwise the trial is extended to the other region","Otherwise data is rejected or sent to the wrong region"],"correct":3,"explanation":"Your account lives in one region; an install command for another site means data is rejected or goes to the wrong region."},
    {"topic":"lab-setup-aws-vm-and-datadog-account","section":"Hands-on lab: account and VM","question":"This learner lives in Paris. Which steps go against the lab's advice?","options":["3 and 4","2 and 8","1 and 2","1 and 8"],"correct":2,"explanation":"The lab says pick the site closest to you (EU for Paris) and copy the key somewhere safe, treating it like a password. No hosts yet is expected.","code":"Day 1 notes\n1. Signed up for the trial, picked the US1 site\n2. Created API key lab-key, pasted it in a team Slack channel\n3. Launched t3.small Ubuntu 24.04 with a fresh key pair\n4. Security group: SSH 22 from My IP\n5. Installed openjdk-17-jdk and maven\n6. Tagged the instance env=lab, team=learning\n7. java -version prints 17\n8. Datadog home page shows no hosts yet"},
    {"topic":"lab-setup-aws-vm-and-datadog-account","section":"Concepts","question":"Security allows no inbound traffic to the VM except your own SSH. Can the Agent still report to Datadog?","options":["Yes, the Agent only makes outbound HTTPS calls","No, Datadog must connect in on port 443","No, the Agent needs inbound port 8125 open","Yes, but only through an SSH tunnel you open"],"correct":0,"explanation":"Agents only make outbound HTTPS calls, so no inbound ports are needed for Datadog."},
    {"topic":"lab-setup-aws-vm-and-datadog-account","section":"Concepts","question":"The Agent has the right API key and site, but no host ever appears. What does this security group explain?","options":["Inbound 443 is missing, so Datadog cannot pull data","My IP is too narrow, so the Agent cannot be reached","SSH must be open to 0.0.0.0/0 for the Agent to work","Outbound HTTPS is blocked, and the Agent only calls out"],"correct":3,"explanation":"The Agent sends data with outbound HTTPS calls; this group only allows outbound port 22, so its traffic never leaves the VM.","code":"Security group: locked-sg\nInbound rules:\n  SSH  TCP 22   203.0.113.7/32 (My IP)\nOutbound rules:\n  SSH  TCP 22   0.0.0.0/0\n  (no other outbound rules)\nAgent: installed with correct key and site\nDatadog home page: no hosts after 1 hour"},
    {"topic":"lab-setup-aws-vm-and-datadog-account","section":"Hands-on lab: account and VM","question":"With this launch configuration, which lab step will fail?","options":["Step 6: the AWS tags will not be saved","Step 4: you have no key to SSH in with","Step 5: t3.small cannot run Java and Maven","Step 3: SSH from My IP blocks the launch"],"correct":1,"explanation":"The key pair is what you use for SSH; launching without one leaves you no lab.pem for ssh -i.","code":"Launch instance\nName and tags:    dd-lab-vm, env=lab, team=learning\nOS image:         Ubuntu Server 24.04 LTS\nInstance type:    t3.small\nKey pair (login): Proceed without a key pair\nNetwork settings: SSH 22 from My IP\nStorage:          8 GiB gp3\nSummary:          1 instance"},
    {"topic":"lab-setup-aws-vm-and-datadog-account","section":"Hands-on lab: account and VM","question":"Which reply to this sizing discussion fits the lesson?","options":["t3.small, because t2.micro can't fit the Agent plus Java","t2.micro, because the Agent uses almost no memory","t2.micro, because Java runs only on your laptop","Either one, because the Agent is installed later"],"correct":0,"explanation":"The lab uses t3.small (2 GB RAM); t2.micro is too small for the Agent plus a Java app.","code":"Planned load on the lab VM:\n  Datadog Agent\n  Spring Boot Java app (APM lab)\n  Maven builds\nOptions from a teammate:\n  t2.micro  (1 GB RAM)  \"free tier, good enough\"\n  t3.small  (2 GB RAM)  \"lab default\"\nDecision: ?"},
    {"topic":"lab-setup-aws-vm-and-datadog-account","section":"Concepts","question":"A VM's datadog.yaml was posted on a public forum. Which key in it must you treat as leaked?","options":["The application key, which agents use to send data","No key, since datadog.yaml only stores the site","The API key, which agents use to send data","The SSH key pair, which the Agent uses to connect"],"correct":2,"explanation":"Agents send data with the API key, so a config file for an Agent holds the API key; keys are treated like passwords."},
    {"topic":"lab-setup-aws-vm-and-datadog-account","section":"Concepts","question":"Based on this browser history, which value should the install command use for DD_SITE?","options":["datadoghq.com","datadoghq.eu","us3.datadoghq.com","docs.datadoghq.com"],"correct":1,"explanation":"You find your site in the URL after you log in; the account pages are on datadoghq.eu (docs pages say nothing about your account).","code":"Browser history (most recent first)\n1  app.datadoghq.eu/apm/home\n2  app.datadoghq.eu/dashboard/lists\n3  docs.datadoghq.com/agent/\n4  app.datadoghq.eu/organization-settings/api-keys\n5  aws.amazon.com/ec2/\n6  app.datadoghq.eu/infrastructure/map\n7  docs.datadoghq.com/getting_started/\n8  app.datadoghq.eu/logs"},
    {"topic":"lab-setup-aws-vm-and-datadog-account","section":"Concepts","question":"You need a script that creates 20 monitors in your account. Which key does it need, per the lesson?","options":["The API key, because it lets agents create monitors","The SSH key pair, because it identifies your login","No key, because monitors are created from the site URL","The application key, because it can change the account"],"correct":3,"explanation":"The application key lets scripts read and change your account, such as dashboards and monitors."},
    {"topic":"lab-setup-aws-vm-and-datadog-account","section":"Concepts","question":"Which pairing of keys to jobs is correct?","options":["Agent install: ci-script; dashboard script: lab-key","Both jobs: lab-key, since one key covers both","Agent install: lab-key; dashboard script: ci-script","Both jobs: ci-script, since it has an owner"],"correct":2,"explanation":"The Agent sends data with an API key (lab-key); a script changing dashboards uses an application key (ci-script).","code":"Organization Settings\nAPI Keys\n  NAME        KEY        CREATED\n  lab-key     ****e21    today\nApplication Keys\n  NAME        KEY        OWNER\n  ci-script   ****90c    you\nJobs: (1) Agent install command  (2) dashboard script"},
    {"topic":"lab-setup-aws-vm-and-datadog-account","section":"Hands-on lab: account and VM","question":"Which risk does the rule \"SSH 22 from My IP only\" prevent?","options":["The lab VM being open to the whole internet on SSH","The Agent sending data to the wrong Datadog site","An application key being used instead of an API key","The VM running out of memory under the Agent"],"correct":0,"explanation":"Use case 3: a lab VM left open to the whole internet on SSH because the security group was wide open; My IP only fixes that."},
    {"topic":"lab-setup-aws-vm-and-datadog-account","section":"Hands-on lab: account and VM","question":"The check-yourself step fails. Which fix matches the lab?","options":["Reinstall Maven, since 3.6.3 cannot build Java apps","Nothing, since any Java version passes the check","Rerun sudo apt update, since the package list is stale","Install openjdk-17-jdk, since the lab expects Java 17"],"correct":3,"explanation":"Check yourself says java -version prints 17; the learner installed openjdk-11-jdk instead of openjdk-17-jdk.","code":"ubuntu@lab:~$ java -version\nopenjdk version \"11.0.24\" 2024-07-16\nOpenJDK Runtime Environment (build 11.0.24+8)\nubuntu@lab:~$ mvn -v\nApache Maven 3.6.3\nubuntu@lab:~$ history | grep apt\n   12  sudo apt update\n   13  sudo apt install -y openjdk-11-jdk maven"},
    {"topic":"lab-setup-aws-vm-and-datadog-account","section":"Concepts","question":"Which statement about the Datadog site is true?","options":["The Agent detects the site from the API key alone","Your account lives in one region, shown in the URL","Any install command works with every Datadog site","The site only changes the language of the web UI"],"correct":1,"explanation":"Your account lives in one region (US1, EU, US3, US5…); find it in the URL after you log in and use it in every install command."},
    {"topic":"aws-integration","section":"Agentless vs Agent","question":"Following the lesson's \"use both\" advice, how should this inventory be monitored?","options":["Agent on web-01/02, integration for the whole account","Agent on all six resources, no integration","Integration only, since the Agent adds nothing on EC2","Agent on RDS and Lambda, integration for EC2 only"],"correct":0,"explanation":"The integration reads CloudWatch for things you cannot install on (RDS, S3, Lambda, ELB); the Agent on the VMs adds richer data every 15 seconds, plus per-process data and traces. Use both.","code":"Inventory - shop platform (AWS)\nweb-01   EC2 instance, Java app\nweb-02   EC2 instance, Java app\norders   RDS Postgres\nimages   S3 bucket\nresize   Lambda\nfront    Elastic Load Balancer\nBudget:  OK for both approaches"},
    {"topic":"aws-integration","section":"How it connects","question":"What does this setup created by Datadog's CloudFormation template mean?","options":["You must paste access keys into Datadog to use the role","The role lets your account assume a role in Datadog's account","Datadog's account assumes the role; no long-lived keys exist","Datadog copies your root credentials into its own account"],"correct":2,"explanation":"The template creates an IAM role in your account that Datadog's AWS account may assume, so you never hand over access keys and nothing long-lived can leak.","code":"{\n  \"Role\": \"DatadogIntegrationRole\",\n  \"AssumeRolePolicy\": {\n    \"Principal\": { \"AWS\": \"arn:aws:iam::<datadog-account>:root\" },\n    \"Action\": \"sts:AssumeRole\"\n  },\n  \"Permissions\": \"read CloudWatch and service APIs\",\n  \"AccessKeys\": []\n}"},
    {"topic":"aws-integration","section":"Metric polling vs Metric Streams","question":"With default polling, when could each spike first show up in Datadog?","options":["Both within seconds, since the integration is real time","web-01 within 15 seconds; RDS up to about 10 minutes later","web-01 about 10 minutes later; RDS within seconds","Both 2 to 3 minutes later, through Kinesis Firehose"],"correct":1,"explanation":"The Agent sends host metrics every 15 seconds; by default Datadog polls CloudWatch about every 10 minutes. Firehose timing applies only to Metric Streams.","code":"10:00:00  web-01 CPU jumps to 95%   (Agent on the VM)\n10:00:00  orders RDS CPU jumps to 95% (CloudWatch only)\nIntegration settings:\n  Metric Streams: off\n  Collection: default polling\nQuestion from on-call:\n  \"Why did web-01 alert long before orders?\"\nAnswer: ?"},
    {"topic":"aws-integration","section":"Metric polling vs Metric Streams","question":"Which review comment fits the lesson for this proposal?","options":["Approve: streams cost less than polling on AWS","Approve, but streams need access keys, not a role","Reject: streams deliver metrics later than polling","Skip streams in the lab: they cost more on the AWS side"],"correct":3,"explanation":"Metric Streams push metrics through Kinesis Firehose in 2 to 3 minutes but cost more on the AWS side, so the lesson says skip them in labs.","code":"Proposal for the lab AWS account\n* Enable CloudWatch Metric Streams\n* Reason: \"metrics in 2-3 minutes instead of ~10\"\n* Delivery: Kinesis Firehose\n* Budget: free tier only\n* Purpose: learning, one t3.small VM, one Lambda\nRequested by: learner\nReviewer: ?"},
    {"topic":"aws-integration","section":"Hands-on lab: connect AWS","question":"Which change does the lab ask for on this Metric Collection tab?","options":["Keep everything, since enabled namespaces are free","Keep only EC2, since Lambda logs need no metrics","Keep EC2, Lambda and RDS, and disable the rest","Disable everything and rely on the Agent alone"],"correct":2,"explanation":"Lab step 3: disable every service you do not use, keeping EC2, Lambda and later RDS. Every enabled namespace creates metrics.","code":"Metric Collection (AWS account 1234)\n[x] EC2       [x] Lambda     [x] RDS\n[x] S3        [x] DynamoDB   [x] SQS\n[x] ELB       [x] Kinesis    [x] CloudFront\n[x] Redshift  [x] ECS        [x] SNS\nLab resources now: 1 EC2 VM, 1 Lambda\nLater module: RDS\nMonthly budget: as low as possible"},
    {"topic":"aws-integration","section":"Controlling metric flow and cost","question":"What most likely caused this jump, and what is the fix?","options":["Every enabled namespace adds metrics; turn off unused ones","New Agents were installed; uninstall them from the hosts","Metric Streams are on by default; switch back to polling","The IAM role is billed per call; delete and recreate it"],"correct":0,"explanation":"Every namespace you enable creates metrics and Datadog bills for hosts and custom metrics; turning off unused namespaces controls the cost.","code":"Datadog usage - month over month\nHosts:           12 -> 12\nCustom metrics:  1,800 -> 9,400\nChange log:\n  * AWS integration added, all namespaces left on\n  * no apps or services deployed\n  * no Agents installed\nFinance: \"why did the bill jump?\""},
    {"topic":"aws-integration","section":"Controlling metric flow and cost","question":"With this tag filter, which instances does the integration collect?","options":["i-01, i-03 and i-05","i-01 only","All five instances","i-01 and i-04"],"correct":3,"explanation":"A tag filter limits collection to instances with that tag; only i-01 and i-04 carry env=lab. A shared team tag does not count.","code":"AWS integration - EC2 tag filter: env:lab\nInstances in the account:\n  i-01  tags: env=lab, team=learning\n  i-02  tags: env=prod, team=shop\n  i-03  tags: team=learning\n  i-04  tags: env=lab\n  i-05  tags: env=dev, team=learning\nCollected: ?"},
    {"topic":"aws-integration","section":"CloudWatch logs","question":"The Lambda's logs never show up in Datadog. What is missing?","options":["The Lambda namespace in Metric Collection","A subscription from hello-lab's log group to the Forwarder","CloudWatch Metric Streams through Firehose","The Datadog Agent installed inside the Lambda"],"correct":1,"explanation":"The Forwarder ships only the log groups it subscribes to; /aws/lambda/hello-lab is not one of them.","code":"Lambda: hello-lab (Python), invoked 5 times\nLog group: /aws/lambda/hello-lab (5 streams, logs present)\nDatadog Forwarder: deployed in the same region\nForwarder triggers (subscribed log groups):\n  /aws/lambda/other-func\nLogs > Explorer\n  query: source:lambda\n  result: lines from other-func only"},
    {"topic":"aws-integration","section":"Hands-on lab: connect AWS","question":"What is the best advice for this learner?","options":["Wait 10 to 15 minutes; data does not appear at once","Delete the stack and paste access keys instead","Open inbound 443 on the VM so Datadog can pull","Enable Metric Streams so the VM shows up at once"],"correct":0,"explanation":"The lab says wait 10 to 15 minutes before the EC2 instance appears in the Host Map; access keys are exactly what the role-based setup avoids.","code":"14:00  CloudFormation stack: CREATE_COMPLETE\n14:01  Datadog: AWS account added\n14:03  Infrastructure > Host Map: dd-lab-vm not visible\n14:03  Learner: \"integration is broken, deleting the stack\"\n14:04  Learner: \"maybe I should create AWS access keys\"\nPlan: delete stack, paste access keys into Datadog\nStatus: about to run\nLab guide: steps 1-2 followed exactly"},
    {"topic":"aws-integration","section":"Agentless vs Agent","question":"A DBA wants 15-second RDS data by installing the Agent on the RDS instance. What is wrong with the plan?","options":["Nothing; the Agent is the normal way to monitor RDS","RDS sends no metrics to CloudWatch, so nothing is possible","You cannot install anything on RDS; the integration covers it","The Agent works on RDS but only with Metric Streams"],"correct":2,"explanation":"RDS, S3, Lambda and ELB cannot run the Agent; the integration reads their CloudWatch metrics through an IAM role."},
    {"topic":"aws-integration","section":"How it connects","question":"Which statement about how the AWS integration connects is false?","options":["Datadog's CloudFormation template creates an IAM role","You paste AWS access keys into Datadog so it can read data","Datadog's AWS account is allowed to assume that role","No long-lived keys are handed over, so none can leak"],"correct":1,"explanation":"With the role-based setup you never hand over access keys; Datadog assumes a role in your account."},
    {"topic":"aws-integration","section":"CloudWatch logs","question":"Lambda errors are only visible in CloudWatch logs. How do you get them into Datadog?","options":["Enable CloudWatch Metric Streams for the Lambda namespace","Turn on the Lambda namespace in Metric Collection","Add a tag filter so only tagged Lambdas are collected","Ship the log group with the Forwarder Lambda or Firehose"],"correct":3,"explanation":"The Datadog Forwarder Lambda (or a Firehose delivery stream) subscribes to CloudWatch log groups and ships them to Datadog. Metric options carry metrics, not logs."},
    {"topic":"aws-integration","section":"Hands-on lab: connect AWS","question":"Steps 1 to 3 are done. What should happen before step 4?","options":["Nothing; the tag filter adds env:lab to matching instances","Install the Agent first, since filters ignore AWS tags","Add env=lab to the instance in AWS, or the filter will drop it","Enable Metric Streams so tags are imported faster"],"correct":2,"explanation":"The tag filter collects only instances tagged env:lab; the VM was never tagged in AWS (lab setup step 6), so filtering now would drop it.","code":"Check yourself (AWS module, steps 1-3 done)\nHost Map: dd-lab-vm visible with the AWS icon\n  tags: region:us-east-1, instance-type:t3.small\n  missing: env:lab\nMetrics: aws.ec2.cpuutilization has data\nMetric Collection: EC2 and Lambda kept, rest disabled\nNext step: tag filter env:lab\nLearner: \"ready for step 4\""},
    {"topic":"aws-integration","section":"Metric polling vs Metric Streams","question":"In production, a team needs fresher AWS metrics and accepts the extra AWS cost. Which option fits?","options":["CloudWatch Metric Streams through Kinesis Firehose","Shorten the IAM role's session so polling runs faster","The Datadog Forwarder Lambda on every log group","A tag filter so fewer instances are polled"],"correct":0,"explanation":"Metric Streams push metrics through Kinesis Firehose in 2 to 3 minutes instead of about 10, at a higher AWS cost."},
    {"topic":"aws-integration","section":"How it connects","question":"Which recommendation for this audit finding follows the lesson?","options":["Rotate the key every 90 days and keep the IAM user","Move the key into the Agent's datadog.yaml on each VM","Give the IAM user admin rights so collection never fails","Use the CloudFormation IAM role Datadog assumes; delete the key"],"correct":3,"explanation":"The template's IAM role lets Datadog's account assume access without any access keys, so there is no long-lived key to leak.","code":"Audit finding #4 - severity: high\nResource:   IAM user \"datadog-reader\"\nAccess key: AKIA****7Q, created 2 years ago, never rotated\nUsed by:    Datadog AWS integration\nStored in:  Datadog integration settings\nRisk:       long-lived key held outside our account\nOwner:      platform team\nRecommendation: ?"},
    {"topic":"aws-integration","section":"Agentless vs Agent","question":"Which statement about Agentless vs Agent is false?","options":["The integration reads CloudWatch through an IAM role","The integration gives richer 15-second data than the Agent","The Agent runs inside a VM and gives 15-second data","The lesson recommends using both together"],"correct":1,"explanation":"The Agent inside a VM gives much richer data every 15 seconds; the integration reads CloudWatch and suits services you cannot install on."},
    {"topic":"aws-integration","section":"Hands-on lab: connect AWS","question":"Which step in this learner's runbook is wrong?","options":["Step 3, the template needs the API key","Step 2, quick-create needs an IAM user instead","Step 5, data shows up within seconds","Step 7, there is no out-of-the-box EC2 dashboard"],"correct":0,"explanation":"Lab step 1 pastes your API key into the CloudFormation quick-create; the application key is for scripts that read and change the account.","code":"AWS module runbook\n1. Integrations > Amazon Web Services > Add AWS Account\n2. Choose CloudFormation quick-create, pick my region\n3. Paste my application key into the template\n4. Launch the stack in the AWS console\n5. Wait 10 to 15 minutes\n6. Check the Host Map for the VM with env:lab\n7. Open the AWS EC2 Overview dashboard"},
    {"topic":"aws-integration","section":"Agentless vs Agent","question":"Why does the lesson tell you to use both the integration and the Agent?","options":["The Agent is needed before the integration can start","The integration only works for VMs that run the Agent","The integration covers managed services; the Agent adds rich VM data","Using both halves the number of custom metrics billed"],"correct":2,"explanation":"The integration covers things like RDS, S3, Lambda and ELB through CloudWatch; the Agent inside a VM adds much richer data every 15 seconds, plus per-process data and traces."},
    {"topic":"aws-integration","section":"Controlling metric flow and cost","question":"Which two changes match the lesson for this account?","options":["Turn on Metric Streams and remove the IAM role","Tag filter datadog:monitored and disable unused namespaces","Install the Agent on all 200 and disable the integration","Tag the 160 workers datadog:monitored and keep all namespaces"],"correct":1,"explanation":"Turn off namespaces you do not use and limit collection by tag, for example only instances tagged datadog:monitored.","code":"Production AWS account\nEC2 instances: 200\n  40 tagged datadog:monitored (customer-facing)\n  160 batch workers, no tag\nAWS services in use:        EC2, RDS, ELB\nNamespaces on in Datadog:   all\nGoal: cut AWS-related Datadog cost\nConstraint: keep customer-facing data"},
    {"topic":"aws-integration","section":"Hands-on lab: connect AWS","question":"The stack succeeded, yet nothing ever appears in this learner's Datadog account. What explains it?","options":["eu-west-1 is not a region Datadog can read","The API key must be an application key for AWS","The Host Map only shows hosts that run the Agent","The site is US1 but the account lives on the EU site"],"correct":3,"explanation":"Everything must use your own site (here datadoghq.eu); pointing at datadoghq.com sends data to the wrong region or gets it rejected.","code":"Datadog account URL: https://app.datadoghq.eu\nCloudFormation quick-create parameters\n  DatadogApiKey:  <lab-key>\n  DatadogSite:    datadoghq.com\n  Region:         eu-west-1\nStack status: CREATE_COMPLETE\nAfter 30 minutes: Host Map empty\nLearner: \"I copied the template from a US1 tutorial\""},
    {"topic":"aws-integration","section":"CloudWatch logs","question":"According to the lesson, what fills the gap in this diagram?","options":["The Datadog Agent on the Lambda host","CloudWatch Metric Streams","The Datadog Forwarder Lambda or Firehose","The IAM role from the CloudFormation template"],"correct":2,"explanation":"The Datadog Forwarder Lambda (or a Firehose delivery stream) subscribes to CloudWatch log groups and ships them to Datadog.","code":"Lambda \"resize\"\n    |\n    v\nCloudWatch log group /aws/lambda/resize\n    |\n    |  subscription\n    v\n  ??????\n    |\n    v\nDatadog Logs > Explorer (source:lambda)"},
    {"topic":"aws-integration","section":"How it connects","question":"Security requires that no vendor holds long-lived credentials to your AWS account. Does the lesson's AWS setup comply?","options":["Yes: Datadog assumes an IAM role and gets no access keys","Yes, as long as the access keys are rotated every month","No: the template stores a root access key in Datadog","No: the Forwarder needs an access key per log group"],"correct":0,"explanation":"Datadog's CloudFormation template creates a role that Datadog's account may assume; you never hand over access keys."},
    {"topic":"aws-integration","section":"Hands-on lab: connect AWS","question":"Why does aws.ec2.cpuutilization have no data here?","options":["The tag filter excludes the VM because it is env=lab","Polling takes 10 minutes, so CPU data never arrives","The Agent replaces aws.ec2 metrics once installed","The EC2 namespace was disabled in Metric Collection"],"correct":3,"explanation":"The lab keeps EC2, Lambda and later RDS enabled; with EC2 unticked the integration collects no aws.ec2 metrics even for tagged instances.","code":"Metric Collection\n  [ ] EC2      [x] Lambda    [ ] RDS\n  [ ] S3       [ ] ELB       [ ] SQS\nTag filter (EC2): env:lab\ndd-lab-vm tags in AWS: env=lab, team=learning\nInfrastructure > Host Map: dd-lab-vm visible (via the Agent)\nMetric aws.ec2.cpuutilization: no data\nLambda metrics: present"},
    {"topic":"aws-integration","section":"Metric polling vs Metric Streams","question":"Which statement about Kinesis Firehose in this module is true?","options":["It replaces the IAM role, so no template is needed","It can carry Metric Streams and also CloudWatch logs","It is the default path, so metrics arrive in seconds","It is free on AWS, so the lesson uses it in labs"],"correct":1,"explanation":"Metric Streams push metrics through Kinesis Firehose in 2 to 3 minutes (at extra AWS cost), and a Firehose delivery stream is one way to ship CloudWatch logs."},
    {"topic":"gcp-integration","section":"Hands-on lab: connect GCP","question":"Which of the lesson's minimum roles is still missing after these commands?","options":["Cloud Asset Viewer","Service Account Token Creator","Pub/Sub Editor","Project Owner"],"correct":0,"explanation":"The service account needs Compute Viewer, Monitoring Viewer and Cloud Asset Viewer at minimum. Token Creator goes to Datadog's principal on the service account, not to the account itself.","code":"# lab step 2: service account with read-only roles\ngcloud iam service-accounts create datadog-integration --project dd-lab\ngcloud projects add-iam-policy-binding dd-lab \\\n  --member serviceAccount:datadog-integration@dd-lab.iam.gserviceaccount.com \\\n  --role roles/compute.viewer\ngcloud projects add-iam-policy-binding dd-lab \\\n  --member serviceAccount:datadog-integration@dd-lab.iam.gserviceaccount.com \\\n  --role roles/monitoring.viewer"},
    {"topic":"gcp-integration","section":"Concepts","question":"Security forbids any key file leaving the project. Which approach replaces this runbook?","options":["Email dd-key.json to Datadog support instead","Keep the key file but rotate it every week","Let Datadog's principal impersonate the service account","Give Datadog an Owner role so no key is needed"],"correct":2,"explanation":"With service account impersonation, Datadog's own principal is allowed to act as your service account and no JSON key file leaves the project.","code":"# current runbook (rejected by security)\ngcloud iam service-accounts keys create dd-key.json \\\n  --iam-account datadog-integration@dd-lab.iam.gserviceaccount.com\n# upload dd-key.json in Datadog's GCP setup page\n# rotate dd-key.json every 90 days\n# store a copy in the team password manager\n# security note: \"no key files may leave the project\"\n# new approach: ?"},
    {"topic":"gcp-integration","section":"Hands-on lab: connect GCP","question":"Datadog still cannot connect. What does this permissions view show?","options":["The service account needs Owner on itself before it can work","Token Creator went to the account itself, not Datadog's principal","Datadog's principal must be given Monitoring Viewer instead","You must download a key, since Token Creator is not enough"],"correct":1,"explanation":"Lab step 3 grants Datadog's principal (copied from the setup page) Service Account Token Creator on your service account; here it was granted to the wrong member.","code":"Service account: datadog-integration@dd-lab.iam.gserviceaccount.com\nPrincipals with access to this service account:\n  Principal                                       Role\n  datadog-integration@dd-lab.iam.gserviceaccount.com\n                                                  Service Account Token Creator\n  you@example.com                                 Service Account Admin\nDatadog principal on the setup page:\n  ddgci-1234@datadog-gci.iam.gserviceaccount.com"},
    {"topic":"gcp-integration","section":"Concepts","question":"Which review comment fits this IAM binding?","options":["Approve: Datadog needs Owner to create its Pub/Sub topic","Approve, but also download a JSON key for backup access","Replace Owner with Service Account Token Creator on the project","Replace Owner with Compute, Monitoring and Cloud Asset Viewer"],"correct":3,"explanation":"The lesson grants the service account read-only roles: Compute Viewer, Monitoring Viewer and Cloud Asset Viewer at minimum.","code":"Project dd-lab - IAM\n  Principal                                            Role\n  datadog-integration@dd-lab.iam.gserviceaccount.com   Owner\n  you@example.com                                      Owner\nChange request: \"Owner is simplest for the integration\"\nPurpose: allow Datadog to read Cloud Monitoring\nReviewer: ?\nStatus: pending"},
    {"topic":"gcp-integration","section":"Concepts","question":"According to the lesson, what should sit between GCP logs and Datadog in this pipeline?","options":["A Kinesis Firehose delivery stream","The Datadog Forwarder Lambda","A Pub/Sub topic, or Dataflow","A downloaded JSON key file"],"correct":2,"explanation":"GCP logs are exported through a Pub/Sub topic (or Dataflow) that Datadog subscribes to; Firehose and the Forwarder are the AWS equivalents.","code":"Cloud Logging sink \"to-datadog\"\n  filter:      resource.type=\"gce_instance\"\n  destination: ??????\n    |\n    v\n  Datadog subscribes and receives the logs\nMetrics: read through service account impersonation\nProjects: dd-lab only"},
    {"topic":"gcp-integration","section":"Hands-on lab: connect GCP","question":"Why does the GCP VM not show here?","options":["The filter should be cloud_provider:gcp","20 minutes is too short; GCP takes a full day","The VM needs the Agent before it can show","e2-small VMs are never shown in the Host Map"],"correct":0,"explanation":"After 10 to 15 minutes the lab filters the Host Map by cloud_provider:gcp; this filter only shows AWS hosts.","code":"Infrastructure > Host Map\n  Filter: cloud_provider:aws\n  Result: dd-lab-vm (EC2)\nGCP project dd-lab:\n  VM gcp-lab-1 (e2-small), running for 20 minutes\n  Integration: service account + Token Creator done\nDatadog GCP tile: account added, no errors\nLearner: \"the GCP VM is missing\""},
    {"topic":"gcp-integration","section":"Hands-on lab: connect GCP","question":"Which API from lab step 1 is still missing in this project?","options":["Pub/Sub API","Cloud Asset API","BigQuery API","Cloud Monitoring API"],"correct":3,"explanation":"Step 1 enables the Cloud Monitoring, Compute Engine and Cloud Resource Manager APIs; Cloud Monitoring is what the integration reads.","code":"Project: dd-lab\nEnabled APIs and services:\n  Compute Engine API\n  Cloud Resource Manager API\n  Identity and Access Management (IAM) API\n  Cloud Storage API\nService account: datadog-integration (3 viewer roles)\nDatadog principal: Token Creator granted"},
    {"topic":"gcp-integration","section":"Concepts","question":"Which fix for this bill follows the lesson?","options":["Switch from impersonation to a JSON key file","Limit the integration to the projects you need","Remove Cloud Asset Viewer from the service account","Send the logs through Dataflow instead of Pub/Sub"],"correct":1,"explanation":"Same rule as AWS: limit which projects, services and labels are collected to control cost.","code":"GCP integration scope\n  Projects:  dd-lab, data-prod, sandbox-01 ... sandbox-08\nUsage this month\n  data-prod:     35 hosts (needed)\n  sandbox-0x:    410 hosts (short-lived tests)\n  dd-lab:        1 host\nFinance: \"GCP monitoring cost tripled\"\nDecision: ?"},
    {"topic":"gcp-integration","section":"Hands-on lab: connect GCP","question":"Which lab step is missing from this end-of-lab checklist?","options":["Stop or delete the VM","Download a JSON key as a backup","Grant the Owner role for next time","Remove the three viewer roles"],"correct":0,"explanation":"Lab step 5: stop or delete the VM when done.","code":"GCP lab - wrap-up\n[x] Project dd-lab created, three APIs enabled\n[x] Service account datadog-integration, three viewer roles\n[x] Datadog principal granted Token Creator\n[x] e2-small VM launched\n[x] Host Map filtered by cloud_provider:gcp, VM visible\n[ ] ?\nNotebook: what I did, what broke, how I fixed it"},
    {"topic":"gcp-integration","section":"Hands-on lab: connect GCP","question":"In which order does the lab run these steps?","options":["D, B, A, C, E, F","B, A, D, C, E, F","B, D, A, C, E, F","B, D, C, E, A, F"],"correct":2,"explanation":"Project and APIs first, then the service account, then Datadog's principal gets Token Creator, then the VM, the Host Map check and cleanup.","code":"GCP lab steps (shuffled)\nA. Grant Datadog's principal Token Creator on the service account\nB. Create project dd-lab and enable the three APIs\nC. Launch an e2-small VM and wait 10-15 minutes\nD. Create service account datadog-integration with viewer roles\nE. Filter the Host Map by cloud_provider:gcp\nF. Stop or delete the VM\nAnswer: ?"},
    {"topic":"gcp-integration","section":"Concepts","question":"Why is service account impersonation safer than uploading a JSON key file?","options":["Impersonation gives Datadog Owner rights, so nothing fails","No key file leaves the project, so nothing to leak or rotate","Key files cannot read Cloud Monitoring metrics at all","Impersonation sends logs without needing Pub/Sub"],"correct":1,"explanation":"With impersonation no JSON key file leaves your project, so there is nothing to leak or rotate."},
    {"topic":"gcp-integration","section":"Concepts","question":"A team runs data jobs on GCP and its web app on AWS. What does the lesson say Datadog gives them?","options":["Two separate Datadog accounts, one per cloud","A forced move of the data jobs to AWS first","GCP data only through the AWS Forwarder Lambda","One place for both, such as a single dashboard"],"correct":3,"explanation":"Use case 1: many companies run on more than one cloud, and Datadog brings them into one place, such as one dashboard for both."},
    {"topic":"gcp-integration","section":"Concepts","question":"Which statement about the GCP integration is false?","options":["It reads Cloud Monitoring with read-only access","It works without handing a key file to Datadog","It needs the Agent on every GCP VM to collect metrics","Collection should be limited by project, service and label"],"correct":2,"explanation":"Like AWS, the GCP integration reads Cloud Monitoring through read-only access, without needing the Agent installed."},
    {"topic":"gcp-integration","section":"Concepts","question":"Which pairing of AWS and GCP connection methods is right?","options":["AWS: an IAM role Datadog assumes; GCP: a service account it impersonates","AWS: a service account it impersonates; GCP: an IAM role it assumes","AWS: access keys pasted in Datadog; GCP: a JSON key uploaded","AWS: an IAM role Datadog assumes; GCP: a JSON key uploaded"],"correct":0,"explanation":"Both are keyless: Datadog assumes an IAM role in AWS and impersonates a service account in GCP."},
    {"topic":"gcp-integration","section":"Hands-on lab: connect GCP","question":"Which role belongs in step 3 of this setup page?","options":["Monitoring Viewer on the project","Compute Viewer on the project","Owner on the project","Service Account Token Creator"],"correct":3,"explanation":"Lab step 3 grants Datadog's principal Service Account Token Creator on your service account, which is what lets it impersonate it.","code":"Datadog > Integrations > Google Cloud Platform > Add GCP Account\nStep 1  Your service account email:\n        datadog-integration@dd-lab.iam.gserviceaccount.com\nStep 2  Copy this Datadog principal:\n        ddgci-1234@datadog-gci.iam.gserviceaccount.com\nStep 3  Grant the principal a role on your service account\nStep 4  Save and wait 10-15 minutes\nStep 5  Filter the Host Map by cloud_provider:gcp"},
    {"topic":"gcp-integration","section":"Concepts","question":"Which resource in this Terraform contradicts the lesson's keyless approach?","options":["google_service_account.dd","google_service_account_key.dd_key","google_project_iam_member.monitoring","None of them; all three are needed"],"correct":1,"explanation":"A service account key is exactly the JSON key file impersonation avoids; nothing should need to leave the project.","code":"resource \"google_service_account\" \"dd\" {\n  account_id = \"datadog-integration\"\n}\nresource \"google_project_iam_member\" \"monitoring\" {\n  role   = \"roles/monitoring.viewer\"\n  member = \"serviceAccount:${google_service_account.dd.email}\"\n}\nresource \"google_service_account_key\" \"dd_key\" {\n  service_account_id = google_service_account.dd.name\n}"},
    {"topic":"gcp-integration","section":"Concepts","question":"Why do no GCP logs reach Datadog in this setup?","options":["Nothing subscribes to the topic, and Datadog must subscribe","The sink should write straight into Cloud Monitoring","Logs need the Forwarder Lambda, even on GCP","Impersonation only covers logs, not metrics"],"correct":0,"explanation":"GCP logs are exported through a Pub/Sub topic that Datadog subscribes to; with no subscription the logs pile up in the topic.","code":"Log sink: to-datadog -> Pub/Sub topic datadog-logs\nTopic datadog-logs\n  Messages published (24 h): 48,000\n  Subscriptions: none\nDatadog GCP integration\n  Metrics: OK (impersonation)\n  Logs: no data\nLearner: \"the sink is working, so where are they?\""},
    {"topic":"gcp-integration","section":"Concepts","question":"Which lesson-aligned change cuts this cost without dropping the needed hosts?","options":["Download a JSON key so collection is cheaper","Remove Monitoring Viewer from the service account","Add a label filter so only the role=api hosts are collected","Delete the Pub/Sub topic so metrics stop arriving"],"correct":2,"explanation":"The lesson's cost rule: limit which projects, services and labels are collected.","code":"Datadog GCP integration - project analytics-prod\n  Metric collection: all services\n  Host filter (labels): (empty)\nHosts this month\n  label role=api:       12 hosts (monitored on purpose)\n  label role=worker:  1,200 hosts (autoscaled batch)\nGoal: keep API hosts, cut cost\nOwner: data platform team"},
    {"topic":"gcp-integration","section":"Concepts","question":"Which role is NOT on the lesson's minimum list for the datadog-integration service account?","options":["Compute Viewer on project dd-lab","Service Account Token Creator","Monitoring Viewer on project dd-lab","Cloud Asset Viewer on project dd-lab"],"correct":1,"explanation":"The service account gets Compute, Monitoring and Cloud Asset Viewer; Token Creator is granted to Datadog's principal on the service account."},
    {"topic":"gcp-integration","section":"Hands-on lab: connect GCP","question":"After 15 minutes the GCP VM is missing from the Host Map (filtered by cloud_provider:gcp). Which check comes first?","options":["Install the Agent on the VM using a downloaded JSON key","Open an inbound firewall rule so Datadog can reach the VM","Give the service account the Owner role on the project","Check Datadog's principal has Token Creator on the account"],"correct":3,"explanation":"Without Token Creator on your service account, Datadog cannot impersonate it and reads nothing; the other options go against the lesson."},
    {"topic":"gcp-integration","section":"Hands-on lab: connect GCP","question":"This command completes which lab step, and what comes next?","options":["Step 2; next grant the three viewer roles","Step 5; delete the project to stop all billing","Step 4; wait 10-15 min, then filter cloud_provider:gcp","Step 3; copy the Datadog principal from the setup page"],"correct":2,"explanation":"Launching the small e2-small VM is step 4; after 10 to 15 minutes you filter the Host Map by cloud_provider:gcp.","code":"$ gcloud compute instances create gcp-lab-1 \\\n    --project dd-lab \\\n    --machine-type e2-small \\\n    --zone europe-west1-b\nCreated [.../zones/europe-west1-b/instances/gcp-lab-1].\nNAME       ZONE            MACHINE_TYPE  STATUS\ngcp-lab-1  europe-west1-b  e2-small      RUNNING\n$ # next: ?"},
    {"topic":"gcp-integration","section":"Concepts","question":"Which row correctly fills in the GCP column?","options":["(1) impersonation  (2) Cloud Monitoring  (3) Pub/Sub","(1) JSON key  (2) Cloud Monitoring  (3) Pub/Sub","(1) impersonation  (2) Pub/Sub  (3) Cloud Monitoring","(1) IAM role  (2) Cloud Monitoring  (3) Forwarder"],"correct":0,"explanation":"GCP uses service account impersonation, reads Cloud Monitoring and exports logs through Pub/Sub (or Dataflow).","code":"                AWS                          GCP\naccess          IAM role Datadog assumes     (1)\nmetrics from    CloudWatch                   (2)\nlogs via        Forwarder Lambda/Firehose    (3)\ncost control    namespaces + tag filter      projects, services, labels\nkeys handed     none                         none\nmodule          required                     optional\nFill in (1), (2), (3)"},
    {"topic":"gcp-integration","section":"Concepts","question":"Which statement about controlling GCP cost is true?","options":["Impersonation makes collection free, so no limits are needed","Only logs cost money; metrics from GCP are never billed","Cost is controlled by choosing Dataflow over Pub/Sub","As with AWS, limit the projects, services and labels collected"],"correct":3,"explanation":"Same rule as AWS: limit which projects, services and labels are collected to control cost."},
    {"topic":"gcp-integration","section":"Hands-on lab: connect GCP","question":"Which lab step fixes this error?","options":["Step 3: grant Token Creator again","Step 1: enable the API in the project","Step 2: add the Owner role","Step 5: delete and recreate the VM"],"correct":1,"explanation":"Step 1 enables the Cloud Monitoring, Compute Engine and Cloud Resource Manager APIs; the error says one of them is disabled.","code":"Datadog GCP integration - status\n  Project dd-lab: ERROR\n  Message: Cloud Resource Manager API has not been used\n  in project dd-lab before or it is disabled.\n  Enable it and retry.\nService account: datadog-integration (3 viewer roles)\nDatadog principal: Token Creator granted\nVM: gcp-lab-1 running"},
    {"topic":"datadog-agent-on-linux-and-windows","section":"Agent configuration","question":"After a restart, no processes appear in Infrastructure > Processes. What is wrong in this datadog.yaml?","options":["process_collection is not indented under process_config","logs_enabled must be under process_config","tags must be written as env=lab and team=learning","enabled: true must be at the top level of the file"],"correct":0,"explanation":"process_collection must sit under process_config (indented), with enabled: true under it, as in the lesson's example.","code":"api_key: <lab-key>\nsite: datadoghq.com\ntags:\n  - env:lab\n  - team:learning\nlogs_enabled: true\nprocess_config:\nprocess_collection:\n  enabled: true"},
    {"topic":"datadog-agent-on-linux-and-windows","section":"Agent configuration","question":"What is the most likely reason the logs are still off?","options":["logs_enabled belongs in conf.d, not datadog.yaml","The Agent needs a flare before logs can start","The Agent was not restarted after the change","The API key must be rotated to turn on logs"],"correct":2,"explanation":"After any change, restart the Agent (sudo systemctl restart datadog-agent); forgetting to restart is the most common reason a change does nothing.","code":"$ sudo vi /etc/datadog-agent/datadog.yaml\n  # added: logs_enabled: true\n$ grep logs_enabled /etc/datadog-agent/datadog.yaml\nlogs_enabled: true\n$ sudo datadog-agent status\n  ...\n  Logs Agent is not running\n$ # no logs in Logs > Explorer either"},
    {"topic":"datadog-agent-on-linux-and-windows","section":"Parts of Agent 7","question":"The app sends traces and custom metrics to the local Agent, but neither arrives. What is wrong with this config?","options":["Both should go to port 443, which the Agent uses","The ports are swapped: traces 8126, DogStatsD 8125","localhost is wrong; the Agent runs in Datadog's cloud","The ports are right, but DogStatsD needs TCP instead"],"correct":1,"explanation":"The trace agent (APM) listens on port 8126 and DogStatsD (custom metrics) on UDP port 8125.","code":"spring.application.name=checkout\nserver.port=8080\ndd.service=checkout\ndd.env=lab\ndd.agent.host=localhost\ndd.trace.agent.port=8125\nstatsd.host=localhost\nstatsd.port=8126"},
    {"topic":"datadog-agent-on-linux-and-windows","section":"Config files and checks","question":"A teammate added the postgres check settings to the end of datadog.yaml. Where should they go?","options":["/etc/datadog-agent/postgres.yaml","/etc/datadog-agent/conf.d/datadog.yaml","C:\\ProgramData\\Datadog\\postgres.d\\conf.yaml","/etc/datadog-agent/conf.d/postgres.d/conf.yaml"],"correct":3,"explanation":"On Linux integrations live in /etc/datadog-agent/conf.d/<name>.d/conf.yaml; datadog.yaml is the main Agent file.","code":"$ ls /etc/datadog-agent/\ndatadog.yaml  conf.d/\n$ ls /etc/datadog-agent/conf.d/\nnginx.d/  postgres.d/  jvm.d/\n$ ls /etc/datadog-agent/conf.d/postgres.d/\n(empty)\n$ tail -3 /etc/datadog-agent/datadog.yaml\npostgres: {host: localhost, port: 5432}"},
    {"topic":"datadog-agent-on-linux-and-windows","section":"Hands-on lab: install and break the Agent","question":"What fixes the problem in this output?","options":["Open inbound port 443 so Datadog can verify the key","Run sudo datadog-agent flare to reset the key","Put the right API key in datadog.yaml and restart","Move the key into conf.d/agent.d/conf.yaml"],"correct":2,"explanation":"Lab step 5: a wrong API key shows as a 403 in the status output and /var/log/datadog/agent.log; fix the key in datadog.yaml and restart.","code":"$ sudo datadog-agent status\n==== Forwarder ====\n  Transactions: 40, Errors: 12\n  API Keys status\n    API key ending with 9f2c: API Key invalid\n==== Collector ====\n$ sudo grep -i 403 /var/log/datadog/agent.log | tail -1\n... ERROR | API Key invalid, dropping transaction (403)"},
    {"topic":"datadog-agent-on-linux-and-windows","section":"Config files and checks","question":"With the default check interval, roughly how long has this Agent been running checks?","options":["About 1 hour","About 4 minutes","About 4 hours","About 2 hours"],"correct":0,"explanation":"Each check runs every 15 seconds by default: 240 runs × 15 s = 3,600 s, about one hour.","code":"$ sudo datadog-agent status\n  Running Checks\n    nginx\n      Instance ID: nginx:abc123 [OK]\n      Total Runs: 240\n      Last Execution Date: 10:59:58\n    disk\n      Instance ID: disk:e5dffb8bef24336f [OK]\n      Total Runs: 240"},
    {"topic":"datadog-agent-on-linux-and-windows","section":"Troubleshooting cheat sheet","question":"Which fix matches this error?","options":["Restart the Agent; the file itself is fine","Move these lines into datadog.yaml instead","Change port to 8126 so the check can report","Indent username to line up with host and port"],"correct":3,"explanation":"Integration not reporting: check the check section of status and the YAML indentation; username is one space short of the other keys.","code":"$ sudo datadog-agent status\n=== Collector ===\n    postgres\n      Instance ID: postgres:def456 [ERROR]\n      Error: yaml: line 4: mapping values are not allowed here\n$ sudo cat /etc/datadog-agent/conf.d/postgres.d/conf.yaml\ninstances:\n  - host: localhost\n    port: 5432\n   username: datadog"},
    {"topic":"datadog-agent-on-linux-and-windows","section":"Troubleshooting cheat sheet","question":"Logs are enabled and the Agent restarted, yet this file sends nothing. What is the next fix?","options":["Set logs_enabled: true a second time","Let the dd-agent user read the log file","Change the site to the EU region","Open UDP port 8125 for the log agent"],"correct":1,"explanation":"No logs: check logs_enabled: true and file permissions for the dd-agent user. This file is readable only by root.","code":"$ grep logs_enabled /etc/datadog-agent/datadog.yaml\nlogs_enabled: true\n$ sudo systemctl restart datadog-agent\n$ ls -l /var/log/myapp/app.log\n-rw------- 1 root root 52M Dec 12 09:40 /var/log/myapp/app.log\n$ ps -o user= -C agent\ndd-agent\n$ # Logs > Explorer: nothing from app.log"},
    {"topic":"datadog-agent-on-linux-and-windows","section":"Troubleshooting cheat sheet","question":"The Java app's traces never arrive. Which check does the cheat sheet point to?","options":["Check that APM is enabled and the app sends to port 8126","Check logs_enabled and the dd-agent file permissions","Check the API key, since the Forwarder must be failing","Check outbound 443, since the host is missing"],"correct":0,"explanation":"No traces: check APM is enabled and the app is sending to port 8126. The Forwarder and checks here are healthy.","code":"$ sudo datadog-agent status\n=== APM Agent ===\n  Status: Not running or unreachable on localhost:8126\n=== Forwarder ===\n  API key status: valid\n=== Collector ===\n  Running checks: cpu, disk, memory [OK]\n$ # app log: \"trace send failed: connection refused\""},
    {"topic":"datadog-agent-on-linux-and-windows","section":"Config files and checks","question":"On this Windows Server lab VM, which file do you edit to enable log collection?","options":["C:\\Program Files\\Datadog\\datadog.yaml","C:\\ProgramData\\Datadog\\conf.d\\datadog.yaml","C:\\ProgramData\\Datadog\\datadog.yaml","/etc/datadog-agent/datadog.yaml"],"correct":2,"explanation":"On Windows the Agent's config lives under C:\\ProgramData\\Datadog\\; the main file there is datadog.yaml, just like /etc/datadog-agent/datadog.yaml on Linux.","code":"Get-ChildItem C:\\ProgramData\\Datadog\n\n    Directory: C:\\ProgramData\\Datadog\n\nMode    Name\n----    ----\nd----   conf.d\nd----   logs\n-a---   datadog.yaml"},
    {"topic":"datadog-agent-on-linux-and-windows","section":"Config files and checks","question":"Which review comment fits this rollout plan?","options":["Approve: the one-line command is meant for fleets","Use Ansible, Chef, Puppet, Terraform or a golden image","Approve, but skip the restart to save time","Use the Windows MSI instead; it scales better"],"correct":1,"explanation":"In real companies the Agent is installed by Ansible, Chef, Puppet, Terraform or a golden image, never by hand on 500 servers.","code":"Agent rollout plan v1\nServers: 500 Ubuntu hosts\nTeam: 10 engineers\nEach engineer SSHes into ~50 servers\nRuns the one-line install command by hand\nEdits datadog.yaml by hand for tags\nRestarts the Agent on each host by hand\nTarget: done in two weeks"},
    {"topic":"datadog-agent-on-linux-and-windows","section":"Parts of Agent 7","question":"A Java service emits traces and custom StatsD metrics. Which Agent parts receive them?","options":["Log agent on 8126 and process agent on 8125","Core collector on 8125 and trace agent on 8126","DogStatsD on 8126 and trace agent on UDP 8125","Trace agent on 8126 and DogStatsD on UDP 8125"],"correct":3,"explanation":"The trace agent handles APM on port 8126; DogStatsD takes custom metrics on UDP port 8125."},
    {"topic":"datadog-agent-on-linux-and-windows","section":"Hands-on lab: install and break the Agent","question":"You have worked through the cheat sheet and open a support ticket. Which command gives support what it asks for?","options":["sudo datadog-agent configcheck","sudo datadog-agent status","sudo datadog-agent flare","sudo systemctl restart datadog-agent"],"correct":2,"explanation":"The lab runs configcheck and flare; a flare is what support asks for."},
    {"topic":"datadog-agent-on-linux-and-windows","section":"Troubleshooting cheat sheet","question":"The host never shows in Datadog. Which cheat-sheet cause fits this evidence?","options":["Outbound 443 is blocked, so nothing gets out","Wrong API key, so Datadog answers with 403","Wrong site, so data goes to another region","The Agent was never restarted after install"],"correct":0,"explanation":"Host not showing: check the API key, the site and that outbound 443 is allowed. Key and site match and the Agent runs, but HTTPS calls time out.","code":"$ grep -E '^(api_key|site):' /etc/datadog-agent/datadog.yaml\napi_key: 9f2c...e21     # matches lab-key in the account\nsite: datadoghq.com      # account URL: app.datadoghq.com\n$ sudo systemctl status datadog-agent | grep Active\nActive: active (running)\n$ curl -sS -m 10 https://api.datadoghq.com\ncurl: (28) Connection timed out after 10001 milliseconds\n$ # Forwarder: transactions failing, no 403"},
    {"topic":"datadog-agent-on-linux-and-windows","section":"Why should you know this?","question":"Which statement about the Agent is false?","options":["It collects metrics, logs and traces on each host","It sends data to Datadog over HTTPS","Almost every Datadog feature depends on a healthy Agent","Datadog connects in to the Agent to pull its data"],"correct":3,"explanation":"The Agent sends data to Datadog over HTTPS; it only calls out, so Datadog never connects in."},
    {"topic":"datadog-agent-on-linux-and-windows","section":"Troubleshooting cheat sheet","question":"Which row of this team's cheat sheet is wrong?","options":["Host not showing","No traces","Integration silent","No logs"],"correct":1,"explanation":"No traces: check APM is enabled and the app sends to port 8126. Port 8125 is DogStatsD, for custom metrics.","code":"Agent cheat sheet (team wiki)\nSymptom              First check\n-------------------  ----------------------------------------\nHost not showing     API key and site, outbound 443 allowed\nIntegration silent   check section of status, YAML indentation\nNo logs              logs_enabled: true, dd-agent permissions\nNo traces            DogStatsD enabled, app sends to port 8125\nLast edited by: intern"},
    {"topic":"datadog-agent-on-linux-and-windows","section":"Agent configuration","question":"After a restart with this datadog.yaml, which lab outcome will be missing?","options":["Log collection from the VM","The VM's processes in Infrastructure > Processes","The env:lab and team:learning host tags","The host itself in Datadog"],"correct":0,"explanation":"logs_enabled is false, so no logs; tags and process collection are set correctly as in the lesson's example.","code":"api_key: <lab-key>\nsite: datadoghq.com\ntags:\n  - env:lab\n  - team:learning\nlogs_enabled: false\nprocess_config:\n  process_collection:\n    enabled: true"},
    {"topic":"datadog-agent-on-linux-and-windows","section":"Config files and checks","question":"Which statement about checks is false?","options":["nginx, postgres and JVM integrations are each a check","On Linux a check's config is in conf.d/<name>.d/conf.yaml","Each check runs once a minute unless told otherwise","The core collector is the part that runs the checks"],"correct":2,"explanation":"Each integration is a check that runs every 15 seconds by default, not once a minute."},
    {"topic":"datadog-agent-on-linux-and-windows","section":"Parts of Agent 7","question":"Which Agent 7 part handles each item on this list?","options":["a trace, b process, c log, d collector, e DogStatsD","a collector, b process, c log, d trace, e DogStatsD","a collector, b log, c process, d trace, e DogStatsD","a collector, b process, c log, d DogStatsD, e trace"],"correct":1,"explanation":"Core collector: metrics and checks; process agent: processes; log agent: logs; trace agent: APM; DogStatsD: custom metrics.","code":"Data wanted from web-01\n  a) CPU and memory metrics, nginx check\n  b) list of running processes\n  c) lines written to the app's log file\n  d) request traces from the Java app\n  e) custom metric orders.placed from code\nAgent 7 parts: core collector, process agent,\n  log agent, trace agent, DogStatsD"},
    {"topic":"datadog-agent-on-linux-and-windows","section":"Hands-on lab: install and break the Agent","question":"In the optional Windows part of the lab, how is the Agent installed and managed?","options":["With the Linux one-line script under WSL, managed by systemctl","With a flare file uploaded from the Linux VM","With the CloudFormation template, managed in the AWS console","With the MSI and your API key, managed in the Agent Manager GUI"],"correct":3,"explanation":"Lab step 7: install the Agent MSI with your API key on Windows Server 2022 and open the Datadog Agent Manager GUI."},
    {"topic":"datadog-agent-on-linux-and-windows","section":"Config files and checks","question":"After this playbook runs, the Agents keep their old settings. Why?","options":["The Agent can't be restarted by automation tools","Templates must be written to conf.d/<name>.d instead","The file goes to /etc/datadog, not /etc/datadog-agent","The restart must happen before the config is written"],"correct":2,"explanation":"On Linux the main file is /etc/datadog-agent/datadog.yaml; the playbook writes elsewhere, so the restart reloads the old config.","code":"- hosts: web\n  become: true\n  tasks:\n    - name: Write Agent config\n      template:\n        src: datadog.yaml.j2\n        dest: /etc/datadog/datadog.yaml\n    - name: Restart Agent\n      service:\n        name: datadog-agent\n        state: restarted"},
    {"topic":"datadog-agent-on-linux-and-windows","section":"Hands-on lab: install and break the Agent","question":"You fixed the wrong API key in datadog.yaml. Which sequence confirms the fix the way the lab does?","options":["Restart the Agent, then check status for the 403 error","Run a flare, then wait 10 to 15 minutes for polling","Edit conf.d, then run configcheck to send the data","Reboot the VM, then open inbound 443 for Datadog"],"correct":0,"explanation":"Restart with sudo systemctl restart datadog-agent, then use datadog-agent status (and agent.log) to confirm the 403 is gone."},
    {"topic":"datadog-agent-on-linux-and-windows","section":"Troubleshooting cheat sheet","question":"The key in datadog.yaml was copied from an account at app.datadoghq.com. What fixes this?","options":["Replace the key with an application key and restart","Open inbound 443 so the EU site can reach the VM","Keep the EU site and wait for the key to sync","Set site to datadoghq.com and restart the Agent"],"correct":3,"explanation":"Host not showing: check the API key and site in datadog.yaml. The key belongs to the US1 account, so the Agent must send to datadoghq.com.","code":"$ grep -E '^(api_key|site):' /etc/datadog-agent/datadog.yaml\napi_key: 9f2c...e21\nsite: datadoghq.eu\n$ sudo tail -2 /var/log/datadog/agent.log\n... | ERROR | POST https://...datadoghq.eu/... 403 Forbidden\n... | ERROR | API Key invalid, dropping transaction\n$ # account URL in the browser: https://app.datadoghq.com\n$ # outbound 443: OK"},
    {"topic":"datadog-agent-on-linux-and-windows","section":"Troubleshooting cheat sheet","question":"A host is missing from Datadog. Which item is NOT on the lesson's first-check list?","options":["The API key in datadog.yaml","The check interval in conf.d","The site in datadog.yaml","Outbound port 443 being allowed"],"correct":1,"explanation":"Host not showing: check the API key and site in datadog.yaml, and that outbound 443 is allowed."},
  ] as MasterSeedQuestion[]).map(retireFirst(120)),
};
