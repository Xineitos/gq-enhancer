import type { MasterPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "datadog-observability",
  "domain": "dashboards-notebooks-and-logs",
  "idPrefix": "dd.m.dash",
  "questions": [
    {
      "topic": "dashboards",
      "section": "Design rules",
      "question": "Top row of a service dashboard should show what?",
      "options": [
        "Raw logs",
        "Key health numbers: request rate, error rate, latency",
        "Team photos",
        "Random graphs"
      ],
      "correct": 1,
      "explanation": "At a glance."
    },
    {
      "topic": "dashboards",
      "section": "Design rules",
      "question": "How many widgets is too many?",
      "options": [
        "More is always better",
        "Exactly 100",
        "When people can't find the answer in seconds",
        "Never too many"
      ],
      "correct": 2,
      "explanation": "Clarity."
    },
    {
      "topic": "dashboards",
      "section": "Design rules",
      "question": "Why group widgets by section?",
      "options": [
        "Decoration",
        "Required",
        "Readers scan service, infra and business areas quickly",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Structure."
    },
    {
      "topic": "dashboards",
      "section": "Design rules",
      "question": "Why add a short text widget at the top?",
      "options": [
        "Required",
        "Explain the dashboard's purpose and owner",
        "To fill space",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Context."
    },
    {
      "topic": "dashboards",
      "section": "Design rules",
      "question": "Template variables let you do what?",
      "options": [
        "Switch env, service or host without copying dashboards",
        "Change colours",
        "Delete widgets",
        "Bill users"
      ],
      "correct": 0,
      "explanation": "Reuse."
    },
    {
      "topic": "dashboards",
      "section": "Design rules",
      "question": "Why use consistent colours for errors?",
      "options": [
        "Required",
        "Readers recognise problems instantly",
        "Faster load",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Consistency."
    },
    {
      "topic": "dashboards",
      "section": "Design rules",
      "question": "Why overlay deployment events?",
      "options": [
        "Decoration",
        "Billing",
        "No reason",
        "To link changes to graph movements"
      ],
      "correct": 3,
      "explanation": "Change context."
    },
    {
      "topic": "dashboards",
      "section": "Design rules",
      "question": "Should dashboards show averages only for latency?",
      "options": [
        "No, show percentiles like p95/p99",
        "Yes",
        "Only max",
        "Only min"
      ],
      "correct": 0,
      "explanation": "Tails."
    },
    {
      "topic": "dashboards",
      "section": "Design rules",
      "question": "Screenboard vs timeboard idea in modern dashboards?",
      "options": [
        "Same",
        "Free-form layout vs grid of synced time graphs; modern dashboards blend both",
        "Neither exists",
        "Timeboards are images"
      ],
      "correct": 1,
      "explanation": "Layouts."
    },
    {
      "topic": "dashboards",
      "section": "Design rules",
      "question": "Why set a default time range like past 4 hours?",
      "options": [
        "Required",
        "Faster",
        "Shows recent trends without noise",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Sensible default."
    },
    {
      "topic": "dashboards",
      "section": "Widget types worth knowing",
      "question": "Show a single current error rate number?",
      "options": [
        "Heatmap",
        "Host Map",
        "Query Value",
        "Event stream"
      ],
      "correct": 2,
      "explanation": "Single number."
    },
    {
      "topic": "dashboards",
      "section": "Widget types worth knowing",
      "question": "Show latency distribution over time?",
      "options": [
        "Query Value",
        "Heatmap",
        "Note",
        "Pie chart"
      ],
      "correct": 1,
      "explanation": "Distribution."
    },
    {
      "topic": "dashboards",
      "section": "Widget types worth knowing",
      "question": "Show top 10 slowest endpoints?",
      "options": [
        "Note",
        "Image",
        "Host Map",
        "Top List"
      ],
      "correct": 3,
      "explanation": "Ranking."
    },
    {
      "topic": "dashboards",
      "section": "Widget types worth knowing",
      "question": "Show request rate trend over time?",
      "options": [
        "Note",
        "Timeseries",
        "Query Value",
        "Iframe"
      ],
      "correct": 1,
      "explanation": "Trend."
    },
    {
      "topic": "dashboards",
      "section": "Widget types worth knowing",
      "question": "Show SLO status on a dashboard?",
      "options": [
        "Heatmap",
        "Note",
        "SLO widget",
        "Image"
      ],
      "correct": 2,
      "explanation": "Reliability."
    },
    {
      "topic": "dashboards",
      "section": "Widget types worth knowing",
      "question": "Show monitor states?",
      "options": [
        "Monitor Summary widget",
        "Image",
        "Note",
        "Iframe"
      ],
      "correct": 0,
      "explanation": "Alerts."
    },
    {
      "topic": "dashboards",
      "section": "Widget types worth knowing",
      "question": "Show a filtered log list?",
      "options": [
        "Query Value",
        "Log Stream widget",
        "Pie",
        "Heatmap"
      ],
      "correct": 1,
      "explanation": "Logs."
    },
    {
      "topic": "dashboards",
      "section": "Widget types worth knowing",
      "question": "Show services and dependencies?",
      "options": [
        "Note",
        "Query Value",
        "Service Map widget",
        "Image"
      ],
      "correct": 2,
      "explanation": "Topology."
    },
    {
      "topic": "dashboards",
      "section": "Widget types worth knowing",
      "question": "Show hosts coloured by CPU?",
      "options": [
        "Note",
        "Host Map widget",
        "Timeseries only",
        "Pie"
      ],
      "correct": 1,
      "explanation": "Infra."
    },
    {
      "topic": "dashboards",
      "section": "Widget types worth knowing",
      "question": "Compare this week vs last week on one graph?",
      "options": [
        "Two dashboards",
        "Not possible",
        "Timeseries with a week_before() timeshift",
        "Note widget"
      ],
      "correct": 2,
      "explanation": "Timeshift."
    },
    {
      "topic": "dashboards",
      "section": "Widget types worth knowing",
      "question": "Show the share of errors per endpoint?",
      "options": [
        "Note",
        "Pie chart or Treemap",
        "Image",
        "Iframe"
      ],
      "correct": 1,
      "explanation": "Proportion."
    },
    {
      "topic": "dashboards",
      "section": "AI-based monitoring",
      "question": "Which feature finds anomalies automatically without setup?",
      "options": [
        "Notebooks",
        "Watchdog",
        "Archives",
        "Synthetics"
      ],
      "correct": 1,
      "explanation": "Automatic."
    },
    {
      "topic": "dashboards",
      "section": "AI-based monitoring",
      "question": "Watchdog Root Cause Analysis does what?",
      "options": [
        "Writes code",
        "Deletes alerts",
        "Bills users",
        "Links related anomalies to suggest the likely origin"
      ],
      "correct": 3,
      "explanation": "RCA."
    },
    {
      "topic": "dashboards",
      "section": "AI-based monitoring",
      "question": "anomalies() function in a graph does what?",
      "options": [
        "Deletes data",
        "Forecasts cost",
        "Sorts hosts",
        "Shows an expected band and highlights values outside it"
      ],
      "correct": 3,
      "explanation": "Bands."
    },
    {
      "topic": "dashboards",
      "section": "AI-based monitoring",
      "question": "forecast() function in a graph does what?",
      "options": [
        "Shows past only",
        "Deletes data",
        "Colours graphs",
        "Projects a metric into the future"
      ],
      "correct": 3,
      "explanation": "Projection."
    },
    {
      "topic": "dashboards",
      "section": "AI-based monitoring",
      "question": "outliers() function in a graph does what?",
      "options": [
        "Deletes hosts",
        "Sums series",
        "Highlights series behaving differently from their group",
        "Adds hosts"
      ],
      "correct": 2,
      "explanation": "Outliers."
    },
    {
      "topic": "dashboards",
      "section": "AI-based monitoring",
      "question": "Why still verify Watchdog findings?",
      "options": [
        "Watchdog is always wrong",
        "Required",
        "No reason",
        "Anomalies aren't always problems; context matters"
      ],
      "correct": 3,
      "explanation": "Judgment."
    },
    {
      "topic": "dashboards",
      "section": "Hands-on lab: build a service health dashboard",
      "question": "Lab: which template variables do you add?",
      "options": [
        "env and service",
        "user_id",
        "card",
        "none"
      ],
      "correct": 0,
      "explanation": "Variables."
    },
    {
      "topic": "dashboards",
      "section": "Hands-on lab: build a service health dashboard",
      "question": "Lab: top row contains?",
      "options": [
        "Raw logs",
        "Images",
        "Nothing",
        "Request rate, error rate and p95 latency query values"
      ],
      "correct": 3,
      "explanation": "Health row."
    },
    {
      "topic": "dashboards",
      "section": "Hands-on lab: build a service health dashboard",
      "question": "Lab: which business widget is included?",
      "options": [
        "Orders placed timeseries",
        "CPU temperature",
        "Billing",
        "DNS"
      ],
      "correct": 0,
      "explanation": "Business."
    },
    {
      "topic": "dashboards",
      "section": "Hands-on lab: build a service health dashboard",
      "question": "Lab: how do you share the dashboard read-only outside the org?",
      "options": [
        "Email screenshots only",
        "Not possible",
        "A shared public/invite link (if allowed)",
        "Give admin rights"
      ],
      "correct": 2,
      "explanation": "Sharing."
    },
    {
      "topic": "dashboards",
      "section": "Hands-on lab: build a service health dashboard",
      "question": "Lab: how do you keep the dashboard as code?",
      "options": [
        "Screenshots",
        "Export the JSON and store in Git (or Terraform)",
        "Not possible",
        "Print it"
      ],
      "correct": 1,
      "explanation": "As code."
    },
    {
      "topic": "dashboards",
      "section": "Hands-on lab: build a service health dashboard",
      "question": "Lab: which widget shows JVM heap per host?",
      "options": [
        "Note",
        "Timeseries of jvm.heap_memory split by host",
        "Image",
        "Pie"
      ],
      "correct": 1,
      "explanation": "JVM."
    },
    {
      "topic": "dashboards",
      "section": "Hands-on lab: build a service health dashboard",
      "question": "Lab: dashboard test after creating?",
      "options": [
        "Nothing",
        "Delete it",
        "Generate traffic and errors and watch widgets react",
        "Rename"
      ],
      "correct": 2,
      "explanation": "Validate."
    },
    {
      "topic": "dashboards",
      "section": "Why should you know this?",
      "question": "Why do teams need good dashboards?",
      "options": [
        "Decoration",
        "Required",
        "No reason",
        "Fast answers during incidents and a shared view of health"
      ],
      "correct": 3,
      "explanation": "Purpose."
    },
    {
      "topic": "dashboards",
      "section": "Why should you know this?",
      "question": "Who uses executive dashboards?",
      "options": [
        "Only interns",
        "Nobody",
        "Leaders tracking SLOs and business KPIs",
        "Only Agents"
      ],
      "correct": 2,
      "explanation": "Audience."
    },
    {
      "topic": "dashboards",
      "section": "Design rules",
      "question": "Why avoid 1-second resolution for a 30-day graph?",
      "options": [
        "Too much data; Datadog rolls up automatically for readability",
        "Required",
        "It's faster",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Rollups."
    },
    {
      "topic": "dashboards",
      "section": "Widget types worth knowing",
      "question": "Show a change vs previous period as a number?",
      "options": [
        "Note",
        "Iframe",
        "Image",
        "Change widget"
      ],
      "correct": 3,
      "explanation": "Delta."
    },
    {
      "topic": "dashboards",
      "section": "Design rules",
      "question": "Powerpacks are for what?",
      "options": [
        "Billing",
        "Reusable groups of widgets across dashboards",
        "Monitors",
        "Logs"
      ],
      "correct": 1,
      "explanation": "Reuse."
    },
    {
      "topic": "dashboards",
      "section": "AI-based monitoring",
      "question": "Watchdog alerts appear where?",
      "options": [
        "Nowhere",
        "Watchdog feed and can be added to dashboards/monitors",
        "Billing",
        "Email only"
      ],
      "correct": 1,
      "explanation": "Feed."
    },
    {
      "topic": "dashboards",
      "section": "Hands-on lab: build a service health dashboard",
      "question": "Lab: link from a widget to the APM service page?",
      "options": [
        "Not possible",
        "Custom links / context links on the widget",
        "Copy URL manually only",
        "Email"
      ],
      "correct": 1,
      "explanation": "Navigation."
    },
    {
      "topic": "dashboards",
      "section": "Design rules",
      "question": "Why title widgets with the question they answer?",
      "options": [
        "Readers know what each graph tells them",
        "Required",
        "Decoration",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Clarity."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Notebook vs dashboard?",
      "options": [
        "Same",
        "Notebooks can't show graphs",
        "Dashboards hold essays",
        "Notebooks combine live graphs with written analysis; dashboards monitor continuously"
      ],
      "correct": 3,
      "explanation": "Purpose."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Best use of a notebook?",
      "options": [
        "Live NOC wall",
        "Billing",
        "Agent config",
        "Incident investigations and postmortems"
      ],
      "correct": 3,
      "explanation": "Investigations."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Can notebook graphs stay live?",
      "options": [
        "Never live",
        "Yes, or you can lock them to a fixed time range",
        "Only images",
        "Only text"
      ],
      "correct": 1,
      "explanation": "Live or fixed."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Why fix the time range in a postmortem notebook?",
      "options": [
        "Required",
        "Faster",
        "No reason",
        "So graphs keep showing the incident window later"
      ],
      "correct": 3,
      "explanation": "Preserve evidence."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "What cell types can a notebook contain?",
      "options": [
        "Only text",
        "Only images",
        "Only SQL",
        "Text (Markdown), graphs, log streams, traces"
      ],
      "correct": 3,
      "explanation": "Cells."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "How do you add a graph from a dashboard into a notebook?",
      "options": [
        "Retype it",
        "Export or copy the widget to a notebook",
        "Not possible",
        "Screenshot only"
      ],
      "correct": 1,
      "explanation": "Reuse."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Can multiple people edit a notebook?",
      "options": [
        "No",
        "Only admins",
        "Yes, it supports collaboration and comments",
        "Only once"
      ],
      "correct": 2,
      "explanation": "Collaboration."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Notebook templates help how?",
      "options": [
        "Delete data",
        "Bill users",
        "Standardise investigation and postmortem structure",
        "No help"
      ],
      "correct": 2,
      "explanation": "Consistency."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Scheduled reports send what?",
      "options": [
        "Raw logs",
        "Dashboard snapshots as PDF by email on a schedule",
        "Agent configs",
        "API keys"
      ],
      "correct": 1,
      "explanation": "Reports."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Who benefits from scheduled reports?",
      "options": [
        "Agents",
        "Stakeholders who don't log in daily",
        "Nobody",
        "Only on-call"
      ],
      "correct": 1,
      "explanation": "Audience."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Scheduled reports can go to which channels?",
      "options": [
        "Email (and Slack where supported)",
        "Fax",
        "SMS only",
        "Nowhere"
      ],
      "correct": 0,
      "explanation": "Delivery."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Why include template variable values in a report?",
      "options": [
        "Required",
        "So the report shows the right env or service",
        "Decoration",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Context."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Bits AI in notebooks can do what?",
      "options": [
        "Delete notebooks",
        "Bill users",
        "Help summarise and draft investigation text",
        "Install Agents"
      ],
      "correct": 2,
      "explanation": "Assistant."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Notebook permissions can be set to?",
      "options": [
        "Public always",
        "None",
        "Admin only always",
        "View or edit by role or person"
      ],
      "correct": 3,
      "explanation": "Access."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Postmortem should be blameless. Why?",
      "options": [
        "Focus on system fixes, not individuals",
        "Required by Datadog",
        "Faster",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Culture."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Incident Management can generate what into a notebook?",
      "options": [
        "A postmortem with the incident timeline",
        "A dashboard",
        "A metric",
        "A monitor"
      ],
      "correct": 0,
      "explanation": "Templates."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Lab sections?",
      "options": [
        "Only a title",
        "Only graphs",
        "Summary, timeline, evidence graphs, root cause, fix, follow-ups",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Structure."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Lab: which incident do you investigate?",
      "options": [
        "A made-up story",
        "A failure you injected earlier, like the slow query or leak",
        "None",
        "Billing"
      ],
      "correct": 1,
      "explanation": "Real data."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Lab: timeline entries should include?",
      "options": [
        "Only opinions",
        "Time, what happened and evidence link",
        "Nothing",
        "Emojis only"
      ],
      "correct": 1,
      "explanation": "Evidence."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Lab: why show before/after graphs?",
      "options": [
        "Decoration",
        "Prove the fix worked",
        "Required",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Proof."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Lab: follow-up actions should have?",
      "options": [
        "An owner and a due date",
        "No owner",
        "Nothing",
        "Only ideas"
      ],
      "correct": 0,
      "explanation": "Accountability."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Lab: set up a scheduled report for which dashboard?",
      "options": [
        "The service health dashboard, weekly",
        "Billing page",
        "None",
        "Agent log"
      ],
      "correct": 0,
      "explanation": "Report."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Lab: add a log stream cell filtered to what?",
      "options": [
        "All logs ever",
        "The affected service's errors during the incident",
        "Debug logs only",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Focus."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Lab: add a trace cell why?",
      "options": [
        "Decoration",
        "Required",
        "Show an example slow or failed request",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Example."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Why should you know this?",
      "question": "Why do interviewers like postmortem samples?",
      "options": [
        "They don't",
        "Only for designers",
        "They show debugging and communication skills",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Portfolio."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Why should you know this?",
      "question": "Why write investigations instead of only chatting in Slack?",
      "options": [
        "Slack is illegal",
        "A lasting record others can learn from",
        "Faster",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Knowledge."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Notebook graph uses a template variable. Benefit?",
      "options": [
        "None",
        "Billing",
        "Switch service or env inside the notebook",
        "Deletes cells"
      ],
      "correct": 2,
      "explanation": "Flexibility."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Can you export a notebook?",
      "options": [
        "Yes, e.g. as PDF or via API JSON",
        "Never",
        "Only images",
        "Only printing"
      ],
      "correct": 0,
      "explanation": "Export."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Notebook vs wiki postmortem?",
      "options": [
        "Same",
        "Wiki is live",
        "Notebook graphs are live data queries, not static images",
        "Notebook is static"
      ],
      "correct": 2,
      "explanation": "Live data."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Scheduled report frequency options?",
      "options": [
        "Every second",
        "Daily, weekly, monthly",
        "Once a decade",
        "Never"
      ],
      "correct": 1,
      "explanation": "Schedule."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Lab: summary section should be?",
      "options": [
        "Two or three plain sentences on impact and cause",
        "Pages of raw data",
        "Empty",
        "Code only"
      ],
      "correct": 0,
      "explanation": "Brief."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Why link the notebook from the monitor message?",
      "options": [
        "Required",
        "Decoration",
        "Responders find past investigations quickly",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Discoverability."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Notebook comment threads are used for?",
      "options": [
        "Billing",
        "Discussion on specific cells",
        "Agent config",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Comments."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Why should you know this?",
      "question": "Which skill do notebooks build besides tooling?",
      "options": [
        "Graphic design",
        "Clear written communication",
        "Typing speed",
        "None"
      ],
      "correct": 1,
      "explanation": "Communication."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Can notebooks include SLO or monitor status?",
      "options": [
        "No",
        "Yes, as cells or links",
        "Only text",
        "Only images"
      ],
      "correct": 1,
      "explanation": "Context."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Lab: root cause section should cite?",
      "options": [
        "Guesses",
        "Nothing",
        "The specific evidence (trace, query, profile)",
        "Someone's name"
      ],
      "correct": 2,
      "explanation": "Evidence-based."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Report recipients outside the org get what?",
      "options": [
        "Admin rights",
        "API keys",
        "Nothing",
        "A PDF snapshot, not live access"
      ],
      "correct": 3,
      "explanation": "Snapshot."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Why keep notebooks in a team folder or tag?",
      "options": [
        "Required",
        "Billing",
        "No reason",
        "Easy to find later"
      ],
      "correct": 3,
      "explanation": "Organisation."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Lab: why lock graph time ranges before sharing?",
      "options": [
        "Readers see the incident window, not 'now'",
        "Required",
        "Faster",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Accuracy."
    },
    {
      "topic": "log-management",
      "section": "Ingest vs index",
      "question": "Logs are ingested but not indexed. Can you still generate metrics from them?",
      "options": [
        "No",
        "Only indexed",
        "Yes, log-based metrics work on ingested logs",
        "Only archived"
      ],
      "correct": 2,
      "explanation": "Ingest vs index."
    },
    {
      "topic": "log-management",
      "section": "Ingest vs index",
      "question": "What costs more: ingesting or indexing logs?",
      "options": [
        "Ingesting",
        "Same",
        "Neither",
        "Indexing"
      ],
      "correct": 3,
      "explanation": "Index cost."
    },
    {
      "topic": "log-management",
      "section": "Ingest vs index",
      "question": "Exclusion filters affect what?",
      "options": [
        "Agent install",
        "Metrics",
        "Traces",
        "Which logs are indexed (not ingestion)"
      ],
      "correct": 3,
      "explanation": "Index control."
    },
    {
      "topic": "log-management",
      "section": "Ingest vs index",
      "question": "Archives store logs where?",
      "options": [
        "Your own S3/GCS/Azure storage",
        "Datadog forever free",
        "Nowhere",
        "The Agent"
      ],
      "correct": 0,
      "explanation": "Cheap storage."
    },
    {
      "topic": "log-management",
      "section": "Ingest vs index",
      "question": "Rehydration does what?",
      "options": [
        "Deletes logs",
        "Creates metrics",
        "Loads archived logs back for searching",
        "Indexes everything"
      ],
      "correct": 2,
      "explanation": "Restore."
    },
    {
      "topic": "log-management",
      "section": "Ingest vs index",
      "question": "Flex Logs offer what?",
      "options": [
        "Faster than standard",
        "Cheaper longer retention with slower queries",
        "Free",
        "Metrics only"
      ],
      "correct": 1,
      "explanation": "Tiered storage."
    },
    {
      "topic": "log-management",
      "section": "Ingest vs index",
      "question": "Health-check logs every second. Best handling?",
      "options": [
        "Exclusion filter (and maybe a metric)",
        "Index all",
        "Alert on each",
        "Archive only"
      ],
      "correct": 0,
      "explanation": "Noise."
    },
    {
      "topic": "log-management",
      "section": "Pipelines and processors",
      "question": "What does a log pipeline do?",
      "options": [
        "Stores logs",
        "Deletes hosts",
        "Runs tests",
        "Parses and enriches logs with processors"
      ],
      "correct": 3,
      "explanation": "Processing."
    },
    {
      "topic": "log-management",
      "section": "Pipelines and processors",
      "question": "Which processor parses unstructured text into fields?",
      "options": [
        "Date Remapper only",
        "Grok Parser",
        "Status Remapper only",
        "Category"
      ],
      "correct": 1,
      "explanation": "Grok."
    },
    {
      "topic": "log-management",
      "section": "Pipelines and processors",
      "question": "Which processor sets the official log date?",
      "options": [
        "Grok",
        "Date Remapper",
        "URL Parser",
        "Category"
      ],
      "correct": 1,
      "explanation": "Date."
    },
    {
      "topic": "log-management",
      "section": "Pipelines and processors",
      "question": "Which processor sets the log level?",
      "options": [
        "Date Remapper",
        "Grok",
        "Status Remapper",
        "Lookup"
      ],
      "correct": 2,
      "explanation": "Status."
    },
    {
      "topic": "log-management",
      "section": "Pipelines and processors",
      "question": "Which processor sets the service name?",
      "options": [
        "Status",
        "Date",
        "URL",
        "Service Remapper"
      ],
      "correct": 3,
      "explanation": "Service."
    },
    {
      "topic": "log-management",
      "section": "Pipelines and processors",
      "question": "Which processor splits a URL into parts?",
      "options": [
        "Grok",
        "Lookup",
        "URL Parser",
        "Category"
      ],
      "correct": 2,
      "explanation": "URL."
    },
    {
      "topic": "log-management",
      "section": "Pipelines and processors",
      "question": "Which processor maps a code to a friendly name?",
      "options": [
        "Date",
        "Status",
        "Grok",
        "Lookup Processor"
      ],
      "correct": 3,
      "explanation": "Lookup."
    },
    {
      "topic": "log-management",
      "section": "Pipelines and processors",
      "question": "Which processor groups values like status codes into classes?",
      "options": [
        "Grok",
        "Date",
        "URL",
        "Category Processor"
      ],
      "correct": 3,
      "explanation": "Categories."
    },
    {
      "topic": "log-management",
      "section": "Pipelines and processors",
      "question": "JSON logs need a Grok parser?",
      "options": [
        "Yes always",
        "Only on Linux",
        "Only for errors",
        "No, JSON is parsed automatically"
      ],
      "correct": 3,
      "explanation": "JSON."
    },
    {
      "topic": "log-management",
      "section": "Pipelines and processors",
      "question": "Integration pipelines for Nginx or Postgres are?",
      "options": [
        "Not available",
        "Paid only",
        "Manual only",
        "Pre-built and auto-applied by source tag"
      ],
      "correct": 3,
      "explanation": "Out of the box."
    },
    {
      "topic": "log-management",
      "section": "Pipelines and processors",
      "question": "Attribute vs facet?",
      "options": [
        "Attribute is a parsed field; facet makes it filterable and groupable",
        "Same",
        "Facet is a log",
        "Attribute is a metric"
      ],
      "correct": 0,
      "explanation": "Facets."
    },
    {
      "topic": "log-management",
      "section": "Pipelines and processors",
      "question": "Sensitive Data Scanner does what?",
      "options": [
        "Detects and redacts sensitive values like card numbers",
        "Indexes logs",
        "Creates dashboards",
        "Bills users"
      ],
      "correct": 0,
      "explanation": "Redaction."
    },
    {
      "topic": "log-management",
      "section": "Correlation, access and cost",
      "question": "How do logs link to traces?",
      "options": [
        "By hostname only",
        "Injected dd.trace_id and dd.span_id",
        "By time only",
        "Not possible"
      ],
      "correct": 1,
      "explanation": "Correlation."
    },
    {
      "topic": "log-management",
      "section": "Correlation, access and cost",
      "question": "Why use JSON logging in apps?",
      "options": [
        "Structured fields parse reliably",
        "Smaller fonts",
        "Required by Java",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Structure."
    },
    {
      "topic": "log-management",
      "section": "Correlation, access and cost",
      "question": "Restrict sensitive logs to certain teams?",
      "options": [
        "Not possible",
        "Log restriction queries / data access controls",
        "Delete logs",
        "Public share"
      ],
      "correct": 1,
      "explanation": "Access."
    },
    {
      "topic": "log-management",
      "section": "Correlation, access and cost",
      "question": "Log indexes with different retention help how?",
      "options": [
        "No help",
        "Faster Agent",
        "Required",
        "Keep critical logs longer and noisy logs shorter"
      ],
      "correct": 3,
      "explanation": "Cost control."
    },
    {
      "topic": "log-management",
      "section": "Correlation, access and cost",
      "question": "Daily quota on an index does what?",
      "options": [
        "Deletes archives",
        "Stops ingestion",
        "Nothing",
        "Stops indexing after a limit to cap cost"
      ],
      "correct": 3,
      "explanation": "Budget."
    },
    {
      "topic": "log-management",
      "section": "Correlation, access and cost",
      "question": "Logging without Limits means?",
      "options": [
        "Index everything free",
        "Ingest everything, decide later what to index",
        "No logs",
        "Unlimited budget"
      ],
      "correct": 1,
      "explanation": "Concept."
    },
    {
      "topic": "log-management",
      "section": "Tailing log files",
      "question": "Config to tail /var/log/app/*.log?",
      "options": [
        "logs: - type: file, path: /var/log/app/*.log, service, source",
        "datadog.yaml api_key only",
        "cron job",
        "Not possible"
      ],
      "correct": 0,
      "explanation": "File logs.",
      "code": "logs:\n  - type: file\n    path: /var/log/app/*.log\n    service: order-service\n    source: java"
    },
    {
      "topic": "log-management",
      "section": "Tailing log files",
      "question": "Where does that config go?",
      "options": [
        "/etc/hosts",
        "app.properties",
        "pom.xml",
        "conf.d/<name>.d/conf.yaml"
      ],
      "correct": 3,
      "explanation": "Check config."
    },
    {
      "topic": "log-management",
      "section": "Tailing log files",
      "question": "Agent can't read the log file. Likely cause?",
      "options": [
        "dd-agent user lacks file permissions",
        "Wrong colour",
        "Network",
        "Billing"
      ],
      "correct": 0,
      "explanation": "Permissions."
    },
    {
      "topic": "log-management",
      "section": "Tailing log files",
      "question": "Multi-line Java stack traces need what?",
      "options": [
        "A log_processing_rules multi_line pattern",
        "Nothing",
        "Bigger heap",
        "Grok only"
      ],
      "correct": 0,
      "explanation": "Multi-line."
    },
    {
      "topic": "log-management",
      "section": "Tailing log files",
      "question": "Why set source: java on log config?",
      "options": [
        "Required by YAML",
        "Decoration",
        "Applies the right integration pipeline",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Source."
    },
    {
      "topic": "log-management",
      "section": "A Grok parsing rule",
      "question": "Grok matcher for a word?",
      "options": [
        "%{int:field} only",
        "*word*",
        "{word}",
        "%{word:field}"
      ],
      "correct": 3,
      "explanation": "Matcher."
    },
    {
      "topic": "log-management",
      "section": "A Grok parsing rule",
      "question": "Grok matcher for a number into duration?",
      "options": [
        "%{word:duration}",
        "%{date:duration}",
        "#duration",
        "%{number:duration}"
      ],
      "correct": 3,
      "explanation": "Number."
    },
    {
      "topic": "log-management",
      "section": "A Grok parsing rule",
      "question": "Grok for 'ERROR order 42 failed' capturing level and id?",
      "options": [
        "%{word:level} order %{integer:order_id} failed",
        "ERROR order failed",
        "%{all}",
        "level id"
      ],
      "correct": 0,
      "explanation": "Rule."
    },
    {
      "topic": "log-management",
      "section": "A Grok parsing rule",
      "question": "How do you test a Grok rule?",
      "options": [
        "Deploy to prod",
        "Guess",
        "Not possible",
        "Use sample logs in the parser editor"
      ],
      "correct": 3,
      "explanation": "Samples."
    },
    {
      "topic": "log-management",
      "section": "Hands-on lab: the full log pipeline",
      "question": "Lab order?",
      "options": [
        "Delete logs first",
        "Only dashboards",
        "Nothing",
        "Ship logs, parse with Grok, remap status, create facet, metric and exclusion filter"
      ],
      "correct": 3,
      "explanation": "Pipeline."
    },
    {
      "topic": "log-management",
      "section": "Hands-on lab: the full log pipeline",
      "question": "Lab: log-based metric counts?",
      "options": [
        "Errors per service",
        "CPU",
        "Disk",
        "DNS"
      ],
      "correct": 0,
      "explanation": "Metric."
    },
    {
      "topic": "log-management",
      "section": "Hands-on lab: the full log pipeline",
      "question": "Lab: exclusion filter target?",
      "options": [
        "Health-check and debug logs",
        "Error logs",
        "Payment logs",
        "Security logs"
      ],
      "correct": 0,
      "explanation": "Noise."
    },
    {
      "topic": "log-management",
      "section": "Why should you know this?",
      "question": "Why do log skills matter in SRE work?",
      "options": [
        "Logs often hold the exact error behind an incident",
        "They don't",
        "Only for billing",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Detail."
    },
    {
      "topic": "log-management",
      "section": "Why should you know this?",
      "question": "Biggest log mistake teams make?",
      "options": [
        "Using JSON",
        "Using pipelines",
        "Indexing everything and overspending",
        "Using facets"
      ],
      "correct": 2,
      "explanation": "Cost."
    }
  ]
};
