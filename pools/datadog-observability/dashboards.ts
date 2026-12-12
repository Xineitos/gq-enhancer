import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "dashboards",
  "idPrefix": "dd.dash",
  "questions": [
    {
      "section": "Design rules",
      "question": "What question should a good dashboard answer?",
      "options": ["Who wrote the code behind each service?", "How much does Datadog cost each month?", "Is my service healthy, and if not, where?", "What colour scheme is easiest to read?"],
      "correct": 2,
      "explanation": "One question fast."
    },
    {
      "section": "Design rules",
      "question": "How many audiences per dashboard?",
      "options": [
        "As many as possible",
        "One",
        "Three minimum",
        "None"
      ],
      "correct": 1,
      "explanation": "Avoid clutter."
    },
    {
      "section": "Design rules",
      "question": "What goes in the top row of a service dashboard?",
      "options": ["Raw log lines from the last hour", "Billing details for the service", "Team photos and contact details", "Golden signals and SLO status"],
      "correct": 3,
      "explanation": "Summary first."
    },
    {
      "section": "Design rules",
      "question": "How should a dashboard flow?",
      "options": ["In a random order chosen by users", "Top to bottom, summary to detail", "From detail at the top to summary", "Alphabetically by widget title"],
      "correct": 1,
      "explanation": "Layout."
    },
    {
      "section": "Design rules",
      "question": "What should red mean on dashboards?",
      "options": ["Good, as a sign things are hot", "Random, depending on the widget", "Neutral, with no fixed meaning", "Bad, consistently everywhere"],
      "correct": 3,
      "explanation": "Consistency."
    },
    {
      "section": "Design rules",
      "question": "What do template variables let you do?",
      "options": ["Hide individual dashboards from other teams", "Reuse one dashboard for any env, service or region", "Delete metrics that nobody is using anymore", "Send alerts directly from dashboard widgets"],
      "correct": 1,
      "explanation": "One dashboard, many views."
    },
    {
      "section": "Design rules",
      "question": "What is the 'single pane of glass' trick?",
      "options": ["Using one monitor for every service", "Glass-themed colours on every widget", "Pointing every widget at a single host", "Template variables turning one into hundreds"],
      "correct": 3,
      "explanation": "Template variables."
    },
    {
      "section": "Design rules",
      "question": "What context should dashboards include?",
      "options": ["Nothing beyond the graphs and their titles", "Only the team's logos, colours and branding", "Deploy overlays, notes on good values, runbooks", "Passwords for the hosts behind each graph"],
      "correct": 2,
      "explanation": "Helpful context."
    },
    {
      "section": "Design rules",
      "question": "Mixing on-call, team lead and executive views on one dashboard causes?",
      "options": [
        "Clarity",
        "Lower cost",
        "Clutter",
        "Faster loading"
      ],
      "correct": 2,
      "explanation": "One audience."
    },
    {
      "section": "Design rules",
      "question": "Why keep the same time range and units across widgets?",
      "options": ["So graphs can be compared at a glance", "Datadog requires matching units", "It saves money on queries", "There's no real reason"],
      "correct": 0,
      "explanation": "Consistency."
    },
    {
      "section": "Widget types worth knowing",
      "question": "Which widget shows trends over time?",
      "options": [
        "Query value",
        "Top list",
        "Note",
        "Timeseries"
      ],
      "correct": 3,
      "explanation": "Trends."
    },
    {
      "section": "Widget types worth knowing",
      "question": "Which widget shows one big number?",
      "options": [
        "Query value",
        "Timeseries",
        "Heatmap",
        "Service map"
      ],
      "correct": 0,
      "explanation": "Single number."
    },
    {
      "section": "Widget types worth knowing",
      "question": "Which widget shows the worst endpoints or busiest hosts?",
      "options": [
        "Query value",
        "Note",
        "Top list",
        "SLO"
      ],
      "correct": 2,
      "explanation": "Ranking."
    },
    {
      "section": "Widget types worth knowing",
      "question": "Which widget shows latency spread instead of an average?",
      "options": ["Query value with an average", "Note with a percentile table", "Top list of slow requests", "Heatmap or distribution"],
      "correct": 3,
      "explanation": "Spread."
    },
    {
      "section": "Widget types worth knowing",
      "question": "Which widget shows how services connect?",
      "options": ["Query value of total calls", "Table of service metrics", "Note listing the services", "Service map / topology"],
      "correct": 3,
      "explanation": "Dependencies."
    },
    {
      "section": "Widget types worth knowing",
      "question": "Which widget shows status and error budget left?",
      "options": [
        "Top list",
        "Heatmap",
        "SLO widget",
        "Note"
      ],
      "correct": 2,
      "explanation": "Reliability."
    },
    {
      "section": "Widget types worth knowing",
      "question": "Which widget compares many services side by side?",
      "options": [
        "Query value",
        "Table",
        "Note",
        "Heatmap"
      ],
      "correct": 1,
      "explanation": "Tabular."
    },
    {
      "section": "Widget types worth knowing",
      "question": "Which widget shows which alerts are firing?",
      "options": [
        "Query value",
        "Monitor summary",
        "Heatmap",
        "Top list"
      ],
      "correct": 1,
      "explanation": "Alerts."
    },
    {
      "section": "AI-based monitoring",
      "question": "What does Watchdog do?",
      "options": ["Builds dashboards automatically for you", "Bills customers based on usage", "Flags anomalies with no setup needed", "Installs Agents on new hosts"],
      "correct": 2,
      "explanation": "Automatic anomalies."
    },
    {
      "section": "AI-based monitoring",
      "question": "What can Bits AI do where included in your plan?",
      "options": ["Replace every monitor in the account", "Write invoices from usage data", "Install Kubernetes on new clusters", "Answer plain-English questions about your data"],
      "correct": 3,
      "explanation": "Assistant."
    },
    {
      "section": "AI-based monitoring",
      "question": "How should Watchdog and Bits AI be used?",
      "options": ["As the only monitoring the team needs", "Never — they produce too many alerts", "Only for billing and usage reports", "As a second pair of eyes beside dashboards"],
      "correct": 3,
      "explanation": "Assistive."
    },
    {
      "section": "AI-based monitoring",
      "question": "Does Watchdog need setup?",
      "options": [
        "Yes, for every metric",
        "Only with Python",
        "No, it runs automatically",
        "Only on Kubernetes"
      ],
      "correct": 2,
      "explanation": "Zero config."
    },
    {
      "section": "Hands-on lab: build a service health dashboard",
      "question": "Which OOTB dashboard is cloned in the lab?",
      "options": [
        "AWS Billing",
        "Postgres Overview",
        "Synthetics",
        "JVM Metrics"
      ],
      "correct": 3,
      "explanation": "Learn layout."
    },
    {
      "section": "Hands-on lab: build a service health dashboard",
      "question": "What is the lab dashboard named?",
      "options": ["Orders: Service Health", "Main Dashboard", "Untitled Dashboard", "Billing Overview"],
      "correct": 0,
      "explanation": "Lab dashboard."
    },
    {
      "section": "Hands-on lab: build a service health dashboard",
      "question": "What is in row 1?",
      "options": ["Raw log lines from the service's last hour", "Requests/sec, error % and p95 as query values", "Billing totals for the month so far", "The list of team members who are on call"],
      "correct": 1,
      "explanation": "Summary row."
    },
    {
      "section": "Hands-on lab: build a service health dashboard",
      "question": "What is in row 3?",
      "options": ["Host passwords for each of the lab VMs", "Nothing — row 3 is intentionally left empty", "Slowest endpoints, and orders by payment method", "CSS styles that theme the whole dashboard"],
      "correct": 2,
      "explanation": "Detail row."
    },
    {
      "section": "Hands-on lab: build a service health dashboard",
      "question": "Which template variables are added?",
      "options": [
        "user_id",
        "env and service",
        "request_id",
        "password"
      ],
      "correct": 1,
      "explanation": "Low-cardinality variables."
    },
    {
      "section": "Hands-on lab: build a service health dashboard",
      "question": "Which overlay is added?",
      "options": ["Deployment events (tags:version)", "Weather events by region", "Billing events by month", "None — overlays are off"],
      "correct": 0,
      "explanation": "Deploy markers."
    },
    {
      "section": "Hands-on lab: build a service health dashboard",
      "question": "What does the Notes widget say?",
      "options": ["Nothing — the note is left blank", "Healthy = p95 < 300 ms, errors < 1%", "Call me if anything looks wrong", "Unknown — no baseline yet"],
      "correct": 1,
      "explanation": "Define good."
    },
    {
      "section": "Hands-on lab: build a service health dashboard",
      "question": "Why open Watchdog at the end?",
      "options": ["To delete the data from earlier labs", "To check the bill for the lab", "To restart the Agents on the hosts", "To see what it flagged from earlier labs"],
      "correct": 3,
      "explanation": "Anomalies."
    },
    {
      "section": "Why should you know this?",
      "question": "During an incident, what helps spot a deploy-related spike in seconds?",
      "options": ["A pie chart of errors by service", "A deploy marker overlay on the timeseries", "A note widget with a joke in it", "Hidden widgets that load on demand"],
      "correct": 1,
      "explanation": "Context."
    },
    {
      "section": "Why should you know this?",
      "question": "An executive needs SLO status. What do you show?",
      "options": ["Every metric the service emits", "Raw logs from the last hour", "Agent configs for each host", "SLO and error budget, not 30 timeseries"],
      "correct": 3,
      "explanation": "Audience."
    },
    {
      "section": "Widget types worth knowing",
      "question": "Error rate right now is best shown with?",
      "options": [
        "Query value",
        "Heatmap",
        "Service map",
        "Note"
      ],
      "correct": 0,
      "explanation": "Single number."
    },
    {
      "section": "Widget types worth knowing",
      "question": "p50 vs p99 spread over time is best shown with?",
      "options": ["Query value widget", "Heatmap/distribution", "Note widget text", "Top list widget"],
      "correct": 1,
      "explanation": "Distribution."
    },
    {
      "section": "Design rules",
      "question": "What makes a dashboard reusable across 40 services?",
      "options": [
        "Copying it 40 times",
        "Template variables",
        "Hard-coded service names",
        "Screenshots"
      ],
      "correct": 1,
      "explanation": "Variables."
    },
    {
      "section": "Design rules",
      "question": "Where should a runbook link go?",
      "options": ["Nowhere — runbooks are on a wiki", "Only in the alert email", "In a monthly billing report", "On the dashboard or in a note widget"],
      "correct": 3,
      "explanation": "Actionability."
    },
    {
      "section": "Widget types worth knowing",
      "question": "Which widget fits deploy overlays best?",
      "options": [
        "Timeseries",
        "Query value",
        "Note",
        "Monitor summary"
      ],
      "correct": 0,
      "explanation": "Events on timelines."
    },
    {
      "section": "Design rules",
      "question": "A dashboard has 60 widgets for everyone. Problem?",
      "options": ["It's perfect — more is better", "Too cluttered to answer anything fast", "Too few widgets for that many users", "It's cheaper than several dashboards"],
      "correct": 1,
      "explanation": "Focus."
    },
    {
      "section": "Widget types worth knowing",
      "question": "Which widget shows a single SLO's remaining budget?",
      "options": [
        "SLO widget",
        "Heatmap",
        "Top list",
        "Table"
      ],
      "correct": 0,
      "explanation": "Error budget."
    },
    {
      "section": "Design rules",
      "question": "Executive dashboard focus?",
      "options": ["Thread dumps from each production service", "High-level reliability and business health", "Raw logs streamed from production hosts", "Agent configuration files for each host"],
      "correct": 1,
      "explanation": "Audience."
    },
    {
      "section": "Design rules",
      "question": "On-call dashboard focus?",
      "options": ["Quarterly revenue by region", "HR data for the on-call team", "Nothing — on-call uses alerts", "Golden signals and quick drill-downs"],
      "correct": 3,
      "explanation": "Incident response."
    },
    {
      "section": "Widget types worth knowing",
      "question": "Which widget would rank hosts by CPU?",
      "options": [
        "Top list",
        "Note",
        "SLO",
        "Query value"
      ],
      "correct": 0,
      "explanation": "Ranking."
    },
    {
      "section": "Design rules",
      "question": "Why add notes explaining what good looks like?",
      "options": ["So anyone can judge health at a glance", "Datadog requires a note on each dashboard", "For decoration, to make it look finished", "To fill empty space between graphs"],
      "correct": 0,
      "explanation": "Shared understanding."
    },
    {
      "section": "AI-based monitoring",
      "question": "Watchdog flags a latency jump you didn't alert on. Benefit?",
      "options": ["It replaces the team's SLOs", "It lowers monitoring cost", "It disables noisy alerts", "Catches unknown problems early"],
      "correct": 3,
      "explanation": "Extra coverage."
    },
    {
      "section": "Design rules",
      "question": "Template variable for region helps?",
      "options": ["Delete data from other regions", "Filter every widget to one region", "Change billing per region", "Nothing useful at all"],
      "correct": 1,
      "explanation": "Filtering."
    },
    {
      "section": "Widget types worth knowing",
      "question": "A table widget is good for?",
      "options": ["Showing a single headline number in large text", "Writing free text notes and explanations", "Comparing many services side by side", "Displaying images, logos and screenshots"],
      "correct": 2,
      "explanation": "Comparison."
    },
    {
      "section": "Design rules",
      "question": "Dashboards are mainly for?",
      "options": [
        "Watching health",
        "Investigating incidents in narrative form",
        "Billing",
        "Writing code"
      ],
      "correct": 0,
      "explanation": "Notebooks are for investigating."
    },
    {
      "section": "Hands-on lab: build a service health dashboard",
      "question": "Row 2 contains what?",
      "options": ["Timeseries of requests, errors, latency", "Billing totals broken down per service", "Notes only, with no graphs in that row", "Nothing — the row is deliberately left empty"],
      "correct": 0,
      "explanation": "Trends."
    },
    {
      "section": "Widget types worth knowing",
      "question": "Which widget can show monitor state counts?",
      "options": [
        "Heatmap",
        "Top list",
        "Monitor summary",
        "Service map"
      ],
      "correct": 2,
      "explanation": "Alert overview."
    },
    {
      "section": "Design rules",
      "question": "Same metric shown in ms on one widget and seconds on another causes?",
      "options": [
        "Clarity",
        "Confusion",
        "Speed",
        "Savings"
      ],
      "correct": 1,
      "explanation": "Consistent units."
    }
  ]
};
