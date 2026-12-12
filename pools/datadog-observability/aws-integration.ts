import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "aws-integration",
  "idPrefix": "dd.aws",
  "questions": ([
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
      "question": "Which gives richer host data, every 15 seconds?",
      "options": [
        "The CloudWatch integration",
        "Neither",
        "The Agent",
        "S3"
      ],
      "correct": 2,
      "explanation": "The Agent runs inside the VM and collects host metrics every 15 seconds."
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"Which parts of this platform can run the Datadog Agent?","options":["Only the EC2 instances","The EC2 instances and RDS","All four parts of it","None; AWS allows no Agent"],"correct":0,"explanation":"RDS, Lambda and load balancers cannot run the Agent; their metrics come through the AWS integration.","code":"# Services in the shop platform\nweb   : 3 EC2 instances running Ubuntu\ndb    : RDS Postgres\napi   : 6 Lambda functions\nedge  : an Application Load Balancer"},
    {"section":"Why should you know this?","question":"Which fix does the lesson point to for this bill?","options":["Switch from polling to Metric Streams","Install the Agent on the RDS instance","Turn off unused namespaces, filter by tag","Move the account to the EU Datadog site"],"correct":2,"explanation":"Every enabled namespace creates billed metrics; turn off the ones you do not use and limit collection by tag.","code":"Datadog bill, AWS integration\n  Nov: custom metrics   12,000\n  Dec: custom metrics   61,000\n  hosts                 4, unchanged\n  Dec change: all AWS namespaces turned on by default"},
    {"section":"Why should you know this?","question":"What is missing for these errors to show in Datadog Logs?","options":["The Agent installed inside the Lambda","A Metric Stream for the Lambda logs","The S3 namespace in Metric Collection","The Forwarder shipping its log group"],"correct":3,"explanation":"Lambda errors stay in CloudWatch logs until the Forwarder (or Firehose) ships them to Datadog.","code":"Lambda checkout-fn, today\n  CloudWatch Logs  : 214 ERROR lines\n  Datadog Logs     : 0 results for source:lambda\n  Datadog metrics  : aws.lambda.errors has data\n  Integration      : connected via CloudFormation"},
    {"section":"Why should you know this?","question":"Why is the AWS integration usually the first thing teams connect?","options":["AWS requires it before an Agent can run","Most production systems use managed services","It is the only integration in the trial","It installs the Agent on every service"],"correct":1,"explanation":"Most production systems run on managed cloud services, which the integration covers without installing anything."},
    {"section":"Why should you know this?","question":"Which kinds of data does the AWS integration pull from AWS services?","options":["Only metrics from EC2 hosts","Metrics, logs and events","Traces and code profiles","Metrics and traces only"],"correct":1,"explanation":"It pulls metrics, logs and events from more than 90 AWS services without installing anything on them."},
    {"section":"Agentless vs Agent","question":"Which source is most likely the Agent?","options":["Source A, since it has fewer gaps","Source B, with 15-second data","Both; the integration is also 15-second","Neither; the Agent sends no CPU"],"correct":1,"explanation":"The Agent runs inside the VM and collects host metrics every 15 seconds; the CloudWatch-based integration gives points 1 to 5 minutes apart.","code":"EC2 web-01 CPU, the same 10 minutes\n  source A: points at 10:00, 10:05 and 10:10\n  source B: one point every 15 seconds\n  both tagged env:lab\n# one is the Agent, one is the AWS integration"},
    {"section":"Agentless vs Agent","question":"A team has the Agent on all EC2 hosts and wants to skip the AWS integration. What do they lose?","options":["15-second CPU data from their EC2 hosts","The ability to tag their EC2 hosts","Logs written by apps on the EC2 hosts","Metrics for RDS, S3, Lambda and ELB"],"correct":3,"explanation":"The integration covers services where you cannot install anything, such as RDS, S3, Lambda and ELB; the lesson says use both."},
    {"section":"Agentless vs Agent","question":"Which statement about agentless vs Agent is false?","options":["The integration reads CloudWatch via an IAM role","The Agent gives richer, 15-second data","The Agent can be installed on RDS and Lambda","The lesson's advice is to use both"],"correct":2,"explanation":"RDS and Lambda cannot run the Agent; that is exactly why the agentless integration exists."},
    {"section":"Agentless vs Agent","question":"Which items need the AWS integration?","options":["1, 2 and 3","2, 3 and 5","Only 2","All five"],"correct":1,"explanation":"S3, ELB and Lambda cannot run anything, so they need the integration; 15-second EC2 data comes from the Agent.","code":"1. 15-second CPU on EC2 web-01\n2. S3 bucket metrics\n3. ELB request count\n4. 15-second memory on EC2 web-02\n5. Lambda invocations"},
    {"section":"Agentless vs Agent","question":"Which services does the lesson name as good fits for the agentless integration?","options":["RDS, S3, Lambda and ELB","EC2, ECS, EKS and Lightsail","RDS, EC2, S3 and the VPC","Lambda, EC2, IAM and Route 53"],"correct":0,"explanation":"The integration suits RDS, S3, Lambda and ELB, where you cannot install anything."},
    {"section":"Agentless vs Agent","question":"Which line of this plan contradicts the lesson?","options":["The EC2 web hosts line","The RDS Postgres line","The Lambda line","The S3 line"],"correct":1,"explanation":"RDS cannot run the Agent; its metrics come from the integration through CloudWatch.","code":"Plan for the shop\n  EC2 web hosts : Agent plus AWS integration\n  RDS Postgres  : Agent installed on the DB instance\n  Lambda        : AWS integration\n  S3            : AWS integration"},
    {"section":"How it connects","question":"What does this statement in the CloudFormation-created role allow?","options":["Your account to assume a role in Datadog's account","Datadog's AWS account to assume this role in yours","Datadog to sign in with your IAM access keys","Any AWS account at all to read your CloudWatch"],"correct":1,"explanation":"The template creates an IAM role in your account that Datadog's AWS account is allowed to assume.","code":"{\n  \"Effect\": \"Allow\",\n  \"Principal\": { \"AWS\": \"arn:aws:iam::<datadog-account-id>:root\" },\n  \"Action\": \"sts:AssumeRole\"\n}"},
    {"section":"How it connects","question":"Why does the lesson's setup avoid what this team did?","options":["Access keys can't read CloudWatch metrics","Access keys only work for EC2, not RDS","Roles make polling faster than with keys","A role leaves no long-lived keys to leak"],"correct":3,"explanation":"With the CloudFormation role you never hand over access keys, so there are no long-lived keys to leak.","code":"# AWS integration set up by a team\nAWS_ACCESS_KEY_ID=AKIA....\nAWS_SECRET_ACCESS_KEY=wJal....\n# pasted into Datadog from an IAM user\n# the keys never expire"},
    {"section":"How it connects","question":"After this stack, which AWS credentials have left your account?","options":["An access key for the new role","The root account's password","None; Datadog assumes the role","A secret key listed in Outputs"],"correct":2,"explanation":"Datadog's AWS account assumes the role; no access keys are handed over.","code":"Stack: DatadogIntegration       CREATE_COMPLETE\nResources\n  DatadogIntegrationRole        AWS::IAM::Role\nOutputs\n  RoleName : DatadogIntegrationRole"},
    {"section":"How it connects","question":"Which statement about the connection is true?","options":["You create an IAM user and send Datadog its keys","Datadog installs an Agent inside your account","Your account assumes a role in Datadog's account","Datadog's account assumes a role made in yours"],"correct":3,"explanation":"The CloudFormation template creates the role in your account, and Datadog's AWS account assumes it."},
    {"section":"How it connects","question":"What does Datadog use the assumed role for?","options":["Reading CloudWatch data in your account","Launching EC2 instances for the Agent","Creating access keys for later use","Opening security groups to Datadog"],"correct":0,"explanation":"The integration reads CloudWatch through the IAM role."},
    {"section":"Metric polling vs Metric Streams","question":"With default polling, about when can Datadog first show this spike?","options":["About 10:00, as it happens","About 10:02 to 10:03","About 10:08, at the next poll","About 11:00, an hour later"],"correct":2,"explanation":"Datadog polls CloudWatch about every 10 minutes, so the next poll after 09:58 is around 10:08.","code":"# default polling, no Metric Streams\n09:58  Datadog polls CloudWatch\n10:00  RDS CPU jumps to 98% in CloudWatch\n10:01  ...\n10:02  ..."},
    {"section":"Metric polling vs Metric Streams","question":"About when does this spike reach Datadog?","options":["Within a second, at 14:20","About 14:22 to 14:23","About 14:30, at the next poll","About 15:20, an hour later"],"correct":1,"explanation":"Metric Streams push metrics through Kinesis Firehose in 2 to 3 minutes instead of waiting for a ~10-minute poll.","code":"# CloudWatch Metric Streams on, via Kinesis Firehose\n14:20  ELB 5xx spike recorded in CloudWatch\n14:21  ...\n14:22  ...\n14:23  ..."},
    {"section":"Metric polling vs Metric Streams","question":"What does the lesson say to change in this lab setup?","options":["Add more namespaces to fill the streams","Remove the tag filter so streams work","Nothing; streams are the lab default","Use default polling; streams cost more"],"correct":3,"explanation":"Metric Streams cost more on the AWS side, so skip them in labs and keep default polling.","code":"# Lab AWS integration settings\nRegion            : us-east-1\nMetric collection : Metric Streams via Kinesis Firehose\nNamespaces        : EC2, Lambda\nTag filter        : env:lab"},
    {"section":"Metric polling vs Metric Streams","question":"Which comparison is correct?","options":["Polling ~10 min; streams 2-3 min but cost more on AWS","Polling 2-3 min; streams ~10 min but cost more on AWS","Polling ~10 min and costs more; streams take 2-3 min","Polling and streams both take 2-3 min at no extra cost"],"correct":0,"explanation":"Default polling is about every 10 minutes; Metric Streams push in 2 to 3 minutes but cost more on the AWS side."},
    {"section":"Metric polling vs Metric Streams","question":"In which direction does data move in each method?","options":["Datadog polls; streams push to Datadog","CloudWatch pushes in both methods","Streams poll; Datadog's default pushes","Datadog polls in both methods"],"correct":0,"explanation":"By default Datadog polls CloudWatch; Metric Streams push metrics through Kinesis Firehose."},
    {"section":"Metric polling vs Metric Streams","question":"An RDS alert must see data within 5 minutes. Which option fits?","options":["Default polling, since it is free","Default polling every 10 minutes","Metric Streams, at 2 to 3 minutes","Neither; RDS sends no metrics"],"correct":2,"explanation":"Default polling is about every 10 minutes; only Metric Streams (2 to 3 minutes) meet a 5-minute need, at extra AWS cost."},
    {"section":"Controlling metric flow and cost","question":"Which services should be unticked for the lab?","options":["Every service except EC2","S3, DynamoDB, SQS, ElastiCache, Kinesis","Only DynamoDB and SQS","None; enabled services cost nothing"],"correct":1,"explanation":"The lab keeps EC2, Lambda and later RDS and disables every other service it does not use.","code":"Metric Collection tab\n  [x] EC2          [x] Lambda      [x] RDS\n  [x] S3           [x] DynamoDB    [x] SQS\n  [x] ElastiCache  [x] Kinesis\n# lab uses EC2 and Lambda now, RDS in a later lab"},
    {"section":"Controlling metric flow and cost","question":"Which instances are collected?","options":["Only i-01","i-01 and i-03","i-01, i-02 and i-03","All four instances"],"correct":1,"explanation":"Only instances with the exact tag datadog:monitored are collected, whatever their env.","code":"EC2 tag filter: datadog:monitored\ni-01  web-01  tags: env:prod, datadog:monitored\ni-02  web-02  tags: env:prod\ni-03  batch   tags: env:dev, datadog:monitored\ni-04  test    tags: datadog:unmonitored"},
    {"section":"Controlling metric flow and cost","question":"Why does an enabled namespace cost money even if nobody looks at it?","options":["AWS charges Datadog for each namespace read","Each namespace installs an Agent on a host","Namespaces need a Metric Stream each","It creates metrics, and Datadog bills for them"],"correct":3,"explanation":"Every namespace you enable creates metrics, and Datadog bills for hosts and custom metrics."},
    {"section":"Controlling metric flow and cost","question":"Which change cut the host count?","options":["Turning namespaces off on Mar 2","The tag filter added on Mar 3","Both changes cut it equally","Neither; hosts are a fixed fee"],"correct":1,"explanation":"Turning namespaces off cut metrics; the tag filter limited which instances were collected, so hosts dropped.","code":"AWS integration change log\n  Mar 1  all namespaces on           hosts 140  metrics 48k\n  Mar 2  unused namespaces off       hosts 140  metrics  9k\n  Mar 3  filter datadog:monitored    hosts  35  metrics  6k\n# billing: hosts and custom metrics"},
    {"section":"Controlling metric flow and cost","question":"Which statement about metric cost is false?","options":["Every namespace you enable creates metrics","You can limit collection by tag","Datadog bills for hosts and custom metrics","Tag filters work only for Lambda functions"],"correct":3,"explanation":"The lesson's tag filter example limits instances, such as only those tagged datadog:monitored."},
    {"section":"Controlling metric flow and cost","question":"Which instances does Datadog collect?","options":["Only dd-lab","dd-lab and build-01","All three instances","None of the three"],"correct":0,"explanation":"Only dd-lab carries env=lab, which Datadog sees as env:lab, so the filter keeps it alone.","code":"EC2 tag filter\n  env:lab\n# instances and their AWS tags\n  dd-lab     env=lab   team=learning\n  build-01   env=ci\n  web-prod   env=prod"},
    {"section":"CloudWatch logs","question":"What is missing for these logs to reach Datadog?","options":["The Agent installed inside the Lambda","A query of source:cloudwatch instead","A Metric Stream for the log group","A Forwarder subscribed to the log group"],"correct":3,"explanation":"The Forwarder Lambda (or Firehose) subscribes to CloudWatch log groups and ships them to Datadog.","code":"def handler(event, context):\n    print(\"hello from lab lambda\")\n    return {\"statusCode\": 200}\n# invoked 5 times; log group /aws/lambda/hello-lab\n# Logs > Explorer, query source:lambda -> 0 results"},
    {"section":"CloudWatch logs","question":"Whose logs will not reach Datadog?","options":["orders-fn","payments-fn","hello-lab","None of them"],"correct":2,"explanation":"The Forwarder only ships log groups it subscribes to; /aws/lambda/hello-lab is not one of them.","code":"# Forwarder subscriptions\n  /aws/lambda/orders-fn\n  /aws/lambda/payments-fn\n# Lambda functions in the account\n  orders-fn, payments-fn, hello-lab"},
    {"section":"CloudWatch logs","question":"Which statement about CloudWatch logs is false?","options":["The Forwarder subscribes to CloudWatch log groups","A Firehose delivery stream can also ship logs","The Agent must run in Lambda to ship its logs","Lambda logs land in /aws/lambda/<name>"],"correct":2,"explanation":"Lambda cannot run the Agent; the Forwarder or Firehose ships its CloudWatch logs."},
    {"section":"CloudWatch logs","question":"Besides the Forwarder Lambda, what can ship CloudWatch logs to Datadog?","options":["An Agent installed on CloudWatch","A Firehose delivery stream","A CloudWatch Metric Stream","The CloudFormation IAM role"],"correct":1,"explanation":"The Forwarder Lambda or a Firehose delivery stream subscribes to log groups and ships them."},
    {"section":"CloudWatch logs","question":"Which log group must the Forwarder subscribe to?","options":["/aws/lambda/invoice-gen","/aws/lambda/eu-west-1/invoice-gen","/var/log/lambda/invoice-gen","/aws/invoice-gen/lambda"],"correct":0,"explanation":"Lambda log groups are named /aws/lambda/<name>.","code":"Lambda function name : invoice-gen\nRegion               : eu-west-1\nRuntime              : python3.12\nInvocations today    : 5\n# Forwarder needs this function's log group"},
    {"section":"CloudWatch logs","question":"What is step 2?","options":["It lands in a log group the Forwarder subscribes to","An Agent on the Lambda host tails the log file","Datadog polls CloudWatch for it every 10 minutes","A Metric Stream sends it on through Firehose"],"correct":0,"explanation":"The Forwarder subscribes to CloudWatch log groups, so new lines there trigger it to ship them.","code":"# How a Lambda log line reaches Datadog\n1. The Lambda writes a log line\n2. ???\n3. The Datadog Forwarder Lambda runs\n4. The line appears in Logs > Explorer"},
    {"section":"Hands-on lab: connect AWS","question":"In what order does the lab do these steps?","options":["2, 1, 4, 3, 5","1, 4, 2, 3, 5","2, 3, 1, 4, 5","2, 3, 4, 1, 5"],"correct":2,"explanation":"Launch the stack, wait and check the Host Map, disable unused services, add the env:lab filter, then set up the Forwarder.","code":"# lab steps, shuffled\n1. Disable unused services in Metric Collection\n2. Launch the CloudFormation stack\n3. Check the Host Map for the VM\n4. Add a tag filter for env:lab\n5. Set up the Forwarder for the Lambda logs"},
    {"section":"Hands-on lab: connect AWS","question":"What should the learner do next?","options":["Relaunch the stack using access keys","Install the Agent on the Lambda","Wait 10 to 15 minutes; set up the Forwarder","Switch to Metric Streams to get data"],"correct":2,"explanation":"The lab says to wait 10 to 15 minutes for the Host Map, and Lambda logs need the Forwarder.","code":"Lab status\n  CloudFormation stack       : launched 4 minutes ago\n  Host Map                   : VM not shown yet\n  Logs source:lambda         : 0 results\n  Forwarder                  : not set up yet"},
    {"section":"Hands-on lab: connect AWS","question":"How should the EC2 instance look in the Host Map once connected?","options":["With a GCP icon and team:root","With no icon and no tags","With an Agent icon and env:prod","With an AWS icon and env:lab"],"correct":3,"explanation":"The instance should appear with an AWS icon and your env:lab tag."},
    {"section":"Hands-on lab: connect AWS","question":"The lab Lambda runs 5 times with the test event. Which log line shows up for source:lambda?","options":["hello world","hello name","hello lab","ok"],"correct":2,"explanation":"event.get returns \"lab\", so print writes \"hello lab\", and the Forwarder ships it to Logs > Explorer.","code":"import json\ndef lambda_handler(event, context):\n    print(\"hello\", event.get(\"name\", \"world\"))\n    return {\"statusCode\": 200, \"body\": json.dumps(\"ok\")}\n# test event: {\"name\": \"lab\"}; Forwarder set up for its log group"},
    {"section":"Hands-on lab: connect AWS","question":"Which key do you paste into the CloudFormation quick-create in step 1?","options":["Your Datadog application key","An AWS access key and secret","Your Datadog API key","No key at all"],"correct":2,"explanation":"Step 1: choose CloudFormation quick-create, pick your region, paste your API key and launch the stack."},
    {"section":"Hands-on lab: connect AWS","question":"Which fix gets data into this dashboard?","options":["Tick EC2 again in Metric Collection","Install the Agent in the AWS account","Change the dashboard to source:lambda","Remove the env:lab tag filter"],"correct":0,"explanation":"The lab keeps EC2 enabled; with EC2 unticked no EC2 metrics are collected, while the tag filter matches dd-lab.","code":"Dashboards > AWS EC2 Overview\n  aws.ec2.cpuutilization : no data\n  Host Map               : dd-lab missing\n  Tag filter             : env:lab (dd-lab has env=lab)\n  Metric Collection tab  : EC2 unticked"},
  ] as SeedQuestion[]).map(retireAt([1,7,22,28,29,30,31,33,38,41,43,44,45,46,49])),
};
