import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "capstone-project-and-cost-control",
  "idPrefix": "dd.capstone",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"In a DevOps or SRE interview, what does the lesson say you walk through from the capstone?","options":["Your own service map, dashboards and an incident notebook","A list of every Datadog product and its price","The Datadog Agent source code and its release notes","A certificate of completion from the course platform"],"correct":0,"explanation":"Use case 1: in a DevOps or SRE interview you walk through your own service map, dashboards and an incident notebook."},
    {"section":"Why should you know this?","question":"Which pair of fixes targets the two biggest lines of this bill?","options":["Pause Synthetics and stop unused lab VMs","Remove APM from one host and delete old dashboards","Archive logs to S3 and drop unused metric tag combos","Turn off unused AWS namespaces and set a $5 budget"],"correct":2,"explanation":"Indexed logs and custom metrics are the top drivers: log archives plus metrics from logs cut indexing, and Metrics without Limits drops unused tag combinations.","code":"Datadog usage, last month      share of bill\n  Indexed logs                     46%\n  Custom metrics                   27%\n  APM hosts                        15%\n  Infrastructure hosts              9%\n  Synthetics                        3%"},
    {"section":"Why should you know this?","question":"Which statement about the capstone is false?","options":["It proves you can set up, debug and automate a system","It runs on EKS so it matches production exactly","It runs three Java services and Postgres on kind","Its result goes on GitHub with screenshots"],"correct":1,"explanation":"The capstone runs on Kubernetes with kind; the cost tips keep Kubernetes labs local instead of EKS or GKE."},
    {"section":"Capstone: observe a mini shop end to end","question":"Which two gaps does this setup have against the capstone brief?","options":["DBM is on, and logs should be off to save cost","kind is used, and the chart should be applied by hand","Postgres is included, and it should be left out","Profiling is off, and tagging isn't on everything"],"correct":3,"explanation":"The capstone installs Datadog with Helm with APM, profiling, logs, DBM and unified service tagging on everything.","code":"Capstone setup notes\n  cluster: kind, 3 Java services + Postgres\n  Datadog: installed with the Helm chart\n    APM: on      logs: on      DBM: on\n    profiling: off\n    unified service tagging: order-service only"},
    {"section":"Capstone: observe a mini shop end to end","question":"Which part of the capstone is missing from this cluster?","options":["The order-service deployment","The Postgres database","The inventory-service deployment","Nothing, the capstone has two services"],"correct":2,"explanation":"The capstone builds three Java services, order-service, payment-service and inventory-service, plus Postgres.","code":"$ kubectl get deploy\nNAME                READY   UP-TO-DATE   AVAILABLE\norder-service       1/1     1            1\npayment-service     1/1     1            1\npostgres            1/1     1            1"},
    {"section":"Capstone: observe a mini shop end to end","question":"Which lines of this plan match the capstone brief?","options":["Lines 1 and 5","Lines 1, 2 and 5","Lines 2 and 4","Lines 1, 3 and 5"],"correct":0,"explanation":"The brief budgets about 6 hours, uses kind, Postgres and Helm, and puts the result on GitHub with screenshots.","code":"1  time budget: about 6 hours\n2  cluster: EKS with 3 nodes\n3  database: MongoDB\n4  result: kept in a private notebook\n5  Datadog install: Helm"},
    {"section":"Capstone: observe a mini shop end to end","question":"Which of these is NOT part of the capstone's Datadog install?","options":["APM","Profiling","Database Monitoring","Real User Monitoring"],"correct":3,"explanation":"Datadog is installed with Helm with APM, profiling, logs, DBM and unified service tagging. RUM isn't part of the capstone."},
    {"section":"Capstone: observe a mini shop end to end","question":"Where do the capstone's services run?","options":["On three separate EC2 VMs","On Kubernetes, using kind","On EKS, with a managed node group","On Docker Compose, without Kubernetes"],"correct":1,"explanation":"The capstone builds three Java services on Kubernetes (kind), plus Postgres."},
    {"section":"Deliverables checklist","question":"What does the self-grading say for this checklist?","options":["6 of 10: repeat the modules behind the 4 missing boxes","6 of 10: ready to use Datadog on a real team","6 of 10: retake the whole course from module 1","6 of 10: only the README needs to be written"],"correct":0,"explanation":"Six boxes is under 7, so you repeat the modules behind the missing boxes. Nine or ten means you are ready for a real team.","code":"[x] 1 service map            [ ] 6 SLO with burn-rate alert\n[x] 2 logs, Grok, log metric [x] 7 multistep synthetic\n[ ] 3 custom metrics         [x] 8 restart workflow\n[x] 4 Shop Health dashboard  [ ] 9 incident notebook\n[x] 5 monitors               [ ] 10 README"},
    {"section":"Deliverables checklist","question":"Which required capstone monitor is missing from this list?","options":["A disk space monitor on Postgres","A monitor on the Datadog bill","An anomaly monitor on orders","An SSL certificate monitor"],"correct":2,"explanation":"The monitors deliverable is error rate, p95 latency, heap, an anomaly on orders and a synthetic API test.","code":"Monitors created for the capstone:\n  1. error rate above 2%\n  2. p95 latency above 800 ms\n  3. heap usage above 85%\n  4. synthetic API test of GET /health"},
    {"section":"Deliverables checklist","question":"What does this dashboard still need to meet the deliverable?","options":["A second dashboard per service","Template variables","Deploy overlays on each graph","Public sharing for the dashboard"],"correct":1,"explanation":"The Shop Health dashboard needs template variables and deploy overlays; overlays are on, template variables are missing.","code":"Dashboard: Shop Health\n  template variables: (none)\n  widgets: error rate, p95 latency, orders/min, heap\n  deploy overlays: on\n  shared: team only"},
    {"section":"Deliverables checklist","question":"Which part of the incident notebook is missing?","options":["The timeline","The fix","The before/after comparison","The root cause"],"correct":3,"explanation":"The notebook needs timeline, root cause, fix and a before/after comparison; it says what was changed but never why the query was slow.","code":"Notebook: slow checkout (injected slow query)\n  1. Timeline: 14:00 alert, 14:12 found, 14:40 fixed\n  2. Fix: added an index on orders(customer_id)\n  3. Graphs: p95 before and after the fix\n  4. Owner: me"},
    {"section":"Deliverables checklist","question":"What does this SLO need to meet the deliverable?","options":["A second SLO for every service","A 100% target over 30 days","A burn-rate alert on the SLO","A notebook for the SLO"],"correct":2,"explanation":"The deliverable is one SLO with a burn-rate alert, and this one has no alert.","code":"SLO: checkout availability\n  target: 99.5% over 30 days\n  source: good requests / total requests\n  alerts: none\n  dashboard widget: added to Shop Health"},
    {"section":"Deliverables checklist","question":"Why doesn't this synthetic test tick box 7?","options":["It isn't a multistep test of place-order","It runs too rarely for the capstone","It should run from at least five locations","Synthetic tests are not part of the capstone"],"correct":0,"explanation":"Box 7 is one multistep synthetic test of place-order. A single GET only checks one endpoint.","code":"Synthetic test: orders-api\n  type: single-step API test\n  request: GET /orders\n  frequency: every 30 minutes, 1 location\n  assertion: status is 200"},
    {"section":"Deliverables checklist","question":"What does this workflow still need to meet deliverable 8?","options":["A step that deletes the namespace first","A schedule trigger instead of the monitor","A second restart one minute later","A step that posts to Slack or Teams"],"correct":3,"explanation":"Deliverable 8 is a workflow that restarts a crashing deployment and posts to Slack or Teams.","code":"Workflow: fix-crash\nTrigger: monitor \"payment-service pods crashing\"\nStep 1: restart deployment payment-service\nStep 2: (end)\nowner: me"},
    {"section":"Deliverables checklist","question":"Which logs requirement do these lines break?","options":["They need a Grok pipeline, which can't read text","They aren't JSON and carry no trace correlation","They have too many ERROR lines for the deliverable","They should be written by payment-service only"],"correct":1,"explanation":"Deliverable 2 is JSON logs correlated with traces, plus one Grok pipeline and one log-based metric. Plain text with no trace IDs can't link to traces.","code":"2026-12-01 14:02:11 INFO  OrderController - order 1042 placed\n2026-12-01 14:02:12 INFO  PaymentClient - charging card for 1042\n2026-12-01 14:02:13 ERROR PaymentClient - declined for 1042\n2026-12-01 14:02:13 INFO  OrderController - order 1042 failed\n2026-12-01 14:02:14 INFO  InventoryClient - released stock 1042"},
    {"section":"Deliverables checklist","question":"What does this capstone README still need?","options":["The architecture and what each alert means","A list of Datadog's prices","The Datadog API and application keys","The kind cluster's kubeconfig file"],"correct":0,"explanation":"The README explains the architecture and what each alert means. Keys and kubeconfigs must never be published.","code":"README.md for mini-shop\nSection \"Setup\":\n  kind create cluster, then helm install the Datadog chart\nSection \"Screenshots\":\n  service-map.png, shop-health.png, notebook.png"},
    {"section":"Deliverables checklist","question":"Which deliverable shows all three services and the database together?","options":["The Shop Health dashboard","The incident notebook","The service map","The SLO"],"correct":2,"explanation":"Deliverable 1 is a service map that shows all three services and the database."},
    {"section":"Deliverables checklist","question":"What does the self-grading say for this result?","options":["Not ready: every box must be ticked","Ready to use Datadog on a real team","Not ready: repeat all the modules","Not ready: only 10 of 10 counts"],"correct":1,"explanation":"Nine to ten boxes ticked means you are ready to use Datadog on a real team.","code":"Capstone self-grading\n  boxes ticked: 9 of 10\n  missing: 6 SLO with burn-rate alert\n  repo: on GitHub with screenshots\n  time spent: about 6 hours"},
    {"section":"Cost-saving tips: Datadog","question":"Which line breaks the cost tips for custom metrics?","options":["The prefix \"shop\" on every metric","The env:lab tag on orders.placed","The service tag on orders.placed","The user_id tag on payment.failures"],"correct":3,"explanation":"Keep custom metric tags low-cardinality and never tag with user_id or request_id.","code":"StatsDClient statsd = new NonBlockingStatsDClientBuilder()\n    .prefix(\"shop\").hostname(\"localhost\").port(8125).build();\n\nstatsd.incrementCounter(\"orders.placed\", \"env:lab\", \"service:order-service\");\nstatsd.incrementCounter(\"payment.failures\", \"env:lab\", \"user_id:\" + userId);"},
    {"section":"Cost-saving tips: Datadog","question":"How many test runs a day does this lab setup make?","options":["1,440","300","7,200","288"],"correct":2,"explanation":"60 runs an hour x 24 hours x 5 locations = 7,200 runs a day. The lesson suggests every 15 to 60 minutes from 1 or 2 locations.","code":"synthetic test: GET /health\ntype: single-step API test\nfrequency: every 1 minute\nlocations: 5\npaused after modules: no"},
    {"section":"Cost-saving tips: Datadog","question":"Which synthetic test setup follows the lab cost tips?","options":["Every 30 minutes from 1 location, paused after the module","Every 1 minute from 2 locations, kept running","Every 30 minutes from 5 locations, kept running","Every 5 minutes from 1 location, paused after the module"],"correct":0,"explanation":"Run lab Synthetics every 15 to 60 minutes from 1 or 2 locations and pause them when you finish a module."},
    {"section":"Cost-saving tips: Datadog","question":"Which logs should the day-one exclusion filter drop?","options":["ERROR level and payment audit events","Payment audit events and health checks","Every line, as labs don't need logs","GET /health access logs and DEBUG level"],"correct":3,"explanation":"Add an exclusion filter for health-check and debug logs from day one: they are most of the volume and rarely needed.","code":"Lab logs per day\n  GET /health access logs       2.1M\n  DEBUG level                   1.4M\n  payment audit events          12k\n  ERROR level                   3.2k"},
    {"section":"Cost-saving tips: Datadog","question":"The 14-day trial started on day 1. Which lab falls outside it?","options":["APM labs","Synthetics labs","Profiler labs","Logs labs"],"correct":1,"explanation":"A 14-day trial covers days 1 to 14, so day 16 is outside it. Following the schedule keeps APM, the profiler, logs and Synthetics inside the trial.","code":"day  1  lab setup module, trial started\nday 10  APM labs\nday 12  profiler labs\nday 14  logs labs\nday 16  Synthetics labs"},
    {"section":"Cost-saving tips: Datadog","question":"What does the cost tip say to do with this integration?","options":["Turn off RDS, ELB, S3 and DynamoDB","Turn off EC2 and Lambda, as they cost the most","Remove the whole AWS integration","Keep all of them on for complete data"],"correct":0,"explanation":"Turn off AWS and GCP namespaces you are not using; the labs only use EC2 and Lambda.","code":"AWS integration, lab account\n  metric namespaces on:  EC2, Lambda, RDS, ELB, S3, DynamoDB\n  services used in labs: EC2, Lambda\n  monthly lab budget:    $5 alert\n  GCP integration:       not connected"},
    {"section":"Cost-saving tips: Datadog","question":"After the 14-day trial ends, what is the free plan enough for?","options":["Running every APM and profiler lab again","Keeping a year of metric history","Practising Agent and dashboard basics","Monitoring an unlimited number of hosts"],"correct":2,"explanation":"The free plan has limited hosts and short metric retention, which is enough to keep practising Agent and dashboard basics."},
    {"section":"Cost-saving tips: Datadog","question":"You finished the Synthetics module, but its tests still run every 15 minutes from 2 locations. What does the tip say?","options":["Nothing, as that schedule is within the tips","Pause them now that the module is done","Move them to every minute from 1 location","Delete the account and start a new trial"],"correct":1,"explanation":"The schedule is within the 15–60 minute range, but the tip is also to pause Synthetics when you finish a module."},
    {"section":"Cost-saving tips: AWS and GCP","question":"About how much did this idle control plane cost?","options":["About $3","About $7.20","Nothing, as it was idle","About $72"],"correct":3,"explanation":"30 days x 24 hours = 720 hours x $0.10 = about $72. EKS control planes cost even when idle, which is why labs use kind or minikube.","code":"EKS cluster: lab-eks\ncreated:  Nov 1, 00:00\ndeleted:  Dec 1, 00:00   (30 days)\nworkloads: none after Nov 2\ncontrol plane rate: about $0.10 per hour"},
    {"section":"Cost-saving tips: AWS and GCP","question":"With only this cluster running, about when does the day-one budget alert fire?","options":["After about 5 hours","After about 500 hours","After about 50 hours","Never, since it's idle"],"correct":2,"explanation":"$5 / $0.10 per hour = 50 hours, a little over two days of an idle control plane.","code":"budget alert: $5 (set on day one)\nEKS control plane: about $0.10 per hour, idle\nother resources: none running\nalert check: as spend crosses the budget\ncluster created: Monday 00:00"},
    {"section":"Cost-saving tips: AWS and GCP","question":"What does i-0b22 still cost while it is stopped?","options":["Only its disk","Compute and disk, the same as i-0a11","Nothing, since it is stopped","Only its compute hours"],"correct":0,"explanation":"Stopped instances only cost for disk, which is why you stop the VM when you are not studying.","code":"instance   type       state     disk\ni-0a11     t3.small   running   20 GB\ni-0b22     t3.small   stopped   20 GB\ni-0c33     t3.micro   running   8 GB\n(all three are in the lab account)"},
    {"section":"Cost-saving tips: AWS and GCP","question":"Which final-week cleanup item is still missing?","options":["The Datadog dashboards","The GitHub repository","The AWS Budget alert","The Forwarder Lambda"],"correct":3,"explanation":"In the final week delete the Forwarder Lambda, log subscriptions, the CloudFormation stack and test VMs.","code":"Final-week cleanup\n  [x] test VMs deleted\n  [x] CloudFormation stack deleted\n  [x] log subscriptions removed\n  [ ] ?"},
    {"section":"Cost-saving tips: AWS and GCP","question":"Which instance does the lesson suggest for this lab?","options":["Keep t3.micro, as it's always enough","A t3.small, since t3.micro is for non-Java labs","A larger instance left running all week","No instance, since Java labs need EKS"],"correct":1,"explanation":"Use one t3.small, or a free-tier t3.micro only for non-Java labs, and stop it when you are not studying.","code":"lab: APM with two Java services\ninstance chosen: t3.micro (free tier)\nreason: cheapest option\nplan: stop it when not studying\nbudget alert: $5"},
    {"section":"Cost-saving tips: AWS and GCP","question":"How many compute hours does plan B use, and what about disk?","options":["60 hours, and disk is billed in both plans","2 hours, and no disk cost in plan B","720 hours, the same as plan A","60 hours, and no disk cost in plan B"],"correct":0,"explanation":"2 hours x 30 days = 60 compute hours. Stopped instances still cost for disk, so both plans pay for storage.","code":"t3.small lab VM, 30 days\nplan A: left running all month             720 compute hours\nplan B: started only to study, 2 h a day   ? compute hours\nin both plans the VM is stopped, never deleted\ndisk: 20 GB attached the whole month"},
    {"section":"Cost-saving tips: AWS and GCP","question":"A classmate turns on CloudWatch Metric Streams for the lab account. What does the lesson say?","options":["Use them in every lab for faster data","Use them only together with EKS","Skip CloudWatch Metric Streams in labs","They replace the budget alert"],"correct":2,"explanation":"The AWS and GCP cost tips say to skip CloudWatch Metric Streams in labs."},
    {"section":"Good habits at work","question":"What share of this bill do the usual top three cost drivers make up?","options":["73%","88%","46%","97%"],"correct":1,"explanation":"Indexed logs, custom metrics and APM hosts are 4,600 + 2,700 + 1,500 = 8,800 of 10,000, or 88%.","code":"Datadog bill, May              $\n  Indexed logs             4,600\n  Custom metrics           2,700\n  APM hosts                1,500\n  Infrastructure hosts       900\n  Synthetics                 300"},
    {"section":"Good habits at work","question":"Which feature fits this metric?","options":["Observability Pipelines","An exclusion filter","Log archives to S3","Metrics without Limits"],"correct":3,"explanation":"Metrics without Limits drops unused tag combinations.","code":"metric: orders.placed\ntags sent:  env, service, region, pod_name, container_id\ntags used in dashboards and monitors: env, service\ngoal: stop paying for the unused tag combinations\ndata source: DogStatsD from order-service"},
    {"section":"Good habits at work","question":"Finance can't tell which team caused this month's bill. What habit fixes it?","options":["Reviewing Plan & Usage once a year","Indexing every log for search","Tagging everything with team","Giving each team its own trial"],"correct":2,"explanation":"Tag everything with team so each team sees its own bill."},
    {"section":"Good habits at work","question":"Which approach follows the lesson's habit for these logs?","options":["Archive to S3 and generate metrics from them","Keep indexing all of them for audits","Stop collecting the access logs entirely","Index them twice for more retention"],"correct":0,"explanation":"Use log archives to S3 and generate metrics from logs instead of indexing everything.","code":"access logs: 900 GB a month, all indexed today\nneeds: request counts per endpoint on dashboards\nneeds: raw lines kept for audits, rarely searched\ncurrent top cost driver: indexed logs\nsearch today: mostly the last 24 hours"},
    {"section":"Good habits at work","question":"What does the lesson suggest after finishing the course?","options":["The AWS Solutions Architect exam","A paid bootcamp before anything else","Rebuilding the capstone on EKS","Datadog Fundamentals plus Learning Center labs"],"correct":3,"explanation":"Aim for the Datadog Fundamentals certification and use the free Datadog Learning Center labs for extra practice."},
    {"section":"Good habits at work","question":"How often should you review Plan & Usage at work?","options":["Weekly, every Monday","Monthly","Once a year","Only when an invoice looks wrong"],"correct":1,"explanation":"Review Plan & Usage monthly; the top cost drivers are usually indexed logs, custom metrics and APM hosts."},
  ] as SeedQuestion[]).map(retireAt([2,4,10,17,18,21,25,27,30,32,33,42,43,45,46])),
};
