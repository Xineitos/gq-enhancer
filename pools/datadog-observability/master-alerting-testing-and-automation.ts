import type { MasterPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "datadog-observability",
  "domain": "alerting-testing-and-automation",
  "idPrefix": "dd.m.alert",
  "questions": [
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
    }
  ]
};
