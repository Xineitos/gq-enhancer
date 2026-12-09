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
      "options": [
        "The Agent doesn't work on AWS",
        "It's required by law",
        "Managed services like RDS, Lambda and ELB can't run the Agent",
        "It replaces logs"
      ],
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
      "options": [
        "By SSH into each service",
        "Through the Agent only",
        "By email",
        "Through CloudWatch using an IAM role"
      ],
      "correct": 3,
      "explanation": "Agentless."
    },
    {
      "section": "How it connects",
      "question": "What does Datadog's CloudFormation template create?",
      "options": [
        "An IAM role Datadog's AWS account can assume",
        "Access keys emailed to Datadog",
        "An EC2 instance",
        "A database"
      ],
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
      "options": [
        "Every second",
        "About every 10 minutes",
        "Once a day",
        "Never"
      ],
      "correct": 1,
      "explanation": "Polling interval."
    },
    {
      "section": "Metric polling vs Metric Streams",
      "question": "What do CloudWatch Metric Streams do?",
      "options": [
        "Poll every hour",
        "Push metrics through Kinesis Firehose in 2 to 3 minutes",
        "Delete metrics",
        "Store logs"
      ],
      "correct": 1,
      "explanation": "Lower latency."
    },
    {
      "section": "Metric polling vs Metric Streams",
      "question": "Downside of Metric Streams?",
      "options": [
        "Slower data",
        "No metrics",
        "More cost on the AWS side",
        "Needs SSH"
      ],
      "correct": 2,
      "explanation": "Cost trade-off."
    },
    {
      "section": "Metric polling vs Metric Streams",
      "question": "Should labs use Metric Streams?",
      "options": [
        "Yes always",
        "No, default polling is enough",
        "Only on weekends",
        "Required"
      ],
      "correct": 1,
      "explanation": "Save cost."
    },
    {
      "section": "Controlling metric flow and cost",
      "question": "Why turn off unused namespaces?",
      "options": [
        "They break the Agent",
        "AWS requires it",
        "To speed SSH",
        "Each enabled namespace creates metrics you pay for"
      ],
      "correct": 3,
      "explanation": "Cost control."
    },
    {
      "section": "Controlling metric flow and cost",
      "question": "How can you limit collection to some instances?",
      "options": [
        "Delete other instances",
        "Filter by tag, e.g. datadog:monitored",
        "Use a different site",
        "Disable IAM"
      ],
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
      "options": [
        "The Datadog Forwarder Lambda or a Firehose delivery stream",
        "The Agent on RDS",
        "S3 lifecycle rules",
        "IAM"
      ],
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
      "options": [
        "Logs > Explorer with source:lambda",
        "APM > Profiles",
        "Host Map",
        "Synthetics"
      ],
      "correct": 0,
      "explanation": "Search."
    },
    {
      "section": "Hands-on lab: connect AWS",
      "question": "Where do you start the AWS integration in Datadog?",
      "options": [
        "APM > Services",
        "Logs > Pipelines",
        "Monitors > New",
        "Integrations > Amazon Web Services > Add AWS Account"
      ],
      "correct": 3,
      "explanation": "Integration tile."
    },
    {
      "section": "Hands-on lab: connect AWS",
      "question": "Which setup option does the lab choose?",
      "options": [
        "CloudFormation quick-create",
        "Manual access keys",
        "Email setup",
        "SSH tunnel"
      ],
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
      "options": [
        "Logs > Explorer",
        "Synthetics",
        "Notebooks",
        "Infrastructure > Host Map"
      ],
      "correct": 3,
      "explanation": "Host Map."
    },
    {
      "section": "Hands-on lab: connect AWS",
      "question": "Which services does the lab keep enabled?",
      "options": [
        "EC2, Lambda and later RDS",
        "All of them",
        "None",
        "Only S3"
      ],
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
      "options": [
        "Your laptop",
        "Datadog's AWS account",
        "Every user",
        "CloudWatch"
      ],
      "correct": 1,
      "explanation": "Cross-account role."
    },
    {
      "section": "Hands-on lab: connect AWS",
      "question": "What should you check if the instance doesn't appear?",
      "options": [
        "The CSS",
        "The JVM heap",
        "The integration setup and tag filters",
        "The DNS of Datadog"
      ],
      "correct": 2,
      "explanation": "Troubleshooting."
    },
    {
      "section": "Controlling metric flow and cost",
      "question": "Where do you disable unused services?",
      "options": [
        "Host Map",
        "APM",
        "Notebooks",
        "The integration's Metric Collection tab"
      ],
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
      "options": [
        "The CloudWatch log subscription",
        "A cron job on EC2",
        "A dashboard",
        "A monitor"
      ],
      "correct": 0,
      "explanation": "Event-driven."
    },
    {
      "section": "How it connects",
      "question": "Do you need to rotate keys with the role-based setup?",
      "options": [
        "No long-lived keys to rotate",
        "Yes, daily",
        "Yes, hourly",
        "Only secret keys"
      ],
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
      "options": [
        "Context to filter and group AWS resources",
        "Extra cost only",
        "Nothing",
        "Security keys"
      ],
      "correct": 0,
      "explanation": "Tag enrichment."
    },
    {
      "section": "How it connects",
      "question": "Which IAM concept lets another account act in yours safely?",
      "options": [
        "Role assumption with a trust policy",
        "Sharing root password",
        "Public S3 bucket",
        "Open security group"
      ],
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
      "options": [
        "They're illegal",
        "To save cost and keep the account clean",
        "They slow SSH",
        "Required by AWS"
      ],
      "correct": 1,
      "explanation": "Hygiene."
    },
    {
      "section": "Hands-on lab: connect AWS",
      "question": "Check yourself: what three things confirm success?",
      "options": [
        "Only a login",
        "A green AWS icon",
        "VM in Host Map, aws.ec2.cpuutilization data, Lambda logs searchable",
        "A new tag"
      ],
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
      "options": [
        "In a hobby lab",
        "When you need fresher cloud metrics for alerting",
        "Never",
        "For logs only"
      ],
      "correct": 1,
      "explanation": "Latency need."
    }
  ]
};
