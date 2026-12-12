import type { MasterPool, MasterSeedQuestion } from "../types";

// 2026-12-12: all 120 original questions retired (kept so ids keep their positions) and replaced by
// harder, lesson-only questions — two thirds code snippets, verified by running them.
const retireFirst = (n: number) => (q: MasterSeedQuestion, i: number): MasterSeedQuestion =>
  i < n ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "datadog-observability",
  "domain": "alerting-testing-and-automation",
  "idPrefix": "dd.m.alert",
  "questions": ([
    {
      "topic": "alerting-without-the-noise",
      "section": "Why should you know this?",
      "question": "Team gets 200 alerts a day and ignores them. Root problem?",
      "options": ["Too few alerts covering key services", "Slack delivering notifications too slowly", "Noisy, non-actionable alerts", "A bug in Datadog's alert deduplication"],
      "correct": 2,
      "explanation": "Alert fatigue."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Alert coverage strategy",
      "question": "Which should page on-call at night?",
      "options": ["Disk usage reaching 70% on a host", "Checkout error rate above SLO threshold", "The weekly cost report being ready", "An Agent upgrade becoming available"],
      "correct": 1,
      "explanation": "Urgent symptom."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Alert coverage strategy",
      "question": "Which belongs in a ticket, not a page?",
      "options": ["Payments failing for users right now", "Certificate expiring in 21 days", "The whole site being down for users", "An SLO burning its budget fast"],
      "correct": 1,
      "explanation": "Not urgent."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Alert coverage strategy",
      "question": "A monitor flaps every few minutes. Fix?",
      "options": ["Page more people so someone responds", "Delete the monitor and use a dashboard", "Lower the threshold so it fires sooner", "Add recovery thresholds and a longer window"],
      "correct": 3,
      "explanation": "Hysteresis."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Alert coverage strategy",
      "question": "Planned deployment maintenance. How to avoid pages?",
      "options": [
        "Delete monitors",
        "Turn off Slack",
        "Ignore",
        "Schedule a downtime"
      ],
      "correct": 3,
      "explanation": "Downtime."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Alert coverage strategy",
      "question": "Why notify if no data arrives?",
      "options": ["Silence may mean the service or collector is down", "It never really matters for alerting purposes", "It saves cost on each monitor's evaluations", "Datadog requires it on every monitor it runs"],
      "correct": 0,
      "explanation": "No data."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Alert coverage strategy",
      "question": "One alert per host for 50 hosts. Better?",
      "options": ["50 separate pages, one sent per host", "A multi-alert grouped sensibly, or a service alert", "No alerts at all, only a dashboard", "Alerts routed to each host's owner in turn"],
      "correct": 1,
      "explanation": "Grouping."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Monitor types",
      "question": "Orders usually 300/min but dropped to 40 at lunchtime. Which monitor?",
      "options": [
        "Forecast",
        "Process",
        "Anomaly",
        "SSL"
      ],
      "correct": 2,
      "explanation": "Seasonal."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Monitor types",
      "question": "Disk will fill in 4 days at current rate. Which monitor?",
      "options": [
        "Anomaly",
        "Composite",
        "Log",
        "Forecast"
      ],
      "correct": 3,
      "explanation": "Trend."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Monitor types",
      "question": "One of 10 web hosts has double the latency. Which monitor?",
      "options": [
        "Outlier",
        "Forecast",
        "SLO",
        "Process"
      ],
      "correct": 0,
      "explanation": "Peer comparison."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Monitor types",
      "question": "Page only if errors are high AND traffic is normal. Which monitor?",
      "options": [
        "Composite",
        "Anomaly",
        "Forecast",
        "Log"
      ],
      "correct": 0,
      "explanation": "Combined."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Monitor types",
      "question": "Error budget used up 10x faster than allowed. Which monitor?",
      "options": [
        "Process",
        "Forecast",
        "SLO burn rate",
        "Host"
      ],
      "correct": 2,
      "explanation": "Burn rate."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Monitor types",
      "question": "Count 'payment declined' logs over 5 minutes. Which monitor?",
      "options": [
        "Log monitor",
        "Metric",
        "Outlier",
        "Synthetic"
      ],
      "correct": 0,
      "explanation": "Logs."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Alert message template",
      "question": "Show different text on alert vs recovery?",
      "options": ["if/else HTML tags inside the message body", "The is_alert and is_recovery template blocks", "Two separate monitors, one for each state", "It isn't possible within a single monitor"],
      "correct": 1,
      "explanation": "Conditionals."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Alert message template",
      "question": "Include the affected host in a multi-alert message?",
      "options": [
        "{{host}} always empty",
        "$host",
        "{{host.name}}",
        "%host%"
      ],
      "correct": 2,
      "explanation": "Group variable."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Alert message template",
      "question": "Notify a Slack channel from a monitor?",
      "options": [
        "#channel",
        "slack://",
        "@@channel",
        "@slack-<channel>"
      ],
      "correct": 3,
      "explanation": "Handle."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Alert message template",
      "question": "Why include a runbook link in the message?",
      "options": ["Responders know the first steps immediately", "It's decoration that looks professional", "Datadog requires a link in every monitor", "There's no real reason to include one"],
      "correct": 0,
      "explanation": "Action."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Hands-on lab: build low-noise monitors",
      "question": "Lab: warn threshold vs alert threshold purpose?",
      "options": ["Warn gives early notice; alert means act now", "They're the same, just different colours", "Warn pages on-call; alert is informational", "Alert is silent; warn sends the page"],
      "correct": 0,
      "explanation": "Levels."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Hands-on lab: build low-noise monitors",
      "question": "Lab: how do you test a monitor fires?",
      "options": ["Wait for production to break on its own", "Delete the monitor and recreate it", "Nothing — monitors are always correct", "Inject errors or load and watch it trigger"],
      "correct": 3,
      "explanation": "Test."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Hands-on lab: build low-noise monitors",
      "question": "Lab: SLO window used?",
      "options": [
        "1 second",
        "7 days",
        "10 years",
        "None"
      ],
      "correct": 1,
      "explanation": "Window."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Hands-on lab: build low-noise monitors",
      "question": "Lab: what does the downtime prove?",
      "options": ["More alerts are sent during the window", "Monitors stay silent during maintenance", "Data is deleted for the downtime period", "Nothing — downtimes have no visible effect"],
      "correct": 1,
      "explanation": "Silence."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Why should you know this?",
      "question": "Customers report login broken at 6 am; nobody noticed overnight. What would have caught it?",
      "options": ["A weekly report emailed every Monday", "A dashboard that nobody watches overnight", "A scheduled synthetic API or browser test", "Nothing could have caught it earlier"],
      "correct": 2,
      "explanation": "Proactive."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Test types",
      "question": "Check that /health returns 200 within 300 ms every 5 minutes?",
      "options": [
        "Browser test",
        "HTTP API test",
        "SSL test",
        "Process monitor"
      ],
      "correct": 1,
      "explanation": "API."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Test types",
      "question": "Login, get token, create order and verify it?",
      "options": [
        "SSL test",
        "Multistep API test",
        "DNS test",
        "Single HTTP test"
      ],
      "correct": 1,
      "explanation": "Chained."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Test types",
      "question": "Click through search and checkout in Chrome?",
      "options": [
        "HTTP test",
        "Browser test",
        "TCP test",
        "DNS test"
      ],
      "correct": 1,
      "explanation": "UI."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Test types",
      "question": "Warn 30 days before a certificate expires?",
      "options": [
        "SSL test",
        "Browser test",
        "TCP test",
        "Log monitor"
      ],
      "correct": 0,
      "explanation": "Cert."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Test types",
      "question": "Check port 5432 accepts connections?",
      "options": [
        "TCP test",
        "Browser test",
        "SSL test",
        "Log monitor"
      ],
      "correct": 0,
      "explanation": "Port."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Test types",
      "question": "Check a domain resolves correctly?",
      "options": [
        "Browser test",
        "HTTP test",
        "Outlier",
        "DNS test"
      ],
      "correct": 3,
      "explanation": "DNS."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Concepts",
      "question": "Internal admin app on a private network. How to test it?",
      "options": ["A public managed location on the internet", "It isn't possible to test private apps", "A private location inside your network", "Email the app's owners each morning"],
      "correct": 2,
      "explanation": "Private."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Concepts",
      "question": "One location fails, others pass. Best alert rule?",
      "options": ["Alert as soon as any location fails", "Alert only when 2+ locations fail", "Never alert on location failures", "Delete the location that's failing"],
      "correct": 1,
      "explanation": "Noise."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Concepts",
      "question": "Why add retries to synthetic tests?",
      "options": ["To hide real outages from on-call", "Avoid alerts on one-off network blips", "To make each test run faster", "Datadog requires retries on every test"],
      "correct": 1,
      "explanation": "Flakiness."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Concepts",
      "question": "Failed synthetic test: how do you see the backend cause?",
      "options": ["Read the billing page for the test", "Open the linked APM trace", "It isn't possible to see the backend", "Restart the service and run it again"],
      "correct": 1,
      "explanation": "Trace link."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Concepts",
      "question": "What drives Synthetics cost?",
      "options": ["The number of users in the account", "The number of hosts being monitored", "Nothing — Synthetics are free", "Number of test runs (frequency × locations)"],
      "correct": 3,
      "explanation": "Runs."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Concepts",
      "question": "Browser test every 5 min from 3 locations: runs per day?",
      "options": [
        "288",
        "864",
        "86",
        "8640"
      ],
      "correct": 1,
      "explanation": "12×24×3."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Concepts",
      "question": "Run synthetic tests in CI before deploy?",
      "options": ["Continuous Testing with datadog-ci", "It isn't possible to run them in CI", "Only manually, before each release", "Only in production, after the deploy"],
      "correct": 0,
      "explanation": "CI."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Hands-on lab: API, multistep, SSL and browser tests",
      "question": "Lab: multistep variable extraction uses?",
      "options": ["Hard-coding an id copied from a previous run", "Extract a value like orderId from the response", "Generating a random id for each step", "Nothing — steps don't share any values"],
      "correct": 1,
      "explanation": "Variables."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Hands-on lab: API, multistep, SSL and browser tests",
      "question": "Lab: how is the browser test recorded?",
      "options": ["Writing Selenium scripts by hand only", "Generating it automatically from logs", "Datadog test recorder Chrome extension", "It isn't possible to record one"],
      "correct": 2,
      "explanation": "Recorder."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Hands-on lab: API, multistep, SSL and browser tests",
      "question": "Lab: after breaking the API, what do you check?",
      "options": ["The billing page for test runs", "Nothing — the break was planned", "The Agent version on the host", "The failed run and its trace"],
      "correct": 3,
      "explanation": "Debug."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Hands-on lab: API, multistep, SSL and browser tests",
      "question": "Lab: what do you do when finished?",
      "options": [
        "Increase frequency",
        "Pause or delete the tests",
        "Add locations",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Cost."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Concepts",
      "question": "Synthetics vs RUM?",
      "options": ["They're the same feature with two names", "RUM uses robots; Synthetics use people", "Synthetics measure real user sessions", "Synthetics are robots; RUM is real users"],
      "correct": 3,
      "explanation": "Difference."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Test types",
      "question": "Assert a response JSON field equals 'ok'?",
      "options": ["SSL test on the certificate chain", "DNS test on the API's domain name", "TCP test on the API's open port", "HTTP API test body assertion"],
      "correct": 3,
      "explanation": "Assertion."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Concepts",
      "question": "Global variables in Synthetics hold what?",
      "options": ["Billing settings applied to each test run", "Host names used by every synthetic test", "Nothing — variables only exist per test", "Shared values like credentials, stored securely"],
      "correct": 3,
      "explanation": "Variables."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "CI Visibility and Test Optimization",
      "question": "Pipeline takes 30 minutes; you need the slowest job. Which tool?",
      "options": [
        "DBM",
        "Profiler",
        "CI Visibility",
        "RUM"
      ],
      "correct": 2,
      "explanation": "Pipelines."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "CI Visibility and Test Optimization",
      "question": "A test passes and fails randomly. What flags it?",
      "options": ["Test Optimization flaky detection", "Watchdog anomaly detection", "Synthetics API test results", "Log archives stored in S3"],
      "correct": 0,
      "explanation": "Flaky."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "CI Visibility and Test Optimization",
      "question": "Run only tests affected by a code change?",
      "options": [
        "Run all always",
        "Skip tests",
        "Test Impact Analysis",
        "Not possible"
      ],
      "correct": 2,
      "explanation": "Faster CI."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "CI Visibility and Test Optimization",
      "question": "Which CI providers connect to CI Visibility?",
      "options": ["Only Jenkins, through its plugin", "None — CI isn't supported", "GitHub Actions, GitLab, Jenkins and more", "Only email-based build reports"],
      "correct": 2,
      "explanation": "Providers."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "DORA metrics",
      "question": "How often code reaches production is which metric?",
      "options": [
        "Lead time",
        "Change failure rate",
        "Time to restore",
        "Deployment frequency"
      ],
      "correct": 3,
      "explanation": "Cadence."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "DORA metrics",
      "question": "Time from commit to production is which metric?",
      "options": [
        "Deployment frequency",
        "Time to restore",
        "Lead time for changes",
        "Change failure rate"
      ],
      "correct": 2,
      "explanation": "Speed."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "DORA metrics",
      "question": "Share of deploys causing incidents is which metric?",
      "options": [
        "Lead time",
        "Time to restore",
        "Deployment frequency",
        "Change failure rate"
      ],
      "correct": 3,
      "explanation": "Stability."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "DORA metrics",
      "question": "Time from incident start to recovery is which metric?",
      "options": [
        "Time to restore service",
        "Lead time",
        "Deployment frequency",
        "Change failure rate"
      ],
      "correct": 0,
      "explanation": "Recovery."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "DORA metrics",
      "question": "Elite performers deploy how often?",
      "options": ["Yearly, after a release review", "Quarterly, in planned releases", "On demand, multiple times a day", "Monthly, at the end of each sprint"],
      "correct": 2,
      "explanation": "Elite."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "DORA metrics",
      "question": "Elite time to restore?",
      "options": ["Less than an hour", "Within about a week", "Within about a month", "Within about a year"],
      "correct": 0,
      "explanation": "Elite."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "DORA metrics",
      "question": "Change failure rate needs which data linked?",
      "options": ["Logs and the hosts that wrote them", "Traces only, from each service", "Billing for each failed change", "Deployments and incidents"],
      "correct": 3,
      "explanation": "Linking."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "DORA metrics",
      "question": "How do you send a deployment event from CI?",
      "options": ["kubectl deploy --notify datadog", "git tag alone, with no CLI call", "datadog-ci dora deployment", "An email to the Datadog inbox"],
      "correct": 2,
      "explanation": "CLI."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "DORA metrics",
      "question": "Incident sources for DORA?",
      "options": ["The billing page for the account", "The Host Map, from host restarts", "RUM sessions with errors", "Datadog Incident Management or PagerDuty"],
      "correct": 3,
      "explanation": "Incidents."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "DORA metrics",
      "question": "Smaller batches improve which metrics?",
      "options": ["Only the overall monitoring cost", "The number of hosts in production", "Lead time and deploy frequency", "None of the four DORA metrics"],
      "correct": 2,
      "explanation": "Batch size."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "DORA metrics",
      "question": "Feature flags and fast rollback improve which metric?",
      "options": ["Time to restore service", "Lead time only, nothing else", "The number of hosts", "None of the DORA metrics"],
      "correct": 0,
      "explanation": "Recovery."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "Hands-on lab: pipelines and DORA",
      "question": "Lab: where do secrets for datadog-ci live?",
      "options": ["Hard-coded in the workflow YAML", "Written in the project README", "Pasted into a commit message", "GitHub repository secrets"],
      "correct": 3,
      "explanation": "Secrets."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "Hands-on lab: pipelines and DORA",
      "question": "Lab: why make a test fail on purpose?",
      "options": ["To break the repository for practice", "To see failures in CI Visibility", "GitHub requires a failing test", "There's no real reason to do it"],
      "correct": 1,
      "explanation": "Observe."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "Hands-on lab: pipelines and DORA",
      "question": "Lab: where do you view the results of marked deployments?",
      "options": ["The Host Map, by deploy tag", "Profiles, by version", "The DORA metrics page", "The billing page, by service"],
      "correct": 2,
      "explanation": "DORA view."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "CI Visibility and Test Optimization",
      "question": "Why do flaky tests hurt teams?",
      "options": ["They make builds run noticeably faster", "They cause no real harm to delivery", "They're required for good test coverage", "Failures stop being trusted and bugs slip by"],
      "correct": 3,
      "explanation": "Trust."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "DORA metrics",
      "question": "Why measure speed and stability together?",
      "options": ["Only delivery speed matters to the business", "Only stability matters to the business", "Going fast while breaking things isn't success", "There's no real reason to measure both"],
      "correct": 2,
      "explanation": "Balance."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "DORA metrics",
      "question": "Git metadata helps DORA how?",
      "options": ["It splits the CI bill by each commit", "It colours graphs by each commit's author", "Nothing — Git metadata is only decoration", "It links commits to deploys for lead time"],
      "correct": 3,
      "explanation": "Commits."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Event Management",
      "question": "A bad deploy triggers 40 alerts across services. What reduces this to one case?",
      "options": ["Adding more monitors per service", "Deleting the duplicate alerts", "Event Management correlation", "Restarting Datadog's alerting"],
      "correct": 2,
      "explanation": "Correlation."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Event Management",
      "question": "The same alert fires 30 times from one host. What reduces it?",
      "options": [
        "Correlation",
        "More pages",
        "Deduplication",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Dedup."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Event Management",
      "question": "Events from third-party tools can be ingested?",
      "options": ["No — only Datadog events are accepted", "Only as forwarded emails", "Only as metrics, not as events", "Yes, alongside Datadog events"],
      "correct": 3,
      "explanation": "Sources."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Workflow Automation and guardrails",
      "question": "Workflow triggers include?",
      "options": ["Monitor, schedule and manual", "Only an incoming email", "Only a DNS change", "Only a billing threshold"],
      "correct": 0,
      "explanation": "Triggers."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Workflow Automation and guardrails",
      "question": "Which fix is safe to automate first?",
      "options": [
        "Drop a table",
        "Delete a cluster",
        "Restart a crashed service",
        "Rotate all secrets blindly"
      ],
      "correct": 2,
      "explanation": "Reversible."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Workflow Automation and guardrails",
      "question": "Destructive workflow steps need?",
      "options": [
        "Nothing",
        "Faster runs",
        "Human approval",
        "More monitors"
      ],
      "correct": 2,
      "explanation": "Guardrail."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Workflow Automation and guardrails",
      "question": "Credentials for workflows are stored as?",
      "options": ["Plain text in each workflow step", "Connections with least privilege", "Admin keys shared by every workflow", "Comments in the workflow definition"],
      "correct": 1,
      "explanation": "Security."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Workflow Automation and guardrails",
      "question": "After an automated fix, what must happen?",
      "options": ["Stay silent so nobody is distracted", "Delete the logs that triggered it", "Mute the monitor that triggered it", "Notify humans and log the action"],
      "correct": 3,
      "explanation": "Transparency."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Workflow Automation and guardrails",
      "question": "What should never be sent to an external LLM?",
      "options": ["Alert titles from the monitor", "Error counts from the last hour", "Secrets and customer personal data", "Service names involved"],
      "correct": 2,
      "explanation": "Data safety."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Workflow Automation and guardrails",
      "question": "Trigger a workflow from a monitor message?",
      "options": [
        "#workflow",
        "email workflow",
        "Not possible",
        "@workflow-<name>"
      ],
      "correct": 3,
      "explanation": "Handle."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Hands-on labs: routing plus four automations",
      "question": "Lab: reboot workflow IAM permission scope?",
      "options": ["AdministratorAccess on the account", "iam:* so it can manage its role", "ec2:RebootInstances on lab-tagged instances", "s3:* on every bucket in the account"],
      "correct": 2,
      "explanation": "Least privilege."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Hands-on labs: routing plus four automations",
      "question": "Lab: AI analysis step input?",
      "options": ["A full dump of the orders database", "Customer passwords from the users table", "The account's API and app keys", "Alert title, recent errors, top failing endpoint"],
      "correct": 3,
      "explanation": "Safe data."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Hands-on labs: routing plus four automations",
      "question": "Lab: profile regression monitor triggers what?",
      "options": ["A merge of the open PR to main", "Deletion of the regressed repository", "Nothing — it only logs the regression", "A GitHub issue or PR comment with the link"],
      "correct": 3,
      "explanation": "GitHub."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Hands-on labs: routing plus four automations",
      "question": "Lab: Kubernetes self-heal trigger?",
      "options": ["CPU usage dropping to 1% for an hour", "CrashLoopBackOff, or >3 restarts in 10 minutes", "A new commit pushed to the main branch", "The monthly bill crossing its budget"],
      "correct": 1,
      "explanation": "Trigger."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Hands-on labs: routing plus four automations",
      "question": "Lab: self-heal command?",
      "options": ["kubectl delete namespace <name> --wait", "helm uninstall <release> --keep-history", "kubectl drain <node> --force", "kubectl rollout restart deployment/<name>"],
      "correct": 3,
      "explanation": "Safe restart."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Hands-on labs: routing plus four automations",
      "question": "Lab: GitHub Action triggered via?",
      "options": [
        "Every push",
        "Email",
        "workflow_dispatch",
        "Yearly cron"
      ],
      "correct": 2,
      "explanation": "API trigger."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Why should you know this?",
      "question": "AIOps goal in this course?",
      "options": ["Replace all on-call engineers", "More alerts with richer context", "Less noise and faster safe remediation", "Higher monitoring spend overall"],
      "correct": 2,
      "explanation": "Goal."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Workflow Automation and guardrails",
      "question": "AI-suggested causes in alerts should be?",
      "options": ["Executed automatically by the workflow", "Verified by a human before acting", "Ignored, since AI is often wrong", "Published on the status page"],
      "correct": 1,
      "explanation": "Verify."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Monitoring tools added beyond the course",
      "question": "Real users see a JS error after a release. Which tool shows the session?",
      "options": ["Synthetics browser tests", "DBM query samples", "The Continuous Profiler", "RUM with Session Replay"],
      "correct": 3,
      "explanation": "Real users."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Monitoring tools added beyond the course",
      "question": "Group repeated exceptions into issues with first/last seen?",
      "options": [
        "Notebooks",
        "Error Tracking",
        "Archives",
        "Synthetics"
      ],
      "correct": 1,
      "explanation": "Issues."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Monitoring tools added beyond the course",
      "question": "See TCP retransmits between two services?",
      "options": ["Cloud Network Monitoring", "RUM user sessions", "DBM query samples", "CI Visibility runs"],
      "correct": 0,
      "explanation": "Network."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Monitoring tools added beyond the course",
      "question": "Lambda cold starts and duration?",
      "options": ["DBM query samples", "Serverless monitoring", "The Host Map", "NPM flows only"],
      "correct": 1,
      "explanation": "Serverless."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Monitoring tools added beyond the course",
      "question": "RED metrics for a service with no tracer?",
      "options": ["DBM query samples", "Synthetics API tests", "Notebooks with graphs", "Universal Service Monitoring"],
      "correct": 3,
      "explanation": "eBPF."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Monitoring tools added beyond the course",
      "question": "Kafka consumer lag across a pipeline?",
      "options": ["RUM sessions", "DBM samples", "Synthetics tests", "Data Streams Monitoring"],
      "correct": 3,
      "explanation": "Streams."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Monitoring tools added beyond the course",
      "question": "Cloud spend next to usage metrics?",
      "options": ["RUM user sessions", "The Continuous Profiler", "Notebooks with graphs", "Cloud Cost Management"],
      "correct": 3,
      "explanation": "Cost."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Monitoring tools added beyond the course",
      "question": "Declare incidents, page rotations and write postmortems?",
      "options": ["Synthetics with alerting", "Incident Management and On-Call", "DBM's incident view", "Log archives in S3"],
      "correct": 1,
      "explanation": "Incidents."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Testing tools",
      "question": "Block a deploy when a synthetic test fails in CI?",
      "options": ["Continuous Testing", "RUM sessions", "Watchdog", "Notebooks"],
      "correct": 0,
      "explanation": "CI gate."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Testing tools",
      "question": "Test on real iOS and Android devices?",
      "options": ["DBM samples", "Mobile App Testing", "NPM flows", "The Host Map"],
      "correct": 1,
      "explanation": "Mobile."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Testing tools",
      "question": "External load tools named in the course?",
      "options": [
        "MAT, VisualVM",
        "k6, Gatling and JMeter",
        "Lighthouse only",
        "None"
      ],
      "correct": 1,
      "explanation": "Load."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Testing tools",
      "question": "Chaos tools named in the course?",
      "options": ["Chaos Mesh, AWS FIS, Gremlin", "k6 and Gatling scripts", "Grafana k6 Cloud tests", "None are named at all"],
      "correct": 0,
      "explanation": "Chaos."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Testing tools",
      "question": "Why watch Datadog during a chaos test?",
      "options": ["To replace monitoring while the test is running", "To track billing for the chaos test's resources", "See what broke and if alerts and automation reacted", "There's no real reason to watch it during a test"],
      "correct": 2,
      "explanation": "Validation."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "More Datadog products to know",
      "question": "Hold a deploy until monitors look healthy?",
      "options": [
        "PR Gates",
        "Deployment Gates",
        "Status Pages",
        "Archives"
      ],
      "correct": 1,
      "explanation": "Safe rollout."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "More Datadog products to know",
      "question": "Filter and route logs before they reach Datadog?",
      "options": ["Notebooks and reports", "Watchdog anomalies", "Observability Pipelines", "RUM session data"],
      "correct": 2,
      "explanation": "Pre-processing."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "More Datadog products to know",
      "question": "Investigate alerts with an AI assistant?",
      "options": [
        "Archives",
        "Host Map",
        "Status Pages",
        "Bits AI"
      ],
      "correct": 3,
      "explanation": "AI."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "More Datadog products to know",
      "question": "Show deploys and config changes beside graphs?",
      "options": [
        "Synthetics",
        "Change Tracking",
        "DBM",
        "RUM"
      ],
      "correct": 1,
      "explanation": "Changes."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Mini-labs for the added tools",
      "question": "Link RUM sessions to backend traces?",
      "options": ["logs_enabled: true in the Agent", "dbm: true in the postgres check", "allowedTracingUrls in the RUM SDK", "It isn't possible to link them"],
      "correct": 2,
      "explanation": "RUM-APM."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Mini-labs for the added tools",
      "question": "Enable Data Streams Monitoring in Java?",
      "options": ["-Xlog:gc*:file=gc.log", "-Ddd.data.streams.enabled=true", "-Ddd.logs.injection=true", "-Ddd.profiling.enabled=true"],
      "correct": 1,
      "explanation": "DSM."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Mini-labs for the added tools",
      "question": "k6 mini-lab load?",
      "options": ["50 virtual users for 5 minutes on /order", "One million users for an hour on /order", "No load — it only reads dashboards", "One user every minute for a whole year"],
      "correct": 0,
      "explanation": "Load lab."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Official Datadog guides",
      "question": "Where are the official Getting Started guides?",
      "options": ["docs.datadoghq.com/getting_started", "jmeter.apache.org/usermanual", "web.dev/learn/performance", "npmjs.com/package/datadog"],
      "correct": 0,
      "explanation": "Docs."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Capstone: observe a mini shop end to end",
      "question": "Capstone services?",
      "options": ["order, payment and inventory services plus Postgres", "One Python script that reads a CSV file", "A static HTML site served by an nginx pod", "None — the capstone only uses sample data"],
      "correct": 0,
      "explanation": "Shop."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Capstone: observe a mini shop end to end",
      "question": "Capstone cluster?",
      "options": [
        "Kubernetes on kind",
        "EKS required",
        "Mainframe",
        "None"
      ],
      "correct": 0,
      "explanation": "Local."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Capstone: observe a mini shop end to end",
      "question": "Install method for Datadog in the capstone?",
      "options": ["Manually on each pod via kubectl exec", "It isn't installed; data comes from AWS", "Only RUM on the shop's frontend", "Helm with APM, profiling, logs, DBM and UST"],
      "correct": 3,
      "explanation": "Helm."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Deliverables checklist",
      "question": "How many monitors are required?",
      "options": [
        "One",
        "Twenty",
        "None",
        "Five"
      ],
      "correct": 3,
      "explanation": "Monitors."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Deliverables checklist",
      "question": "SLO deliverable?",
      "options": ["None — monitors are enough", "One SLO with a burn-rate alert", "Ten SLOs, one for each endpoint", "An SLO with no alert attached"],
      "correct": 1,
      "explanation": "SLO."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Deliverables checklist",
      "question": "Automation deliverable?",
      "options": ["A workflow that deletes every failing pod", "None — automation isn't part of the capstone", "A workflow that emails customers on failure", "A workflow that restarts a crashing deploy and posts"],
      "correct": 3,
      "explanation": "Self-heal."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Deliverables checklist",
      "question": "Incident notebook contents?",
      "options": ["Timeline, root cause, fix, before/after", "Only the incident's title", "Passwords used during the fix", "Nothing — notebooks are optional"],
      "correct": 0,
      "explanation": "Postmortem."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Deliverables checklist",
      "question": "Business metrics required?",
      "options": ["CPU and RAM usage reported for each pod", "None — only the built-in metrics are needed", "The Datadog bill broken down per service", "Orders placed and payment failures (DogStatsD)"],
      "correct": 3,
      "explanation": "Business."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Deliverables checklist",
      "question": "Ready for interviews at how many boxes?",
      "options": [
        "3",
        "Any",
        "0",
        "9 to 10"
      ],
      "correct": 3,
      "explanation": "Readiness."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Cost-saving tips: Datadog",
      "question": "Never tag custom metrics with?",
      "options": ["env, for environments", "service, for each app", "user_id or request_id", "team, for ownership"],
      "correct": 2,
      "explanation": "Cardinality."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Cost-saving tips: Datadog",
      "question": "Lab synthetic frequency?",
      "options": ["Every second, from every location", "From 50 locations every minute", "Every 15-60 minutes from 1-2 locations", "Continuously, with no interval"],
      "correct": 2,
      "explanation": "Cost."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Cost-saving tips: Datadog",
      "question": "Exclusion filters from day one for?",
      "options": ["Health-check and debug logs", "Error logs from every service", "Security logs from the cluster", "Payment logs from checkout"],
      "correct": 0,
      "explanation": "Noise."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Cost-saving tips: AWS and GCP",
      "question": "Budget alert amount on day one?",
      "options": [
        "$5,000",
        "None",
        "$5",
        "$500"
      ],
      "correct": 2,
      "explanation": "Safety."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Cost-saving tips: AWS and GCP",
      "question": "Why avoid EKS/GKE for labs?",
      "options": ["Control planes cost money even when idle", "Datadog doesn't support EKS or GKE", "They take far longer to create", "There's no real reason to avoid them"],
      "correct": 0,
      "explanation": "Cost."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Cost-saving tips: AWS and GCP",
      "question": "Final-week cleanup includes?",
      "options": ["Forwarder, log subscriptions, the stack and test VMs", "Your GitHub account and every repository", "Nothing — leave everything running for later", "Only the dashboards you built, nothing else"],
      "correct": 0,
      "explanation": "Cleanup."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Good habits at work",
      "question": "Usual top Datadog cost drivers?",
      "options": ["Dashboards and notebooks built", "The number of users invited", "Notebooks and scheduled reports", "Indexed logs, custom metrics, APM hosts"],
      "correct": 3,
      "explanation": "Billing."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Good habits at work",
      "question": "Why tag everything with team?",
      "options": ["Each team sees its own usage and bill", "So teams get dashboard colours", "AWS requires a team tag on resources", "There's no real reason to do it"],
      "correct": 0,
      "explanation": "Chargeback."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Good habits at work",
      "question": "Suggested certification after the course?",
      "options": ["Cisco CCNA", "PMI PMP", "ISTQB Foundation", "Datadog Fundamentals"],
      "correct": 3,
      "explanation": "Cert."
    },

    // 2026-12-12: replacement set.
    {"topic":"alerting-without-the-noise","section":"Alert coverage strategy","question":"This monitor pages the on-call engineer every night. Which lesson rule does it break most clearly?","options":["It pages on a cause (CPU 80%) instead of a symptom users feel","It uses a metric monitor where only an outlier monitor works","It turns off no-data alerts, which stops every page it sends","It averages over a window, so one short spike cannot fire it"],"correct":0,"explanation":"The lesson says to alert on symptoms users feel (error rate, latency, availability), not on every cause such as CPU 80%; causes belong on dashboards. The 1-minute average fires on any one-minute blip, and no-data handling has nothing to do with whether a breach pages.","code":"name: \"CPU high\"\ntype: metric\nquery: avg(last_1m):avg:system.cpu.user{env:prod} by {host} > 80\nmessage: |\n  CPU is high. @pagerduty-oncall\npriority: P1\nnotify_no_data: false\ntags: [env:prod]"},
    {"topic":"alerting-without-the-noise","section":"Alert message template","question":"Measured against the lesson's checklist for a good alert, what is this monitor still missing?","options":["A recovery message and a notification channel to send it to","Separate conditional blocks for the alert and for the recovery","An owner, a runbook link and a title saying what, where, how bad","A Slack handle, since @slack-alerts only works for recoveries"],"correct":2,"explanation":"It already has an alert block, a recovery block and a channel. The lesson also requires an owner, a runbook link and a clear title saying what is wrong, where and how bad; \"Errors high\" and \"Something is wrong\" say none of that.","code":"title: Errors high\nowner: (none)\nmessage:\n  {{#is_alert}}\n  Something is wrong. @slack-alerts\n  {{/is_alert}}\n  {{#is_recovery}}\n  Order errors back to normal.\n  {{/is_recovery}}"},
    {"topic":"alerting-without-the-noise","section":"Monitor types","question":"A team planned its monitors in this table. Which row pairs the need with the wrong monitor type?","options":["Row 2, because comparing hosts needs an anomaly monitor","Row 5, because counting matching log lines is a Log monitor","Row 3, because a time-of-day pattern needs a forecast monitor","Row 7, because an endpoint check needs a process monitor"],"correct":1,"explanation":"A Log monitor counts error logs matching a query. APM monitors watch error rate and p95 latency per service or endpoint. The other rows match the lesson's list.","code":"Need                                          Monitor type\n1. Disk on db-1 full in about 3 days          Forecast\n2. web-7 slower than the other 11 web hosts   Outlier\n3. Orders unusually low for a Tuesday 2 pm    Anomaly\n4. Page only if latency AND errors are high   Composite\n5. Count of \"payment declined\" log lines      APM\n6. Error budget burning too fast              SLO / burn rate\n7. Internal endpoint not responding           Synthetic\n8. Queue depth above 10,000                   Metric (threshold)"},
    {"topic":"alerting-without-the-noise","section":"Alert coverage strategy","question":"Using the lesson's two levels (page vs notify), which route in this plan should change?","options":["The certificate alert should page, since TLS outages are severe","The SLO burn alert should go to Slack, since it is only a trend","The site-down alert should open a ticket so nobody is woken up","The disk 80% alert should notify by Slack or ticket, not page"],"correct":3,"explanation":"The lesson's notify level (Slack or ticket) lists disk 80% and a certificate expiring in 14 days; pages are for SLO burn, site down and similar urgent symptoms.","code":"Alert                                    Route\ncheckout error rate above SLO            page on-call\nsite down from 3 synthetic locations     page on-call\nSLO burn rate 10x for 1 hour             page on-call\npayment API p95 latency SLO breach       page on-call\ndisk at 80% on log-host-2                page on-call\nTLS certificate expires in 14 days       Slack #ops\nheap at 70% on worker-3                  dashboard only"},
    {"topic":"alerting-without-the-noise","section":"Hands-on lab: build low-noise monitors","question":"At 10:07 this lab monitor evaluates the last five minutes (10:03 to 10:07). What state is it in?","options":["ALERT, because 10:04 alone was above 5%","OK, because the latest minute is close to normal","WARN, because the five-minute average is 3.9%","ALERT, because the window average is above 5%"],"correct":2,"explanation":"(3.0 + 6.0 + 4.5 + 3.5 + 2.5) / 5 = 3.9%, which is above the 2% warning but below the 5% alert threshold. The single 6% minute is exactly the kind of blip a longer evaluation window absorbs.","code":"monitor: order-service error rate (average over last 5 min)\n  alert threshold:   > 5 %\n  warning threshold: > 2 %\nminute   error rate\n10:01    1.0 %\n10:02    1.5 %\n10:03    3.0 %\n10:04    6.0 %\n10:05    4.5 %\n10:06    3.5 %\n10:07    2.5 %"},
    {"topic":"alerting-without-the-noise","section":"Monitor types","question":"Why did the current monitor stay quiet at 13:00 today, and which monitor type would have caught it?","options":["62 is above 3; an anomaly monitor flags it as unusual for 13:00","62 is above 3; a forecast monitor flags the drop 3 days ahead","The data stopped; no-data handling plus a composite would fire","The window is too short; an outlier monitor compares the hosts"],"correct":0,"explanation":"A static threshold low enough to survive quiet nights cannot see a lunchtime drop from about 300 to 62. An anomaly monitor knows what is normal for this time of day, which is the lesson's \"sales silently drop\" use case.","code":"shop.orders.placed per minute, this week\ntime      Mon   Tue   Wed (today)\n03:00       4     5     5\n09:00     120   130   128\n13:00     310   300    62\n20:00     180   175     -\nnote: nights are normally quiet (3 to 6 orders a minute)\ncurrent monitor: shop.orders.placed < 3 for 10 min -> alert"},
    {"topic":"alerting-without-the-noise","section":"Monitor types","question":"Only composite C has a notification handle. When is the on-call engineer paged?","options":["At 10:05, 10:10 and 10:15","At 10:05 and at 10:10","At 10:10 and at 10:15","Only at 10:10"],"correct":3,"explanation":"A composite alerts only when A and B are both true at the same time, which happens only at 10:10. A alone at 10:05 and B alone at 10:15 stay silent because A and B notify nobody.","code":"monitor A: order-service p95 latency > 800 ms (5 min)\nmonitor B: order-service error rate > 5 % (5 min)\ncomposite C: A && B   -> pages @pagerduty-orders\nA and B themselves: no notification handle\ntime    A        B\n10:00   OK       OK\n10:05   ALERT    OK\n10:10   ALERT    ALERT\n10:15   OK       ALERT"},
    {"topic":"alerting-without-the-noise","section":"Alert coverage strategy","question":"A bad deploy breaks every checkout host. How many alerts does this monitor send, and what does the lesson suggest instead?","options":["1 alert, because a multi-alert already merges hosts","30 alerts; multi-alert by service would send 1","40 alerts; multi-alert by service would send 2","30 alerts; one downtime per host would send 1"],"correct":1,"explanation":"Grouping by host gives one alert per breaching host, so 30. The lesson's noise fix is grouping, multi-alert by service instead of one alert per host, which turns this into one checkout alert.","code":"monitor type: metric, multi-alert\nquery: avg(last_5m):avg:shop.errors{env:prod} by {host} > 5\nhosts: checkout-01 .. checkout-30   (service:checkout)\n       search-01 .. search-10      (service:search)\n10:00  bad deploy of checkout reaches all 30 checkout hosts\n10:02  every checkout host crosses the threshold\n10:02  all 10 search hosts stay healthy\nmessage: Errors high, see runbook <link> @slack-alerts"},
    {"topic":"alerting-without-the-noise","section":"Alert coverage strategy","question":"The team is still paged at 02:05 during planned maintenance. What is the most likely cause?","options":["The downtime scope is env:staging, so prod monitors are not silenced","Downtimes only silence synthetic tests, not metric or APM monitors","A downtime starts working only after the first recovery message","Downtimes silence warnings but always let full alerts through"],"correct":0,"explanation":"A downtime silences monitors that match its scope. Tags are the glue: the alerts are tagged env:prod while the downtime covers env:staging, so nothing that paged was inside it.","code":"Maintenance plan (Saturday 02:00-02:30)\n  work: restart Postgres for order-service in prod\n  downtime created:\n    scope:  env:staging, service:order-service\n    start:  02:00   end: 02:30\n  monitors that paged at 02:05:\n    order-service error rate, tagged env:prod\n    order-service p95 latency, tagged env:prod"},
    {"topic":"alerting-without-the-noise","section":"Alert coverage strategy","question":"Customers found the outage before the team did. Why was nobody alerted, and which fix from the lesson applies?","options":["CPU fell under 90 so it recovered; a warning threshold would fire","The 5-minute window is too long; shorten it to a 1-minute window","Missing data is never above 90; add no-data handling or a host check","Multi-alert was not set; grouping by service would have fired it"],"correct":2,"explanation":"With no points arriving, the condition \"> 90\" is never true. The lesson lists no-data handling as a noise and coverage tool, and host monitors catch \"a host not reporting\".","code":"monitor: avg(last_5m):avg:system.cpu.user{host:pay-1} > 90\nnotify_no_data: false\ntimeline for pay-1\n09:00        cpu 35 %\n09:10        cpu 41 %\n09:12        VM crashes, the Agent stops, no more points\n09:12-11:00  no data at all\n11:00        customer reports payments failing"},
    {"topic":"alerting-without-the-noise","section":"Alert coverage strategy","question":"This monitor flaps as the value hovers near the threshold. Which change from the lesson stops it?","options":["Lower the alert threshold to 900 so it stays in alert longer","Add a recovery threshold so it only recovers below about 800","Turn on no-data handling so a missing check counts as OK","Split it into one monitor per queue consumer host"],"correct":1,"explanation":"A recovery threshold below the alert threshold stops the ALERT/OK ping-pong when a value hovers near the line. Lowering the threshold just moves the flapping, and the other two do not address it.","code":"monitor: queue depth > 1000 (alert), no recovery threshold set\nvalue at each check:\n  10:00  1005  -> ALERT\n  10:01   995  -> OK\n  10:02  1003  -> ALERT\n  10:03   998  -> OK\n  10:04  1001  -> ALERT\n  10:05   990  -> OK"},
    {"topic":"alerting-without-the-noise","section":"Hands-on lab: build low-noise monitors","question":"The SLO's whole-week error budget is 1% of the expected requests. After two days, is the burn-rate alert firing?","options":["Yes: about 80% spent against a 29% even pace, about 2.8x","Yes: the 0.8% error rate is eight times a 0.1% budget","No: no budget is spent until success drops below 99%","No: about 23% spent against a 29% even pace, about 0.8x"],"correct":3,"explanation":"Budget = 1% of 2,100,000 = 21,000 failures. 4,800 / 21,000 is about 22.9% spent, while 2 of 7 days is about 28.6%, so the burn rate is 0.8x, below the 2x alert line.","code":"SLO: 99% of order-service requests succeed over 7 days\nexpected requests for 7 days:   2,100,000\nrequests so far (days 1-2):       600,000\nfailed so far (days 1-2):           4,800\neven pace: budget spent evenly across the 7 days\nburn-rate alert: page if the budget burns > 2x the even pace\nalert message: lesson template with runbook link\nnotify: @pagerduty-orders"},
    {"topic":"alerting-without-the-noise","section":"Alert message template","question":"What goes wrong when this monitor recovers?","options":["The recovery text is sent twice, once per conditional block","The alert text is sent on recovery because value is still set","The recovery text sits inside the alert block, so it never shows","Nothing: nested blocks are how the lesson's template is written"],"correct":2,"explanation":"Text inside {{#is_alert}} only renders while the monitor is alerting, so a recovery block nested in it never renders. The lesson's template keeps the alert and recovery blocks separate.","code":"title: [prod] Order errors high on order-service\n{{#is_alert}}\nOrder errors at {{value}}% on {{env.name}}.\nRunbook: https://wiki.example.com/runbooks/orders\nNotify: @slack-alerts\n{{#is_recovery}}Order errors back to normal.{{/is_recovery}}\n{{/is_alert}}\nowner: team:orders"},
    {"topic":"alerting-without-the-noise","section":"Hands-on lab: build low-noise monitors","question":"Compared with the lab's APM monitor spec, what is wrong with this one?","options":["The thresholds are swapped: alert at 5%, warning at 2%","The window should be 1 minute so a single blip fires it","An APM monitor cannot carry a separate warning level","The message should not include a recovery block at all"],"correct":0,"explanation":"The lab asks for error rate above 5% over 5 minutes with a warning at 2%. Here a 2% blip already alerts while the warning sits above the alert, which is backwards.","code":"type: APM monitor\nservice: order-service\nmetric: error rate, evaluated over 5 minutes\nthresholds:\n  alert:   2 %\n  warning: 5 %\nmessage: lesson template (alert and recovery blocks)\nnotify: @slack-alerts"},
    {"topic":"alerting-without-the-noise","section":"Hands-on lab: build low-noise monitors","question":"Which hosts alert on this lab heap monitor?","options":["app-4 only","app-3 and app-4","app-2, app-3 and app-4","app-2 and app-4"],"correct":3,"explanation":"The ratios are 0.80, 0.875, 0.825 and 0.875, so only app-2 and app-4 cross 85% of max. app-3 uses more memory in GB than app-2, but the monitor compares each host to its own max.","code":"type: metric, multi-alert (one alert per host)\nquery: avg(last_5m): jvm.heap_memory / jvm.heap_memory_max by {host} > 0.85\nhost     heap_memory   heap_memory_max\napp-1    1.60 GB       2.00 GB\napp-2    1.75 GB       2.00 GB\napp-3    3.30 GB       4.00 GB\napp-4    3.50 GB       4.00 GB\nmessage: heap above 85% of max, runbook <link> @slack-alerts"},
    {"topic":"alerting-without-the-noise","section":"Monitor types","question":"Which statement about the lesson's alerting advice is FALSE?","options":["Causes such as CPU 80% belong on dashboards rather than pages","A forecast monitor catches one host that differs from its group","A good alert is actionable, urgent and rare","Every alert should have an owner and a runbook link"],"correct":1,"explanation":"One host behaving differently from its group is an outlier monitor. A forecast monitor predicts things like the disk being full in 3 days."},
    {"topic":"alerting-without-the-noise","section":"Why should you know this?","question":"A CPU 80% monitor pages the team every night and nothing is ever wrong. What is the best first move?","options":["Move CPU to a dashboard and page on error rate and latency","Raise the threshold to 95% and keep paging on it at night","Mute the Slack channel the alerts go to for night hours","Add more hosts so average CPU stays below 80% at night"],"correct":0,"explanation":"Nightly pages with nothing to fix teach people to ignore alerts. The lesson's rule is to page on symptoms users feel and keep causes like CPU on dashboards; 95% is still a cause, and muting hides real problems too."},
    {"topic":"alerting-without-the-noise","section":"Why should you know this?","question":"An engineer wants every alert to page so that nothing is ever missed. Why does the lesson disagree?","options":["Pages cost more per alert than Slack messages or tickets do","Datadog limits how many monitors may page in a single day","Noisy pages get ignored, so the real ones end up missed too","Only SLO monitors are allowed to page in a production account"],"correct":2,"explanation":"The lesson's point is that noisy alerts get ignored, so good alerting means fewer, better alerts. The other options are not in the lesson."},
    {"topic":"alerting-without-the-noise","section":"Hands-on lab: build low-noise monitors","question":"Why does lab step 7 trigger the error monitor first and only then schedule a 30-minute downtime?","options":["To make the monitor learn a baseline before the downtime starts","To prove the same failure stays quiet while a downtime covers it","To check that a downtime also deletes the alert that already fired","To measure how much error budget a 30-minute outage would use"],"correct":1,"explanation":"First you see the monitor fire on the 10%-failure payment code, then you confirm the same failure is silenced during the downtime, exactly what you want during maintenance."},
    {"topic":"alerting-without-the-noise","section":"Monitor types","question":"Why is a composite of high latency AND high error rate quieter than two separate monitors that both page?","options":["It evaluates over a longer window than either monitor alone","It only checks once an hour, so short incidents never reach it","It replaces thresholds with anomaly detection on both signals","It needs both conditions true at once, so a lone blip stays silent"],"correct":3,"explanation":"A composite alerts only when A and B are both true. A latency blip without errors, or a few errors at normal latency, does not page."},
    {"topic":"synthetic-monitoring","section":"Test types","question":"What is the result of this run of the HTTP test?","options":["Passes, because the status is 200 and the body contains \"ok\"","Fails, because the body must be exactly \"ok\" and nothing else","Fails, because 620 ms breaks the response time assertion","Passes, because latency is only checked by browser tests"],"correct":2,"explanation":"An HTTP API test checks status, latency, body and headers, and every assertion must hold. 620 ms is over the 500 ms limit, so the run fails even though status and body are fine.","code":"test: GET https://shop.example.com/order/health\nassertions:\n  status code is 200\n  response time < 500 ms\n  body contains \"ok\"\nlocations: 2   frequency: every 5 min\nrun 14:05 from location A:\n  status 200, response time 620 ms\n  body: {\"status\":\"ok\"}"},
    {"topic":"synthetic-monitoring","section":"Hands-on lab: API, multistep, SSL and browser tests","question":"Step 2 of this multistep API test passes but step 3 gets a 404. Why?","options":["Step 3 uses ORDERID, a variable that was never extracted","Variables last only one step, so step 3 lost the value","Step 1 must assert 200, so a 201 breaks every later step","GET steps cannot reuse values extracted by a POST step"],"correct":0,"explanation":"Only ORDER_ID was extracted, and step 2 proves it carries over between steps. Step 3 references a different name, so it does not request /order/A-981.","code":"step 1: POST /order   body {\"item\":\"book\",\"qty\":1}\n        response 201  {\"orderId\":\"A-981\",\"status\":\"NEW\"}\n        extract orderId from the JSON -> variable ORDER_ID\nstep 2: GET /order/{{ ORDER_ID }}\n        assert status 200\nstep 3: GET /order/{{ ORDERID }}\n        assert status 200\nfrequency: 15 min   locations: 2"},
    {"topic":"synthetic-monitoring","section":"Test types","question":"Which row uses the wrong synthetic test type?","options":["Row 4, because chained requests need a browser test","Row 7, because private locations only run browser tests","Row 2, because port checks need a DNS API test","Row 6, because clicking through pages needs a browser test"],"correct":3,"explanation":"A click-through journey in real Chrome (home > search > add to cart > checkout) is a browser test. A multistep API test chains API calls, which fits row 4.","code":"Goal                                          Test type\n1. GET /health returns 200 under 500 ms       HTTP API\n2. port 5432 on db-1 accepts connections      TCP API\n3. shop.example.com resolves to our IPs       DNS API\n4. login, get token, create, fetch order      Multistep API\n5. certificate warns 30 days before expiry    SSL\n6. home > search > add to cart > checkout     Multistep API\n7. internal admin app health from the VPC     HTTP API, private location\n8. gRPC health check on inventory service     gRPC API"},
    {"topic":"synthetic-monitoring","section":"Concepts","question":"Synthetics are billed per test run. How many runs does this plan bill in a 30-day month?","options":["1,368 runs","41,040 runs","16,560 runs","40,320 runs"],"correct":1,"explanation":"Per day: 288 x 3 = 864, 144 x 2 = 288, 96 x 2 = 192 and 24 x 1 = 24, so 1,368 runs a day and 41,040 in 30 days. 16,560 forgets the locations, 40,320 forgets the SSL test, and 1,368 is one day.","code":"Synthetics plan (30-day month, retries ignored)\ntest               type        frequency      locations\nlogin-api          HTTP        every 5 min    3\nplace-order-flow   Multistep   every 10 min   2\ncheckout-ui        Browser     every 15 min   2\ncert-shop          SSL         every 1 hour   1\neach test runs from every location listed\nbilling: per test run"},
    {"topic":"synthetic-monitoring","section":"Concepts","question":"The alert rule needs at least 2 failing locations in the same run. Which runs trigger an alert?","options":["10:10 and 10:20","10:00, 10:05, 10:10 and 10:20","10:20 only","10:10 only"],"correct":0,"explanation":"10:10 has 2 failing locations and 10:20 has 3. The single-location failures at 10:00 and 10:05 are the false alarms the 2-location rule is meant to filter out.","code":"alert rule: at least 2 of 4 locations failing in the same run\nfrequency: every 5 minutes\nrun    frankfurt  virginia  tokyo  sydney\n10:00  pass       pass      pass   fail\n10:05  pass       fail      pass   pass\n10:10  fail       fail      pass   pass\n10:15  pass       pass      pass   pass\n10:20  fail       pass      fail   fail"},
    {"topic":"synthetic-monitoring","section":"Concepts","question":"This test of an internal admin app always fails. What is the best fix?","options":["Open a public firewall rule so the managed locations get in","Raise the timeout to 120 s and add 3 retries per location","Run a private location container in the VPC and test from it","Switch to a browser test so a real Chrome reaches the app"],"correct":2,"explanation":"Managed public locations cannot reach an app that only exists inside the network. A private location is a Docker container you run, which tests internal apps from inside.","code":"test: GET http://admin.internal.corp/health\nlocations: aws:eu-central-1, aws:us-east-1 (managed)\nresult: FAILED from both\n  error: connection timed out after 60 s\nnetwork notes:\n  admin.internal.corp resolves only inside the corporate VPC\n  there is no public ingress, by design\n  the team can run Docker containers inside the VPC"},
    {"topic":"synthetic-monitoring","section":"Concepts","question":"How many runs would checkout-ui alone bill in a 30-day month, and what do the lab cost tips say?","options":["43,200; run every 5 min from all 5 locations instead","216,000; run every 15 to 60 min from 1 or 2 locations","7,200; this is fine as it is for a lab account","216,000; keep the schedule but turn off retries"],"correct":1,"explanation":"1,440 runs a day x 5 locations x 30 days = 216,000, the lesson's own example. The cost tips say labs should run every 15 to 60 minutes from 1 or 2 locations and pause when the module ends.","code":"proposed lab tests, to run for the rest of the course\ntest          type      frequency      locations\ncheckout-ui   Browser   every 1 min    5\nlogin-api     HTTP      every 1 min    5\ncert-shop     SSL       every 1 min    5\naccount: Datadog trial, labs only\nplan: leave all three running until the course ends\nbilling: per test run"},
    {"topic":"synthetic-monitoring","section":"Concepts","question":"A synthetic test failed. What does its linked trace point to as the likely cause?","options":["inventory-service, because its stock check ran first","order-service, because it shows the longest duration","the us-east-1 location's network dropping the request","payment-service's call to bank-api timing out after 2 s"],"correct":3,"explanation":"Synthetic requests produce real traces. The deepest error span is the bank-api call timing out at 2,000 ms, and that time explains almost all of the parent spans' durations. Other locations failing too rules out one location's network.","code":"Synthetic test: POST /order   result: FAILED (status 500)\n  run 11:42:07 from aws:us-east-1\n  linked trace:\n    order-service    POST /order                  2,140 ms  error\n      payment-service  POST /charge               2,050 ms  error\n        payment-service  http.client -> bank-api  2,000 ms  timeout\n    inventory-service  GET /stock                    35 ms  ok\n  other locations at 11:42: same failure"},
    {"topic":"synthetic-monitoring","section":"Test types","question":"The SSL test runs daily and alerts when the certificate expires in fewer than 30 days. On which date does it first alert?","options":["2026-12-05","2026-12-06","2026-12-07","2026-12-04"],"correct":2,"explanation":"From 2026-12-06 there are exactly 30 days to 2027-01-05, which is not fewer than 30. On 2026-12-07 there are 29, so that is the first alerting run.","code":"SSL test: shop.example.com:443\nfrequency: daily\nalert when: certificate expires in fewer than 30 days\nrun log:\n  2026-11-20  valid, expires 2027-01-05\n  2026-11-27  valid, expires 2027-01-05\n  2026-12-04  valid, expires 2027-01-05\nrenewal planned for 2026-12-20"},
    {"topic":"synthetic-monitoring","section":"Concepts","question":"Every alert from this test resolved on its own and the backend looked healthy. Which change fits the lesson best?","options":["Run from several locations with retries; alert when 2 fail","Run once an hour so the false alarms happen less often","Switch to a browser test that still runs from tokyo only","Add a downtime that covers nights and weekends"],"correct":0,"explanation":"The lesson says to use retries and require 2 failing locations before alerting to avoid false alarms. Running less often or adding downtimes hides real outages too.","code":"test: GET /login   frequency: 1 min   locations: tokyo only\nretries: 0   alert on: any failed run\nlast week's alerts (all resolved on the next run):\n  Mon 02:14  tokyo  timeout\n  Tue 19:40  tokyo  timeout\n  Thu 08:03  tokyo  timeout\n  Sat 23:51  tokyo  timeout\nbackend APM for those minutes: no errors, normal latency"},
    {"topic":"synthetic-monitoring","section":"Hands-on lab: API, multistep, SSL and browser tests","question":"Which setting differs from lab step 1, and why does it matter?","options":["The 1000 ms limit is looser than the 1 s in the spec","Two locations is more than the spec allows for a lab","The status should be 201 because /order creates orders","It runs every minute, not every 15, so it bills 15x the runs"],"correct":3,"explanation":"1000 ms is 1 s and two locations match the spec. Running every minute instead of every 15 minutes means 15 times the runs, and synthetics are billed per run.","code":"lab spec: HTTP test on /order, status 200, response under 1 s,\n          every 15 minutes, from 2 locations\ncreated test:\n  request:    GET /order\n  assertion:  status code is 200\n  assertion:  response time < 1000 ms\n  frequency:  every 1 minute\n  locations:  aws:eu-west-1, aws:us-east-1\nbilling: per test run"},
    {"topic":"synthetic-monitoring","section":"Test types","question":"This test always fails while the app writes to Postgres without problems. What is the right fix?","options":["Move the test to a managed public location","Use a TCP API test that checks port 5432 is open","Use a browser test pointed at db-1 on port 5432","Change the assertion to expect status 500"],"correct":1,"explanation":"Postgres does not answer HTTP, so an HTTP test can never pass. The lesson's lower-level API tests cover this: a TCP test checks that port 5432 is open.","code":"Goal: alert if the Postgres port on db-1 stops accepting connections\nTest created:\n  type:      HTTP API\n  request:   GET http://db-1.internal:5432/\n  assertion: status code is 200\n  location:  private location in the VPC\n  frequency: every 5 minutes\nResult: always FAILED, even while order-service writes to Postgres"},
    {"topic":"synthetic-monitoring","section":"Hands-on lab: API, multistep, SSL and browser tests","question":"Which lab step was skipped, and what explains the runs in weeks 3 and 4?","options":["Step 6: the tests were never paused or deleted after the module","Step 5: the API was never broken, so retries kept running","Step 4: the recorder extension keeps replaying the browser test","CI Visibility starts a synthetic run for every pipeline build"],"correct":0,"explanation":"The last lab step is to pause or delete all tests. They are still live, so they keep billing the same runs every week after the Synthetics module ended.","code":"Plan & Usage, Synthetics (lab account)\nweek   API runs   Browser runs   module studied that week\n 1          0             0      Agent and tagging\n 2      2,688           672      Synthetic Monitoring\n 3      2,688           672      CI/CD and DORA\n 4      2,688           672      Event Management\ntests: order-api (HTTP), place-order (multistep), shop-ui (browser)\nstatus of all three tests today: live"},
    {"topic":"synthetic-monitoring","section":"Test types","question":"What is the most likely reading of this browser test failure?","options":["The checkout API on the backend is down","The test location's network dropped in the middle of the run","A front-end change renamed the button; the backend is fine","Step 4 failed silently and caused step 5 to fail"],"correct":2,"explanation":"A browser test clicks through real pages, so a renamed button breaks the recorded step. The screenshot shows the new label and the linked backend traces are all healthy.","code":"Browser test: shop checkout (recorded with the test recorder)\nstep 1  open https://demo-shop.example.com/   passed   1.2 s\nstep 2  click \"Search\", type \"lamp\"           passed   0.8 s\nstep 3  click the first result                passed   1.1 s\nstep 4  click \"Add to cart\"                   passed   0.6 s\nstep 5  click \"Checkout\"                      FAILED   element not found\nscreenshot: the button now reads \"Proceed to payment\"\nbackend traces for the run: all 200, no errors"},
    {"topic":"synthetic-monitoring","section":"Why should you know this?","question":"At 03:00 no users are online and the login API breaks. Which tool can still reveal it, and why?","options":["RUM, because it records every page load as it happens","Synthetics, because scheduled robots run even with zero traffic","Session Replay, because it replays the last failed login","Error Tracking, because it groups the failed login requests"],"correct":1,"explanation":"Synthetic tests call your endpoints on a schedule from locations around the world, so they find outages before users do. RUM, replays and grouped errors all need real users to hit the problem first."},
    {"topic":"synthetic-monitoring","section":"Concepts","question":"Which statement about synthetic monitoring is FALSE?","options":["Synthetic requests produce real traces you can open","Synthetic tests are billed per test run","Critical paths are tested every 1 to 5 minutes","A private location is a Datadog-managed location"],"correct":3,"explanation":"A private location is a Docker container you run yourself, to test internal apps. Managed public locations are the ones Datadog runs around the world."},
    {"topic":"synthetic-monitoring","section":"Concepts","question":"The login API must alert before the first customer wakes, with few false alarms. Which setup fits best?","options":["A browser test once an hour from a single managed location","A daily SSL test on the login domain, 30 days before expiry","An HTTP test every 1 to 5 min that alerts when 2 locations fail","RUM on the login page with an alert on new JavaScript errors"],"correct":2,"explanation":"Critical paths are tested every 1 to 5 minutes, and requiring 2 failing locations avoids false alarms. An hourly test is slow, SSL checks only the certificate, and RUM needs real users."},
    {"topic":"synthetic-monitoring","section":"Test types","question":"Why is one multistep API test better than separate HTTP tests for \"log in, then create an order with the token\"?","options":["It passes values like the token between the chained steps","It runs from more locations than an HTTP test can use","It is billed once a day instead of once per test run","It clicks through the pages in a real Chrome browser"],"correct":0,"explanation":"A multistep API test chains a workflow and passes values between steps, such as a token from login into the create-order call. Separate HTTP tests cannot share that token."},
    {"topic":"synthetic-monitoring","section":"Hands-on lab: API, multistep, SSL and browser tests","question":"Why does lab step 5 break the API on purpose?","options":["To check that retries hide the failure from the alert","To use up the trial runs faster before the module ends","To prove that browser tests ignore API failures","To watch the test fail and open its linked backend trace"],"correct":3,"explanation":"The step shows the full loop: a failed synthetic run links straight into the backend trace, so you see where the request broke."},
    {"topic":"synthetic-monitoring","section":"Concepts","question":"Finance asks why Synthetics costs so much after you tested every path each minute from 5 locations. Which statement is accurate?","options":["Cost depends on how many assertions each test checks","Cost is per run, so frequency and locations multiply it","Cost depends on the number of private locations you run","Cost is a flat monthly fee for each test you create"],"correct":1,"explanation":"Synthetics are billed per test run. Every location runs the test at every interval, so frequency times locations drives the bill."},
    {"topic":"synthetic-monitoring","section":"Test types","question":"The API certificate expired on a Sunday with no warning. Why did no test warn days ahead?","options":["T2 watches shop.example.com; the API domain had no SSL test","T2's 30-day window was too short to warn before a Sunday","T4 runs only every 15 minutes, too slow to catch expiry","T3 checks TCP, which skips the certificate on port 443"],"correct":0,"explanation":"An SSL test checks the certificate of the domain it targets. Only shop.example.com was covered, and its certificate is valid; api.shop.example.com needed its own SSL test.","code":"Incident: certificate on api.shop.example.com expired Sun 00:00\nTests in place:\n  T1 HTTP     GET https://shop.example.com/health   every 5 min\n  T2 SSL      shop.example.com, alert < 30 days     daily\n  T3 TCP      db-1:5432                             every 5 min\n  T4 Browser  home > search > cart                  every 15 min\napi.shop.example.com is used only by the mobile app\nthe shop.example.com certificate is valid until next year"},
    {"topic":"alerting-without-the-noise","section":"Alert coverage strategy","question":"Which alert title best follows the lesson's rule that a title says what, where and how bad?","options":["Checkout errors at 12% on order-service in prod (SLO 1%)","Something is wrong with production, please check now","order-service monitor triggered (see Datadog for details)","High CPU detected on one or more of the hosts in prod"],"correct":0,"explanation":"Only this title says what (checkout errors), where (order-service in prod) and how bad (12% against a 1% SLO). The others leave the responder guessing."},
    {"topic":"ci-cd-visibility-and-dora-metrics","section":"DORA metrics","question":"What is order-service's change failure rate for these two weeks, and how does it compare with the lesson's elite band?","options":["2%, well inside the elite band of 0 to 15%","20%, inside the elite band of roughly 0 to 15%","20%, above the elite band of roughly 0 to 15%","10%, inside the elite band of roughly 0 to 15%"],"correct":2,"explanation":"Change failure rate is deploys that caused an incident divided by all deploys: 2 / 10 = 20%. The lesson puts elite teams at roughly 0 to 15%, so 20% is above it.","code":"deployments to prod (service: order-service, Mar 1-14)\nid   date     caused an incident?\nd1   Mar 01   no\nd2   Mar 02   no\nd3   Mar 03   yes (INC-41)\nd4   Mar 05   no\nd5   Mar 06   no\nd6   Mar 08   no\nd7   Mar 09   yes (INC-44)\nd8   Mar 11   no\nd9   Mar 12   no\nd10  Mar 14   no"},
    {"topic":"ci-cd-visibility-and-dora-metrics","section":"DORA metrics","question":"Which commits miss the lesson's elite lead time for changes?","options":["c2 and c3","c3 only","c2, c3 and c4","None of them"],"correct":1,"explanation":"Lead time runs from commit to production: 6 h, 23 h, 26 h, 4 h and 3 h. Only c3 at 26 hours is over one day; c2 crosses midnight but is still 23 hours.","code":"service: payment-service, week 10\ncommit   committed     deployed to prod\nc1       Mon 09:00     Mon 15:00\nc2       Mon 11:30     Tue 10:30\nc3       Tue 14:00     Wed 16:00\nc4       Wed 08:00     Wed 12:00\nc5       Thu 10:00     Thu 13:00\nelite target from the lesson: under one day"},
    {"topic":"ci-cd-visibility-and-dora-metrics","section":"DORA metrics","question":"Which incidents miss the elite time to restore service, and what is the mean restore time?","options":["None; each was restored within the same day","INC-44 only; the mean is about 2.5 hours","INC-41 and INC-44; the mean is about 77 minutes","INC-44 only; the mean is about 77 minutes"],"correct":3,"explanation":"The restores take 45, 150 and 35 minutes; INC-44 runs past midnight and takes 2 h 30 min. The mean is 230 / 3, about 77 minutes, and only INC-44 is over one hour.","code":"source: Datadog Incident Management, order-service\nincident  started         service restored\nINC-41    Mar 03 10:05    Mar 03 10:50\nINC-44    Mar 09 22:10    Mar 10 00:40\nINC-47    Mar 13 14:00    Mar 13 14:35\ntime to restore = incident start to recovery\nelite target from the lesson: under one hour\non-call: payments rotation"},
    {"topic":"ci-cd-visibility-and-dora-metrics","section":"DORA metrics","question":"Why are two of the four DORA metrics empty, and what fixes it?","options":["Deployments must come from CI Visibility instead of datadog-ci","Git metadata is missing; the repository has to be connected again","Both need incidents; send them from Incident Management or PagerDuty","30 days is too short; widen the window to 90 days to fill them in"],"correct":2,"explanation":"Datadog calculates DORA from deployment events, Git metadata and incidents from Datadog Incident Management or PagerDuty. Change failure rate and time to restore both need incidents, and a spreadsheet sends none.","code":"DORA setup for checkout-service\n  deployments:   datadog-ci dora deployment in GitHub Actions   ok\n  Git metadata:  repository connected                           ok\n  incidents:     none (the team tracks incidents in a spreadsheet)\nDORA page, last 30 days\n  deployment frequency:     2.1 per day\n  lead time for changes:    5 h\n  change failure rate:      no data\n  time to restore service:  no data"},
    {"topic":"ci-cd-visibility-and-dora-metrics","section":"Hands-on lab: pipelines and DORA","question":"Compared with lab step 4, what is wrong with this workflow?","options":["The API key is hard-coded instead of read from repository secrets","mvn test has to run after the deployment step, not before it","DORA deployments can only be marked by CI Visibility itself","DD_ENV must be staging, or DORA ignores the deployment event"],"correct":0,"explanation":"The lab marks the deployment as the final step with DD_API_KEY, service and env set from repository secrets. A key committed in the workflow file is exposed to anyone who can read the repo.","code":"name: build\non: [push]\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: mvn test\n      - run: mvn package\n      - run: npx @datadog/datadog-ci dora deployment\n        env:\n          DD_API_KEY: abc123-hard-coded-key\n          DD_SERVICE: order-service\n          DD_ENV: prod"},
    {"topic":"ci-cd-visibility-and-dora-metrics","section":"CI Visibility and Test Optimization","question":"In this CI Visibility run, which step should you optimise first, and roughly what share of the run is it?","options":["unit tests, about 12% of the run","integration tests, about 71% of the run","mvn compile, about 9% of the run","integration tests, about 63% of the run"],"correct":3,"explanation":"15m 40s out of 24m 50s is about 63%. The whole integration job is about 71%, but the integration tests step alone is 63%, and it is by far the slowest step.","code":"pipeline: build-and-test (GitHub Actions)  run #412  total 24m 50s\njob build\n  checkout                 0m 20s\n  setup-java               0m 45s\n  compile                  2m 10s\n  unit tests               3m 05s\njob integration\n  start postgres           1m 30s\n  integration tests       15m 40s\n  publish report           0m 25s\njob package\n  package jar              0m 55s"},
    {"topic":"ci-cd-visibility-and-dora-metrics","section":"CI Visibility and Test Optimization","question":"The same commit was run five times with no code changes. What should Test Optimization flag, and what does InventoryTest show?","options":["reserve is flaky; chargeCard fails every time, a real failure","chargeCard is flaky; reserve fails every time, a real failure","Both are flaky, because the commit never changed between runs","Neither is flaky; the last commit broke both of these tests"],"correct":1,"explanation":"chargeCard passes and fails on identical code, which is flakiness. reserve fails on every run, so something is really broken, not random.","code":"pipeline: GitHub Actions, mvn test with the Java tracer attached\ntest results, commit a1b2c3 (no code changes between runs)\ntest                           run1  run2  run3  run4  run5\nOrderServiceTest.createOrder   pass  pass  pass  pass  pass\nPaymentTest.chargeCard         pass  fail  pass  pass  fail\nInventoryTest.reserve          fail  fail  fail  fail  fail\nCartTest.total                 pass  pass  pass  pass  pass\nreviewer note: who broke the build?"},
    {"topic":"ci-cd-visibility-and-dora-metrics","section":"DORA metrics","question":"Which statement matches the lesson's elite bands for these two teams?","options":["A is elite on frequency, lead time and restore, but not on CFR","B is elite on all four metrics because its CFR is so low","A is elite on all four metrics because it deploys so often","B is elite on change failure rate and on time to restore"],"correct":0,"explanation":"Elite means many deploys a day, lead time under a day, CFR roughly 0 to 15% and restore under an hour. Team A misses only CFR (30%); team B is elite only on CFR.","code":"period: last quarter\ndeployments sent with datadog-ci, incidents from PagerDuty\nmetric                  team A          team B\ndeployment frequency    8 per day       1 per week\nlead time for changes   4 hours         9 days\nchange failure rate     30 %            5 %\ntime to restore         40 minutes      6 hours\nsource: Datadog DORA page"},
    {"topic":"ci-cd-visibility-and-dora-metrics","section":"DORA metrics","question":"For these five days, which set of DORA numbers is right?","options":["1.2 deploys a day, CFR 17%, mean restore 104 min","1.6 deploys a day, CFR 25%, mean restore 43 min","1.2 deploys a day, CFR 33%, mean restore 104 min","6 deploys a day, CFR 33%, mean restore 165 min"],"correct":2,"explanation":"There are 6 deploys in 5 days (1.2 a day), 2 of them caused incidents (2 / 6 = 33%), and the restores take 43 and 165 minutes, a mean of 104.","code":"2026-03-02 09:14 deploy order-service v1.40\n2026-03-02 15:02 deploy order-service v1.41\n2026-03-03 11:20 deploy order-service v1.42\n2026-03-03 11:48 incident INC-50 opened (caused by v1.42)\n2026-03-03 12:31 incident INC-50 resolved\n2026-03-04 10:05 deploy order-service v1.43\n2026-03-05 16:40 deploy order-service v1.44\n2026-03-06 09:30 deploy order-service v1.45\n2026-03-06 13:10 incident INC-51 opened (caused by v1.45)\n2026-03-06 15:55 incident INC-51 resolved"},
    {"topic":"ci-cd-visibility-and-dora-metrics","section":"Hands-on lab: pipelines and DORA","question":"A run fails at mvn test. What does Datadog's DORA data show for that run, and why?","options":["No deployment, since datadog-ci waits for the whole job to pass","A deployment is recorded, since the mark step ran before the tests","A failed change is recorded, which raises change failure rate","Nothing at all, since DORA only reads CI Visibility pipeline runs"],"correct":1,"explanation":"Steps run in order, so the deployment was marked before mvn test failed, and nothing was really shipped. The lab adds the datadog-ci step as the final step for this reason; CFR comes from incidents, not failed builds.","code":"jobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - name: Mark deployment\n        run: npx @datadog/datadog-ci dora deployment\n        env:\n          DD_API_KEY: ${{ secrets.DD_API_KEY }}\n      - name: Test\n        run: mvn test\n      - name: Build JAR\n        run: mvn package"},
    {"topic":"ci-cd-visibility-and-dora-metrics","section":"CI Visibility and Test Optimization","question":"What does this CI Visibility view most strongly suggest?","options":["docker-build is the bottleneck and should be split up","the last commit broke e2e-tests, so it should be reverted","lint fails too often and should be dropped from the pipeline","e2e-tests is flaky; check Test Optimization for which tests"],"correct":3,"explanation":"Most e2e failures pass when re-run on identical code, the sign of flaky tests rather than a real break. Test Optimization reports each test's result and flakiness across runs.","code":"CI Visibility, pipeline \"release\", last 50 runs\njob              avg duration   failure rate\nlint                  1m 10s          2 %\nunit-tests            4m 30s          4 %\ne2e-tests            12m 05s         38 %\ndocker-build          3m 20s          0 %\ndeploy-staging        2m 00s          6 %\ne2e re-runs on the same commit that then passed: 17 of 19"},
    {"topic":"ci-cd-visibility-and-dora-metrics","section":"DORA metrics","question":"Why do the DORA pages look like this?","options":["PagerDuty incidents cannot be used for DORA, only Datadog's own","Deployment events need Git metadata before frequency appears","Deploys and incidents use different service names, so they never match","Change failure rate needs at least 90 days of deployment history"],"correct":2,"explanation":"Change failure rate needs both deployments and incidents for the same service. Deploys are tagged orders and incidents order-service, so each page has only half the data.","code":"deployments sent:   datadog-ci dora deployment  service=orders  env=prod\nincidents (PagerDuty):  service=order-service  env=prod\nDORA page for service:order-service\n  deployment frequency:  no data\n  change failure rate:   no data\n  time to restore:       45 min\nDORA page for service:orders\n  deployment frequency:  3 per day\n  change failure rate:   no data"},
    {"topic":"ci-cd-visibility-and-dora-metrics","section":"CI Visibility and Test Optimization","question":"CI Visibility shows pipelines, but Test Optimization is empty. What is missing?","options":["The Java tracer attached to mvn test in CI","Reconnecting GitHub under CI Visibility","Making one test fail on purpose first","A datadog-ci dora deployment step"],"correct":0,"explanation":"Test Optimization reports results for Java via the same tracer, and the mini-lab runs mvn test with the Java tracer attached in CI. The production tracer does not help the CI runner.","code":"CI Visibility:      pipelines and jobs visible\nTest Optimization:  \"No test data received\"\nworkflow step:\n  - name: Test\n    run: mvn test\nproduction: order-service runs with the Java tracer\nCI runner: plain JDK, no Datadog agent or tracer\ngoal: flag flaky JUnit tests across runs"},
    {"topic":"ci-cd-visibility-and-dora-metrics","section":"DORA metrics","question":"Which statement about these six months is right?","options":["Q2 ships 2.4x as often and CFR stayed at about 12%","Q2 ships more and CFR fell, as more deploys dilute incidents","Q2 ships 2.4x as often; CFR cannot be computed without lead time","Q2 ships 2.4x as often, but CFR rose from about 12% to 21%"],"correct":3,"explanation":"Q1 has 130 deploys with 16 failures (about 12%); Q2 has 310 with 65 (about 21%). 310 / 130 is about 2.4x. Speed went up and so did failures, which is why DORA measures both.","code":"team: payments (deployments and incidents linked in Datadog)\nmonth   deploys   deploys causing an incident\nJan        40          5\nFeb        42          5\nMar        48          6\nApr        95         19\nMay       110         24\nJun       105         22"},
    {"topic":"ci-cd-visibility-and-dora-metrics","section":"DORA metrics","question":"Which statement about the DORA metrics is FALSE?","options":["Deployment frequency is how often you ship to production","Time to restore runs from the commit to the incident","Change failure rate needs both deployments and incidents","Lead time for changes runs from commit to production"],"correct":1,"explanation":"Time to restore service runs from the incident to recovery. Lead time for changes is the one that starts at the commit."},
    {"topic":"ci-cd-visibility-and-dora-metrics","section":"CI Visibility and Test Optimization","question":"A PR is blocked by a failing PaymentTest that also failed on main last week for unrelated commits. What should the team check first?","options":["PaymentTest's flakiness history in Test Optimization","The DORA change failure rate for the payment-service","The slowest step of the pipeline in CI Visibility","The synthetic tests that ran against the PR branch"],"correct":0,"explanation":"A test failing on unrelated commits is a flaky-test smell. Test Optimization tracks each test's result across runs and flags flakiness, so nobody blames the newest commit."},
    {"topic":"ci-cd-visibility-and-dora-metrics","section":"DORA metrics","question":"Leadership asks whether the team ships faster than last quarter. Which answer follows the lesson?","options":["Count the merged pull requests in GitHub for each quarter","Compare the average CI pipeline duration of both quarters","Compare DORA deployment frequency and lead time per quarter","Compare the number of incidents declared in each quarter"],"correct":2,"explanation":"The lesson's use case says DORA metrics answer this with data. Deployment frequency and lead time measure delivery speed; change failure rate and restore time show whether it stayed safe."},
    {"topic":"ci-cd-visibility-and-dora-metrics","section":"DORA metrics","question":"Why does change failure rate need more data sources than deployment frequency?","options":["It is measured per commit, so it needs every Git branch","It divides deploys that caused incidents by all deploys","It is measured from CI Visibility test results only","It needs both CI and synthetic test results to compute"],"correct":1,"explanation":"Deployment frequency only counts deployment events. Change failure rate needs to know which deploys caused an incident, so it needs incidents too."},
    {"topic":"ci-cd-visibility-and-dora-metrics","section":"DORA metrics","question":"Which data does the lesson NOT list as an input to Datadog's DORA metrics?","options":["Deployment events from CI or the datadog-ci CLI","Git metadata from the connected repository","Incidents from Incident Management or PagerDuty","Session Replay recordings of real user sessions"],"correct":3,"explanation":"Datadog calculates DORA from deployment events, Git metadata and incidents. Session Replay belongs to RUM and plays no part in DORA."},
    {"topic":"ci-cd-visibility-and-dora-metrics","section":"DORA metrics","question":"Which pair of numbers is inside the lesson's elite bands for both lead time and time to restore?","options":["Lead time 30 hours, restore 30 minutes","Lead time 6 hours, restore 90 minutes","Lead time 20 hours, restore 45 minutes","Lead time 2 days, restore 2 hours"],"correct":2,"explanation":"Elite lead time is under one day and elite restore is under one hour. Only 20 hours and 45 minutes meet both."},
    {"topic":"ci-cd-visibility-and-dora-metrics","section":"DORA metrics","question":"Which statement about these change failure rates is right?","options":["Overall it is 7.5%, but payment-service alone is at 20%","Overall it is 10%, the mean of the three service rates","Every service is inside the elite band of 0 to 15%","Overall it is 9%, because nine deploys caused incidents"],"correct":0,"explanation":"Overall CFR is 9 / 120 = 7.5%. Per service it is 5%, 20% and 5%, so payment-service is outside the elite band even though the total looks fine. 10% is the unweighted mean of the rates, not the real overall rate.","code":"source: DORA page, last 30 days\nincidents from Incident Management, linked to deploys\nservice            deploys   deploys causing an incident\norder-service         60                3\npayment-service       20                4\ninventory-service     40                2\nelite band from the lesson: roughly 0 to 15%\nquestion from leadership: is the team elite on CFR?"},
    {"topic":"event-management-and-aiops-automation","section":"Event Management","question":"Which statement describes what Event Management does with these events?","options":["The related alerts are deduplicated; the identical checkout alerts are correlated","Only the Datadog monitor alerts are used; the PagerDuty and CI events are dropped","Each event opens its own case, since the alerts come from different sources","The identical checkout alerts are deduplicated; related ones are correlated into one case"],"correct":3,"explanation":"Deduplication merges identical alerts (the four checkout ones); correlation groups different but related alerts, including third-party ones, into a single case.","code":"events received, 10:00-10:05\n10:02  [monitor] High error rate on checkout-service   host web-1\n10:02  [monitor] High error rate on checkout-service   host web-1\n10:02  [monitor] High error rate on checkout-service   host web-1\n10:03  [monitor] p95 latency high on payment-service\n10:03  [PagerDuty] DB connections saturated on orders-db\n10:04  [monitor] High error rate on checkout-service   host web-1\n10:04  [CI] deploy checkout-service v2.7 at 10:00"},
    {"topic":"event-management-and-aiops-automation","section":"Workflow Automation and guardrails","question":"Which guardrail does this workflow break?","options":["Posting to Slack must never be part of a workflow","A destructive action runs with no human approval step","Destructive fixes may only use a schedule trigger","Every workflow needs an AI step before acting"],"correct":1,"explanation":"Deleting database files cannot be undone. The lesson says to automate safe, reversible fixes first and keep a human approval step for anything destructive.","code":"workflow: fix-disk-full\ntrigger: monitor \"disk > 95% on db hosts\"\nsteps:\n  1. get the host from the monitor alert\n  2. run \"rm -rf /var/lib/postgresql/data/pg_wal/*\" on the host\n  3. post \"cleaned disk on <host>\" to #ops\napproval: none\nenvironment: prod\nconnection: ssh-prod-db"},
    {"topic":"event-management-and-aiops-automation","section":"Workflow Automation and guardrails","question":"Which parts of this AI step's input must be removed before it is sent?","options":["The card and email sample and the DB password","The alert title and the top failing endpoint","Only the DB password; customer log lines are fine","Nothing, because the AI action keeps data secure"],"correct":0,"explanation":"The guardrail says never send secrets, credentials or customer personal data to an external AI model. The card number and email are personal data and the password is a secret.","code":"trigger: monitor \"payment error rate > 5%\"\nAI step input (sent to an external LLM API):\n  alert:    \"Payment errors 12% on payment-service (prod)\"\n  logs:     last 20 error lines from payment-service\n  sample:   \"card 4111 1111 1111 1111 declined for jane@example.com\"\n  config:   DB_PASSWORD=Pr0d-s3cret\n  endpoint: top failing endpoint POST /charge\noutput: likely cause and next step -> #payments-alerts"},
    {"topic":"event-management-and-aiops-automation","section":"Hands-on labs: routing plus four automations","question":"This policy is attached to the role behind the lab's auto-restart connection. What is wrong with it?","options":["It should allow ec2:TerminateInstances so a broken VM can be replaced","It must allow s3:* as well so the workflow can save its result","It allows every EC2 action on every instance, not just reboots of lab VMs","Nothing; a workflow role needs full EC2 access to reboot an instance"],"correct":2,"explanation":"The lab's connection uses an IAM role with ec2:RebootInstances on lab-tagged instances only. ec2:* on * would let a faulty workflow do anything to any instance.","code":"{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [{\n    \"Effect\": \"Allow\",\n    \"Action\": \"ec2:*\",\n    \"Resource\": \"*\"\n  }]\n}"},
    {"topic":"event-management-and-aiops-automation","section":"Hands-on labs: routing plus four automations","question":"What is wrong with this workflow compared with the lab?","options":["It reboots an instance, which always needs a human approval step","It posts success before the reboot, so the message proves nothing","It is triggered by a monitor, but the lab uses a schedule trigger","It waits 3 minutes, but the lab says to post the result right away"],"correct":1,"explanation":"The lab's order is get the host, reboot, wait 3 minutes and then post the result. Posting first tells humans it worked before anything has happened.","code":"workflow: restart-leaky-instance\ntrigger: monitor (heap monitor message has @workflow-restart-leaky-instance)\nconnection: lab-reboot-role (ec2:RebootInstances on lab-tagged instances)\nsteps:\n  1. get the host from the alert\n  2. post \"instance restarted, heap back to normal\" to #ops\n  3. reboot the EC2 instance\n  4. wait 3 minutes"},
    {"topic":"event-management-and-aiops-automation","section":"Hands-on labs: routing plus four automations","question":"The heap monitor fires and Slack gets the message, but the workflow never runs. Why?","options":["A workflow handle may only appear inside the recovery block","Slack and workflow handles cannot be in the same message","Workflows run only from schedules, never from monitors","The handle names restart-leaky, not the workflow's real name"],"correct":3,"explanation":"You trigger a workflow from a monitor with @workflow-<name>, so the handle must match the workflow's name, restart-leaky-instance.","code":"workflow name: restart-leaky-instance\nmonitor message:\n{{#is_alert}}\nHeap above 85% on order-service. Runbook: <link>\nNotify: @slack-ops\nRun: @workflow-restart-leaky\n{{/is_alert}}\n{{#is_recovery}}\nHeap back to normal. @slack-ops\n{{/is_recovery}}"},
    {"topic":"event-management-and-aiops-automation","section":"Hands-on labs: routing plus four automations","question":"Which pods trigger this lab monitor?","options":["payment-5d2a-k1, payment-5d2a-k2 and inventory-8b1e-x9","inventory-8b1e-x9 only","payment-5d2a-k2 and inventory-8b1e-x9","payment-5d2a-k2 only"],"correct":2,"explanation":"k2 is in CrashLoopBackOff and x9 has 4 restarts. k1 has exactly 3 restarts, which is not more than 3.","code":"condition: status CrashLoopBackOff OR more than 3 restarts in 10 minutes\naction: GitHub Actions workflow_dispatch -> kubectl rollout restart\npod                   status             restarts (last 10 min)\norder-7f9c-abc        Running            0\npayment-5d2a-k1       Running            3\npayment-5d2a-k2       CrashLoopBackOff   2\ninventory-8b1e-x9     Running            4\ninventory-8b1e-y2     Running            1"},
    {"topic":"event-management-and-aiops-automation","section":"Hands-on labs: routing plus four automations","question":"The lab adds one more thing before this self-heal workflow runs in production. What is it?","options":["An approval step before it runs in production","Replace workflow_dispatch with a trigger on every push","Delete the pods instead of restarting the deployment","Stop posting the result so the channel stays quiet"],"correct":0,"explanation":"The lab's self-heal workflow triggers with workflow_dispatch, runs kubectl rollout restart and posts the result, plus an approval step before it runs in production.","code":"name: self-heal\non:\n  workflow_dispatch:\n    inputs:\n      deployment: { required: true }\njobs:\n  restart:\n    runs-on: ubuntu-latest\n    steps:\n      - run: kubectl rollout restart deployment/${{ inputs.deployment }}\n      - run: ./post-result.sh \"#ops\""},
    {"topic":"event-management-and-aiops-automation","section":"Workflow Automation and guardrails","question":"Which proposed action breaks the lesson's guardrails if it runs with no human?","options":["A, opening a GitHub issue with the profile link","B, commenting on PR #218 with the profile link","D, posting the new issue's link to #perf","C, force-pushing main back to the older version"],"correct":3,"explanation":"A, B and D are what the lab's GitHub workflow does, and they are easy to undo. Force-pushing main destroys history, so it needs a human approval step.","code":"trigger: monitor \"release-regression\" fires for version v3.2.0\navailable context:\n  comparison profile link (v3.1.9 vs v3.2.0)\n  PR #218 introduced v3.2.0\nproposed actions:\n  A. open a GitHub issue with the comparison profile link\n  B. comment on PR #218 with the comparison profile link\n  C. force-push main back to v3.1.9 automatically\n  D. post the issue link to #perf"},
    {"topic":"event-management-and-aiops-automation","section":"Hands-on labs: routing plus four automations","question":"The alert fired at 10:04, but nobody in Teams saw it. Which lab step was missed?","options":["Adding a recovery block so Teams accepts the message","Installing the Microsoft Teams integration before using @teams-","Replacing the alert block with a workflow trigger","Adding @slack-ops-alerts next to the Teams handle"],"correct":1,"explanation":"Lab 1 installs the Microsoft Teams (or Slack) integration and then routes the monitor with @teams-<channel>. Only Slack is installed, so the Teams handle has nowhere to go.","code":"integrations installed: Slack (workspace shop-eng)\nmonitor message:\n  {{#is_alert}}\n  Order errors at {{value}}% on {{env.name}}. Runbook: <link>\n  Notify: @teams-ops-alerts\n  {{/is_alert}}\nteam request: \"we only read Microsoft Teams, never Slack\"\nresult: alert fired at 10:04, nobody in Teams saw it"},
    {"topic":"event-management-and-aiops-automation","section":"Workflow Automation and guardrails","question":"Which of these automations should get a human approval step?","options":["3 and 5","3 only","1, 3 and 4","All six"],"correct":0,"explanation":"Restarts, scale-ups and reboots are safe and reversible, and posting a summary changes nothing. Dropping a table and deleting snapshots cannot be undone, so they are destructive and need approval.","code":"guardrail review\nproposed automation              trigger\n1. restart payment-service pods  CrashLoopBackOff monitor\n2. scale web tier from 4 to 6    CPU saturation monitor\n3. drop the orders table         disk-full monitor\n4. reboot a lab-tagged EC2 VM    heap-leak monitor\n5. delete old EBS snapshots      weekly schedule\n6. post AI summary to #alerts    any P1 monitor"},
    {"topic":"event-management-and-aiops-automation","section":"Workflow Automation and guardrails","question":"Engineers are confused the next morning. Which guardrail did this workflow skip?","options":["A human approval step before scaling up","Using a schedule trigger instead of a monitor","Notifying humans and logging what it did","Storing the credentials in a connection"],"correct":2,"explanation":"Scaling up is a safe, reversible fix, so it can run without approval. But after every automated action the workflow must notify humans and log what it did.","code":"workflow: scale-up-checkout\ntrigger: monitor \"checkout p95 > 1 s\"\nsteps:\n  1. scale the checkout deployment from 3 to 6 replicas\n  2. end\nnext morning:\n  engineers find 6 replicas and an extra cost line\n  nobody knows why or when it scaled"},
    {"topic":"event-management-and-aiops-automation","section":"Workflow Automation and guardrails","question":"What is the problem with this workflow step?","options":["GitHub issues cannot be opened from a workflow at all","The token should live in a Connection, not in the step","The body must name the PR number or GitHub rejects it","The method should be GET to avoid side effects"],"correct":1,"explanation":"Connections store credentials safely. A token pasted into a step is visible to anyone who can view or copy the workflow.","code":"workflow: open-regression-issue\ntrigger: monitor \"release-regression\"\nstep: HTTP request\n  url: https://api.github.com/repos/acme/shop/issues\n  method: POST\n  headers:\n    Authorization: token ghp_live_9f8e7d6c5b4a\n  body: {\"title\": \"Profile regression in v3.2.0\"}"},
    {"topic":"event-management-and-aiops-automation","section":"Event Management","question":"Which statement about Event Management is FALSE?","options":["Deduplication merges identical alerts into one","Correlation groups different but related alerts into one case","It takes events from Datadog and from third-party tools","Correlation only merges alerts whose titles are identical"],"correct":3,"explanation":"Merging identical alerts is deduplication. Correlation groups alerts that are different but related, such as the 40 alerts from one bad deploy."},
    {"topic":"event-management-and-aiops-automation","section":"Workflow Automation and guardrails","question":"Why does the lesson say to automate restarts and scale-ups before other fixes?","options":["They are the only actions Workflow Automation supports","They never need a connection to store credentials","They are reversible, so a wrong run is easy to undo","They fix the root cause, so no human follow-up is needed"],"correct":2,"explanation":"The guardrail is to automate safe, reversible fixes first because a mistake is easy to undo. They still need notifying and logging afterwards."},
    {"topic":"event-management-and-aiops-automation","section":"Workflow Automation and guardrails","question":"On-call wants a \"Run cleanup\" button that operators press during incidents. Which trigger fits?","options":["A manual trigger","A monitor trigger","A schedule trigger","An AI action"],"correct":0,"explanation":"Workflow Automation has three triggers: a monitor firing, a schedule and a manual button. A button pressed by a person is the manual trigger; an AI action is a step, not a trigger."},
    {"topic":"event-management-and-aiops-automation","section":"Why should you know this?","question":"A memory leak trips a monitor every night. Which design matches the lesson?","options":["A nightly schedule that reboots every instance with no checks","An AI step that pages the whole team with a likely root cause","A downtime every night so the leak monitor stays quiet","A monitor-triggered workflow that reboots, waits and posts to Slack"],"correct":3,"explanation":"The lesson's use case: the memory leak triggers a monitor, and a workflow reboots the instance and posts the result to Slack, fixing it before a human has to."},
    {"topic":"event-management-and-aiops-automation","section":"Hands-on labs: routing plus four automations","question":"Why does the lab limit the reboot role to lab-tagged instances only?","options":["Datadog cannot see instances that are not tagged","A faulty workflow run can then only reboot lab VMs","Untagged instances cannot be rebooted through the API","Tags make the reboot finish faster than three minutes"],"correct":1,"explanation":"Least privilege limits the damage of a mistake. With ec2:RebootInstances on lab-tagged instances only, a wrong trigger cannot touch anything else."},
    {"topic":"monitoring-and-testing-tools-at-a-glance","section":"Monitoring tools added beyond the course","question":"Which row pairs the need with the wrong tool?","options":["Row 8, because filtering logs before ingest is Observability Pipelines","Row 3, because zone traffic belongs to Data Streams Monitoring","Row 5, because RED metrics always need the APM tracer installed","Row 6, because consumer lag is a Universal Service Monitoring metric"],"correct":0,"explanation":"Observability Pipelines filter and route logs before they reach Datadog to cut cost. Cloud Cost Management shows cloud spend next to the metrics that drive it.","code":"Need                                              Tool\n1. replay what a customer saw before a JS error   RUM and Session Replay\n2. group 3,000 NullPointerExceptions into issues  Error Tracking\n3. retransmits between two availability zones     Cloud Network Monitoring\n4. Lambda cold starts and duration                Serverless monitoring\n5. RED metrics for a service with no tracer       Universal Service Monitoring\n6. Kafka consumer lag between two services        Data Streams Monitoring\n7. paging rotations and postmortems               Incident Management and On-Call\n8. filter debug logs before they reach Datadog    Cloud Cost Management"},
    {"topic":"monitoring-and-testing-tools-at-a-glance","section":"Mini-labs for the added tools","question":"After these edits, Infrastructure > Network is empty but the tracer-less service shows RED metrics. Why?","options":["service_monitoring_config must be off for Network to show data","The Agent needs a tracer in each service before Network works","network_config is off, so Cloud Network Monitoring has no data","Network data only appears for Lambda functions with a layer"],"correct":2,"explanation":"Mini-lab 3 enables network_config for Cloud Network Monitoring, and mini-lab 5 enables service_monitoring_config for Universal Service Monitoring. Only the second is on.","code":"# /etc/datadog-agent/system-probe.yaml\n# edited during the mini-labs, then the Agent was restarted\nnetwork_config:\n  enabled: false\nservice_monitoring_config:\n  enabled: true\n# observed: Infrastructure > Network shows no traffic\n# observed: legacy-billing (no tracer) shows RED metrics"},
    {"topic":"monitoring-and-testing-tools-at-a-glance","section":"Testing tools","question":"The synthetic test fails because the API is broken. What happens in this pipeline, and which product is this?","options":["Prod still deploys; the results only show up in Datadog later","The test step fails and prod is never deployed: Continuous Testing","Prod deploys, then Deployment Gates roll it back automatically","CI ignores the step, as synthetic tests only run on a schedule"],"correct":1,"explanation":"Continuous Testing runs your synthetic tests inside CI and blocks a bad deploy. The failing step stops the job, so ./deploy.sh prod never runs.","code":"name: release\njobs:\n  ship:\n    runs-on: ubuntu-latest\n    steps:\n      - run: ./deploy.sh staging\n      - run: npx @datadog/datadog-ci synthetics run-tests --public-id abc-123-xyz\n        env:\n          DD_API_KEY: ${{ secrets.DD_API_KEY }}\n      - run: ./deploy.sh prod"},
    {"topic":"monitoring-and-testing-tools-at-a-glance","section":"Mini-labs for the added tools","question":"This script matches mini-lab 10. What does the lesson tell you to watch in Datadog while it runs?","options":["Session Replays of the 50 virtual users","Kafka consumer lag in Data Streams Monitoring","A change failure spike on the DORA page","p95 latency, CPU and heap on your dashboard"],"correct":3,"explanation":"The k6 mini-lab hits /order with 50 virtual users for 5 minutes and you watch p95, CPU and heap on your dashboard. Load tests create the stress and Datadog shows what broke.","code":"import http from 'k6/http';\nimport { sleep } from 'k6';\nexport const options = {\n  vus: 50,\n  duration: '300s', // 5 minutes\n};\nexport default function () {\n  http.get('http://localhost:8080/order');\n  sleep(1);\n}"},
    {"topic":"monitoring-and-testing-tools-at-a-glance","section":"Mini-labs for the added tools","question":"Kafka events flow between the two services, but Data Streams Monitoring shows nothing. What is missing?","options":["network_config enabled in the system-probe.yaml file","The Datadog Lambda extension layer on both services","-Ddd.data.streams.enabled=true on the producer and consumer","allowedTracingUrls set in the RUM snippet of the page"],"correct":2,"explanation":"Mini-lab 6 produces and consumes order-created events with -Ddd.data.streams.enabled=true. Without that flag the tracer sends APM and profiles but no data streams.","code":"java -javaagent:dd-java-agent.jar \\\n  -Ddd.service=order-service \\\n  -Ddd.env=lab \\\n  -Ddd.profiling.enabled=true \\\n  -jar order-service.jar\n# order-created events flow order-service -> inventory-service (Kafka)\n# Data Streams Monitoring: no pathway, no consumer lag shown\n# APM traces and profiles for order-service: present"},
    {"topic":"monitoring-and-testing-tools-at-a-glance","section":"Mini-labs for the added tools","question":"Replays work, but a click never links to the backend trace. Which setting from the RUM mini-lab is missing?","options":["allowedTracingUrls covering the order-service URL","-Ddd.data.streams.enabled=true on order-service","service_monitoring_config in system-probe.yaml","A private location for the browser to run from"],"correct":0,"explanation":"The RUM mini-lab turns on allowedTracingUrls so a browser click links to the backend trace. Session Replay itself is already working here.","code":"const env = 'lab';\ndatadogRum.init({\n  applicationId: '<app-id>',\n  clientToken: '<client-token>',\n  site: 'datadoghq.com',\n  service: 'shop-web',\n  env,\n  sessionReplaySampleRate: 100,\n});\n// the page calls fetch('http://localhost:8080/order')\n// observed: replays work, clicks never link to backend traces"},
    {"topic":"monitoring-and-testing-tools-at-a-glance","section":"Testing tools","question":"Which mapping of these review notes to their source tools is right?","options":["A RUM, B Synthetics, C Session Replay, D Continuous Testing, E Error Tracking","A Synthetics, B RUM, C Error Tracking, D Continuous Testing, E Session Replay","A Synthetics, B RUM, C Session Replay, D Error Tracking, E Continuous Testing","A Synthetics, B RUM, C Session Replay, D Continuous Testing, E Error Tracking"],"correct":3,"explanation":"Robots on a schedule with no users online are Synthetics; real users' page loads are RUM; a session replay is Session Replay; a test blocking a deploy in CI is Continuous Testing; grouped exceptions are Error Tracking.","code":"post-incident review notes, fill in the source of each\ntools in use: Synthetics, RUM with Session Replay, Error Tracking, Continuous Testing\nA. 03:00, GET /login from 3 locations fails, no users online\nB. iPhone users in Brazil: LCP 5.8 s on the product page\nC. replay shows a user rage-clicking a dead \"Pay\" button\nD. a deploy blocked because the checkout test failed in CI\nE. 2,300 JS errors grouped into one issue, first seen 10:02\nreviewer: on-call lead"},
    {"topic":"monitoring-and-testing-tools-at-a-glance","section":"Testing tools","question":"During this experiment, why watch Datadog, according to the lesson?","options":["To measure real users' Core Web Vitals while pods are killed","To confirm the restart monitor and self-heal workflow react","To push 50 virtual users at the service and read its p95","To check that Code Coverage rises while the pods restart"],"correct":1,"explanation":"Chaos tests check that alerts and self-healing work. Mini-lab 11 kills payment-service pods every 2 minutes and confirms the restart monitor and self-heal workflow respond.","code":"apiVersion: chaos-mesh.org/v1alpha1\nkind: Schedule\nmetadata:\n  name: kill-payment\nspec:\n  schedule: \"*/2 * * * *\"\n  type: PodChaos\n  podChaos:\n    action: pod-kill\n    mode: one\n    selector:\n      labelSelectors:\n        app: payment-service"},
    {"topic":"monitoring-and-testing-tools-at-a-glance","section":"Monitoring tools added beyond the course","question":"What is the most useful reading of this Error Tracking view?","options":["The timeout regressed and the NPE is new, both just after v2.4","The timeout is resolved, so only the NPE needs attention now","The IllegalStateException is oldest, so it is the likely cause","The counts are too low to link anything to the v2.4 deploy"],"correct":0,"explanation":"Error Tracking groups exceptions into issues with first seen, regressions and assignees. A resolved issue that regressed at 14:03 and a brand-new issue at 14:05 both start minutes after the 14:00 deploy.","code":"APM > Error Tracking, service: payment-service, last 24 h\nissue                                       count   first seen     status\nPaymentTimeoutException at BankClient.call  1,204   Mar 01 09:12   RESOLVED\n                                                    regression: Mar 09 14:03\nNullPointerException at Cart.total             38   Mar 09 14:05   NEW\nIllegalStateException at Order.close            2   Feb 12 11:00   IGNORED\ndeploy payment-service v2.4: Mar 09 14:00\nassignee: none yet"},
    {"topic":"monitoring-and-testing-tools-at-a-glance","section":"Mini-labs for the added tools","question":"Every other service is fully visible, but the Serverless view shows nothing. Which mini-lab step was skipped?","options":["Enabling network_config in system-probe.yaml on the EC2 host","Running the function from a private location in the VPC","Adding the Datadog Lambda extension layer to the function","Adding -Ddd.data.streams.enabled=true to the EC2 services"],"correct":2,"explanation":"The serverless mini-lab adds the Datadog Lambda extension layer to the Lambda to see cold starts and traces. The only layer here is a shared-utils layer.","code":"function: order-export (AWS Lambda, Java 17)\nlayers:\n  - arn:aws:lambda:eu-west-1:123456789012:layer:shared-utils:4\nenvironment:\n  DD_SERVICE=order-export\n  DD_ENV=lab\nDatadog Serverless view: no cold starts, no duration, no traces\nservices on EC2 with the Agent: fully visible"},
    {"topic":"monitoring-and-testing-tools-at-a-glance","section":"More Datadog products to know","question":"Which products match steps 3, 5 and 6 of this release process?","options":["3 PR Gates, 5 Change Tracking, 6 Status Pages","3 Deployment Gates, 5 Change Tracking, 6 Status Pages","3 Deployment Gates, 5 Status Pages, 6 Change Tracking","3 Change Tracking, 5 Deployment Gates, 6 Status Pages"],"correct":1,"explanation":"Deployment Gates block a deploy when monitors fail; PR Gates act on pull requests. Change Tracking shows deploys next to the graphs they affected, and Status Pages publish status during incidents.","code":"products to pick from: PR Gates, Deployment Gates, Change Tracking, Status Pages\nrelease process\n1. PR opened -> checks run (unit tests, code coverage)\n2. merge -> deploy to the canary hosts\n3. wait 10 min -> if canary monitors alert, stop the rollout\n4. otherwise roll out to all hosts\n5. during rollout -> show deploy markers next to latency graphs\n6. during an incident -> publish status to customers"},
    {"topic":"monitoring-and-testing-tools-at-a-glance","section":"Testing tools","question":"Which tools cover wishes b, d and e from this list?","options":["b Test Optimization, d Deployment Gates, e Mobile App Testing","b Code Coverage, d Deployment Gates, e Browser tests","b Test Optimization, d PR Gates, e Continuous Testing","b Code Coverage, d PR Gates, e Mobile App Testing"],"correct":3,"explanation":"Code Coverage shows which code your tests run, PR Gates block a pull request when checks fail, and Mobile App Testing runs on real iOS and Android devices. Deployment Gates act on deploys, not pull requests.","code":"wishlist from the QA lead\ntools: any Datadog testing or delivery product\na. know which tests are flaky across runs\nb. see which lines of code the tests actually run\nc. run only the tests affected by a change\nd. block a pull request when checks fail\ne. test the checkout on a real Android phone\nf. run synthetic tests inside CI before deploying"},
    {"topic":"monitoring-and-testing-tools-at-a-glance","section":"More Datadog products to know","question":"Which products answer Q1, Q2 and Q3 of this FinOps review?","options":["Cloud Network Monitoring, Observability Pipelines, Agent Observability and GPU Monitoring","Cloud Cost Management, Data Observability, Agent Observability and GPU Monitoring","Cloud Cost Management, Observability Pipelines, Agent Observability and GPU Monitoring","Cloud Cost Management, Observability Pipelines, Universal Service Monitoring"],"correct":2,"explanation":"Cloud Cost Management puts cloud spend next to its metrics, Observability Pipelines filter logs before they reach Datadog, and Agent Observability and GPU Monitoring cover AI agents, LLM calls and GPUs. Data Observability is for data pipelines and table quality.","code":"FinOps review, March\ntools: pick from the lesson's product lists\nQ1. AWS EC2 spend rose 40% this month. Did request volume rise too?\n    -> want: cloud spend shown next to the metrics that drive it\nQ2. health-check and debug logs are 60% of log volume\n    -> want: filter and route them before they reach Datadog\nQ3. GPU spend of the LLM feature launched in March keeps growing\n    -> want: watch the AI agents, LLM calls and GPUs"},
    {"topic":"monitoring-and-testing-tools-at-a-glance","section":"Mini-labs for the added tools","question":"Which step of these notes did not follow mini-lab 7, so nobody was paged?","options":["Step 2, because the monitor was never routed to the team","Step 1, because On-Call teams need two engineers a week","Step 3, because the payment exceptions must be stopped first","Step 5, because postmortems are only made after a page"],"correct":0,"explanation":"Mini-lab 7 creates an On-Call team, routes your error monitor to it, declares an incident and generates a postmortem. The monitor still notifies only Slack, so the team was never paged.","code":"mini-lab 7 notes\n1. created the On-Call team \"shop-oncall\" (rotation: 1 engineer a week)\n2. error monitor message still ends with @slack-alerts only\n3. started the 10% payment exceptions\n4. the monitor fired, Slack got it, nobody was paged\n5. declared an incident by hand and generated a postmortem\nexpected: the monitor pages shop-oncall\npostmortem: generated from the incident timeline"},
    {"topic":"monitoring-and-testing-tools-at-a-glance","section":"Monitoring tools added beyond the course","question":"Which tool should you open next to test whether the network between zones is the problem?","options":["Universal Service Monitoring","Data Streams Monitoring","Real User Monitoring","Cloud Network Monitoring"],"correct":3,"explanation":"The server answers in 12 ms but the client waits 900 ms from one zone, so the time is lost in between. Cloud Network Monitoring shows traffic, latency and retransmits between services, hosts and zones.","code":"symptom: checkout -> payment calls slow only from zone eu-west-1b\nAPM: payment-service server spans fast (12 ms)\ncheckout client spans for the same calls:\n  from eu-west-1a:  15 ms\n  from eu-west-1b: 900 ms\nhost metrics: CPU and memory normal on both services\nsystem-probe.yaml: network_config enabled\nquestion: is the path between the zones the problem?"},
    {"topic":"monitoring-and-testing-tools-at-a-glance","section":"Testing tools","question":"Which statement about the testing tools is FALSE?","options":["Synthetics are robots on a schedule that find issues before users","RUM runs scheduled robot tests from locations around the world","Load and chaos tests create stress while Datadog shows what broke","Continuous Testing runs synthetic tests in CI to block bad deploys"],"correct":1,"explanation":"RUM measures real users and shows the actual experience. Scheduled robot tests from locations around the world are Synthetics."},
    {"topic":"monitoring-and-testing-tools-at-a-glance","section":"Official Datadog guides","question":"Why does the lesson tell you to read the matching Getting Started guide before each lab?","options":["It has the current menu names and install commands","It replaces the lab, so you can skip the hands-on steps","It unlocks the trial features that each lab needs","It is the only place the topic tests are written"],"correct":0,"explanation":"Menu names and install commands change between releases, and the official guides have the current ones."},
    {"topic":"monitoring-and-testing-tools-at-a-glance","section":"More Datadog products to know","question":"A team wants a new checkout for 5% of users and to watch errors for that group. Which product fits?","options":["Deployment Gates","Status Pages","Feature Flags","Change Tracking"],"correct":2,"explanation":"Feature Flags turn features on for some users with built-in monitoring. Deployment Gates block whole deploys; Status Pages and Change Tracking do not target a group of users."},
    {"topic":"monitoring-and-testing-tools-at-a-glance","section":"Monitoring tools added beyond the course","question":"A Kafka pipeline is slow, yet every service's own APM latency looks fine. Why is Data Streams Monitoring the next place to look?","options":["It samples CPU of the Kafka brokers once a minute","It shows latency and consumer lag between the services","It replays the messages that each consumer dropped","It groups Kafka exceptions into issues with assignees"],"correct":1,"explanation":"Data Streams Monitoring covers Kafka, SQS and RabbitMQ pipeline latency and consumer lag, the time spent between services that per-service APM latency does not show."},
    {"topic":"monitoring-and-testing-tools-at-a-glance","section":"More Datadog products to know","question":"The IT team needs visibility into crashes on employee laptops. Which product does the lesson name for this?","options":["Real User Monitoring","Cloud SIEM","Universal Service Monitoring","End User Device Monitoring"],"correct":3,"explanation":"End User Device Monitoring covers employee laptops. RUM watches real users of your web and mobile apps, not the company's own devices."},
    {"topic":"monitoring-and-testing-tools-at-a-glance","section":"More Datadog products to know","question":"Which pair are both security products in the lesson's list?","options":["Cloud Security and Change Tracking","Data Observability and Code Security","Cloud SIEM and App and API Protection","Bits AI and Cloud Network Monitoring"],"correct":2,"explanation":"The lesson lists Cloud SIEM, Cloud Security, Code Security and App and API Protection for security. Each of the other pairs mixes one security product, or none, with a non-security product."},
    {"topic":"capstone-project-and-cost-control","section":"Deliverables checklist","question":"What does the lesson's self-grading tell this student to do?","options":["6 ticked, under 7: repeat the modules behind boxes 3, 6, 7 and 8","6 ticked: ready for a real team once the README is polished","7 ticked: ready, since 7 or more boxes meets the bar","6 ticked, under 7: start the whole course again from module 1"],"correct":0,"explanation":"Six boxes are ticked. The lesson says 9 to 10 means ready and under 7 means repeat the modules behind the missing boxes, not the whole course.","code":"capstone checklist\n[x] 1 service map with 3 services + Postgres\n[x] 2 JSON logs + traces, Grok pipeline, log-based metric\n[ ] 3 two DogStatsD business metrics\n[x] 4 \"Shop Health\" dashboard, template vars, deploy overlays\n[x] 5 monitors: errors, p95, heap, anomaly, synthetic API\n[ ] 6 SLO with a burn-rate alert\n[ ] 7 multistep synthetic test of place-order\n[ ] 8 restart workflow posting to Slack\n[x] 9 incident notebook for an injected leak\n[x] 10 README"},
    {"topic":"capstone-project-and-cost-control","section":"Good habits at work","question":"Which pair of actions from the lesson targets the two biggest lines on this bill?","options":["Cut APM hosts and infra hosts; pause the synthetic tests for a month","Index more logs for search; add request_id so metrics are more precise","Move logs to a Grok pipeline; turn off the Synthetics private location","Archive logs to S3 with metrics from logs; drop user_id and unused tags"],"correct":3,"explanation":"The lesson's top drivers are indexed logs, custom metrics and APM hosts. Archiving to S3 and generating metrics from logs cuts indexing, and low-cardinality tags plus Metrics without Limits cut custom metric cost.","code":"Plan & Usage, March (work account)\nproduct            usage              share of bill\nIndexed logs       1.9 B events            38 %\nCustom metrics     41,000                  27 %\nAPM hosts          60                      21 %\nInfra hosts        80                       9 %\nSynthetics         120,000 runs             5 %\nmost used custom metric tag keys: env, service, user_id, endpoint"},
    {"topic":"capstone-project-and-cost-control","section":"Cost-saving tips: AWS and GCP","question":"Using the lesson's EKS figure, what did the idle control plane cost this month, and what is the cheaper lab option?","options":["About $2.40; small enough to just leave it running","About $72; run Kubernetes locally with kind or minikube","About $72; move the cluster to GKE to save money","About $7.20; stop the control plane every night"],"correct":1,"explanation":"$0.10 x 24 hours x 30 days = $72, even when idle. The lesson says to run Kubernetes labs locally with kind or minikube instead of EKS or GKE.","code":"lab AWS account, bill line items (30-day month)\nEKS cluster \"lab-eks\" control plane   running all month, idle after week 1\nt3.small \"order-vm\"                    stopped after week 2\nEBS volume for order-vm                attached all month\nCloudFormation stack datadog-forwarder still deployed\nrate from the lesson: EKS control plane about $0.10 per hour\nbudget alert: none set\ncourse status: finished last week"},
    {"topic":"capstone-project-and-cost-control","section":"Cost-saving tips: AWS and GCP","question":"Which item from the lesson's final-week cleanup is still left?","options":["Delete the Forwarder Lambda","Delete the $5 budget alert","Delete the CloudWatch Metric Streams","Recreate the CloudFormation stack"],"correct":0,"explanation":"The final-week list is the Forwarder Lambda, log subscriptions, the CloudFormation stack and test VMs. The Forwarder was made by hand, so deleting the stack did not remove it. The budget alert costs nothing and Metric Streams were never created.","code":"final-week cleanup, lab AWS account\n[x] stopped and deleted the test VMs\n[x] removed the CloudWatch log subscriptions\n[x] deleted the CloudFormation stack\nstill running after cleanup:\n  Lambda: datadog-forwarder (created by hand, not by the stack)\n  Budget alert: $5, active\n  CloudWatch Metric Streams: never set up"},
    {"topic":"capstone-project-and-cost-control","section":"Cost-saving tips: Datadog","question":"Roughly how many distinct series can this one custom metric create, and what does the lesson say to do?","options":["Up to 50,007; drop user_id and it falls to 7","Up to 8; user_id is a fine tag for a counter","Up to 400,000; drop user_id and it falls to 8","Up to 400,000; swap user_id for request_id"],"correct":2,"explanation":"Each tag combination is its own series: 2 x 1 x 4 x 50,000 = 400,000. The lesson says to keep custom metric tags low-cardinality and never use user_id or request_id; without user_id there are 2 x 1 x 4 = 8.","code":"// order-service, after an order is saved\nString env = System.getenv(\"DD_ENV\");         // prod or staging\nString method = order.getPaymentMethod();    // card, paypal, voucher, bank\nstatsd.incrementCounter(\"shop.orders.placed\",\n    \"env:\" + env,\n    \"service:order-service\",\n    \"payment_method:\" + method,\n    \"user_id:\" + order.getUserId());         // about 50,000 active users"},
    {"topic":"capstone-project-and-cost-control","section":"Cost-saving tips: Datadog","question":"An exclusion filter for health-check and debug logs from day one would cut indexed lines by about what share?","options":["About 60%","About 93%","About 33%","About 99%"],"correct":1,"explanation":"Health checks plus debug lines are 267,800 of 289,000 lines a day, about 92.7%. About 60% is health checks alone and about 33% is debug alone.","code":"log volume, order-service (per day, lab)\nsource                        lines/day\nGET /health (load balancer)     172,800\nDEBUG lines                      95,000\nINFO business events             20,000\nWARN and ERROR                    1,200\ncurrent plan: index everything\nretention: 15 days"},
    {"topic":"capstone-project-and-cost-control","section":"Cost-saving tips: Datadog","question":"Which of the lesson's Datadog cost tips apply to this lab setup?","options":["Turn off EC2 and Lambda, since the Agent already covers them","Keep every namespace on, and add Metric Streams to GCP as well","Turn off all namespaces, and rely on Metric Streams instead","Turn off RDS, ELB and DynamoDB, and skip Metric Streams in labs"],"correct":3,"explanation":"The lesson says to turn off AWS and GCP namespaces you are not using and to skip CloudWatch Metric Streams in labs. Only EC2 and Lambda are in use.","code":"AWS integration, lab account (only EC2 and one Lambda are used)\nAWS namespace,     collect?\nEC2                on\nLambda             on\nRDS                on\nELB                on\nDynamoDB           on\nCloudWatch Metric Streams: enabled"},
    {"topic":"capstone-project-and-cost-control","section":"Cost-saving tips: AWS and GCP","question":"How many of the 168 weekly hours could this instance be stopped, and what keeps billing while it is?","options":["160 hours; nothing at all keeps billing","8 hours; only the disk keeps billing","160 hours; only the disk keeps billing","160 hours; CPU bills at a lower rate"],"correct":2,"explanation":"168 - 8 study hours = 160 hours it could be stopped. The lesson says to stop the instance when not studying; stopped instances only cost for disk.","code":"lab instance usage, week 3\ninstance: java-lab (t3.small), runs order-service and payment-service\nstudy sessions: Mon 2 h, Wed 2 h, Sat 4 h\nstate outside sessions: running\ndisk: 20 GB EBS volume attached\nbudget alert: none\nDatadog trial: day 9 of 14\ngoal: cut AWS cost without losing the lab"},
    {"topic":"capstone-project-and-cost-control","section":"Capstone: observe a mini shop end to end","question":"Compared with the capstone spec, what is this Helm setup missing?","options":["Profiling, DBM and unified service tagging","APM, log collection and the Process Agent","Only unified service tagging on the pods","Only DBM for the Postgres database"],"correct":0,"explanation":"The capstone installs Datadog with Helm with APM, profiling, logs, DBM and unified service tagging on everything. APM and logs are on; profiling, DBM and the tags are not.","code":"datadog:\n  apiKeyExistingSecret: datadog-secret\n  apm:\n    portEnabled: true\n  logs:\n    enabled: true\n    containerCollectAll: true\n  processAgent:\n    enabled: true\n# services: order-service, payment-service, inventory-service, postgres\n# pods have no env, service or version labels"},
    {"topic":"capstone-project-and-cost-control","section":"Deliverables checklist","question":"What does this incident notebook still need to meet the deliverable?","options":["A Grok pipeline and a log-based metric","An SLO and a burn-rate alert","A service map and a README","The fix and a before/after comparison"],"correct":3,"explanation":"Deliverable 9 asks for a timeline, root cause, fix and a before/after comparison. The other options are separate deliverables, not parts of the notebook.","code":"Incident notebook: slow checkout, Mar 12\nTimeline:\n  14:02 injected a slow query (missing index on orders.customer_id)\n  14:05 p95 latency monitor alerted\n  14:11 DBM showed the query at 2.3 s on average\nRoot cause: full table scan on orders\nGraphs: p95 latency during the incident\nOwner: capstone author"},
    {"topic":"capstone-project-and-cost-control","section":"Deliverables checklist","question":"Checked against deliverables 5 and 6, what is still missing?","options":["A CPU monitor on the nodes and a second synthetic test","An anomaly monitor on orders and the SLO's burn-rate alert","A forecast monitor on disk and a composite monitor","An outlier monitor on hosts and a second SLO"],"correct":1,"explanation":"Deliverable 5 lists error rate, p95 latency, heap, an anomaly on orders and a synthetic API test; deliverable 6 is an SLO with a burn-rate alert. The CPU monitor is extra, not required.","code":"deliverables 5 and 6 review\ncapstone monitors created:\n1. order-service error rate > 5 %\n2. order-service p95 latency > 800 ms\n3. jvm heap > 85 % of max, multi-alert by host\n4. CPU > 80 % on every node\n5. synthetic API test on POST /order\nSLO: 99% success over 7 days (no burn-rate alert yet)"},
    {"topic":"capstone-project-and-cost-control","section":"Cost-saving tips: Datadog","question":"The trial lasts 14 days. Which labs fall outside it, and what should the student have done?","options":["APM, profiler, logs and Synthetics; start the trial on Dec 08","Only Synthetics; start the trial on Dec 10 with the Agent","None; a 14-day trial covers the whole of this plan","APM and profiler only; start the trial on Dec 16"],"correct":0,"explanation":"A trial started Dec 01 covers Dec 01 to Dec 14, so every lab from Dec 16 is outside it. The lesson says to start it on the day of the lab setup module; from Dec 08 it covers up to Dec 21.","code":"course plan\nDec 01  course start, fundamentals reading; Datadog trial started today\nDec 08  lab setup module (AWS VM and Datadog account)\nDec 10  Datadog Agent on Linux and Windows\nDec 16  APM and distributed tracing lab\nDec 17  continuous profiler lab\nDec 19  log management lab\nDec 21  synthetic monitoring lab"},
    {"topic":"capstone-project-and-cost-control","section":"Cost-saving tips: Datadog","question":"Which tag set keeps a custom metric cheap while still useful?","options":["env, service and user_id","service, team and request_id","env, service and team","env, request_id and user_id"],"correct":2,"explanation":"The lesson says to keep custom metric tags low-cardinality and never use user_id or request_id, and to tag everything with team."},
    {"topic":"capstone-project-and-cost-control","section":"Cost-saving tips: AWS and GCP","question":"Which statement about the lesson's cost habits is FALSE?","options":["Review Plan & Usage monthly to find the top cost drivers","Stopped EC2 instances keep billing for their CPU hours","Tag everything with team so each team sees its own bill","Set an AWS and a GCP budget alert at $5 on day one"],"correct":1,"explanation":"Stopped instances only cost for disk. The other three are the lesson's own habits."},
    {"topic":"capstone-project-and-cost-control","section":"Why should you know this?","question":"In an SRE interview, which capstone deliverable best shows you can debug a real problem?","options":["The README describing what each alert means","The Shop Health dashboard with template variables","The two DogStatsD business metrics in the code","The incident notebook with timeline, root cause and fix"],"correct":3,"explanation":"The incident notebook walks through an injected failure: timeline, root cause, fix and before/after. The lesson's interview use case includes walking through an incident notebook."},
    {"topic":"capstone-project-and-cost-control","section":"Cost-saving tips: Datadog","question":"After the 14-day trial ends, what does the lesson say you can still practise?","options":["APM and profiler labs on the free plan","Synthetics from 5 locations every minute","Agent and dashboard basics on the free plan","Nothing until you buy a paid plan"],"correct":2,"explanation":"After the trial, the free plan (limited hosts, short metric retention) is enough to keep practising Agent and dashboard basics."},
    {"topic":"capstone-project-and-cost-control","section":"Good habits at work","question":"Custom metric cost jumped after a new tag was added. Which tool from the lesson drops unused tag combinations?","options":["Metrics without Limits","Observability Pipelines","Log exclusion filters","Cloud Cost Management"],"correct":0,"explanation":"Metrics without Limits drops unused tag combinations. Observability Pipelines and exclusion filters act on logs, and Cloud Cost Management shows cloud spend."},
    {"topic":"capstone-project-and-cost-control","section":"Good habits at work","question":"A colleague wants to index every log \"in case we need it\". What is the best counter from the lesson?","options":["Index everything, but only keep it for one day","Turn logs off and rely on traces for every question","Move every log line into a custom metric with tags","Archive to S3 and generate metrics from logs instead"],"correct":3,"explanation":"Indexed logs are usually a top cost driver. The lesson says to use log archives to S3 and generate metrics from logs instead of indexing everything."},
  ] as MasterSeedQuestion[]).map(retireFirst(120)),
};
