import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "capstone-project-and-cost-control",
  "idPrefix": "dd.capstone",
  "questions": [
    {
      "section": "Capstone: observe a mini shop end to end",
      "question": "How many Java services does the capstone use?",
      "options": [
        "One",
        "Ten",
        "Three: order, payment and inventory",
        "None"
      ],
      "correct": 2,
      "explanation": "Plus Postgres."
    },
    {
      "section": "Capstone: observe a mini shop end to end",
      "question": "Where do the capstone services run?",
      "options": [
        "Kubernetes on kind",
        "A mainframe",
        "Only bare metal",
        "In a spreadsheet"
      ],
      "correct": 0,
      "explanation": "Local cluster."
    },
    {
      "section": "Capstone: observe a mini shop end to end",
      "question": "How is Datadog installed in the capstone?",
      "options": [
        "Manually per pod",
        "Not installed",
        "Only RUM",
        "Helm, with APM, profiling, logs, DBM and unified service tagging"
      ],
      "correct": 3,
      "explanation": "Full setup."
    },
    {
      "section": "Capstone: observe a mini shop end to end",
      "question": "How long should the capstone take?",
      "options": [
        "10 minutes",
        "About 6 hours",
        "6 months",
        "No limit"
      ],
      "correct": 1,
      "explanation": "Budget."
    },
    {
      "section": "Capstone: observe a mini shop end to end",
      "question": "Where should the capstone result go?",
      "options": [
        "GitHub with screenshots",
        "Private notebook only",
        "Email",
        "Nowhere"
      ],
      "correct": 0,
      "explanation": "Portfolio."
    },
    {
      "section": "Deliverables checklist",
      "question": "What should the service map show?",
      "options": [
        "Only one service",
        "Billing",
        "Nothing",
        "All three services and the database"
      ],
      "correct": 3,
      "explanation": "Topology."
    },
    {
      "section": "Deliverables checklist",
      "question": "What log deliverables are required?",
      "options": [
        "JSON logs correlated with traces, one Grok pipeline and one log-based metric",
        "Plain text only",
        "No logs",
        "Only archives"
      ],
      "correct": 0,
      "explanation": "Logs."
    },
    {
      "section": "Deliverables checklist",
      "question": "Which custom business metrics are required?",
      "options": [
        "CPU and RAM",
        "Billing",
        "Orders placed and payment failures via DogStatsD",
        "None"
      ],
      "correct": 2,
      "explanation": "Business metrics."
    },
    {
      "section": "Deliverables checklist",
      "question": "What must the Shop Health dashboard include?",
      "options": [
        "Only text",
        "No widgets",
        "Template variables and deploy overlays",
        "Passwords"
      ],
      "correct": 2,
      "explanation": "Dashboard."
    },
    {
      "section": "Deliverables checklist",
      "question": "How many monitors are required?",
      "options": [
        "One",
        "Fifty",
        "None",
        "Five"
      ],
      "correct": 3,
      "explanation": "Monitors."
    },
    {
      "section": "Deliverables checklist",
      "question": "Which monitors are listed?",
      "options": [
        "Only CPU",
        "Billing only",
        "DNS only",
        "Error rate, p95 latency, heap, anomaly on orders, synthetic API test"
      ],
      "correct": 3,
      "explanation": "Coverage."
    },
    {
      "section": "Deliverables checklist",
      "question": "What SLO deliverable is required?",
      "options": [
        "One SLO with a burn-rate alert",
        "No SLO",
        "Ten SLOs",
        "An SLO without alerts"
      ],
      "correct": 0,
      "explanation": "Reliability."
    },
    {
      "section": "Deliverables checklist",
      "question": "Which synthetic test is required?",
      "options": [
        "SSL only",
        "A multistep test of place-order",
        "None",
        "Browser test of the admin"
      ],
      "correct": 1,
      "explanation": "Synthetics."
    },
    {
      "section": "Deliverables checklist",
      "question": "Which automation is required?",
      "options": [
        "A workflow restarting a crashing deployment and posting to Slack/Teams",
        "Deleting pods",
        "None",
        "Emailing customers"
      ],
      "correct": 0,
      "explanation": "Self-heal."
    },
    {
      "section": "Deliverables checklist",
      "question": "What goes in the incident notebook?",
      "options": [
        "Only a title",
        "Passwords",
        "Timeline, root cause, fix and before/after comparison",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Postmortem."
    },
    {
      "section": "Deliverables checklist",
      "question": "What must the README explain?",
      "options": [
        "Your salary",
        "Nothing",
        "The architecture and what each alert means",
        "Datadog pricing"
      ],
      "correct": 2,
      "explanation": "Documentation."
    },
    {
      "section": "Deliverables checklist",
      "question": "Self-grading: how many boxes mean you're ready?",
      "options": [
        "2",
        "Any",
        "0",
        "9 to 10"
      ],
      "correct": 3,
      "explanation": "Readiness."
    },
    {
      "section": "Deliverables checklist",
      "question": "Under how many boxes should you repeat modules?",
      "options": [
        "Under 7",
        "Under 10",
        "Under 1",
        "Never"
      ],
      "correct": 0,
      "explanation": "Gaps."
    },
    {
      "section": "Deliverables checklist",
      "question": "Which injected failures can the incident notebook cover?",
      "options": [
        "DNS outage only",
        "Billing error",
        "None",
        "CPU, leak or slow query"
      ],
      "correct": 3,
      "explanation": "Lab failures."
    },
    {
      "section": "Cost-saving tips: Datadog",
      "question": "When should the trial start?",
      "options": [
        "Before reading",
        "The day you start the lab setup module",
        "After the course",
        "Never"
      ],
      "correct": 1,
      "explanation": "Timing."
    },
    {
      "section": "Cost-saving tips: Datadog",
      "question": "What's enough after the trial for basics?",
      "options": [
        "Enterprise plan",
        "Nothing",
        "The free plan",
        "A new account daily"
      ],
      "correct": 2,
      "explanation": "Free tier."
    },
    {
      "section": "Cost-saving tips: Datadog",
      "question": "Which tags should never be on custom metrics?",
      "options": [
        "env and region",
        "service",
        "team",
        "user_id and request_id"
      ],
      "correct": 3,
      "explanation": "Cardinality."
    },
    {
      "section": "Cost-saving tips: Datadog",
      "question": "What exclusion filter should you add from day one?",
      "options": [
        "Error logs",
        "Security logs",
        "Health-check and debug logs",
        "Payments"
      ],
      "correct": 2,
      "explanation": "Noise."
    },
    {
      "section": "Cost-saving tips: Datadog",
      "question": "How often should lab Synthetics run?",
      "options": [
        "Every second",
        "From 50 locations",
        "Every 15 to 60 minutes from 1 or 2 locations",
        "Continuously"
      ],
      "correct": 2,
      "explanation": "Lab cost."
    },
    {
      "section": "Cost-saving tips: Datadog",
      "question": "What should you do with Synthetics when a module ends?",
      "options": [
        "Pause them",
        "Double them",
        "Make them public",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Cost."
    },
    {
      "section": "Cost-saving tips: Datadog",
      "question": "What should you turn off in cloud integrations?",
      "options": [
        "All integrations always",
        "Logs",
        "Unused AWS and GCP namespaces",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Scope."
    },
    {
      "section": "Cost-saving tips: AWS and GCP",
      "question": "What should you do with the lab VM when not studying?",
      "options": [
        "Stop it",
        "Leave it running",
        "Upgrade it",
        "Make it public"
      ],
      "correct": 0,
      "explanation": "Stopped = disk cost only."
    },
    {
      "section": "Cost-saving tips: AWS and GCP",
      "question": "What budget alerts should you set on day one?",
      "options": [
        "$5 on AWS and GCP",
        "$5,000",
        "None",
        "$500"
      ],
      "correct": 0,
      "explanation": "Safety."
    },
    {
      "section": "Cost-saving tips: AWS and GCP",
      "question": "Why use kind or minikube instead of EKS/GKE for labs?",
      "options": [
        "EKS doesn't support Datadog",
        "kind is production grade",
        "EKS control planes cost about $0.10/hour even when idle",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Cost."
    },
    {
      "section": "Cost-saving tips: AWS and GCP",
      "question": "Should labs use CloudWatch Metric Streams?",
      "options": [
        "No",
        "Yes always",
        "Only on Sundays",
        "Required"
      ],
      "correct": 0,
      "explanation": "Default polling is enough."
    },
    {
      "section": "Cost-saving tips: AWS and GCP",
      "question": "What should be deleted in the final week?",
      "options": [
        "Your GitHub account",
        "Nothing",
        "Forwarder Lambda, log subscriptions, CloudFormation stack and test VMs",
        "Only dashboards"
      ],
      "correct": 2,
      "explanation": "Cleanup."
    },
    {
      "section": "Cost-saving tips: AWS and GCP",
      "question": "Which instance type is used for non-Java labs on the free tier?",
      "options": [
        "p4d.24xlarge",
        "x2iedn",
        "m5.metal",
        "t3.micro"
      ],
      "correct": 3,
      "explanation": "Free tier."
    },
    {
      "section": "Good habits at work",
      "question": "How often should you review Plan & Usage?",
      "options": [
        "Never",
        "Monthly",
        "Once a decade",
        "Every second"
      ],
      "correct": 1,
      "explanation": "Cost review."
    },
    {
      "section": "Good habits at work",
      "question": "Usual top Datadog cost drivers?",
      "options": [
        "Dashboards and notebooks",
        "Users",
        "Tags only",
        "Indexed logs, custom metrics and APM hosts"
      ],
      "correct": 3,
      "explanation": "Billing."
    },
    {
      "section": "Good habits at work",
      "question": "How do you cut log costs at work?",
      "options": [
        "Archive to S3 and generate metrics instead of indexing everything",
        "Index everything",
        "Delete monitoring",
        "Disable the Agent"
      ],
      "correct": 0,
      "explanation": "Log strategy."
    },
    {
      "section": "Good habits at work",
      "question": "Which feature drops unused tag combinations?",
      "options": [
        "Watchdog",
        "Synthetics",
        "Metrics without Limits",
        "Notebooks"
      ],
      "correct": 2,
      "explanation": "Metric cost."
    },
    {
      "section": "Good habits at work",
      "question": "Why tag everything with team?",
      "options": [
        "So each team sees its own bill",
        "For colour",
        "Required by AWS",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Chargeback."
    },
    {
      "section": "Good habits at work",
      "question": "Which certification is suggested after the course?",
      "options": [
        "AWS Solutions Architect Pro",
        "Datadog Fundamentals",
        "ISTQB Performance",
        "CCNA"
      ],
      "correct": 1,
      "explanation": "Certification."
    },
    {
      "section": "Good habits at work",
      "question": "Where can you get free extra practice labs?",
      "options": [
        "Paid bootcamps only",
        "Datadog Learning Center",
        "Nowhere",
        "Billing page"
      ],
      "correct": 1,
      "explanation": "Learning."
    },
    {
      "section": "Why should you know this?",
      "question": "Why build a capstone?",
      "options": [
        "To spend credits",
        "To prove you can set up, debug and automate a system yourself",
        "Required for login",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Portfolio."
    },
    {
      "section": "Why should you know this?",
      "question": "Which interviews value this capstone?",
      "options": [
        "Accounting",
        "DevOps and SRE interviews",
        "Design only",
        "None"
      ],
      "correct": 1,
      "explanation": "Relevance."
    },
    {
      "section": "Why should you know this?",
      "question": "Test VMs left running all weekend cause?",
      "options": [
        "Faster labs",
        "Better data",
        "Nothing",
        "An unexpected bill"
      ],
      "correct": 3,
      "explanation": "Cost risk."
    },
    {
      "section": "Capstone: observe a mini shop end to end",
      "question": "Which database does the capstone use?",
      "options": [
        "Postgres",
        "Excel",
        "MongoDB only",
        "None"
      ],
      "correct": 0,
      "explanation": "DBM target."
    },
    {
      "section": "Deliverables checklist",
      "question": "Why include deploy overlays on the dashboard?",
      "options": [
        "Decoration",
        "To relate changes to graph movements",
        "Required",
        "To slow load"
      ],
      "correct": 1,
      "explanation": "Change context."
    },
    {
      "section": "Deliverables checklist",
      "question": "Why include a before/after comparison in the notebook?",
      "options": [
        "For colour",
        "To prove the fix worked",
        "Required by Git",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Evidence."
    },
    {
      "section": "Cost-saving tips: Datadog",
      "question": "Why keep custom metric tags low-cardinality?",
      "options": [
        "Each unique combination is billed",
        "Tags are free",
        "High cardinality is faster",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Cost."
    },
    {
      "section": "Good habits at work",
      "question": "Generating metrics from logs is cheaper because?",
      "options": [
        "Metrics are free",
        "Logs are deleted",
        "You keep a small metric instead of indexing every log",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Retention."
    },
    {
      "section": "Capstone: observe a mini shop end to end",
      "question": "What tagging must be on everything in the capstone?",
      "options": [
        "user_id tags",
        "Unified service tagging",
        "No tags",
        "Random tags"
      ],
      "correct": 1,
      "explanation": "Consistency."
    },
    {
      "section": "Deliverables checklist",
      "question": "Which monitor in the capstone catches a silent sales drop?",
      "options": [
        "Anomaly on orders",
        "Heap monitor",
        "SSL monitor",
        "Process monitor"
      ],
      "correct": 0,
      "explanation": "Business anomaly."
    },
    {
      "section": "Cost-saving tips: AWS and GCP",
      "question": "Stopped EC2 instances still cost for what?",
      "options": [
        "CPU",
        "Nothing at all",
        "Disk (EBS) storage",
        "Network only"
      ],
      "correct": 2,
      "explanation": "Storage."
    }
  ]
};
