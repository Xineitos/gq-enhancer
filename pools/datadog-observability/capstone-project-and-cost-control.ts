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
      "options": ["One service that handles every step", "Ten services, one per business domain", "Three: order, payment and inventory", "None — the capstone uses sample data"],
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
      "options": ["Manually on each pod using kubectl exec", "It isn't installed; data comes from AWS", "Only through browser RUM on the frontend", "Helm, with APM, profiling, logs, DBM and tagging"],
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
      "options": ["Only the order service and nothing else", "The billing usage for each service", "Nothing until traffic is generated", "All three services and the database"],
      "correct": 3,
      "explanation": "Topology."
    },
    {
      "section": "Deliverables checklist",
      "question": "What log deliverables are required?",
      "options": ["JSON logs tied to traces, a Grok pipeline, a log metric", "Plain text logs with no trace correlation at all", "No logs — only metrics and traces are required", "Only log archives stored in S3, never indexed"],
      "correct": 0,
      "explanation": "Logs."
    },
    {
      "section": "Deliverables checklist",
      "question": "Which custom business metrics are required?",
      "options": ["CPU and RAM usage of each pod", "The Datadog bill broken down by service", "Orders placed and payment failures via DogStatsD", "None — only built-in metrics are needed"],
      "correct": 2,
      "explanation": "Business metrics."
    },
    {
      "section": "Deliverables checklist",
      "question": "What must the Shop Health dashboard include?",
      "options": ["Only text widgets that describe the shop", "No widgets — the README replaces them", "Template variables and deploy overlays", "Passwords for the lab environment"],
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
      "options": ["Only CPU monitors for each pod", "Billing monitors only, for cost control", "DNS monitors only, for each service", "Error rate, p95, heap, order anomaly, API test"],
      "correct": 3,
      "explanation": "Coverage."
    },
    {
      "section": "Deliverables checklist",
      "question": "What SLO deliverable is required?",
      "options": ["One SLO with a burn-rate alert", "No SLO — monitors are enough", "Ten SLOs, one per endpoint", "An SLO with no alerts attached"],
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
      "options": ["A workflow that restarts a crashing deploy and posts to chat", "A workflow that deletes every failing pod at once", "None — automation isn't part of the capstone", "A workflow that emails customers when orders fail"],
      "correct": 0,
      "explanation": "Self-heal."
    },
    {
      "section": "Deliverables checklist",
      "question": "What goes in the incident notebook?",
      "options": ["Only a title and the date of the incident", "Passwords used while fixing the issue", "Timeline, root cause, fix and before/after comparison", "Nothing — notebooks are optional extras"],
      "correct": 2,
      "explanation": "Postmortem."
    },
    {
      "section": "Deliverables checklist",
      "question": "What must the README explain?",
      "options": ["Your salary and full job history", "Nothing at all — a README is optional", "The architecture and what each alert means", "Datadog's pricing for each product"],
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
      "options": ["Before reading any of the course", "The day you start the lab setup module", "After finishing the whole course", "Never — the free tier covers it"],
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
      "options": ["Error logs from every service", "Security logs from the cluster", "Health-check and debug logs", "Payment logs from payment-service"],
      "correct": 2,
      "explanation": "Noise."
    },
    {
      "section": "Cost-saving tips: Datadog",
      "question": "How often should lab Synthetics run?",
      "options": ["Every second, from every available location", "From 50 locations, every minute", "Every 15 to 60 minutes from 1 or 2 locations", "Continuously, with no interval at all"],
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
      "options": ["$5 on AWS and GCP", "$5,000 on each cloud account", "None — the free tiers cover it", "$500 on AWS only"],
      "correct": 0,
      "explanation": "Safety."
    },
    {
      "section": "Cost-saving tips: AWS and GCP",
      "question": "Why use kind or minikube instead of EKS/GKE for labs?",
      "options": ["EKS and GKE don't support Datadog at all", "kind is production-grade for any workload", "Idle EKS control planes still cost ~$0.10/hour", "There's no reason; it's only a preference"],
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
      "options": ["Your GitHub account and repositories", "Nothing — everything can stay running", "The Forwarder, log subscriptions, stack and VMs", "Only the dashboards, keeping the rest"],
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
      "options": ["Dashboards and notebooks built per team", "The number of users invited to the org", "Tags alone, whatever the data volume", "Indexed logs, custom metrics and APM hosts"],
      "correct": 3,
      "explanation": "Billing."
    },
    {
      "section": "Good habits at work",
      "question": "How do you cut log costs at work?",
      "options": ["Archive to S3 and use log metrics, not indexing", "Index everything so it's always searchable", "Delete monitoring for low-value services", "Disable the Agent on non-production hosts"],
      "correct": 0,
      "explanation": "Log strategy."
    },
    {
      "section": "Good habits at work",
      "question": "Which feature drops unused tag combinations?",
      "options": ["Watchdog anomaly detection", "Synthetics private locations", "Metrics without Limits", "Notebooks with cost graphs"],
      "correct": 2,
      "explanation": "Metric cost."
    },
    {
      "section": "Good habits at work",
      "question": "Why tag everything with team?",
      "options": ["So each team sees its own bill", "So dashboards get team colours", "Because AWS requires a team tag", "There's no reason; it's optional"],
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
      "options": ["To spend the remaining trial credits", "To prove you can set up, debug and automate it", "It's required to log in to Datadog", "There's no reason; it's optional"],
      "correct": 1,
      "explanation": "Portfolio."
    },
    {
      "section": "Why should you know this?",
      "question": "Which interviews value this capstone?",
      "options": ["Accounting and finance interviews", "DevOps and SRE interviews", "UI design interviews only", "None — it's for practice only"],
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
      "options": ["Purely decoration for the dashboard", "To relate changes to graph movements", "Datadog requires overlays on dashboards", "To slow the dashboard's load time"],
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
      "options": ["Metrics are always free in Datadog", "Logs are deleted once metrics exist", "A small metric replaces indexing every log", "There's no reason; costs are the same"],
      "correct": 2,
      "explanation": "Retention."
    },
    {
      "section": "Capstone: observe a mini shop end to end",
      "question": "What tagging must be on everything in the capstone?",
      "options": ["user_id tags on every metric", "Unified service tagging", "No tags, to save on cost", "Random tags for testing"],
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
