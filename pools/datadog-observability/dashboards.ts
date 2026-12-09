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
      "options": [
        "Who wrote the code?",
        "How much does Datadog cost?",
        "Is my service healthy, and if not, where is it broken?",
        "What colour is best?"
      ],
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
      "options": [
        "Raw logs",
        "Billing details",
        "Team photos",
        "Golden signals and SLO status"
      ],
      "correct": 3,
      "explanation": "Summary first."
    },
    {
      "section": "Design rules",
      "question": "How should a dashboard flow?",
      "options": [
        "Random",
        "Top to bottom, summary to detail",
        "Detail to summary",
        "Alphabetical"
      ],
      "correct": 1,
      "explanation": "Layout."
    },
    {
      "section": "Design rules",
      "question": "What should red mean on dashboards?",
      "options": [
        "Good",
        "Random",
        "Neutral",
        "Bad, consistently everywhere"
      ],
      "correct": 3,
      "explanation": "Consistency."
    },
    {
      "section": "Design rules",
      "question": "What do template variables let you do?",
      "options": [
        "Hide dashboards",
        "Reuse one dashboard for any env, service or region",
        "Delete metrics",
        "Send alerts"
      ],
      "correct": 1,
      "explanation": "One dashboard, many views."
    },
    {
      "section": "Design rules",
      "question": "What is the 'single pane of glass' trick?",
      "options": [
        "Using one monitor",
        "Glass-themed colours",
        "A single host",
        "Template variables turning one dashboard into hundreds"
      ],
      "correct": 3,
      "explanation": "Template variables."
    },
    {
      "section": "Design rules",
      "question": "What context should dashboards include?",
      "options": [
        "Nothing",
        "Only logos",
        "Deploy overlays, notes on what good looks like, runbook links",
        "Passwords"
      ],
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
      "options": [
        "So graphs can be compared at a glance",
        "Required by Datadog",
        "To save money",
        "No reason"
      ],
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
      "options": [
        "Query value",
        "Note",
        "Top list",
        "Heatmap or distribution"
      ],
      "correct": 3,
      "explanation": "Spread."
    },
    {
      "section": "Widget types worth knowing",
      "question": "Which widget shows how services connect?",
      "options": [
        "Query value",
        "Table",
        "Note",
        "Service map / topology"
      ],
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
      "options": [
        "Builds dashboards for you",
        "Bills customers",
        "Flags anomalies automatically without configuration",
        "Installs Agents"
      ],
      "correct": 2,
      "explanation": "Automatic anomalies."
    },
    {
      "section": "AI-based monitoring",
      "question": "What can Bits AI do where included in your plan?",
      "options": [
        "Replace monitors",
        "Write invoices",
        "Install Kubernetes",
        "Answer questions about your data in plain English"
      ],
      "correct": 3,
      "explanation": "Assistant."
    },
    {
      "section": "AI-based monitoring",
      "question": "How should Watchdog and Bits AI be used?",
      "options": [
        "As the only monitoring",
        "Never",
        "Only for billing",
        "As a second pair of eyes, not a replacement for dashboards"
      ],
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
      "options": [
        "Orders: Service Health",
        "Main",
        "Untitled",
        "Billing"
      ],
      "correct": 0,
      "explanation": "Lab dashboard."
    },
    {
      "section": "Hands-on lab: build a service health dashboard",
      "question": "What is in row 1?",
      "options": [
        "Raw logs",
        "Requests/sec, error % and p95 latency as query values",
        "Billing",
        "Team list"
      ],
      "correct": 1,
      "explanation": "Summary row."
    },
    {
      "section": "Hands-on lab: build a service health dashboard",
      "question": "What is in row 3?",
      "options": [
        "Host passwords",
        "Nothing",
        "Top list of slowest endpoints and shop.orders.placed by payment_method",
        "CSS"
      ],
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
      "options": [
        "Deployment events (tags:version)",
        "Weather",
        "Billing",
        "None"
      ],
      "correct": 0,
      "explanation": "Deploy markers."
    },
    {
      "section": "Hands-on lab: build a service health dashboard",
      "question": "What does the Notes widget say?",
      "options": [
        "Nothing",
        "Healthy = p95 < 300 ms, errors < 1%",
        "Call me",
        "Unknown"
      ],
      "correct": 1,
      "explanation": "Define good."
    },
    {
      "section": "Hands-on lab: build a service health dashboard",
      "question": "Why open Watchdog at the end?",
      "options": [
        "To delete data",
        "To bill",
        "To restart Agents",
        "To see if it flagged anything from earlier break-it labs"
      ],
      "correct": 3,
      "explanation": "Anomalies."
    },
    {
      "section": "Why should you know this?",
      "question": "During an incident, what helps spot a deploy-related spike in seconds?",
      "options": [
        "A pie chart",
        "A deploy marker overlay on the timeseries",
        "A note with a joke",
        "Hidden widgets"
      ],
      "correct": 1,
      "explanation": "Context."
    },
    {
      "section": "Why should you know this?",
      "question": "An executive needs SLO status. What do you show?",
      "options": [
        "Every metric",
        "Raw logs",
        "Agent configs",
        "SLO and error budget, not 30 timeseries"
      ],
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
      "options": [
        "Query value",
        "Heatmap/distribution",
        "Note",
        "Top list"
      ],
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
      "options": [
        "Nowhere",
        "Only in email",
        "In a billing report",
        "On the dashboard or in a note widget"
      ],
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
      "options": [
        "Perfect",
        "Too cluttered to answer anything fast",
        "Too few",
        "Cheaper"
      ],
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
      "options": [
        "Thread dumps",
        "High-level reliability and business health",
        "Raw logs",
        "Agent configs"
      ],
      "correct": 1,
      "explanation": "Audience."
    },
    {
      "section": "Design rules",
      "question": "On-call dashboard focus?",
      "options": [
        "Quarterly revenue",
        "HR data",
        "Nothing",
        "Golden signals and quick drill-downs"
      ],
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
      "options": [
        "So anyone can judge health quickly",
        "Required",
        "For decoration",
        "To fill space"
      ],
      "correct": 0,
      "explanation": "Shared understanding."
    },
    {
      "section": "AI-based monitoring",
      "question": "Watchdog flags a latency jump you didn't alert on. Benefit?",
      "options": [
        "Replaces SLOs",
        "Lowers cost",
        "Disables alerts",
        "Catches unknown problems early"
      ],
      "correct": 3,
      "explanation": "Extra coverage."
    },
    {
      "section": "Design rules",
      "question": "Template variable for region helps?",
      "options": [
        "Delete regions",
        "Filter all widgets to one region at once",
        "Change billing",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Filtering."
    },
    {
      "section": "Widget types worth knowing",
      "question": "A table widget is good for?",
      "options": [
        "One number",
        "Free text",
        "Comparing many services side by side",
        "Images"
      ],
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
      "options": [
        "Timeseries of requests, errors and latency",
        "Billing",
        "Notes only",
        "Nothing"
      ],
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
