import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "aws-integration",
  "idPrefix": "dd.aws",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "How many AWS services can the integration pull data from?",
      "options": [
        "More than 90",
        "Exactly 3",
        "Only EC2",
        "None"
      ],
      "correct": 0,
      "explanation": "Broad coverage."
    },
    {
      "section": "Agentless vs Agent",
      "question": "Why use the AWS integration if you also install the Agent?",
      "options": ["The Agent doesn't work on AWS virtual machines", "Using it is required by AWS's terms of service", "Managed services like RDS and Lambda can't run it", "It replaces the need to collect any logs"],
      "correct": 2,
      "explanation": "Both are used."
    },
    {
      "section": "Agentless vs Agent",
      "question": "Which gives richer, per-second host data?",
      "options": [
        "The CloudWatch integration",
        "Neither",
        "The Agent",
        "S3"
      ],
      "correct": 2,
      "explanation": "Inside the VM."
    },
    {
      "section": "Agentless vs Agent",
      "question": "How does the integration read data?",
      "options": ["By opening SSH sessions to each managed service", "Through the Agent installed on every service", "By parsing AWS billing emails sent each day", "Through CloudWatch using an IAM role"],
      "correct": 3,
      "explanation": "Agentless."
    },
    {
      "section": "How it connects",
      "question": "What does Datadog's CloudFormation template create?",
      "options": ["An IAM role Datadog's AWS account can assume", "Access keys that are emailed to Datadog", "An EC2 instance that runs the Datadog Agent", "A database that stores the AWS metrics"],
      "correct": 0,
      "explanation": "Role delegation."
    },
    {
      "section": "How it connects",
      "question": "Why is an IAM role safer than access keys?",
      "options": [
        "No long-lived keys to leak",
        "It's faster",
        "It's free",
        "It needs no permissions"
      ],
      "correct": 0,
      "explanation": "Temporary credentials."
    },
    {
      "section": "How it connects",
      "question": "Do you hand Datadog your AWS access keys with the template?",
      "options": [
        "Yes",
        "Only secret keys",
        "No",
        "Only for EC2"
      ],
      "correct": 2,
      "explanation": "Role assumption."
    },
    {
      "section": "Metric polling vs Metric Streams",
      "question": "How often does Datadog poll CloudWatch by default?",
      "options": ["Every second, for near-real-time graphs", "About every 10 minutes", "Once a day, after AWS billing closes", "Never — CloudWatch has to push the data"],
      "correct": 1,
      "explanation": "Polling interval."
    },
    {
      "section": "Metric polling vs Metric Streams",
      "question": "What do CloudWatch Metric Streams do?",
      "options": ["Poll CloudWatch every hour for every namespace", "Push metrics through Kinesis Firehose in 2 to 3 minutes", "Delete old metrics from CloudWatch after export", "Store CloudWatch logs in Datadog's archive"],
      "correct": 1,
      "explanation": "Lower latency."
    },
    {
      "section": "Metric polling vs Metric Streams",
      "question": "Downside of Metric Streams?",
      "options": ["The data arrives more slowly than polling", "No metrics are sent until the stream warms up", "More cost on the AWS side", "Each stream needs SSH access to work"],
      "correct": 2,
      "explanation": "Cost trade-off."
    },
    {
      "section": "Metric polling vs Metric Streams",
      "question": "Should labs use Metric Streams?",
      "options": ["Yes, always, for every account and region", "No, default polling is enough", "Only on weekends, when traffic is lower", "Yes — the integration requires them"],
      "correct": 1,
      "explanation": "Save cost."
    },
    {
      "section": "Controlling metric flow and cost",
      "question": "Why turn off unused namespaces?",
      "options": ["They break the Agent on EC2 instances", "AWS requires them to be disabled", "To make SSH connections faster", "Each namespace creates metrics you pay for"],
      "correct": 3,
      "explanation": "Cost control."
    },
    {
      "section": "Controlling metric flow and cost",
      "question": "How can you limit collection to some instances?",
      "options": ["Delete the instances you don't want to see", "Filter by tag, e.g. datadog:monitored", "Use a different Datadog site for them", "Disable IAM for the other instances"],
      "correct": 1,
      "explanation": "Tag filters."
    },
    {
      "section": "Controlling metric flow and cost",
      "question": "Name two ways to reduce AWS integration cost.",
      "options": [
        "Enable everything and Metric Streams",
        "Disable unused namespaces and filter by tag",
        "Add more regions",
        "Turn on all logs"
      ],
      "correct": 1,
      "explanation": "Quiz answer."
    },
    {
      "section": "Controlling metric flow and cost",
      "question": "What does Datadog bill for in this area?",
      "options": [
        "Hosts and custom metrics",
        "SSH sessions",
        "IAM roles",
        "CloudFormation stacks"
      ],
      "correct": 0,
      "explanation": "Billing drivers."
    },
    {
      "section": "CloudWatch logs",
      "question": "What ships CloudWatch logs to Datadog?",
      "options": ["The Datadog Forwarder Lambda or Firehose", "The Agent installed on each RDS instance", "S3 lifecycle rules that copy the logs", "An IAM policy attached to each log group"],
      "correct": 0,
      "explanation": "Log shipping."
    },
    {
      "section": "CloudWatch logs",
      "question": "How does the Forwarder get logs?",
      "options": [
        "It SSHs into Lambda",
        "It reads EC2 disks",
        "It scrapes the console",
        "It subscribes to log groups"
      ],
      "correct": 3,
      "explanation": "Subscription."
    },
    {
      "section": "CloudWatch logs",
      "question": "Lambda log group naming pattern?",
      "options": [
        "/var/log/lambda",
        "/aws/lambda/<name>",
        "lambda://logs",
        "/logs/<name>"
      ],
      "correct": 1,
      "explanation": "Log group."
    },
    {
      "section": "CloudWatch logs",
      "question": "How do you find Lambda logs in Datadog?",
      "options": ["Logs > Explorer with source:lambda", "APM > Profiles, filtered by function", "Host Map, grouped by function", "Synthetics, under API tests"],
      "correct": 0,
      "explanation": "Search."
    },
    {
      "section": "Hands-on lab: connect AWS",
      "question": "Where do you start the AWS integration in Datadog?",
      "options": ["APM > Services > Add service from AWS", "Logs > Pipelines > Add AWS source", "Monitors > New monitor > AWS account", "Integrations > Amazon Web Services > Add account"],
      "correct": 3,
      "explanation": "Integration tile."
    },
    {
      "section": "Hands-on lab: connect AWS",
      "question": "Which setup option does the lab choose?",
      "options": ["CloudFormation quick-create", "Manual access keys pasted into Datadog", "Email setup with a link from AWS support", "An SSH tunnel into the AWS account"],
      "correct": 0,
      "explanation": "Recommended path."
    },
    {
      "section": "Hands-on lab: connect AWS",
      "question": "How long until the EC2 instance appears?",
      "options": [
        "Instantly",
        "A week",
        "10 to 15 minutes",
        "Never"
      ],
      "correct": 2,
      "explanation": "Polling delay."
    },
    {
      "section": "Hands-on lab: connect AWS",
      "question": "Where should the EC2 instance appear?",
      "options": ["Logs > Explorer, as a log source", "Synthetics, as a monitored endpoint", "Notebooks, as an embedded graph", "Infrastructure > Host Map"],
      "correct": 3,
      "explanation": "Host Map."
    },
    {
      "section": "Hands-on lab: connect AWS",
      "question": "Which services does the lab keep enabled?",
      "options": ["EC2, Lambda and later RDS", "Every service, with all namespaces", "None — only the Agent is used", "Only S3, for the log archive"],
      "correct": 0,
      "explanation": "Minimal set."
    },
    {
      "section": "Hands-on lab: connect AWS",
      "question": "Which metric confirms EC2 data arrives?",
      "options": [
        "system.disk.free",
        "trace.http.request",
        "aws.ec2.cpuutilization",
        "logs.count"
      ],
      "correct": 2,
      "explanation": "CloudWatch metric."
    },
    {
      "section": "Hands-on lab: connect AWS",
      "question": "Which out-of-the-box dashboard does the lab open?",
      "options": [
        "JVM Metrics",
        "Kubernetes Overview",
        "AWS EC2 Overview",
        "Postgres"
      ],
      "correct": 2,
      "explanation": "OOTB dashboard."
    },
    {
      "section": "Hands-on lab: connect AWS",
      "question": "What tag shows on the instance in the Host Map?",
      "options": [
        "env:lab",
        "env:prod",
        "team:root",
        "none"
      ],
      "correct": 0,
      "explanation": "From AWS tags."
    },
    {
      "section": "Hands-on lab: connect AWS",
      "question": "Which language is the tiny lab Lambda written in?",
      "options": [
        "Python",
        "COBOL",
        "Fortran",
        "Go only"
      ],
      "correct": 0,
      "explanation": "Hello world."
    },
    {
      "section": "Agentless vs Agent",
      "question": "Can you install the Agent on Amazon RDS?",
      "options": [
        "Yes",
        "No, use the integration",
        "Only on weekends",
        "Only MySQL"
      ],
      "correct": 1,
      "explanation": "Managed service."
    },
    {
      "section": "How it connects",
      "question": "Which AWS service runs the template?",
      "options": [
        "Route 53",
        "CloudFormation",
        "Lambda",
        "S3"
      ],
      "correct": 1,
      "explanation": "Infrastructure as code."
    },
    {
      "section": "Controlling metric flow and cost",
      "question": "Collecting every AWS namespace by default leads to?",
      "options": [
        "Lower cost",
        "Better security",
        "Fewer metrics",
        "Higher bills and noise"
      ],
      "correct": 3,
      "explanation": "Be selective."
    },
    {
      "section": "Metric polling vs Metric Streams",
      "question": "Which delivery service do Metric Streams use?",
      "options": [
        "SQS",
        "SNS",
        "Kinesis Firehose",
        "Route 53"
      ],
      "correct": 2,
      "explanation": "Streaming."
    },
    {
      "section": "CloudWatch logs",
      "question": "Can logs from Lambda reach Datadog without the Agent?",
      "options": [
        "No",
        "Only with SSH",
        "Only via email",
        "Yes, via the Forwarder"
      ],
      "correct": 3,
      "explanation": "Agentless logs."
    },
    {
      "section": "Agentless vs Agent",
      "question": "Which approach covers ELB metrics?",
      "options": [
        "The Agent on ELB",
        "The AWS integration",
        "Neither",
        "Synthetics only"
      ],
      "correct": 1,
      "explanation": "Managed service."
    },
    {
      "section": "How it connects",
      "question": "Who assumes the IAM role?",
      "options": ["Your laptop, through the AWS CLI", "Datadog's AWS account", "Every user who logs in to Datadog", "CloudWatch, on Datadog's behalf"],
      "correct": 1,
      "explanation": "Cross-account role."
    },
    {
      "section": "Hands-on lab: connect AWS",
      "question": "What should you check if the instance doesn't appear?",
      "options": ["The CSS of the Datadog web app", "The JVM heap of the lab service", "The integration setup and tag filters", "The DNS records for Datadog's site"],
      "correct": 2,
      "explanation": "Troubleshooting."
    },
    {
      "section": "Controlling metric flow and cost",
      "question": "Where do you disable unused services?",
      "options": ["The Host Map's filter settings", "The APM service settings page", "A notebook that lists services", "The integration's Metric Collection tab"],
      "correct": 3,
      "explanation": "Integration settings."
    },
    {
      "section": "Agentless vs Agent",
      "question": "Best practice: Agent, integration or both?",
      "options": [
        "Only the integration",
        "Only the Agent",
        "Neither",
        "Both"
      ],
      "correct": 3,
      "explanation": "Complementary."
    },
    {
      "section": "CloudWatch logs",
      "question": "What triggers the Forwarder for new log lines?",
      "options": ["The CloudWatch log subscription", "A cron job that runs on the EC2 instance", "A dashboard that refreshes every minute", "A monitor that fires on new log groups"],
      "correct": 0,
      "explanation": "Event-driven."
    },
    {
      "section": "How it connects",
      "question": "Do you need to rotate keys with the role-based setup?",
      "options": ["No long-lived keys to rotate", "Yes, daily, using a scheduled Lambda", "Yes, hourly, through CloudFormation", "Only the secret keys, not the access keys"],
      "correct": 0,
      "explanation": "Role benefit."
    },
    {
      "section": "Metric polling vs Metric Streams",
      "question": "Default polling delay means metrics may be how old?",
      "options": [
        "Milliseconds",
        "Days",
        "Several minutes",
        "Weeks"
      ],
      "correct": 2,
      "explanation": "Polling lag."
    },
    {
      "section": "Controlling metric flow and cost",
      "question": "A team wants only production instances monitored. How?",
      "options": [
        "Delete dev instances",
        "Use Metric Streams",
        "Change the site",
        "Tag filter on env:prod"
      ],
      "correct": 3,
      "explanation": "Tag filtering."
    },
    {
      "section": "Hands-on lab: connect AWS",
      "question": "How many times does the lab invoke the Lambda?",
      "options": [
        "500",
        "5",
        "0",
        "1,000"
      ],
      "correct": 1,
      "explanation": "Small test."
    },
    {
      "section": "Agentless vs Agent",
      "question": "What do AWS tags add when imported?",
      "options": ["Context to filter and group AWS resources", "Extra cost, with nothing gained in return", "Nothing — tags are dropped on import", "Security keys used to read the resources"],
      "correct": 0,
      "explanation": "Tag enrichment."
    },
    {
      "section": "How it connects",
      "question": "Which IAM concept lets another account act in yours safely?",
      "options": ["Role assumption with a trust policy", "Sharing the root account password", "A public S3 bucket for the data", "An open security group to Datadog"],
      "correct": 0,
      "explanation": "Trust policy."
    },
    {
      "section": "CloudWatch logs",
      "question": "Firehose can also deliver what to Datadog?",
      "options": [
        "IAM roles",
        "AMIs",
        "Logs",
        "VPCs"
      ],
      "correct": 2,
      "explanation": "Delivery stream."
    },
    {
      "section": "Controlling metric flow and cost",
      "question": "Why disable namespaces you don't use in a lab?",
      "options": ["Unused namespaces are against AWS policy", "To save cost and keep the account clean", "They slow down SSH access to the VM", "AWS requires them to be disabled"],
      "correct": 1,
      "explanation": "Hygiene."
    },
    {
      "section": "Hands-on lab: connect AWS",
      "question": "Check yourself: what three things confirm success?",
      "options": ["Only a successful login to the Datadog console", "A green AWS icon on the integrations page", "VM in Host Map, EC2 CPU data, Lambda logs found", "A new tag appears on the EC2 instance in AWS"],
      "correct": 2,
      "explanation": "Verification."
    },
    {
      "section": "Agentless vs Agent",
      "question": "S3 metrics come from where?",
      "options": [
        "The AWS integration",
        "The Agent on S3",
        "Synthetics",
        "RUM"
      ],
      "correct": 0,
      "explanation": "Managed service."
    },
    {
      "section": "Metric polling vs Metric Streams",
      "question": "When might Metric Streams be worth the cost?",
      "options": ["In a hobby lab with a handful of resources", "When you need fresher cloud metrics for alerting", "Never — polling is always good enough", "For logs only, since metrics are polled"],
      "correct": 1,
      "explanation": "Latency need."
    }
  ]
};
