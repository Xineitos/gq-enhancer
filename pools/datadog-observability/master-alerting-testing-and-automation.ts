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
      "options": [
        "Too few alerts",
        "Slack is slow",
        "Noisy, non-actionable alerts",
        "Datadog bug"
      ],
      "correct": 2,
      "explanation": "Alert fatigue."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Alert coverage strategy",
      "question": "Which should page on-call at night?",
      "options": [
        "Disk at 70%",
        "Checkout error rate above SLO threshold",
        "Weekly cost report",
        "Agent upgrade available"
      ],
      "correct": 1,
      "explanation": "Urgent symptom."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Alert coverage strategy",
      "question": "Which belongs in a ticket, not a page?",
      "options": [
        "Payments failing now",
        "Certificate expiring in 21 days",
        "Site down",
        "SLO burning fast"
      ],
      "correct": 1,
      "explanation": "Not urgent."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Alert coverage strategy",
      "question": "A monitor flaps every few minutes. Fix?",
      "options": [
        "Page more people",
        "Delete monitoring",
        "Lower threshold",
        "Add recovery thresholds and a longer evaluation window"
      ],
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
      "options": [
        "Silence could mean the service or collector is down",
        "Never matters",
        "Saves cost",
        "Required"
      ],
      "correct": 0,
      "explanation": "No data."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Alert coverage strategy",
      "question": "One alert per host for 50 hosts. Better?",
      "options": [
        "50 pages",
        "Multi-alert grouped sensibly or a service-level alert",
        "No alerts",
        "Random"
      ],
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
      "options": [
        "if/else HTML",
        "{{#is_alert}}…{{/is_alert}} and {{#is_recovery}}…{{/is_recovery}}",
        "Two monitors",
        "Not possible"
      ],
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
      "options": [
        "Responders know the first steps immediately",
        "Decoration",
        "Required",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Action."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Hands-on lab: build low-noise monitors",
      "question": "Lab: warn threshold vs alert threshold purpose?",
      "options": [
        "Warn gives early notice; alert means act now",
        "Same",
        "Warn pages",
        "Alert is silent"
      ],
      "correct": 0,
      "explanation": "Levels."
    },
    {
      "topic": "alerting-without-the-noise",
      "section": "Hands-on lab: build low-noise monitors",
      "question": "Lab: how do you test a monitor fires?",
      "options": [
        "Wait for prod",
        "Delete it",
        "Nothing",
        "Inject errors or load and watch it trigger"
      ],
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
      "options": [
        "More alerts",
        "Monitors stay silent during maintenance",
        "Data deleted",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Silence."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Why should you know this?",
      "question": "Customers report login broken at 6 am; nobody noticed overnight. What would have caught it?",
      "options": [
        "A weekly report",
        "A dashboard nobody watches",
        "A scheduled synthetic API or browser test",
        "Nothing"
      ],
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
      "options": [
        "Public managed location",
        "Not possible",
        "A private location inside your network",
        "Email"
      ],
      "correct": 2,
      "explanation": "Private."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Concepts",
      "question": "One location fails, others pass. Best alert rule?",
      "options": [
        "Alert on any",
        "Alert only when 2+ locations fail",
        "Never alert",
        "Delete location"
      ],
      "correct": 1,
      "explanation": "Noise."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Concepts",
      "question": "Why add retries to synthetic tests?",
      "options": [
        "Hide real outages",
        "Avoid alerts on one-off network blips",
        "Faster tests",
        "Required"
      ],
      "correct": 1,
      "explanation": "Flakiness."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Concepts",
      "question": "Failed synthetic test: how do you see the backend cause?",
      "options": [
        "Read billing",
        "Open the linked APM trace",
        "Not possible",
        "Restart"
      ],
      "correct": 1,
      "explanation": "Trace link."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Concepts",
      "question": "What drives Synthetics cost?",
      "options": [
        "Number of users",
        "Number of hosts",
        "Free",
        "Number of test runs (frequency × locations)"
      ],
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
      "options": [
        "Continuous Testing with datadog-ci",
        "Not possible",
        "Only manually",
        "Only in prod"
      ],
      "correct": 0,
      "explanation": "CI."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Hands-on lab: API, multistep, SSL and browser tests",
      "question": "Lab: multistep variable extraction uses?",
      "options": [
        "Hard-coding",
        "Extract a value like orderId from the response",
        "Random",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Variables."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Hands-on lab: API, multistep, SSL and browser tests",
      "question": "Lab: how is the browser test recorded?",
      "options": [
        "Writing Selenium only",
        "From logs",
        "Datadog test recorder Chrome extension",
        "Not possible"
      ],
      "correct": 2,
      "explanation": "Recorder."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Hands-on lab: API, multistep, SSL and browser tests",
      "question": "Lab: after breaking the API, what do you check?",
      "options": [
        "Billing",
        "Nothing",
        "Agent version",
        "The failed run and its trace"
      ],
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
      "options": [
        "Same",
        "RUM is robots",
        "Synthetics are real users",
        "Synthetics are scripted robots; RUM is real user data"
      ],
      "correct": 3,
      "explanation": "Difference."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Test types",
      "question": "Assert a response JSON field equals 'ok'?",
      "options": [
        "SSL test",
        "DNS test",
        "TCP test",
        "HTTP API test body assertion"
      ],
      "correct": 3,
      "explanation": "Assertion."
    },
    {
      "topic": "synthetic-monitoring",
      "section": "Concepts",
      "question": "Global variables in Synthetics hold what?",
      "options": [
        "Billing",
        "Hosts",
        "Nothing",
        "Shared values like test credentials, stored securely"
      ],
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
      "options": [
        "Test Optimization flaky test detection",
        "Watchdog",
        "Synthetics",
        "Archives"
      ],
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
      "options": [
        "Only Jenkins",
        "None",
        "GitHub Actions, GitLab, Jenkins and more",
        "Only email"
      ],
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
      "options": [
        "Yearly",
        "Quarterly",
        "On demand, multiple times a day",
        "Monthly"
      ],
      "correct": 2,
      "explanation": "Elite."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "DORA metrics",
      "question": "Elite time to restore?",
      "options": [
        "Less than an hour",
        "A week",
        "A month",
        "A year"
      ],
      "correct": 0,
      "explanation": "Elite."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "DORA metrics",
      "question": "Change failure rate needs which data linked?",
      "options": [
        "Logs and hosts",
        "Traces only",
        "Billing",
        "Deployments and incidents"
      ],
      "correct": 3,
      "explanation": "Linking."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "DORA metrics",
      "question": "How do you send a deployment event from CI?",
      "options": [
        "kubectl deploy",
        "git tag only",
        "datadog-ci dora deployment",
        "Email"
      ],
      "correct": 2,
      "explanation": "CLI."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "DORA metrics",
      "question": "Incident sources for DORA?",
      "options": [
        "Billing",
        "Host Map",
        "RUM",
        "Datadog Incident Management or PagerDuty"
      ],
      "correct": 3,
      "explanation": "Incidents."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "DORA metrics",
      "question": "Smaller batches improve which metrics?",
      "options": [
        "Only cost",
        "Host count",
        "Lead time and deployment frequency",
        "None"
      ],
      "correct": 2,
      "explanation": "Batch size."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "DORA metrics",
      "question": "Feature flags and fast rollback improve which metric?",
      "options": [
        "Time to restore service",
        "Lead time only",
        "Host count",
        "None"
      ],
      "correct": 0,
      "explanation": "Recovery."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "Hands-on lab: pipelines and DORA",
      "question": "Lab: where do secrets for datadog-ci live?",
      "options": [
        "Hard-coded",
        "README",
        "Commit message",
        "GitHub repository secrets"
      ],
      "correct": 3,
      "explanation": "Secrets."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "Hands-on lab: pipelines and DORA",
      "question": "Lab: why make a test fail on purpose?",
      "options": [
        "Break the repo",
        "To see failures in CI Visibility",
        "Required",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Observe."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "Hands-on lab: pipelines and DORA",
      "question": "Lab: where do you view the results of marked deployments?",
      "options": [
        "Host Map",
        "Profiles",
        "The DORA metrics page",
        "Billing"
      ],
      "correct": 2,
      "explanation": "DORA view."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "CI Visibility and Test Optimization",
      "question": "Why do flaky tests hurt teams?",
      "options": [
        "They speed builds",
        "No harm",
        "Required",
        "People stop trusting failures and real bugs slip through"
      ],
      "correct": 3,
      "explanation": "Trust."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "DORA metrics",
      "question": "Why measure speed and stability together?",
      "options": [
        "Only speed matters",
        "Only stability matters",
        "Going fast while breaking things isn't success",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Balance."
    },
    {
      "topic": "ci-cd-visibility-and-dora-metrics",
      "section": "DORA metrics",
      "question": "Git metadata helps DORA how?",
      "options": [
        "Billing",
        "Colours",
        "Nothing",
        "Links commits to deployments for lead time"
      ],
      "correct": 3,
      "explanation": "Commits."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Event Management",
      "question": "A bad deploy triggers 40 alerts across services. What reduces this to one case?",
      "options": [
        "More monitors",
        "Deleting alerts",
        "Event Management correlation",
        "Restarting Datadog"
      ],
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
      "options": [
        "No",
        "Only email",
        "Only metrics",
        "Yes, alongside Datadog events"
      ],
      "correct": 3,
      "explanation": "Sources."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Workflow Automation and guardrails",
      "question": "Workflow triggers include?",
      "options": [
        "Monitor, schedule and manual",
        "Only email",
        "Only DNS",
        "Only billing"
      ],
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
      "options": [
        "Plain text",
        "Connections with least privilege",
        "Admin keys",
        "Comments"
      ],
      "correct": 1,
      "explanation": "Security."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Workflow Automation and guardrails",
      "question": "After an automated fix, what must happen?",
      "options": [
        "Stay silent",
        "Delete logs",
        "Mute monitors",
        "Notify humans and log the action"
      ],
      "correct": 3,
      "explanation": "Transparency."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Workflow Automation and guardrails",
      "question": "What should never be sent to an external LLM?",
      "options": [
        "Alert titles",
        "Error counts",
        "Secrets and customer personal data",
        "Service names"
      ],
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
      "options": [
        "AdministratorAccess",
        "iam:*",
        "ec2:RebootInstances limited to lab-tagged instances",
        "s3:*"
      ],
      "correct": 2,
      "explanation": "Least privilege."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Hands-on labs: routing plus four automations",
      "question": "Lab: AI analysis step input?",
      "options": [
        "Database dump",
        "Passwords",
        "API keys",
        "Alert title, recent error logs, top failing endpoint"
      ],
      "correct": 3,
      "explanation": "Safe data."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Hands-on labs: routing plus four automations",
      "question": "Lab: profile regression monitor triggers what?",
      "options": [
        "A merge",
        "Repo deletion",
        "Nothing",
        "A GitHub issue or PR comment with the comparison link"
      ],
      "correct": 3,
      "explanation": "GitHub."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Hands-on labs: routing plus four automations",
      "question": "Lab: Kubernetes self-heal trigger?",
      "options": [
        "CPU at 1%",
        "CrashLoopBackOff or more than 3 restarts in 10 minutes",
        "New commit",
        "Billing"
      ],
      "correct": 1,
      "explanation": "Trigger."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Hands-on labs: routing plus four automations",
      "question": "Lab: self-heal command?",
      "options": [
        "kubectl delete ns",
        "helm uninstall",
        "rm -rf",
        "kubectl rollout restart deployment/<name>"
      ],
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
      "options": [
        "Replace all engineers",
        "More alerts",
        "Less noise and faster safe remediation",
        "Higher cost"
      ],
      "correct": 2,
      "explanation": "Goal."
    },
    {
      "topic": "event-management-and-aiops-automation",
      "section": "Workflow Automation and guardrails",
      "question": "AI-suggested causes in alerts should be?",
      "options": [
        "Executed automatically",
        "Verified by a human before acting",
        "Ignored always",
        "Published"
      ],
      "correct": 1,
      "explanation": "Verify."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Monitoring tools added beyond the course",
      "question": "Real users see a JS error after a release. Which tool shows the session?",
      "options": [
        "Synthetics",
        "DBM",
        "Profiler",
        "RUM with Session Replay"
      ],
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
      "options": [
        "Cloud Network Monitoring",
        "RUM",
        "DBM",
        "CI Visibility"
      ],
      "correct": 0,
      "explanation": "Network."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Monitoring tools added beyond the course",
      "question": "Lambda cold starts and duration?",
      "options": [
        "DBM",
        "Serverless monitoring",
        "Host Map",
        "NPM only"
      ],
      "correct": 1,
      "explanation": "Serverless."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Monitoring tools added beyond the course",
      "question": "RED metrics for a service with no tracer?",
      "options": [
        "DBM",
        "Synthetics",
        "Notebooks",
        "Universal Service Monitoring"
      ],
      "correct": 3,
      "explanation": "eBPF."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Monitoring tools added beyond the course",
      "question": "Kafka consumer lag across a pipeline?",
      "options": [
        "RUM",
        "DBM",
        "Synthetics",
        "Data Streams Monitoring"
      ],
      "correct": 3,
      "explanation": "Streams."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Monitoring tools added beyond the course",
      "question": "Cloud spend next to usage metrics?",
      "options": [
        "RUM",
        "Profiler",
        "Notebooks",
        "Cloud Cost Management"
      ],
      "correct": 3,
      "explanation": "Cost."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Monitoring tools added beyond the course",
      "question": "Declare incidents, page rotations and write postmortems?",
      "options": [
        "Synthetics",
        "Incident Management and On-Call",
        "DBM",
        "Archives"
      ],
      "correct": 1,
      "explanation": "Incidents."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Testing tools",
      "question": "Block a deploy when a synthetic test fails in CI?",
      "options": [
        "Continuous Testing",
        "RUM",
        "Watchdog",
        "Notebooks"
      ],
      "correct": 0,
      "explanation": "CI gate."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Testing tools",
      "question": "Test on real iOS and Android devices?",
      "options": [
        "DBM",
        "Mobile App Testing",
        "NPM",
        "Host Map"
      ],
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
      "options": [
        "Chaos Mesh, AWS FIS, Gremlin",
        "k6",
        "Grafana",
        "None"
      ],
      "correct": 0,
      "explanation": "Chaos."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Testing tools",
      "question": "Why watch Datadog during a chaos test?",
      "options": [
        "To replace monitoring",
        "Billing",
        "See what broke and whether alerts and automation reacted",
        "No reason"
      ],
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
      "options": [
        "Notebooks",
        "Watchdog",
        "Observability Pipelines",
        "RUM"
      ],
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
      "options": [
        "logs_enabled",
        "dbm: true",
        "allowedTracingUrls in the RUM SDK",
        "Not possible"
      ],
      "correct": 2,
      "explanation": "RUM-APM."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Mini-labs for the added tools",
      "question": "Enable Data Streams Monitoring in Java?",
      "options": [
        "-Xlog:gc",
        "-Ddd.data.streams.enabled=true",
        "-Ddd.logs.injection",
        "-Ddd.profiling"
      ],
      "correct": 1,
      "explanation": "DSM."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Mini-labs for the added tools",
      "question": "k6 mini-lab load?",
      "options": [
        "50 virtual users for 5 minutes on /order",
        "1M users",
        "No load",
        "1 user for a year"
      ],
      "correct": 0,
      "explanation": "Load lab."
    },
    {
      "topic": "monitoring-and-testing-tools-at-a-glance",
      "section": "Official Datadog guides",
      "question": "Where are the official Getting Started guides?",
      "options": [
        "docs.datadoghq.com/getting_started",
        "jmeter.apache.org",
        "web.dev",
        "npmjs.com"
      ],
      "correct": 0,
      "explanation": "Docs."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Capstone: observe a mini shop end to end",
      "question": "Capstone services?",
      "options": [
        "order, payment and inventory Java services plus Postgres",
        "One Python script",
        "Static HTML",
        "None"
      ],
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
      "options": [
        "Manual per pod",
        "Not installed",
        "RUM only",
        "Helm with APM, profiling, logs, DBM and UST"
      ],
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
      "options": [
        "None",
        "One SLO with a burn-rate alert",
        "Ten SLOs",
        "No alert"
      ],
      "correct": 1,
      "explanation": "SLO."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Deliverables checklist",
      "question": "Automation deliverable?",
      "options": [
        "Deleting pods",
        "None",
        "Emailing customers",
        "Workflow restarting a crashing deployment and posting to chat"
      ],
      "correct": 3,
      "explanation": "Self-heal."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Deliverables checklist",
      "question": "Incident notebook contents?",
      "options": [
        "Timeline, root cause, fix, before/after",
        "Title only",
        "Passwords",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Postmortem."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Deliverables checklist",
      "question": "Business metrics required?",
      "options": [
        "CPU and RAM",
        "None",
        "Billing",
        "Orders placed and payment failures via DogStatsD"
      ],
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
      "options": [
        "env",
        "service",
        "user_id or request_id",
        "team"
      ],
      "correct": 2,
      "explanation": "Cardinality."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Cost-saving tips: Datadog",
      "question": "Lab synthetic frequency?",
      "options": [
        "Every second",
        "50 locations",
        "Every 15-60 minutes from 1-2 locations",
        "Continuous"
      ],
      "correct": 2,
      "explanation": "Cost."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Cost-saving tips: Datadog",
      "question": "Exclusion filters from day one for?",
      "options": [
        "Health-check and debug logs",
        "Errors",
        "Security",
        "Payments"
      ],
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
      "options": [
        "Control planes cost money even when idle",
        "Datadog unsupported",
        "Slower",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Cost."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Cost-saving tips: AWS and GCP",
      "question": "Final-week cleanup includes?",
      "options": [
        "Forwarder Lambda, log subscriptions, CloudFormation stack, test VMs",
        "GitHub account",
        "Nothing",
        "Only dashboards"
      ],
      "correct": 0,
      "explanation": "Cleanup."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Good habits at work",
      "question": "Usual top Datadog cost drivers?",
      "options": [
        "Dashboards",
        "Users",
        "Notebooks",
        "Indexed logs, custom metrics, APM hosts"
      ],
      "correct": 3,
      "explanation": "Billing."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Good habits at work",
      "question": "Why tag everything with team?",
      "options": [
        "Each team sees its own usage and bill",
        "Colour",
        "Required",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Chargeback."
    },
    {
      "topic": "capstone-project-and-cost-control",
      "section": "Good habits at work",
      "question": "Suggested certification after the course?",
      "options": [
        "CCNA",
        "PMP",
        "ISTQB",
        "Datadog Fundamentals"
      ],
      "correct": 3,
      "explanation": "Cert."
    }
  ]
};
