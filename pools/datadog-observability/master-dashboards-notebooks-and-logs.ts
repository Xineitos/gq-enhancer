import type { MasterPool, MasterSeedQuestion } from "../types";

// 2026-12-12: all 120 original questions retired (kept so ids keep their positions) and replaced by
// harder, lesson-only questions — two thirds code snippets, verified by running them.
const retireFirst = (n: number) => (q: MasterSeedQuestion, i: number): MasterSeedQuestion =>
  i < n ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "datadog-observability",
  "domain": "dashboards-notebooks-and-logs",
  "idPrefix": "dd.m.dash",
  "questions": ([
    {
      "topic": "dashboards",
      "section": "Design rules",
      "question": "Top row of a service dashboard should show what?",
      "options": ["Raw log lines from the last hour of traffic", "Key health numbers: requests, errors, latency", "Team photos and the on-call contact list", "Random graphs added by different team members"],
      "correct": 1,
      "explanation": "At a glance."
    },
    {
      "topic": "dashboards",
      "section": "Design rules",
      "question": "How many widgets is too many?",
      "options": ["More widgets are always better for coverage", "Exactly 100 widgets is the documented limit", "When people can't find the answer in seconds", "Never — dashboards can't have too many"],
      "correct": 2,
      "explanation": "Clarity."
    },
    {
      "topic": "dashboards",
      "section": "Design rules",
      "question": "Why group widgets by section?",
      "options": ["It's decoration that makes it look finished", "Datadog requires sections on every dashboard", "Readers scan service, infra and business areas quickly", "There's no real reason to group them"],
      "correct": 2,
      "explanation": "Structure."
    },
    {
      "topic": "dashboards",
      "section": "Design rules",
      "question": "Why add a short text widget at the top?",
      "options": ["Datadog requires a text widget at the top", "Explain the dashboard's purpose and owner", "To fill empty space above the graphs", "There's no real reason to add one"],
      "correct": 1,
      "explanation": "Context."
    },
    {
      "topic": "dashboards",
      "section": "Design rules",
      "question": "Template variables let you do what?",
      "options": ["Switch env, service or host without copies", "Change the colour theme for each viewer", "Delete widgets that a viewer doesn't need", "Bill each user for the views they open"],
      "correct": 0,
      "explanation": "Reuse."
    },
    {
      "topic": "dashboards",
      "section": "Design rules",
      "question": "Why use consistent colours for errors?",
      "options": ["Datadog requires a fixed error colour", "Readers recognise problems instantly", "It makes the dashboard load faster", "There's no real reason for it"],
      "correct": 1,
      "explanation": "Consistency."
    },
    {
      "topic": "dashboards",
      "section": "Design rules",
      "question": "Why overlay deployment events?",
      "options": ["It's decoration that looks professional", "It tracks billing for each deploy", "There's no real reason to add them", "To link changes to graph movements"],
      "correct": 3,
      "explanation": "Change context."
    },
    {
      "topic": "dashboards",
      "section": "Design rules",
      "question": "Should dashboards show averages only for latency?",
      "options": ["No, show percentiles like p95/p99", "Yes — averages tell the whole story", "Only the maximum value is useful", "Only the minimum value is useful"],
      "correct": 0,
      "explanation": "Tails."
    },
    {
      "topic": "dashboards",
      "section": "Design rules",
      "question": "Screenboard vs timeboard idea in modern dashboards?",
      "options": ["They're exactly the same layout", "Free-form layout vs synced time grid; modern dashboards blend both", "Neither concept exists in Datadog at all", "Timeboards are static images; screenboards are live graphs"],
      "correct": 1,
      "explanation": "Layouts."
    },
    {
      "topic": "dashboards",
      "section": "Design rules",
      "question": "Why set a default time range like past 4 hours?",
      "options": ["Datadog requires a default range", "It makes the dashboard load faster", "Shows recent trends without noise", "There's no real reason to set one"],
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
      "options": ["Monitor Summary widget", "Image widget with a screenshot", "Note widget listing monitors", "Iframe of the monitor page"],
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
      "options": ["Two dashboards, side by side in tabs", "It isn't possible on one graph", "Timeseries with a week_before() timeshift", "A note widget with last week's numbers"],
      "correct": 2,
      "explanation": "Timeshift."
    },
    {
      "topic": "dashboards",
      "section": "Widget types worth knowing",
      "question": "Show the share of errors per endpoint?",
      "options": ["Note widget with a manual list", "Pie chart or Treemap", "Image of an exported chart", "Iframe of the logs explorer"],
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
      "options": ["Writes code fixes for the failing service", "Deletes alerts that relate to the anomaly", "Bills users for each anomaly investigated", "Links related anomalies to suggest the likely origin"],
      "correct": 3,
      "explanation": "RCA."
    },
    {
      "topic": "dashboards",
      "section": "AI-based monitoring",
      "question": "anomalies() function in a graph does what?",
      "options": ["Deletes data points it considers wrong", "Forecasts next month's monitoring cost", "Sorts hosts by how unusual they look", "Shows an expected band and flags values outside"],
      "correct": 3,
      "explanation": "Bands."
    },
    {
      "topic": "dashboards",
      "section": "AI-based monitoring",
      "question": "forecast() function in a graph does what?",
      "options": ["Shows only past values, smoothed out", "Deletes old data from the graph", "Colours the graph by value range", "Projects a metric into the future"],
      "correct": 3,
      "explanation": "Projection."
    },
    {
      "topic": "dashboards",
      "section": "AI-based monitoring",
      "question": "outliers() function in a graph does what?",
      "options": ["Deletes hosts that behave strangely", "Sums every series into one line", "Highlights series unlike the rest of their group", "Adds hosts to the group automatically"],
      "correct": 2,
      "explanation": "Outliers."
    },
    {
      "topic": "dashboards",
      "section": "AI-based monitoring",
      "question": "Why still verify Watchdog findings?",
      "options": ["Watchdog is always wrong about anomalies", "Datadog requires a human to confirm each", "There's no real reason to verify them", "Anomalies aren't always problems; context matters"],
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
      "options": ["Raw log lines streamed from the service", "Images of the service's architecture", "Nothing — the top row is only a header", "Request rate, error rate and p95 query values"],
      "correct": 3,
      "explanation": "Health row."
    },
    {
      "topic": "dashboards",
      "section": "Hands-on lab: build a service health dashboard",
      "question": "Lab: which business widget is included?",
      "options": ["Orders placed timeseries", "CPU temperature per host", "Billing for the month", "DNS lookups per minute"],
      "correct": 0,
      "explanation": "Business."
    },
    {
      "topic": "dashboards",
      "section": "Hands-on lab: build a service health dashboard",
      "question": "Lab: how do you share the dashboard read-only outside the org?",
      "options": ["Email screenshots, and nothing else", "It isn't possible outside the org", "A shared public/invite link (if allowed)", "Give the outside readers admin rights"],
      "correct": 2,
      "explanation": "Sharing."
    },
    {
      "topic": "dashboards",
      "section": "Hands-on lab: build a service health dashboard",
      "question": "Lab: how do you keep the dashboard as code?",
      "options": ["Take screenshots after each change", "Export the JSON and store in Git (or Terraform)", "It isn't possible to store dashboards", "Print it and file it with the team"],
      "correct": 1,
      "explanation": "As code."
    },
    {
      "topic": "dashboards",
      "section": "Hands-on lab: build a service health dashboard",
      "question": "Lab: which widget shows JVM heap per host?",
      "options": ["Note widget listing heap numbers", "jvm.heap_memory timeseries split by host", "Image of a heap dump analysis", "Pie chart of heap by host"],
      "correct": 1,
      "explanation": "JVM."
    },
    {
      "topic": "dashboards",
      "section": "Hands-on lab: build a service health dashboard",
      "question": "Lab: dashboard test after creating?",
      "options": ["Nothing — creating the dashboard is enough", "Delete it and rebuild it from a template", "Generate traffic and errors; watch widgets react", "Rename it so it's easier to find later"],
      "correct": 2,
      "explanation": "Validate."
    },
    {
      "topic": "dashboards",
      "section": "Why should you know this?",
      "question": "Why do teams need good dashboards?",
      "options": ["Decoration for the team's office screens", "Datadog requires one dashboard per service", "There's no real reason; alerts are enough", "Fast incident answers and a shared health view"],
      "correct": 3,
      "explanation": "Purpose."
    },
    {
      "topic": "dashboards",
      "section": "Why should you know this?",
      "question": "Who uses executive dashboards?",
      "options": ["Only interns learning the system", "Nobody — executives use reports", "Leaders tracking SLOs and business KPIs", "Only the Agents that send data"],
      "correct": 2,
      "explanation": "Audience."
    },
    {
      "topic": "dashboards",
      "section": "Design rules",
      "question": "Why avoid 1-second resolution for a 30-day graph?",
      "options": ["Too much data; Datadog rolls it up for readability", "Datadog requires 1-second data for 30 days", "It's faster to load at full resolution", "There's no real reason to avoid it"],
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
      "options": ["Billing breakdowns shown on each dashboard", "Reusable widget groups shared across dashboards", "Monitors that share a threshold across teams", "Log pipelines that are shared across teams"],
      "correct": 1,
      "explanation": "Reuse."
    },
    {
      "topic": "dashboards",
      "section": "AI-based monitoring",
      "question": "Watchdog alerts appear where?",
      "options": ["Nowhere — Watchdog has no UI", "The Watchdog feed, addable to dashboards", "Only on the billing page", "Only in email, never in the app"],
      "correct": 1,
      "explanation": "Feed."
    },
    {
      "topic": "dashboards",
      "section": "Hands-on lab: build a service health dashboard",
      "question": "Lab: link from a widget to the APM service page?",
      "options": ["It isn't possible from a widget", "Custom links / context links on the widget", "Only by copying the URL by hand", "Only through an email notification"],
      "correct": 1,
      "explanation": "Navigation."
    },
    {
      "topic": "dashboards",
      "section": "Design rules",
      "question": "Why title widgets with the question they answer?",
      "options": ["Readers know what each graph tells them", "Datadog requires question titles", "It's decoration for the widgets", "There's no real reason to do it"],
      "correct": 0,
      "explanation": "Clarity."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Notebook vs dashboard?",
      "options": ["They're the same feature with two different names", "Notebooks can't show any live graphs at all", "Dashboards are for writing long-form analysis", "Notebooks mix live graphs and analysis; dashboards monitor"],
      "correct": 3,
      "explanation": "Purpose."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Best use of a notebook?",
      "options": ["A live NOC wallboard on a big screen", "Billing breakdowns for each team", "Agent configuration for each host", "Incident investigations and postmortems"],
      "correct": 3,
      "explanation": "Investigations."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Can notebook graphs stay live?",
      "options": ["Never — graphs are always static images", "Yes, or you can lock them to a fixed time range", "Only as images exported from dashboards", "Only as text describing the graph"],
      "correct": 1,
      "explanation": "Live or fixed."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Why fix the time range in a postmortem notebook?",
      "options": ["Datadog requires a fixed range in notebooks", "It makes the notebook load faster", "There's no real reason to fix it", "So graphs keep showing the incident window later"],
      "correct": 3,
      "explanation": "Preserve evidence."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "What cell types can a notebook contain?",
      "options": ["Only text written in Markdown", "Only images pasted from screenshots", "Only SQL query cells", "Text (Markdown), graphs, log streams, traces"],
      "correct": 3,
      "explanation": "Cells."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "How do you add a graph from a dashboard into a notebook?",
      "options": ["Retype the query into a new cell", "Export or copy the widget to a notebook", "It isn't possible to move widgets", "Take a screenshot and paste it"],
      "correct": 1,
      "explanation": "Reuse."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Can multiple people edit a notebook?",
      "options": ["No — only the author can ever edit it", "Only admins are allowed to edit notebooks", "Yes — it supports collaboration and comments", "Only once, before it's first shared"],
      "correct": 2,
      "explanation": "Collaboration."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Notebook templates help how?",
      "options": ["Delete data from old investigations", "Bill users for each notebook made", "They standardise investigation structure", "They don't help in practice"],
      "correct": 2,
      "explanation": "Consistency."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Scheduled reports send what?",
      "options": ["Raw logs from the dashboard's services", "Dashboard snapshots as PDF by email on a schedule", "Agent configs for each host shown", "API keys used by the dashboard"],
      "correct": 1,
      "explanation": "Reports."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Who benefits from scheduled reports?",
      "options": ["The Agents running on each host", "Stakeholders who don't log in daily", "Nobody — reports are rarely read", "Only the on-call engineers"],
      "correct": 1,
      "explanation": "Audience."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Scheduled reports can go to which channels?",
      "options": ["Email (and Slack where supported)", "Fax, through a gateway", "SMS only, to phones", "Nowhere — reports stay in-app"],
      "correct": 0,
      "explanation": "Delivery."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Why include template variable values in a report?",
      "options": ["Datadog requires values in every report", "So the report shows the right env or service", "It's decoration for the PDF", "There's no real reason to include them"],
      "correct": 1,
      "explanation": "Context."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Bits AI in notebooks can do what?",
      "options": ["Delete notebooks that are out of date", "Bill users for AI-generated text", "Help summarise and draft investigation text", "Install Agents on hosts in the notebook"],
      "correct": 2,
      "explanation": "Assistant."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Notebook permissions can be set to?",
      "options": ["Public always, for everyone", "None — notebooks can't be restricted", "Admin only, always, for every notebook", "View or edit by role or person"],
      "correct": 3,
      "explanation": "Access."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Postmortem should be blameless. Why?",
      "options": ["Focus on system fixes, not individuals", "Datadog requires blameless wording", "It makes the postmortem faster to write", "There's no real reason for it"],
      "correct": 0,
      "explanation": "Culture."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Incident Management can generate what into a notebook?",
      "options": ["A postmortem with the incident timeline", "A dashboard for the affected service", "A metric counting incidents", "A monitor for the same failure"],
      "correct": 0,
      "explanation": "Templates."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Lab sections?",
      "options": ["Only a title and the incident date", "Only graphs, with no written text", "Summary, timeline, evidence, root cause, fix", "Nothing — the template is empty"],
      "correct": 2,
      "explanation": "Structure."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Lab: which incident do you investigate?",
      "options": ["A made-up story about a fake outage", "A failure you injected earlier, e.g. the leak", "None — the lab only reads examples", "A billing problem on the account"],
      "correct": 1,
      "explanation": "Real data."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Lab: timeline entries should include?",
      "options": ["Only opinions about what went wrong", "Time, what happened and evidence link", "Nothing — times are optional", "Emojis showing how the team felt"],
      "correct": 1,
      "explanation": "Evidence."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Lab: why show before/after graphs?",
      "options": ["Decoration so the notebook looks full", "Prove the fix worked", "Datadog requires a before/after pair", "There's no real reason to show both"],
      "correct": 1,
      "explanation": "Proof."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Lab: follow-up actions should have?",
      "options": ["An owner and a due date", "No owner, so anyone can pick it up", "Nothing — follow-ups are optional", "Only ideas, without any plan"],
      "correct": 0,
      "explanation": "Accountability."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Lab: set up a scheduled report for which dashboard?",
      "options": ["The service health dashboard, weekly", "The billing usage page, monthly", "None — reports aren't in the lab", "The Agent log, every day"],
      "correct": 0,
      "explanation": "Report."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Lab: add a log stream cell filtered to what?",
      "options": ["Every log the service has ever written", "The affected service's errors during the incident", "Debug logs only, from every service", "Nothing — log cells aren't used"],
      "correct": 1,
      "explanation": "Focus."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Lab: add a trace cell why?",
      "options": ["Decoration to break up the text", "Datadog requires a trace cell", "Show an example slow or failed request", "There's no real reason to add one"],
      "correct": 2,
      "explanation": "Example."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Why should you know this?",
      "question": "Why do interviewers like postmortem samples?",
      "options": ["They don't — they prefer live coding", "Only interviews for designers care", "They show debugging and communication skills", "There's no real reason they would"],
      "correct": 2,
      "explanation": "Portfolio."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Why should you know this?",
      "question": "Why write investigations instead of only chatting in Slack?",
      "options": ["Slack isn't allowed for incidents", "A lasting record others can learn from", "It's faster than chatting in Slack", "There's no real reason to write it up"],
      "correct": 1,
      "explanation": "Knowledge."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Notebook graph uses a template variable. Benefit?",
      "options": ["None — variables don't work in notebooks", "It splits billing by service", "Switch service or env inside the notebook", "It deletes cells that don't match"],
      "correct": 2,
      "explanation": "Flexibility."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Can you export a notebook?",
      "options": ["Yes, e.g. as PDF or via API JSON", "Never — notebooks stay in Datadog", "Only as images of each cell", "Only by printing from the browser"],
      "correct": 0,
      "explanation": "Export."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Notebook vs wiki postmortem?",
      "options": ["They're the same thing in practice", "A wiki is live; a notebook is static", "Notebook graphs are live queries, not images", "A notebook is static; a wiki is live"],
      "correct": 2,
      "explanation": "Live data."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Scheduled report frequency options?",
      "options": ["Every second, on a timer", "Daily, weekly or monthly", "Once a decade, archived", "Never — they're one-off"],
      "correct": 1,
      "explanation": "Schedule."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Lab: summary section should be?",
      "options": ["Two or three sentences on impact and cause", "Pages of raw data copied from logs", "Empty, since the graphs explain it", "Code snippets only, with no text"],
      "correct": 0,
      "explanation": "Brief."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Why link the notebook from the monitor message?",
      "options": ["Datadog requires a notebook link", "It's decoration for the message", "Responders find past investigations fast", "There's no real reason to link it"],
      "correct": 2,
      "explanation": "Discoverability."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Notebook comment threads are used for?",
      "options": ["Billing questions for each cell", "Discussion on specific cells", "Agent configuration discussions", "Nothing — comments aren't used"],
      "correct": 1,
      "explanation": "Comments."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Why should you know this?",
      "question": "Which skill do notebooks build besides tooling?",
      "options": ["Graphic design for dashboards", "Clear written communication", "Typing speed in the editor", "None beyond the tool itself"],
      "correct": 1,
      "explanation": "Communication."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Can notebooks include SLO or monitor status?",
      "options": ["No — only graphs and text are allowed", "Yes, as cells or links", "Only as text descriptions", "Only as exported images"],
      "correct": 1,
      "explanation": "Context."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Lab: root cause section should cite?",
      "options": ["Guesses from the team's chat", "Nothing — the cause is enough", "The specific trace, query or profile", "The name of whoever caused it"],
      "correct": 2,
      "explanation": "Evidence-based."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Report recipients outside the org get what?",
      "options": ["Admin rights to the account", "API keys for the dashboard", "Nothing — they can't receive it", "A PDF snapshot, not live access"],
      "correct": 3,
      "explanation": "Snapshot."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Concepts",
      "question": "Why keep notebooks in a team folder or tag?",
      "options": ["Datadog requires folders for notebooks", "Billing is split by folder", "There's no real reason to organise them", "Easy to find later"],
      "correct": 3,
      "explanation": "Organisation."
    },
    {
      "topic": "notebooks-and-scheduled-reports",
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Lab: why lock graph time ranges before sharing?",
      "options": ["Readers see the incident window, not 'now'", "Datadog requires a locked range", "It makes the graphs load faster", "There's no real reason to lock it"],
      "correct": 0,
      "explanation": "Accuracy."
    },
    {
      "topic": "log-management",
      "section": "Ingest vs index",
      "question": "Logs are ingested but not indexed. Can you still generate metrics from them?",
      "options": ["No — metrics need indexed logs", "Only for indexed logs, not others", "Yes — log metrics work on ingested logs", "Only for logs that are archived"],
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
      "options": ["How the Agent is installed on hosts", "Which metrics the Agent collects", "Which traces are sampled by APM", "Which logs are indexed, not ingested"],
      "correct": 3,
      "explanation": "Index control."
    },
    {
      "topic": "log-management",
      "section": "Ingest vs index",
      "question": "Archives store logs where?",
      "options": ["Your own S3/GCS/Azure storage", "Datadog's servers, kept forever for free", "Nowhere — archives are only a label", "On the Agent's local disk on each host"],
      "correct": 0,
      "explanation": "Cheap storage."
    },
    {
      "topic": "log-management",
      "section": "Ingest vs index",
      "question": "Rehydration does what?",
      "options": ["Deletes the archived logs permanently", "Creates metrics from archived logs", "Loads archived logs back for searching", "Indexes every log ever ingested"],
      "correct": 2,
      "explanation": "Restore."
    },
    {
      "topic": "log-management",
      "section": "Ingest vs index",
      "question": "Flex Logs offer what?",
      "options": ["Faster search than standard indexing", "Cheaper longer retention with slower queries", "Free storage for all logs", "Metrics only, with no log search"],
      "correct": 1,
      "explanation": "Tiered storage."
    },
    {
      "topic": "log-management",
      "section": "Ingest vs index",
      "question": "Health-check logs every second. Best handling?",
      "options": ["Exclusion filter (and maybe a metric)", "Index every one of them for audits", "Alert on each health-check log line", "Archive them only, never index them"],
      "correct": 0,
      "explanation": "Noise."
    },
    {
      "topic": "log-management",
      "section": "Pipelines and processors",
      "question": "What does a log pipeline do?",
      "options": ["Stores logs long term in archives", "Deletes hosts that stop sending logs", "Runs tests against incoming logs", "Parses and enriches logs with processors"],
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
      "options": ["Status Remapper", "Date Remapper", "URL Parser", "Service Remapper"],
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
      "options": ["Date Remapper", "Status Remapper", "Grok Parser", "Lookup Processor"],
      "correct": 3,
      "explanation": "Lookup."
    },
    {
      "topic": "log-management",
      "section": "Pipelines and processors",
      "question": "Which processor groups values like status codes into classes?",
      "options": ["Grok Parser", "Date Remapper", "URL Parser", "Category Processor"],
      "correct": 3,
      "explanation": "Categories."
    },
    {
      "topic": "log-management",
      "section": "Pipelines and processors",
      "question": "JSON logs need a Grok parser?",
      "options": ["Yes, always, for every source", "Only on Linux hosts", "Only for error-level logs", "No, JSON is parsed automatically"],
      "correct": 3,
      "explanation": "JSON."
    },
    {
      "topic": "log-management",
      "section": "Pipelines and processors",
      "question": "Integration pipelines for Nginx or Postgres are?",
      "options": ["Not available for most sources", "Available on paid plans only", "Built manually for each source", "Pre-built and applied by source tag"],
      "correct": 3,
      "explanation": "Out of the box."
    },
    {
      "topic": "log-management",
      "section": "Pipelines and processors",
      "question": "Attribute vs facet?",
      "options": ["Attribute: parsed field; facet: filterable/groupable", "They're the same thing with two names", "A facet is a single stored log line", "An attribute is a metric derived from logs"],
      "correct": 0,
      "explanation": "Facets."
    },
    {
      "topic": "log-management",
      "section": "Pipelines and processors",
      "question": "Sensitive Data Scanner does what?",
      "options": ["Detects and redacts values like card numbers", "Indexes every log with sensitive data", "Creates dashboards of sensitive values", "Bills users for each redacted value"],
      "correct": 0,
      "explanation": "Redaction."
    },
    {
      "topic": "log-management",
      "section": "Correlation, access and cost",
      "question": "How do logs link to traces?",
      "options": ["By hostname only, matched on time", "Injected dd.trace_id and dd.span_id", "By timestamp only, within a second", "It isn't possible to link them"],
      "correct": 1,
      "explanation": "Correlation."
    },
    {
      "topic": "log-management",
      "section": "Correlation, access and cost",
      "question": "Why use JSON logging in apps?",
      "options": ["Structured fields parse reliably", "They use smaller fonts in the UI", "Java requires JSON logging", "There's no real reason to use JSON"],
      "correct": 0,
      "explanation": "Structure."
    },
    {
      "topic": "log-management",
      "section": "Correlation, access and cost",
      "question": "Restrict sensitive logs to certain teams?",
      "options": ["It isn't possible to restrict logs", "Log restriction queries and access controls", "Delete the sensitive logs entirely", "Share them publicly with a link"],
      "correct": 1,
      "explanation": "Access."
    },
    {
      "topic": "log-management",
      "section": "Correlation, access and cost",
      "question": "Log indexes with different retention help how?",
      "options": ["No help — retention is always the same", "It makes the Agent collect logs faster", "Datadog requires several indexes per org", "Keep critical logs longer, noisy ones shorter"],
      "correct": 3,
      "explanation": "Cost control."
    },
    {
      "topic": "log-management",
      "section": "Correlation, access and cost",
      "question": "Daily quota on an index does what?",
      "options": ["Deletes the index's archives in S3", "Stops all ingestion for the day", "Nothing — quotas are only advisory", "Stops indexing past a limit to cap cost"],
      "correct": 3,
      "explanation": "Budget."
    },
    {
      "topic": "log-management",
      "section": "Correlation, access and cost",
      "question": "Logging without Limits means?",
      "options": ["Index everything for free, forever", "Ingest everything; choose indexing later", "Send no logs at all until needed", "An unlimited budget for log volume"],
      "correct": 1,
      "explanation": "Concept."
    },
    {
      "topic": "log-management",
      "section": "Tailing log files",
      "question": "Config to tail /var/log/app/*.log?",
      "options": ["logs: type file, path /var/log/app/*.log, service, source", "api_key set in datadog.yaml, and nothing else", "A cron job that copies the files to Datadog", "It isn't possible to tail files with the Agent"],
      "correct": 0,
      "explanation": "File logs.",
      "code": "logs:\n  - type: file\n    path: /var/log/app/*.log\n    service: order-service\n    source: java"
    },
    {
      "topic": "log-management",
      "section": "Tailing log files",
      "question": "Where does that config go?",
      "options": ["/etc/hosts on the machine", "application.properties in the app", "pom.xml in the project", "conf.d/<name>.d/conf.yaml"],
      "correct": 3,
      "explanation": "Check config."
    },
    {
      "topic": "log-management",
      "section": "Tailing log files",
      "question": "Agent can't read the log file. Likely cause?",
      "options": ["dd-agent user lacks file permissions", "The wrong colour in the UI", "A slow network connection", "A billing limit on the account"],
      "correct": 0,
      "explanation": "Permissions."
    },
    {
      "topic": "log-management",
      "section": "Tailing log files",
      "question": "Multi-line Java stack traces need what?",
      "options": ["A multi_line log_processing_rules pattern", "Nothing — Datadog joins the lines itself", "A bigger JVM heap for the app's logger", "A Grok parser rule, and nothing else"],
      "correct": 0,
      "explanation": "Multi-line."
    },
    {
      "topic": "log-management",
      "section": "Tailing log files",
      "question": "Why set source: java on log config?",
      "options": ["YAML requires a source key", "It's decoration in the UI", "Applies the right integration pipeline", "There's no real reason to set it"],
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
      "options": ["%{word:level} order %{integer:order_id} failed", "ERROR order %{word:order_id} failed now", "%{data:all} order %{data:id} failed here", "level=%{word} id=%{integer} has failed"],
      "correct": 0,
      "explanation": "Rule."
    },
    {
      "topic": "log-management",
      "section": "A Grok parsing rule",
      "question": "How do you test a Grok rule?",
      "options": ["Deploy it to production and watch", "Guess, and fix it if it fails later", "It isn't possible to test rules", "Use sample logs in the parser editor"],
      "correct": 3,
      "explanation": "Samples."
    },
    {
      "topic": "log-management",
      "section": "Hands-on lab: the full log pipeline",
      "question": "Lab order?",
      "options": ["Delete old logs first, then build dashboards", "Only build dashboards from the raw logs", "Nothing — logs are only read in this lab", "Ship, Grok, remap, facet, metric, filter"],
      "correct": 3,
      "explanation": "Pipeline."
    },
    {
      "topic": "log-management",
      "section": "Hands-on lab: the full log pipeline",
      "question": "Lab: log-based metric counts?",
      "options": ["Errors per service", "CPU usage per host", "Disk usage per host", "DNS lookups per minute"],
      "correct": 0,
      "explanation": "Metric."
    },
    {
      "topic": "log-management",
      "section": "Hands-on lab: the full log pipeline",
      "question": "Lab: exclusion filter target?",
      "options": ["Health-check and debug logs", "Error logs from every service", "Payment logs from checkout", "Security logs from auth"],
      "correct": 0,
      "explanation": "Noise."
    },
    {
      "topic": "log-management",
      "section": "Why should you know this?",
      "question": "Why do log skills matter in SRE work?",
      "options": ["Logs often hold the exact error in an incident", "They don't matter much for SRE work", "Only for billing and cost investigations", "There's no real reason they would matter"],
      "correct": 0,
      "explanation": "Detail."
    },
    {
      "topic": "log-management",
      "section": "Why should you know this?",
      "question": "Biggest log mistake teams make?",
      "options": ["Using JSON for application logs", "Using pipelines to parse logs", "Indexing everything and overspending", "Using facets on common fields"],
      "correct": 2,
      "explanation": "Cost."
    },

    // 2026-12-12: replacement set.
    {"topic":"dashboards","section":"Design rules","question":"What is the main design problem with this dashboard plan?","options":["It serves three audiences at once, which causes clutter","It has no template variables, so it can't switch env","Its SLO row should be moved to the very bottom","It needs a heatmap row before it can be useful"],"correct":0,"explanation":"The first design rule is one audience per dashboard (on-call, team lead or executive); mixing them produces clutter. Splitting it into separate dashboards fixes that before anything else.","code":"Dashboard: \"Payments - Everything\"\nRow 1  SLO status and error budget for the quarter   (for the CFO)\nRow 2  CPU, memory and disk per host, 24 widgets      (for on-call)\nRow 3  Tickets closed per sprint by engineer          (for the team lead)\nRow 4  p95 latency per endpoint, 18 widgets           (for on-call)\nRow 5  Monthly revenue trend                          (for the CFO)\nTemplate variables: none\nOwner: platform team"},
    {"topic":"dashboards","section":"Design rules","question":"Which change brings this on-call dashboard in line with the design rules?","options":["Change every widget to a different time range","Delete row 5, because row 3 already covers it","Move row 5 to the top and keep the detail rows below it","Replace rows 1 and 2 with a single Notes widget"],"correct":2,"explanation":"Dashboards read top to bottom from summary to detail: the first row is the golden signals and SLO status, and the lower rows break down by endpoint, host and dependency.","code":"Dashboard: \"Checkout: On-call\"\nRow 1  CPU % per host (12 timeseries)\nRow 2  JVM heap per host (12 timeseries)\nRow 3  Slowest endpoints (top list)\nRow 4  Dependency latency: DB, Redis, payment API\nRow 5  Requests/sec, error %, p95 latency, SLO status\nTime range: past 1 hour on every widget\nUnits: ms for latency on every widget\nAudience: on-call engineers only"},
    {"topic":"dashboards","section":"Design rules","question":"How many of these widgets break the \"same time range, units and colors\" rule?","options":["One: only W3","Two: W2 and W3","Three: W2, W3 and W4","Four: W2, W3, W4 and W6"],"correct":2,"explanation":"W2 uses seconds while the others use ms, W3 uses a different time range, and W4 draws errors green although red should mean bad everywhere. W1, W5 and W6 follow the rule.","code":"Dashboard time range: past 4 hours\nW1  p95 latency (ms)       past 4 hours   errors drawn red\nW2  p95 latency (s)        past 4 hours   errors drawn red\nW3  error %                past 15 min    errors drawn red\nW4  error % by endpoint    past 4 hours   errors drawn green\nW5  requests/sec           past 4 hours   errors drawn red\nW6  p95 latency by host    past 4 hours   (ms)\nAudience: on-call engineers only"},
    {"topic":"dashboards","section":"Design rules","question":"What is the best fix for this list of dashboards?","options":["Export all 40 copies weekly as PDF to keep them in sync","Add a Notes widget to each copy listing the other 39","Keep the copies and assign one owner per dashboard","One dashboard with $env, $service and $region variables"],"correct":3,"explanation":"Template variables turn one dashboard into hundreds (the \"single pane of glass\" trick), so a single dashboard with $env, $service and $region replaces all 40 copies and their drift.","code":"Dashboards in the \"Services\" folder:\n  orders-prod-us        orders-prod-eu        orders-staging\n  payments-prod-us      payments-prod-eu      payments-staging\n  inventory-prod-us     inventory-prod-eu     inventory-staging\n  ... 31 more, all with the same 14 widgets\nLast week: one more widget was added to 9 of the 40 copies only\nAudience for every copy: on-call engineers\nOwner: platform team"},
    {"topic":"dashboards","section":"Why should you know this?","question":"Which addition would have let the on-call engineer see the cause in seconds?","options":["A top list of the busiest hosts by CPU usage","A second copy of the error % timeseries widget","Deploy events overlaid on the timeseries widgets","A heatmap showing the spread of request latency"],"correct":2,"explanation":"Deploy events as overlays put the release marker right on the graph, which is the lesson's first use case: errors spiked right after a deploy marker, visible in five seconds.","code":"Incident notes, checkout-service\n14:00  error % = 0.3\n14:02  v2.4.0 rolled out to prod\n14:03  error % = 6.8, p95 latency 220 ms -> 1,900 ms\n14:05  on-call opens the service dashboard, sees the spike\n14:24  on-call finally finds the release in the chat history\n14:26  rollback started\nDashboard has: requests/sec, error %, p95 latency timeseries"},
    {"topic":"dashboards","section":"Widget types worth knowing","question":"Which widget answers this request best?","options":["An SLO widget showing status and error budget left","A timeseries of p95 latency per service","A monitor summary of the alerts firing now","A heatmap of the latency spread per service"],"correct":0,"explanation":"The SLO widget shows status and error budget left, which is what an executive needs rather than 30 timeseries graphs (the lesson's third use case).","code":"From: VP Engineering\nTo: SRE team\nSubject: quarterly review\n\n\"I don't need the graphs. For each customer-facing\nservice I want to know whether we are meeting our\nreliability promise and how much room we have left\nbefore we break it this quarter.\""},
    {"topic":"dashboards","section":"Widget types worth knowing","question":"Which mapping of request to widget is correct?","options":["R1 timeseries, R2 table, R3 heatmap, R4 monitor summary","R1 query value, R2 heatmap, R3 top list, R4 monitor summary","R1 query value, R2 top list, R3 timeseries, R4 table","R1 query value, R2 top list, R3 heatmap, R4 monitor summary"],"correct":3,"explanation":"Query value is one big number, top list shows the worst endpoints, heatmap/distribution shows the latency spread and outliers rather than an average, and monitor summary shows which alerts are firing.","code":"Requests from the on-call team:\n  R1  \"What is the error rate right now, as one number?\"\n  R2  \"Which five endpoints are the slowest?\"\n  R3  \"Are there outliers hidden behind the average latency?\"\n  R4  \"Which alerts are firing at the moment?\"\n\nWidgets available: query value, top list, heatmap,\nmonitor summary, timeseries, table"},
    {"topic":"dashboards","section":"Widget types worth knowing","question":"Which widget would have shown what this graph hides?","options":["A query value showing the current average","A heatmap or distribution of request latency","A top list ranking hosts by average latency","An SLO widget showing the error budget left"],"correct":1,"explanation":"An average can stay flat while a slow tail exists. A heatmap or distribution widget shows the latency spread and outliers, not just an average.","code":"Widget: timeseries, avg latency, checkout-service, past 24h\n  00:00   118 ms\n  06:00   121 ms\n  12:00   119 ms\n  18:00   122 ms\nSupport tickets, same day:\n  \"Checkout sometimes hangs for 4-5 seconds\"   x 37\nError % stayed below 0.2% all day"},
    {"topic":"dashboards","section":"Widget types worth knowing","question":"Which widget fits this requirement?","options":["A table widget listing the services side by side","22 query value widgets, one per service","A service map showing how the services connect","A timeseries with one line per service and metric"],"correct":0,"explanation":"The table widget shows many services side by side. A timeseries with 66 lines would be unreadable, and 22 query values cannot be sorted together.","code":"Requirement for the weekly service review:\n  - 22 services, one row each\n  - columns: requests/sec, error %, p95 latency, owner team\n  - sortable, so the worst service can be put first\n  - no trends needed, just the values for the week\n  - must fit on one screen\nAudience: team leads\nTime range: past 7 days"},
    {"topic":"dashboards","section":"Widget types worth knowing","question":"Which widget answers the on-call engineer's question?","options":["A top list of the slowest endpoints of payment-service","A query value showing payment-service p95 right now","A service map / topology view of the connected services","A monitor summary of the payment-service monitors"],"correct":2,"explanation":"The service map / topology widget shows how services connect, so you can see which dependency is unhealthy and who else depends on it.","code":"Slack, #incident-341\non-call: payment-service p95 is 3 s. Is it us or something\n         we call? We talk to the card API, the fraud\n         service, Postgres and Redis, and I'm not sure\n         which of those inventory-service also calls.\nlead:    put the right widget on the dashboard so we can\n         see the connections and which one is unhealthy.\non-call: ok, adding it to row 3 now"},
    {"topic":"dashboards","section":"Hands-on lab: build a service health dashboard","question":"How does this student's dashboard differ from the lab's layout?","options":["Row 3 should hold a heatmap instead of top lists","Rows 1 and 2 are swapped: query values belong on top","The template variables should be region and host","The overlay should use monitors, not deployments"],"correct":1,"explanation":"In the lab, row 1 is requests/sec, error % and p95 latency as query values, and row 2 is timeseries of the same, keeping summary above detail. Everything else matches.","code":"Dashboard: \"Orders: Service Health\"\nRow 1  timeseries: requests/sec, error %, p95 latency\nRow 2  query values: requests/sec, error %, p95 latency\nRow 3  top list: slowest endpoints\n       + top list: shop.orders.placed by payment_method\nTemplate variables: env, service\nOverlay: deployments (tags:version)\nNotes: \"Healthy = p95 < 300 ms, errors < 1%\""},
    {"topic":"dashboards","section":"Hands-on lab: build a service health dashboard","question":"Using the lab's Notes widget as the definition, which services are healthy?","options":["order, payment and shipping","order, shipping and cart","order, inventory and shipping","order and shipping only"],"correct":3,"explanation":"Both limits are strict. payment-service has errors of exactly 1.0 (not below 1%), inventory-service is over 300 ms and cart-service is exactly 300 ms (not below 300 ms), leaving order and shipping.","code":"Notes widget: \"Healthy = p95 < 300 ms, errors < 1%\"\n\nservice             p95 latency   error %\norder-service       280 ms        0.6\npayment-service     290 ms        1.0\ninventory-service   310 ms        0.2\nshipping-service    120 ms        0.9\ncart-service        300 ms        0.1"},
    {"topic":"dashboards","section":"Hands-on lab: build a service health dashboard","question":"The student switches $service to payment-service. Why does widget W2 not change?","options":["W2 is a query value, which ignores template variables","The env variable must be switched before service works","W2's filter names order-service instead of $service","Template variables apply only to timeseries widgets"],"correct":2,"explanation":"A template variable only affects widgets whose query uses it. W2 hardcodes service:order-service, so it ignores the $service switch; W1 and W3 use $service and follow it.","code":"Template variables: env (default prod), service (default order-service)\n\nW1  requests/sec     filter: env:$env, service:$service\nW2  error %          filter: env:$env, service:order-service\nW3  p95 latency      filter: env:$env, service:$service\n\nStudent changes service: order-service -> payment-service\nW1 and W3 now show payment-service; W2 still shows order-service"},
    {"topic":"dashboards","section":"AI-based monitoring","question":"Which statement about this event is true?","options":["Watchdog flags anomalies like this with no configuration","It cannot be real, because no monitor was configured","Someone must have enabled Watchdog for this endpoint","Bits AI raised it after a user asked it a question"],"correct":0,"explanation":"Watchdog runs automatically and flags anomalies such as latency jumps and error spikes without any configuration, so it found this even with no monitor or dashboard.","code":"Watchdog story\n  service:   payment-service\n  resource:  POST /charge\n  finding:   p95 latency rose from 240 ms to 1.6 s\n  started:   03:12 UTC\n  monitors on this service: none configured\n  dashboards: none mention POST /charge\n  Watchdog settings changed by the team: none"},
    {"topic":"dashboards","section":"AI-based monitoring","question":"What is the best reply to this proposal?","options":["Agree, because Watchdog replaces dashboards fully","Agree, but only once Bits AI is added to the plan","Disagree, because Watchdog needs manual set-up first","Keep the dashboards and use the AI as a second pair of eyes"],"correct":3,"explanation":"The lesson says to use Watchdog and Bits AI as a second pair of eyes, not a replacement for dashboards. Watchdog needs no setup, so the last option is a false reason.","code":"Proposal from a team lead:\n\"Watchdog already finds anomalies by itself, and Bits AI\nanswers questions in plain English. Let's delete our\nservice dashboards and stop maintaining them. If something\nbreaks, we'll just ask Bits AI what happened.\"\nPlan: Pro plan with Bits AI included\nCurrent dashboards: 6, all in use by on-call\nSaving: about 2 hours of upkeep per month"},
    {"topic":"dashboards","section":"Design rules","question":"What should the dashboard owner add to answer this feedback?","options":["More timeseries widgets for each endpoint and host","A Notes widget on what good looks like, plus runbook links","A heatmap widget and a second set of query values","Separate copies of the dashboard for each environment"],"correct":1,"explanation":"Context on a dashboard means deploy overlays, Notes widgets explaining what \"good\" looks like, and links to runbooks. The engineer is missing the definition of good and the next steps.","code":"Feedback from a first-week on-call engineer:\n  \"The p95 graph shows 450 ms. Is that bad?\"\n  \"Error % is 0.8. Should I page someone?\"\n  \"When it IS bad, what am I supposed to do?\"\nDashboard has: golden signals row, breakdown rows,\ntemplate variables, deploy overlay\nNotes widgets: none\nLinks: none"},
    {"topic":"dashboards","section":"Hands-on lab: build a service health dashboard","question":"In the lab's row 3, what does the shop.orders.placed top list show?","options":["Which payment methods had the most orders placed","Which hosts handled the most orders this hour","How order latency is spread across payment methods","Which endpoints were slowest for each payment method"],"correct":0,"explanation":"A top list ranks groups. Grouped by payment_method, it ranks the payment methods by orders placed: card first, voucher last.","code":"Widget: top list\nMetric: shop.orders.placed\nGrouped by: payment_method\nTime range: past 1 hour\n\n  card        820\n  paypal      310\n  apple_pay   144\n  voucher      12"},
    {"topic":"dashboards","section":"Widget types worth knowing","question":"A student rebuilt this top list as a query value. What is lost?","options":["Nothing; both show the per-method counts for the hour","The total, because a query value cannot sum groups","The breakdown and ranking by each payment method","The time range, because query values have no range"],"correct":2,"explanation":"A query value shows one big number (here the total, 1,286). The top list ranked each payment method, which is what row 3 of the lab is for.","code":"Before: top list\n  shop.orders.placed by payment_method\n    card 820 | paypal 310 | apple_pay 144 | voucher 12\n\nAfter: query value\n  shop.orders.placed\n    1,286\n\nThe student says both widgets \"show the same data\"."},
    {"topic":"dashboards","section":"Why should you know this?","question":"Which dashboard question does this layout fail to answer fast?","options":["\"Which roadmap items are planned for next quarter?\"","\"Is the service healthy, and if not, where is it broken?\"","\"How long are GC pauses on each pod right now?\"","\"What is the Kafka consumer lag at the moment?\""],"correct":1,"explanation":"A good dashboard answers one question fast: is my service healthy, and if not, where is it broken? Here the health signals are buried in row 4, below the details.","code":"Dashboard: \"inventory-service\"\nRow 1  Notes: team history and roadmap\nRow 2  Kafka consumer metrics (14 widgets)\nRow 3  JVM GC pause timeseries per pod (16 widgets)\nRow 4  Error %, p95 latency (scroll needed)\nTime range and units: consistent\nDeploy overlay: present\nAudience: on-call engineers"},
    {"topic":"dashboards","section":"Design rules","question":"Which statement about this dashboard review is false?","options":["It follows the \"summary at the top\" rule","One dashboard can cover many services and envs","It gives readers context for what is normal","It breaks the rules by not being for executives"],"correct":3,"explanation":"One audience per dashboard is the rule, and on-call only is a valid audience. The other three statements are true: golden signals and SLO on top, template variables for reuse, and Notes plus overlays for context.","code":"Review of \"Orders: Service Health\"\n  audience: on-call engineers only\n  row 1: requests/sec, error %, p95 latency, SLO status\n  rows 2-4: by endpoint, by host, by dependency\n  units: ms everywhere; red = bad everywhere\n  variables: $env, $service, $region\n  context: deploy overlay, Notes widget, runbook links\n  verdict: approved for on-call use"},
    {"topic":"dashboards","section":"Widget types worth knowing","question":"Which widget choice is wrong for its stated purpose?","options":["W1, because timeseries cannot show a 7-day trend","W3, because top lists only rank endpoints","W4, because connections need a service map","W6, because firing alerts need a query value"],"correct":2,"explanation":"A heatmap shows the latency spread and outliers. How services connect is what the service map / topology widget is for. The other widgets match their purpose.","code":"Dashboard plan, checkout-service\n  W1  timeseries      \"traffic over the last 7 days\"\n  W2  query value     \"error % right now\"\n  W3  top list        \"busiest hosts\"\n  W4  heatmap         \"how checkout connects to payment and stock\"\n  W5  SLO             \"error budget left this month\"\n  W6  monitor summary \"which alerts are firing\"\nAudience: on-call engineers"},
    {"topic":"dashboards","section":"Design rules","question":"The same dashboard must serve prod-us, prod-eu and staging for six services. How many dashboards does the design rule call for?","options":["One, switched with $env, $service and $region","Three, one per environment and region pair","Six, one per service with $env and $region","Eighteen, one per service and environment pair"],"correct":0,"explanation":"With identical widgets and one audience, template variables turn one dashboard into all the combinations; that is the single pane of glass trick.","code":"Services: orders, payments, inventory,\n          shipping, cart, search\nEnvironments: prod, staging\nRegions: us, eu (prod only)\nWidgets needed: identical for every combination\nAudience: on-call engineers\nVariables available: $env, $service, $region\nTime range: past 1 hour"},
    {"topic":"dashboards","section":"Hands-on lab: build a service health dashboard","question":"What will the deployments overlay in this lab show on the timeseries widgets?","options":["Three red alert bands wherever a monitor fired","One marker, for the latest version only","A heatmap of latency for each released version","Three event markers where each version was released"],"correct":3,"explanation":"The lab adds an event overlay for deployments using tags:version, so each release appears as a marker on the timeseries, letting you link changes to graph movements.","code":"Overlay settings\n  source: events\n  query:  tags:version\n  shown on: row 2 timeseries\n\nReleases today (order-service):\n  09:40  version 3.1.0\n  13:15  version 3.1.1\n  16:50  version 3.2.0"},
    {"topic":"dashboards","section":"AI-based monitoring","question":"In the lab's final step, why does Watchdog have something to show?","options":["You configured Watchdog rules in the earlier modules","The earlier break-it labs caused anomalies it flags itself","It only shows events from the dashboard you just built","It replays your monitors, so it needs at least one"],"correct":1,"explanation":"Step 6 asks you to open Watchdog and see whether it flagged anything from your earlier break-it labs; it runs automatically, without configuration or monitors.","code":"Your lab history so far:\n  Module: APM          - you added a slow /cpu endpoint\n  Module: Profiler     - you created a memory leak on purpose\n  Module: Logs         - you produced status:error log lines\n  Module: Dashboards   - step 6: \"Open Watchdog\"\nMonitors created that flag these: none\nWatchdog settings changed: none\nTime since the APM lab: 4 days"},
    {"topic":"dashboards","section":"Hands-on lab: build a service health dashboard","question":"Why does the lab start by cloning the out-of-the-box JVM Metrics dashboard?","options":["To study a working layout before building your own","Because cloned dashboards are the only kind you can edit","Because it becomes the final \"Orders\" dashboard itself","Because new dashboards need a clone as a template"],"correct":0,"explanation":"Step 1 is only to look at how a ready-made dashboard is laid out; step 2 then builds Orders: Service Health from scratch.","code":"Lab step 1:\n  \"Clone the out-of-the-box JVM Metrics dashboard\n   and look at how it is laid out.\"\nLab step 2:\n  \"Build 'Orders: Service Health' from scratch.\"\nYour team: no existing dashboards\nYour services: two Spring Boot apps\nDatadog account: 14-day trial"},
    {"topic":"dashboards","section":"Why should you know this?","question":"Why does the lesson say dashboard design matters so much?","options":["Because dashboards are the only place metrics are stored","Because Datadog bills per widget on each dashboard","Because most people experience your monitoring there","Because monitors cannot fire without a dashboard"],"correct":2,"explanation":"The lesson ends its use cases with \"Dashboards are where most people experience your monitoring, so design matters.\""},
    {"topic":"dashboards","section":"Design rules","question":"An on-call engineer is scanning six graphs during an incident. Why does \"red means bad everywhere\" matter here?","options":["It makes the dashboard load faster for every viewer","Problems are recognised at once without reading legends","It is required by Datadog before a widget can be saved","It lets template variables change the widget colours"],"correct":1,"explanation":"Consistent colours mean a reader never has to work out what a colour means on each widget, so problems stand out instantly."},
    {"topic":"dashboards","section":"Design rules","question":"Which statement about template variables is false?","options":["They let one dashboard switch env, service or region","They avoid keeping forty near-identical copies in sync","They only change widgets whose queries use them","They give each viewer a separate copy of the dashboard"],"correct":3,"explanation":"Template variables switch the scope of one shared dashboard; they don't create per-viewer copies. They replace copies, not make them."},
    {"topic":"dashboards","section":"Design rules","question":"A team lead and an on-call engineer both want the same service dashboard changed in different ways. What fits the design rules best?","options":["Merge both wishes into one larger dashboard","Let the on-call engineer's wishes go into rows 4-8","Give each audience its own dashboard for its question","Add a template variable named $audience to switch views"],"correct":2,"explanation":"One audience per dashboard: mixing on-call and team lead views produces clutter, so each gets a dashboard built for its question."},
    {"topic":"dashboards","section":"Widget types worth knowing","question":"You need to see whether p95 latency is trending up over the last week. Why is a query value the wrong widget?","options":["It shows one number, so the trend over time is lost","Query values can't display latency metrics at all","Query values only show values for a single host","It refreshes too slowly to be used for latency"],"correct":0,"explanation":"A query value is one big number (such as the error rate now). Trends over time are what the timeseries widget is for."},
    {"topic":"dashboards","section":"Widget types worth knowing","question":"Why does a heatmap catch problems that an average-latency timeseries misses?","options":["It samples more often than a timeseries widget does","It shows which services connect to the slow service","It ranks hosts so the slowest host is shown first","It shows the spread and outliers, not one averaged line"],"correct":3,"explanation":"Heatmap / distribution widgets show the latency spread and outliers, not just an average, so a slow tail is visible even when the average is flat."},
    {"topic":"dashboards","section":"AI-based monitoring","question":"Which statement about Bits AI is true according to the lesson?","options":["It replaces dashboards for all users on every plan","It answers plain-English questions where your plan has it","It must be trained on your dashboards before use","It flags anomalies on its own with no one asking"],"correct":1,"explanation":"Bits AI can answer questions about your data in plain English where your plan includes it. Flagging anomalies on its own is what Watchdog does."},
    {"topic":"dashboards","section":"AI-based monitoring","question":"Watchdog flagged an error spike that no monitor covered. What does this best illustrate?","options":["AI works as a second pair of eyes next to your setup","Monitors are no longer needed for that service","Watchdog had been configured for that error metric","Dashboards for that service can now be deleted"],"correct":0,"explanation":"Watchdog flags anomalies without configuration, which makes it a useful second pair of eyes; the lesson says it is not a replacement for dashboards."},
    {"topic":"dashboards","section":"Why should you know this?","question":"A company keeps forty copies of the same dashboard, one per service and environment. Which lesson idea removes that work?","options":["Cloning the out-of-the-box JVM Metrics dashboard","Scheduling each copy as a weekly PDF report","One dashboard with template variables for scope","Adding a Notes widget that links the forty copies"],"correct":2,"explanation":"The lesson's second use case: one dashboard with template variables replaces forty copies, one per service and environment."},
    {"topic":"dashboards","section":"Hands-on lab: build a service health dashboard","question":"Which of these is NOT one of the lab's steps for \"Orders: Service Health\"?","options":["Add template variables env and service","Add an SLO widget for every endpoint in row 1","Add an event overlay for deployments (tags:version)","Add a Notes widget defining what healthy means"],"correct":1,"explanation":"The lab's row 1 is requests/sec, error % and p95 latency as query values; it adds env/service variables, a deployments overlay and a Notes widget, but no per-endpoint SLO widgets."},
    {"topic":"dashboards","section":"Design rules","question":"Why do the lower rows of a service dashboard break down by endpoint, host and dependency?","options":["Because the top row should hold raw detail first","Because Datadog orders widget rows alphabetically","To keep executives from needing an SLO widget","To show where it is broken once the top says it is"],"correct":3,"explanation":"Top to bottom is summary to detail: the top row says whether the service is healthy, and the lower rows show where it is broken."},
    {"topic":"dashboards","section":"Widget types worth knowing","question":"Which pairing of widget and use is wrong?","options":["Timeseries: latency and traffic trends","Top list: worst endpoints or busiest hosts","Monitor summary: error budget left on an SLO","Table: many services side by side"],"correct":2,"explanation":"Monitor summary shows which alerts are firing. Status and error budget left is what the SLO widget shows."},
    {"topic":"dashboards","section":"Design rules","question":"Two widgets show p95 latency, one in ms and one in seconds, for different time ranges. What is the real risk?","options":["Readers compare numbers that do not match","The dashboard will fail to save in Datadog","The template variables will stop working","The deploy overlay will hide one of them"],"correct":0,"explanation":"The lesson asks for the same time range, units and colors everywhere; mixed units and windows make readers misjudge what they see."},
    {"topic":"dashboards","section":"Hands-on lab: build a service health dashboard","question":"In the lab, what is row 2 of \"Orders: Service Health\" for?","options":["A top list of the slowest endpoints","A heatmap of latency for each host","The Notes widget and runbook links","Timeseries of the same signals shown in row 1"],"correct":3,"explanation":"Row 1 holds requests/sec, error % and p95 latency as query values; row 2 shows timeseries of the same, so you see the trend behind each number."},
    {"topic":"dashboards","section":"Why should you know this?","question":"An executive asks for \"the reliability picture\". Which response follows the lesson?","options":["Share the on-call dashboard with all 30 timeseries","Show SLO status and error budget, not many graphs","Build a heatmap for each service the company runs","Send the raw logs from the last quarter as a file"],"correct":1,"explanation":"The lesson's third use case: an executive needs SLO status and error budget, not 30 timeseries graphs."},
    {"topic":"dashboards","section":"Widget types worth knowing","question":"During an incident you want the five busiest hosts ranked by CPU. Which widget fits, and why?","options":["A top list, because it ranks groups by a value","A heatmap, because it shows outliers in CPU","A query value, because it shows CPU right now","A service map, because it shows each host's links"],"correct":0,"explanation":"A top list shows the worst endpoints or busiest hosts, ranked."},
    {"topic":"dashboards","section":"Design rules","question":"Why put runbook links on a dashboard rather than only in a wiki?","options":["Datadog refuses to save dashboards without them","They make the dashboard widgets refresh more often","The reader sees what to do next where they spot the problem","They replace the need for monitors on the service"],"correct":2,"explanation":"Links to runbooks are part of the context a dashboard should carry, alongside deploy overlays and Notes widgets."},
    {"topic":"notebooks-and-scheduled-reports","section":"Why should you know this?","question":"Which Datadog tool fits this postmortem best?","options":["A notebook mixing live graphs, traces, logs and text","A new dashboard for the incident with 30 widgets","A scheduled PDF report of the checkout dashboard","A Notes widget on the checkout service dashboard"],"correct":0,"explanation":"The lesson's first use case: after an incident you write a postmortem in a notebook with live graphs, a trace list and logs from the exact time window, with text telling the story.","code":"Postmortem draft, incident #512 (checkout slowdown)\nFormat today: a wiki page with pasted screenshots\nProblems reported by readers:\n  - screenshots show a different time range from the text\n  - nobody can zoom into the graphs or open the traces\n  - the log lines quoted have lost their context\nWanted: live graphs, a trace list and logs from the exact\nincident window, with written explanation between them"},
    {"topic":"notebooks-and-scheduled-reports","section":"Concepts","question":"What is wrong with this investigation notebook?","options":["Cell 3 should be a timeseries, not a trace list","The markdown cells should be removed for readers","Cell 4 shows logs from a different time window","The notebook needs a top list before cell 2"],"correct":2,"explanation":"The lab's log stream comes from the same window as the graph and traces. Cell 4 looks at 14:00-15:00, so its logs can't explain the 10:05 slowdown.","code":"Notebook: \"Investigation: /cpu slowdown\"\nCell 1  markdown: \"p95 on /cpu jumped from 90 ms to 2.1 s\"\nCell 2  timeseries: CPU %          10:00 - 11:00\nCell 3  trace list: resource /cpu  10:00 - 11:00\nCell 4  log stream: order-service  14:00 - 15:00\nCell 5  markdown: root cause, fix, follow-up\nIncident window: 10:05 - 10:40\nAuthor: on-call engineer"},
    {"topic":"notebooks-and-scheduled-reports","section":"Hands-on lab: write an investigation notebook","question":"Compared with the lab, what is missing from this notebook?","options":["A scheduled report cell that emails the notebook","A follow-up item in the conclusion","A second CPU timeseries for a different host","A top list of the slowest endpoints of the day"],"correct":1,"explanation":"The lab's conclusion cell holds the root cause, the fix and the follow-up. Root cause and fix are here, but no follow-up.","code":"Notebook: \"Investigation: /cpu slowdown\"\nCell 1  markdown: what happened and when\nCell 2  timeseries: CPU on order-service\nCell 3  trace list: filtered to /cpu\nCell 4  log stream: same window as cells 2 and 3\nCell 5  markdown: \"Root cause: a regex in /cpu backtracks\"\nCell 6  markdown: \"Fix: replaced the regex, deployed 3.2.1\"\nShared with: the team"},
    {"topic":"notebooks-and-scheduled-reports","section":"Concepts","question":"Which tool should the SRE use for each request?","options":["R1 notebook, R2 dashboard, R3 scheduled report, R4 notebook","R1 dashboard, R2 notebook, R3 notebook, R4 dashboard","R1 dashboard, R2 scheduled report, R3 notebook, R4 notebook","R1 dashboard, R2 notebook, R3 scheduled report, R4 notebook"],"correct":3,"explanation":"Dashboards are for watching (R1), notebooks for investigating and explaining (R2, R4), and scheduled reports email a dashboard to people who never log in (R3).","code":"R1  \"A TV wall screen showing checkout health all day\"\nR2  \"Explain to the team why /search slowed last Tuesday\"\nR3  \"Leadership wants the Orders dashboard every Monday,\n     and they will not log in to Datadog\"\nR4  \"A capacity review with graphs and our conclusions\"\n\nChoices: dashboard, notebook, scheduled report\nEach request gets exactly one choice"},
    {"topic":"notebooks-and-scheduled-reports","section":"Concepts","question":"What should be scheduled to meet this request?","options":["A Datadog login for the Head of Operations each Monday","The investigation notebook emailed as a weekly PDF","A scheduled report of the Orders dashboard as a PDF email","A monitor that pages the Head of Operations weekly"],"correct":2,"explanation":"Scheduled reports email a dashboard as a PDF on a schedule, such as every Monday at 9:00 to leadership. The lesson describes scheduled reports for dashboards, and an incident notebook is not a weekly health summary.","code":"From: Head of Operations\n\"Every Monday at 9:00 I want the weekly health summary\nin my inbox. I don't have a Datadog login and don't\nwant one. I forward it to the board.\"\n\nAssets you have:\n  Dashboard: \"Orders: Service Health\"\n  Notebook:  \"Investigation: /cpu slowdown\""},
    {"topic":"notebooks-and-scheduled-reports","section":"Concepts","question":"Which notebook feature fits this analyst's task?","options":["A spreadsheet-style analysis cell in a notebook","A scheduled report of the logs dashboard","A Notes widget on the service dashboard","A top list widget for each service separately"],"correct":0,"explanation":"Notebook cells can pull logs or metrics into a table where you filter, group and calculate without writing queries, which is exactly this task.","code":"Analyst's task:\n  \"From yesterday's status:error logs, count the errors per\n   service, keep only services with more than 50, and work\n   out each one's share of the total. I don't know the\n   query language and don't want to learn it now.\"\nData: about 4,000 error log lines\nDeadline: today\nAccess: Datadog login, notebooks enabled"},
    {"topic":"notebooks-and-scheduled-reports","section":"Why should you know this?","question":"Why does this capacity review belong in a notebook rather than a dashboard?","options":["Dashboards can't show 90 days of metric data","Notebooks are refreshed faster than dashboards","Finance readers must have a notebook to log in","It mixes metrics with written conclusions to follow"],"correct":3,"explanation":"The lesson's second use case: a capacity review mixes metrics with written conclusions others can follow. Dashboards are for watching; notebooks are for explaining.","code":"Capacity review, Q4 - outline\n  1. Graph: orders per minute, last 90 days\n  2. Text: \"Peak grew 38% since September\"\n  3. Graph: CPU of the order-service pods\n  4. Text: \"At this growth we hit 80% CPU by February\"\n  5. Text: \"Recommendation: add 2 pods in January\"\nReaders: engineering managers, finance\nReview date: first Monday of January"},
    {"topic":"notebooks-and-scheduled-reports","section":"Hands-on lab: write an investigation notebook","question":"Which cell of this notebook does not fit the lab's investigation?","options":["Cell 2, because the lab uses a heatmap of CPU","Cell 3, because the trace list should be filtered to /cpu","Cell 4, because log streams don't belong in notebooks","Cell 5, because conclusions go in a separate ticket"],"correct":1,"explanation":"The lab's trace list is filtered to /cpu, the endpoint under investigation. Traces for /checkout won't show where /cpu spent its time.","code":"Notebook: \"Investigation: /cpu slowdown\"\nCell 1  markdown: what happened, when, who noticed\nCell 2  timeseries: CPU of order-service, 09:00 - 10:00\nCell 3  trace list: filtered to /checkout, 09:00 - 10:00\nCell 4  log stream: order-service, 09:00 - 10:00\nCell 5  markdown: root cause, fix and follow-up\nIncident: /cpu p95 rose to 2.4 s at 09:12\nOther endpoints: normal all hour"},
    {"topic":"notebooks-and-scheduled-reports","section":"Hands-on lab: write an investigation notebook","question":"Where does the lab set up the weekly scheduled report?","options":["On the Orders: Service Health dashboard","On the investigation notebook you just wrote","On a log pipeline for order-service logs","On the Watchdog page for order-service"],"correct":0,"explanation":"The lab's step 3 is \"On your Orders dashboard, set up a weekly scheduled report to your own email.\" Scheduled reports deliver dashboards.","code":"Lab, last step (your notes):\n  \"Set up a weekly scheduled report to my own email.\"\nAssets after the lab:\n  Dashboard: \"Orders: Service Health\"\n  Notebook:  \"Investigation: /cpu slowdown\"\n  Monitors:  none yet\nRecipient: you\nFrequency: weekly"},
    {"topic":"notebooks-and-scheduled-reports","section":"Concepts","question":"Which statement about this plan is false?","options":["A, because dashboards are for watching live services","B, because notebooks explain what happened in incidents","D, because dashboards, not notebooks, are for watching","C, because scheduled reports reach people who don't log in"],"correct":2,"explanation":"Dashboards are for watching; notebooks are for investigating and explaining. They complement each other, so D is the false (wrong) part of the plan.","code":"Team plan for the next on-call process:\n  A. The live wallboard will be the checkout dashboard.\n  B. Each incident gets a notebook with graphs and text.\n  C. Leadership gets the dashboard as a PDF on Mondays.\n  D. Notebooks replace dashboards, so the wallboard will\n     be a notebook too.\nOwner: SRE team\nStart date: next sprint"},
    {"topic":"notebooks-and-scheduled-reports","section":"Concepts","question":"A manager asks why the postmortem notebook \"still looks fresh\" weeks later. Which part of this notebook explains that?","options":["It was exported to PDF when the incident ended","Its cells are live graphs, traces and logs","It is refreshed by a scheduled report every week","Its markdown cells copy the data at save time"],"correct":1,"explanation":"Notebooks mix live graphs and text, so the evidence cells stay real Datadog data you can zoom into and open, unlike pasted screenshots.","code":"Notebook: \"Postmortem #512\"\nCell 1  markdown: summary and impact\nCell 2  timeseries: error % for checkout, 14:00 - 14:40\nCell 3  trace list: POST /checkout, 14:00 - 14:40\nCell 4  log stream: status:error, same window\nCell 5  markdown: root cause, fix, follow-ups\nOpened again: 3 weeks after the incident\nGraphs, traces and logs still clickable: yes"},
    {"topic":"notebooks-and-scheduled-reports","section":"Why should you know this?","question":"What does this Monday email show?","options":["A notebook shared by a team member by hand","A monitor alert sent to the leadership channel","A Watchdog story about last week's anomalies","A scheduled report of a dashboard sent as a PDF"],"correct":3,"explanation":"Scheduled reports email a dashboard as a PDF on a schedule, here every Monday at 9:00, to people who never log in.","code":"From: Datadog\nTo: leadership@shop.example\nSubject: Orders: Service Health - weekly report\nSent: Monday 09:00\nAttachment: Orders_Service_Health.pdf\n  requests/sec, error %, p95 latency (past 7 days)\n  plus a top list of the slowest endpoints\nRecipients with a Datadog login: 0 of 4"},
    {"topic":"notebooks-and-scheduled-reports","section":"Concepts","question":"Why is this a poor use of a scheduled report?","options":["Scheduled reports can only be sent to a single recipient","Reports can only be made from notebooks, not dashboards","On-call should watch the live dashboard; reports are for non-users","PDF reports are limited to executives on the leadership plan"],"correct":2,"explanation":"Dashboards are for watching; scheduled reports exist so leaders and stakeholders who will not log in get something easy to read and forward. On-call engineers can watch the dashboard live.","code":"Scheduled report\n  dashboard: \"Checkout: On-call\"\n  recipients: on-call rotation (8 engineers)\n  frequency: every 5 minutes, 24/7\n  format: PDF\nGoal stated in the ticket:\n  \"so on-call can watch checkout health live\"\nEvery on-call engineer has a Datadog login"},
    {"topic":"notebooks-and-scheduled-reports","section":"Hands-on lab: write an investigation notebook","question":"Put the lab's notebook cells in order.","options":["R, T, P, U, Q","T, R, P, U, Q","R, P, T, U, Q","R, T, U, P, Q"],"correct":0,"explanation":"The lab adds a markdown cell explaining what happened, then a CPU timeseries, a trace list filtered to /cpu, a log stream from the same window, and finally the conclusion cell.","code":"Cells written by a student, out of order:\n  P  trace list filtered to /cpu\n  Q  conclusion: root cause, fix, follow-up\n  R  markdown: what happened\n  T  timeseries of CPU\n  U  log stream from the same window\nNotebook title: \"Investigation: /cpu slowdown\"\nThe lab adds the cells top to bottom"},
    {"topic":"notebooks-and-scheduled-reports","section":"Concepts","question":"Which statement about this notebook analysis is true?","options":["It only works after a scheduled report is created","It requires a dashboard to be open alongside it","It can only use metrics, so the logs here are copied","It was built by grouping and calculating, no query needed"],"correct":3,"explanation":"Spreadsheet-style analysis lets a notebook cell pull logs or metrics into a table where you filter, group and calculate without writing queries.","code":"Notebook cell: analysis (table)\n  source: logs, status:error, past 24h\n  group by: service\n  calculated column: share = count / total\n  filter: count > 50\nResult:\n  payment-service   612   51%\n  order-service     420   35%"},
    {"topic":"notebooks-and-scheduled-reports","section":"Why should you know this?","question":"The team writes this note after every incident. What would a notebook improve most?","options":["It would page Sam automatically when CPU goes high","It would tell the story with the live evidence inline","It would email the ticket to leadership on Mondays","It would remove the need for a root cause section"],"correct":1,"explanation":"Notebooks mix live graphs and text, so an investigation tells a story others can follow, with the graphs, traces and logs from the exact window instead of vague notes.","code":"Ticket comment on INC-77:\n  \"CPU went high around 10ish, some traces were slow,\n   the logs had errors. Fixed by restart. -- Sam\"\nQuestions from readers a month later:\n  \"Which host? What time exactly? Which traces?\"\n  \"Which errors? Was the restart the real fix?\"\nAttachments: none\nTime spent writing it: 2 minutes"},
    {"topic":"notebooks-and-scheduled-reports","section":"Concepts","question":"A stakeholder replies to a scheduled report. What does the reply show?","options":["The report works as meant: easy to read and forward","The board needs Datadog logins to open the PDF","The CFO must be given a notebook instead of the PDF","The report should be changed to a live dashboard link"],"correct":0,"explanation":"Scheduled reports give leaders and stakeholders who will not log in something easy to read and forward; adding the CFO as a recipient is all that's needed.","code":"Re: Orders: Service Health - weekly report\n\"Thanks - I forwarded this to the board. Nobody there\nhas Datadog access, but the PDF was easy to read.\nCould you also send it to our CFO each Monday?\"\n\nReport settings:\n  frequency: weekly, Monday 09:00\n  recipients: COO"},
    {"topic":"notebooks-and-scheduled-reports","section":"Hands-on lab: write an investigation notebook","question":"Which conclusion cell matches the lab's instructions?","options":["Option A","Option B","Option C","Option D"],"correct":1,"explanation":"The lab's conclusion cell holds the root cause, the fix and the follow-up. Only B has all three.","code":"Option A: \"CPU was high. Closed.\"\nOption B: \"Root cause: unbounded loop in /cpu handler.\n           Fix: loop bound added, v3.2.1 deployed.\n           Follow-up: add a p95 monitor on /cpu (owner Ana).\"\nOption C: \"See the graphs above.\"\nOption D: \"Fix: restarted the pods.\n           Follow-up: none.\"\nThe lab names three parts for this cell."},
    {"topic":"notebooks-and-scheduled-reports","section":"Concepts","question":"Which item in this runbook draft is better kept on a dashboard than in a notebook?","options":["Item 1, the text on telling outages apart","Item 4, the all-day TV wall screen","Item 3, the steps to switch provider","Item 5, the people to call and when"],"correct":1,"explanation":"Runbooks are a notebook use (investigating and explaining), but a screen watched all day is a dashboard job: dashboards are for watching.","code":"Runbook notebook: \"Payment API errors\"\n  1. text: how to tell a card API outage from our bug\n  2. graph: payment errors by card network, last 1h\n  3. text: steps to switch to the backup provider\n  4. wallboard: \"show this on the office TV all day\"\n  5. text: who to call and when\nOwner: payments team\nLast reviewed: last month"},
    {"topic":"notebooks-and-scheduled-reports","section":"Concepts","question":"Which change makes this scheduled report match the lesson's example?","options":["Turn it into a notebook and share the link daily","Send it as raw log exports instead of a PDF","Remove the PDF and ask leadership to log in","Change the schedule to every Monday at 9:00"],"correct":3,"explanation":"The lesson's example is a dashboard emailed as a PDF every Monday at 9:00 to leadership; the schedule should match how readers use it.","code":"Scheduled report\n  dashboard: \"Orders: Service Health\"\n  format: PDF\n  frequency: daily at 02:00\n  recipients: leadership@shop.example\nFeedback from leadership:\n  \"We read it in our Monday 9:00 meeting, not daily.\n   The daily mails just pile up.\""},
    {"topic":"notebooks-and-scheduled-reports","section":"Why should you know this?","question":"Which lesson use case does this request match?","options":["Writing a postmortem with live graphs and logs","A capacity review mixing metrics and conclusions","A weekly health summary for leadership by email","Giving on-call a dashboard to watch during incidents"],"correct":2,"explanation":"Use case 3: leadership wants a weekly health summary in their inbox without logging into Datadog, which is what scheduled reports do.","code":"Slack, #sre\n  director: \"I want a weekly view of how our services\n             are doing, in my inbox. I'm never going to\n             log into Datadog, so don't send me links.\"\n  sre:      \"On it.\"\nAvailable: dashboards, notebooks, monitors, logs\nDirector's Datadog account: none\nFrequency wanted: weekly"},
    {"topic":"notebooks-and-scheduled-reports","section":"Hands-on lab: write an investigation notebook","question":"What will the log stream cell in this notebook show?","options":["The 23 lines from 10:12 and 10:31","All 30 error lines, from 09:58 to 11:02","Only the 9 lines from 10:31","The 7 lines from 09:58 and 11:02"],"correct":0,"explanation":"The log stream uses the same 10:05-10:40 window, so only the 10:12 (14) and 10:31 (9) lines appear: 23 in all.","code":"Notebook: \"Investigation: /cpu slowdown\"\nCell 2 timeseries:  CPU, order-service,       10:05 - 10:40\nCell 3 trace list:  /cpu,                     10:05 - 10:40\nCell 4 log stream:  service:order-service status:error\n                    time: same window as cells 2 and 3\nLogs in Datadog for order-service status:error:\n  09:58  2 lines     10:12  14 lines\n  10:31  9 lines     11:02  5 lines"},
    {"topic":"notebooks-and-scheduled-reports","section":"Concepts","question":"Why is this notebook hard for others to follow?","options":["It uses timeseries cells instead of query values","It has not been set up as a scheduled report","It needs template variables before it can be read","It has no text, so the evidence tells no story"],"correct":3,"explanation":"Notebooks are for explaining: they mix live graphs and text so an investigation tells a story. With no markdown cells or conclusions, it is just a pile of graphs.","code":"Notebook: \"Q4 latency\"\nCell 1  timeseries: p95 latency, 10 services\nCell 2  timeseries: CPU, 40 hosts\nCell 3  trace list: all services\nCell 4  log stream: all services\nCell 5  timeseries: memory, 40 hosts\nMarkdown cells: none\nOwner: unknown"},
    {"topic":"notebooks-and-scheduled-reports","section":"Concepts","question":"Leadership opened the \"Q4 latency\" notebook link and asked to \"just get the summary weekly\". What do you set up?","options":["A weekly reminder to log in and open the notebook","A weekly scheduled report of the Executive: SLOs dashboard","A notebook analysis cell that groups by service","A new on-call dashboard with all the notebook graphs"],"correct":1,"explanation":"Scheduled reports email a dashboard as a PDF on a schedule to people who will not log in; current health is a dashboard job, not a notebook about one past investigation.","code":"Leadership requirements:\n  - weekly, in their inbox\n  - no Datadog login\n  - easy to read and forward to the board\n  - shows current health, not one past incident\nAssets:\n  Dashboard: \"Executive: SLOs\"\n  Notebook:  \"Q4 latency\""},
    {"topic":"notebooks-and-scheduled-reports","section":"Hands-on lab: write an investigation notebook","question":"What is the first cell of the lab notebook for?","options":["Explaining what happened, so the evidence has context","Listing the people on call for the next month","Holding the weekly scheduled report settings","Showing the error budget of every SLO"],"correct":0,"explanation":"The lab starts with a markdown cell explaining what happened; the graph, traces and logs then back it up, and the conclusion closes it.","code":"Notebook: \"Investigation: /cpu slowdown\"\nCell 1  ??? (to be written)\nCell 2  timeseries of CPU\nCell 3  trace list filtered to /cpu\nCell 4  log stream from the same window\nCell 5  conclusion: root cause, fix, follow-up\nReader: someone who missed the incident\nCell 1 type: markdown"},
    {"topic":"notebooks-and-scheduled-reports","section":"Concepts","question":"An analyst wants this table but doesn't write queries. Where in Datadog can it be built?","options":["In a scheduled report's email settings","In a log pipeline's category processor","In a spreadsheet-style notebook analysis cell","In a top list widget on a dashboard"],"correct":2,"explanation":"Notebook cells can pull logs or metrics into a table where you filter, group and calculate without writing queries.","code":"Wanted table (from metrics, past 30 days):\n  service           avg CPU   max CPU   pods\n  order-service       41%       88%       6\n  payment-service     35%       71%       4\n  search-service      62%       97%       8\nSteps: pull metrics, group by service,\ncalculate avg and max, filter to 3 services\nAnalyst's Datadog access: read-only login"},
    {"topic":"notebooks-and-scheduled-reports","section":"Concepts","question":"Which statement about notebooks and dashboards is true?","options":["Notebooks are for watching; dashboards are for explaining","Dashboards are for watching; notebooks are for explaining","Notebooks can only hold text, so graphs live on dashboards","Dashboards and notebooks are two names for the same thing"],"correct":1,"explanation":"The lesson's core contrast: dashboards are for watching; notebooks are for investigating and explaining (incident timelines, capacity reviews, runbooks)."},
    {"topic":"notebooks-and-scheduled-reports","section":"Concepts","question":"Which of these is NOT a notebook use named in the lesson?","options":["Incident timelines","Capacity reviews","Runbooks","An all-day wallboard"],"correct":3,"explanation":"The lesson lists incident timelines, capacity reviews and runbooks as notebook uses. A wallboard is for watching, which is a dashboard's job."},
    {"topic":"notebooks-and-scheduled-reports","section":"Concepts","question":"Why are scheduled reports sent as PDFs by email?","options":["PDFs can be edited by the recipients like notebooks","Datadog dashboards cannot be viewed in a web browser","Readers without logins get something easy to read and forward","Email is the only way monitors can notify anyone"],"correct":2,"explanation":"Leaders and stakeholders who will not log in get something easy to read and forward."},
    {"topic":"notebooks-and-scheduled-reports","section":"Why should you know this?","question":"Why does an investigation \"tell a story\" better in a notebook than on a dashboard?","options":["Notebooks put written explanation between live graphs","Notebooks refresh their data more often than dashboards","Dashboards can't show traces or logs at all","Notebooks hide every graph until a reader asks for it"],"correct":0,"explanation":"Notebooks mix live graphs and text, so an investigation tells a story; dashboards are built for watching."},
    {"topic":"notebooks-and-scheduled-reports","section":"Concepts","question":"An engineer says \"spreadsheet-style analysis means exporting logs to Excel\". What is wrong with that?","options":["Nothing; that is exactly how the lesson describes it","It only works on metrics and never on log data","It needs a scheduled report to produce the table","The analysis happens inside a notebook cell, no export"],"correct":3,"explanation":"Notebook cells pull logs or metrics into a table where you filter, group and calculate, all inside the notebook and without writing queries."},
    {"topic":"notebooks-and-scheduled-reports","section":"Hands-on lab: write an investigation notebook","question":"Why does the lab's notebook keep the graph, traces and logs in the same time window?","options":["Notebooks reject cells with different time ranges","So each piece of evidence describes the same moment","Because scheduled reports need one time range","To keep the notebook small enough to send by email"],"correct":1,"explanation":"Evidence from the exact incident window lines up: the CPU graph, the /cpu traces and the logs all describe the same slowdown."},
    {"topic":"notebooks-and-scheduled-reports","section":"Concepts","question":"Who are scheduled reports mainly for, according to the lesson?","options":["Leaders and stakeholders who will not log in","On-call engineers watching a live incident","Analysts building tables without writing queries","Developers debugging a single slow trace"],"correct":0,"explanation":"Scheduled reports deliver dashboards to people who never log in, for example leadership every Monday at 9:00."},
    {"topic":"notebooks-and-scheduled-reports","section":"Why should you know this?","question":"A team only ever uses dashboards. Which need will they struggle with most?","options":["Seeing at a glance whether checkout is healthy now","Switching one view between services and envs","Writing up why last week's incident happened","Showing which alerts are firing right now"],"correct":2,"explanation":"Dashboards are for watching; explaining an incident (a postmortem with graphs, traces, logs and conclusions) is what notebooks are for."},
    {"topic":"notebooks-and-scheduled-reports","section":"Hands-on lab: write an investigation notebook","question":"In the lab, which three kinds of evidence sit between the opening and closing text cells?","options":["A query value, an SLO widget and a monitor summary","A CPU timeseries, a /cpu trace list and a log stream","A heatmap, a service map and a top list of hosts","A log pipeline, a Grok rule and a status remapper"],"correct":1,"explanation":"The lab adds a timeseries of CPU, a trace list filtered to /cpu and a log stream from the same window, between the opening markdown cell and the conclusion."},
    {"topic":"notebooks-and-scheduled-reports","section":"Concepts","question":"What does a scheduled report deliver?","options":["A copy of a notebook as an editable document","A list of the monitors that fired last week","A live link that needs a Datadog login to open","A dashboard as a PDF on a set schedule by email"],"correct":3,"explanation":"Dashboards can be emailed as a PDF on a schedule, for example every Monday at 9:00 to leadership."},
    {"topic":"notebooks-and-scheduled-reports","section":"Concepts","question":"Which pairing of need and tool is wrong?","options":["Postmortem with live evidence: notebook","Weekly summary for leadership: scheduled report","Grouping error logs without queries: scheduled report","Live service health on a TV: dashboard"],"correct":2,"explanation":"Grouping and calculating on logs without writing queries is spreadsheet-style analysis in a notebook cell, not a scheduled report."},
    {"topic":"notebooks-and-scheduled-reports","section":"Why should you know this?","question":"Why might a capacity review lose its value as a dashboard?","options":["The written conclusions others need would be missing","Dashboards cannot show metrics older than one day","Dashboards cannot be shared with engineering managers","Capacity metrics can only be shown in notebooks"],"correct":0,"explanation":"A capacity review mixes metrics with written conclusions others can follow; notebooks are built for that explanation, dashboards for watching."},
    {"topic":"notebooks-and-scheduled-reports","section":"Concepts","question":"Which statement about notebooks is false?","options":["They can hold live graphs, trace lists and log streams","They can pull logs or metrics into tables for analysis","They are suited to postmortems and capacity reviews","They are best for watching a service's health live"],"correct":3,"explanation":"Watching live health is the dashboard's job; the other three statements describe notebooks as the lesson does."},
    {"topic":"log-management","section":"Ingest vs index","question":"After this exclusion filter is added, how many logs a day are ingested and how many indexed?","options":["10,000,000 ingested and 6,000,000 indexed","6,000,000 ingested and 6,000,000 indexed","10,000,000 ingested and 5,000,000 indexed","6,000,000 ingested and 5,000,000 indexed"],"correct":0,"explanation":"An exclusion filter on an index stops logs from being indexed, but every log is still ingested. Only the 4M health checks are excluded; the debug logs are still indexed.","code":"order-service logs per day: 10,000,000\n  GET /actuator/health        4,000,000   (40%)\n  debug                       1,000,000\n  everything else             5,000,000\n\nIndex \"main\" exclusion filters:\n  1. drop GET /actuator/health   (100%)\n\nNo other filters or indexes"},
    {"topic":"log-management","section":"Ingest vs index","question":"Which statement about this setup is true?","options":["The metric is empty, because the logs were excluded","The logs are no longer ingested, so no cost remains","The metric still counts them though search shows none","Excluded logs are deleted before the pipeline runs"],"correct":2,"explanation":"Exclusion filters drop logs from indexing while still letting you generate metrics from them. They are not searchable, but they are still ingested and counted.","code":"Index \"main\"\n  exclusion filter: drop GET /actuator/health (100%)\n\nGenerate metrics:\n  shop.health.checks   count of logs matching\n                       GET /actuator/health, by service\n\nLogs > Explorer search: GET /actuator/health\n  result: 0 logs"},
    {"topic":"log-management","section":"Tailing log files","question":"The Agent tails nothing. Given this config and status, what is the fix?","options":["Change type: file to type: tcp so it listens instead","Give the dd-agent user read access to the log folder","Rename the path to /var/log/shop/order-service.log","Change source: java to source: order-service"],"correct":1,"explanation":"The lesson says to tell the Agent to tail the files in conf.d/java.d/conf.yaml and give the dd-agent user read access to the folder. Here only the shop user can read it.","code":"# conf.d/java.d/conf.yaml\nlogs:\n  - type: file\n    path: /var/log/shop/*.log\n    service: order-service\n    source: java\n\n$ ls -ld /var/log/shop\ndrwx------ 2 shop shop 4096 Dec 12 09:00 /var/log/shop\nAgent status: java  Status: Error  permission denied"},
    {"topic":"log-management","section":"Pipelines and processors","question":"Why do these logs skip the Java pipeline's Grok parser?","options":["The path wildcard *.log does not match any file","The service name must equal the pipeline name","Grok parsers only run on logs that are already JSON","The logs arrive as source:python, so the filter misses"],"correct":3,"explanation":"A pipeline matches logs by its filter (here source:java). The Agent tags these logs source:python, so the pipeline and its processors never touch them.","code":"# conf.d/java.d/conf.yaml\nlogs:\n  - type: file\n    path: /var/log/shop/*.log\n    service: order-service\n    source: python\n\nPipeline \"Java apps\"\n  filter: source:java\n  processors: Grok parser, status remapper"},
    {"topic":"log-management","section":"A Grok parsing rule","question":"Which attributes does the rule extract from this log line?","options":["order_id = 1307 and duration = 5521","order = 5521 and duration_ms = 1307","order_id = 5521 and duration = 1307","payment_failed = 5521 and duration = 1307"],"correct":2,"explanation":"Each %{integer:name} matcher stores the number at that place as an attribute with that name: order_id gets 5521 and duration gets 1307. payment_failed is the rule's name, not an attribute.","code":"Rule:\npayment_failed Payment failed for order %{integer:order_id} in %{integer:duration} ms\n\nLog line:\nPayment failed for order 5521 in 1307 ms\n\nPipeline: \"Java apps\", filter source:java\nLog source: java\nOther processors: none"},
    {"topic":"log-management","section":"A Grok parsing rule","question":"Which of these lines does the rule parse into attributes?","options":["L1 only","L1 and L4","L1, L2 and L4","All four lines"],"correct":1,"explanation":"The rule needs whole numbers in both places and the literal text \"ms\". L2's order is not an integer and L3 ends in \"0.8 s\", so only L1 and L4 match.","code":"Rule:\npayment_failed Payment failed for order %{integer:order_id} in %{integer:duration} ms\n\nL1  Payment failed for order 1234 in 812 ms\nL2  Payment failed for order A-1234 in 812 ms\nL3  Payment failed for order 1234 in 0.8 s\nL4  Payment failed for order 77 in 3001 ms\n\nSource of all lines: java"},
    {"topic":"log-management","section":"A Grok parsing rule","question":"A teammate searches @order_id:1234 and finds nothing. Why?","options":["The line did not match, so no attributes exist","Grok parsers can only extract one attribute per line","Attributes are only searchable after a status remapper","The rule names the attribute order, not order_id"],"correct":3,"explanation":"The name after the colon in %{integer:order} becomes the attribute name. The rule saves order, so there is no order_id to search; the lesson's rule uses %{integer:order_id}.","code":"Rule in the pipeline:\npayment_failed Payment failed for order %{integer:order} in %{integer:duration} ms\n\nLog line:\nPayment failed for order 1234 in 812 ms\n\nParsed attributes shown on the log:\n  order: 1234\n  duration: 812"},
    {"topic":"log-management","section":"Hands-on lab: the full log pipeline","question":"The lab's category processor labels duration > 500 as slow. Which logs get the slow label?","options":["Orders 12, 13 and 14","Orders 13 and 14","Orders 11, 12, 13 and 14","Only order 14"],"correct":1,"explanation":"The Grok rule extracts duration, then the category processor labels duration > 500 as slow. 500 is not greater than 500, so only 501 and 5000 qualify.","code":"Pipeline \"Java apps\"\n  1. Grok parser   (payment_failed rule)\n  2. status remapper\n  3. category processor: duration > 500 -> slow\n\nPayment failed for order 11 in 499 ms\nPayment failed for order 12 in 500 ms\nPayment failed for order 13 in 501 ms\nPayment failed for order 14 in 5000 ms"},
    {"topic":"log-management","section":"Pipelines and processors","question":"Which processor fixes each problem?","options":["P1 date remapper, P2 status remapper, P3 attribute remapper, P4 URL parser","P1 status remapper, P2 date remapper, P3 attribute remapper, P4 URL parser","P1 date remapper, P2 category processor, P3 lookup processor, P4 URL parser","P1 date remapper, P2 status remapper, P3 lookup processor, P4 Grok parser"],"correct":0,"explanation":"The date remapper sets the log's timestamp, the status remapper sets its status, the attribute remapper renames attributes, and the URL parser splits a URL into parts.","code":"P1  The time shown is when Datadog received the log,\n    not the \"ts\" field written inside the log.\nP2  Every log shows as INFO even though the \"level\"\n    field says ERROR.\nP3  One team logs \"usr\", another \"user_id\"; you want\n    one attribute name for both.\nP4  The \"http.url\" value should be split into parts.\nAll four problems are in pipeline \"Java apps\""},
    {"topic":"log-management","section":"Pipelines and processors","question":"Which processor fits this requirement?","options":["A category processor with a rule for each merchant","A Grok parser that extracts merchant_name from text","A lookup processor using the merchant table","An attribute remapper that renames merchant_id"],"correct":2,"explanation":"The lookup processor enriches a log by looking a value up in a reference table, here merchant_id to merchant_name.","code":"Log attribute: merchant_id = \"M-0042\"\nRequirement:\n  \"Add merchant_name to every payment log, taken from\n   our list of 3,000 merchants:\n     M-0001  Corner Books\n     M-0042  Blue Cafe\n     ...\"\nPipeline filter: source:java service:payment-service"},
    {"topic":"log-management","section":"Pipelines and processors","question":"Why does the payment team need far less pipeline work for log A than log B?","options":["Log B is shorter, so it costs less to parse","Log A is structured JSON, so its fields are already set","Log A will be dropped by the index, so it needs nothing","Log B has more fields and needs no Grok rule at all"],"correct":1,"explanation":"Structured logging wins: JSON logs need almost no parsing. Log B is plain text and needs a Grok rule to become attributes.","code":"Log A (order-service):\n{\"timestamp\":\"2026-12-12T09:14:03Z\",\"level\":\"ERROR\",\n \"service\":\"order-service\",\"order_id\":5521,\n \"duration\":1307,\"message\":\"Payment failed\"}\n\nLog B (legacy-billing):\n2026-12-12 09:14:03 ERROR Payment failed for order\n5521 in 1307 ms"},
    {"topic":"log-management","section":"Correlation, access and cost","question":"Which setting produced the two dd.* fields in this log?","options":["dd.profiling.enabled=true on the Java tracer","A Grok rule that extracts trace_id and span_id","A lookup processor joining logs to the trace table","dd.logs.injection=true on the Java tracer"],"correct":3,"explanation":"With dd.logs.injection=true, every log line gets dd.trace_id and dd.span_id, so you can jump between a trace and its exact logs.","code":"{\n  \"timestamp\": \"2026-12-12T09:14:03Z\",\n  \"level\": \"ERROR\",\n  \"service\": \"order-service\",\n  \"message\": \"Payment failed for order 5521\",\n  \"dd.trace_id\": \"6142319887236617183\",\n  \"dd.span_id\": \"2283101445813928010\",\n  \"logger_name\": \"com.shop.orders.PaymentClient\"\n}"},
    {"topic":"log-management","section":"Correlation, access and cost","question":"View Trace is greyed out on these logs. What is the fix?","options":["Add a date remapper so the log time matches the trace","Give dd-agent read access to the trace folder","Start the service with -Ddd.logs.injection=true too","Add a restriction query so the trace becomes visible"],"correct":2,"explanation":"Only with dd.logs.injection=true does every log line get dd.trace_id and dd.span_id; without them Datadog can't link a log to its trace.","code":"java -javaagent:/opt/dd-java-agent.jar \\\n     -Ddd.service=order-service \\\n     -Ddd.env=lab \\\n     -jar order-service.jar\n\nLog in Explorer:\n  service: order-service   status: error\n  attributes: order_id, duration, logger_name\n  dd.trace_id: (missing)"},
    {"topic":"log-management","section":"Correlation, access and cost","question":"A support engineer gets no results for service:payment. What explains it?","options":["Dana's role only lets her see order-service logs","The payment logs were excluded from the index","Sensitive Data Scanner hid every payment log line","A status remapper is missing on payment logs"],"correct":0,"explanation":"Restriction queries and roles decide who can see which logs. Dana's only role, support, is limited to service:order-service.","code":"Restriction queries\n  role payments-team  ->  service:payment\n  role support        ->  service:order-service\n  role sre            ->  (all logs)\n\nUser: dana@shop.example\nRoles: support\nSearch: service:payment status:error, past 1h\nResult: 0 logs (payment errors exist in that hour)"},
    {"topic":"log-management","section":"Correlation, access and cost","question":"What should handle the card number in this log before anyone reads it?","options":["A restriction query so only SRE can see this log","An exclusion filter that drops DEBUG logs from the index","A category processor labelling the log as sensitive","Sensitive Data Scanner masking card numbers and emails"],"correct":3,"explanation":"Sensitive Data Scanner masks card numbers and emails before anyone sees them (the lesson's third use case). A restriction query still shows the raw value to whoever can see the log.","code":"{\n  \"service\": \"payment-service\",\n  \"level\": \"DEBUG\",\n  \"message\": \"charge request card=4111111111111111 exp=12/28\",\n  \"customer_email\": \"ana@example.com\",\n  \"order_id\": 5521\n}\nVisible to: payments-team role\nProblem: card numbers and emails must not be readable"},
    {"topic":"log-management","section":"Correlation, access and cost","question":"It is now 90 days later. Which question can still be answered, and from what?","options":["The trend, from the indexed raw logs","The trend, from the log-based metric","Nothing, because the logs have expired","Only the last 15 days, from the metric"],"correct":1,"explanation":"Logs to metrics keeps the count for 15 months while the raw logs expire in 15 days, which is exactly what makes cheap long-term trends possible.","code":"Setup on 1 September\n  raw logs retention:              15 days\n  generated metric:                shop.logs.errors\n    (count of status:error by service)\n  metric retention:                15 months\n  archives:                        none\n  Flex Logs:                       not enabled\nQuestion today: \"how did errors per service trend since 1 Sept?\""},
    {"topic":"log-management","section":"Hands-on lab: the full log pipeline","question":"What values does the lab's metric shop.logs.errors report for this hour?","options":["order-service 7, payment-service 3","order-service 127, payment-service 7","order-service 7, payment-service 7","order-service 7, payment-service 3, inventory 55"],"correct":0,"explanation":"The metric counts only status:error logs, grouped by service: 7 for order-service and 3 for payment-service. Warn and info logs are not counted.","code":"Metric: shop.logs.errors = count of status:error, by service\n\nservice           status   count of logs\norder-service     error    7\norder-service     info     120\npayment-service   error    3\npayment-service   warn     4\ninventory-service info     55\nHour: 09:00 - 10:00"},
    {"topic":"log-management","section":"Hands-on lab: the full log pipeline","question":"Which of these logs does the lab's exclusion filter keep out of the index?","options":["L1 only","L1 and L3","L1, L3 and L4","L1, L3, L4 and L5"],"correct":1,"explanation":"The filter drops GET /actuator/health logs whatever the status, so L1 and L3 go. L4 is a POST and L5 is a different path, so both stay indexed.","code":"Exclusion filter: drop GET /actuator/health logs\n\nL1  GET /actuator/health 200 3ms\nL2  GET /api/orders/5521 200 41ms\nL3  GET /actuator/health 503 2ms\nL4  POST /actuator/health 405 1ms\nL5  GET /api/orders/health-report 200 88ms\nService: order-service"},
    {"topic":"log-management","section":"Hands-on lab: the full log pipeline","question":"With the lab's restriction query, which logs can a user with only the test role see?","options":["L1 and L5","L1, L3 and L5","L1, L2 and L5","All five logs"],"correct":1,"explanation":"The restriction query limits the test role to env:lab logs, whatever the service or status: L1, L3 and L5.","code":"Restriction query: test role -> env:lab\n\nL1  env:lab   service:order-service    status:error\nL2  env:prod  service:order-service    status:error\nL3  env:lab   service:payment-service  status:info\nL4  env:staging service:payment-service status:error\nL5  env:lab   service:payment-service  status:error\nUser: tester1, roles: test"},
    {"topic":"log-management","section":"Why should you know this?","question":"Put the stages of Datadog's log pipeline in the lesson's order.","options":["X, W, Z, Y","Z, X, W, Y","X, Z, Y, W","X, Z, W, Y"],"correct":3,"explanation":"The lesson's pipeline is: collect, parse and enrich, decide what to index, then search, alert and turn logs into metrics.","code":"Stages, shuffled:\n  W  decide what to index\n  X  collect\n  Y  search, alert and turn logs into metrics\n  Z  parse and enrich\n\nExample log: \"Payment failed for order 5521 in 1307 ms\"\nSource: java\nService: payment-service"},
    {"topic":"log-management","section":"Correlation, access and cost","question":"An auditor needs a year of raw logs, searched maybe twice a year. What fits best?","options":["Index every log for 12 months in the main index","Rely on the shop.logs.errors metric for the audit","Flex Logs or archives to S3, rehydrated when needed","An exclusion filter that keeps audit logs forever"],"correct":2,"explanation":"Flex Logs and archives to S3 keep logs searchable or rehydratable at lower cost. A metric only keeps counts, not the raw log lines the auditor needs.","code":"Requirements from compliance:\n  - keep raw logs for 12 months\n  - searches expected: about 2 per year\n  - cost must stay low\nCurrent setup:\n  raw log retention in the index: 15 days\n  generated metrics: shop.logs.errors (15 months)\nBudget for indexing 12 months: not approved"},
    {"topic":"log-management","section":"Pipelines and processors","question":"Which processor is missing for the dashboard's error count to work?","options":["A status remapper that takes status from level","A date remapper using the level attribute","A category processor that labels duration > 500","An attribute remapper that renames order_id"],"correct":0,"explanation":"The status remapper sets the log's official status from an attribute. Without it the logs keep the default info status, so status:error finds nothing.","code":"Pipeline \"legacy-billing\", filter source:billing\n  1. Grok parser -> attributes: level, order_id, duration\n\nExample parsed log:\n  level: ERROR     status (shown in Explorer): info\nSearch status:error over 24h: 0 logs\nSearch @level:ERROR over 24h: 1,904 logs\nWidget \"billing errors\": uses status:error"},
    {"topic":"log-management","section":"Ingest vs index","question":"Which line of this cost plan is based on a misunderstanding?","options":["Line 2, because exclusion filters live on pipelines","Line 4, because excluded logs stay fully searchable","Line 5, because excluded logs can't feed a metric","Line 3, because every log is still paid for at ingest"],"correct":3,"explanation":"You pay to ingest every log and pay more to index it. Exclusion filters only stop indexing, so the ingestion cost remains; metrics can still be generated from excluded logs.","code":"Log cost plan, order-service\n  1. Health checks are 40% of volume.\n  2. Add an exclusion filter for them on the index.\n  3. This removes their ingestion cost completely.\n  4. Indexing cost drops, as they are no longer searchable.\n  5. Keep a metric of health-check counts from the logs.\nOwner: platform team\nReview: monthly"},
    {"topic":"log-management","section":"Tailing log files","question":"Which file does the lesson put this block in, and what does it tell the Agent?","options":["conf.d/logs.yaml; to ship the gzip archives only","conf.d/java.d/conf.yaml; to tail .log files as java logs","datadog.yaml; to accept logs over TCP from Java","conf.d/shop.d/conf.yaml; to parse the files with Grok"],"correct":1,"explanation":"The lesson tells the Agent to tail your JSON log files in conf.d/java.d/conf.yaml with type: file, the path, service and source. The *.log pattern matches orders.log, not the .gz file.","code":"logs:\n  - type: file\n    path: /var/log/shop/*.log\n    service: order-service\n    source: java\n\n# Files on disk:\n#   /var/log/shop/orders.log\n#   /var/log/shop/orders.log.1.gz"},
    {"topic":"log-management","section":"Hands-on lab: the full log pipeline","question":"In which order does the lab build these, and which one runs against plain text?","options":["C, E, B, A, D; the Grok rule parses the plain-text line","E, C, B, A, D; the Grok rule parses the JSON logs","C, E, A, B, D; the exclusion filter parses plain text","C, B, E, A, D; the Grok rule parses the JSON logs"],"correct":0,"explanation":"The lab switches to JSON logging, tails the files, writes one plain-text line and builds a Grok pipeline for it, then adds the exclusion filter and finally generates the metric. JSON logs need almost no parsing.","code":"Lab steps, shuffled:\n  A  Create an exclusion filter for GET /actuator/health\n  B  Build a pipeline with the Grok rule\n  C  Switch both services to JSON logging\n  D  Generate the metric shop.logs.errors\n  E  Tell the Agent to tail the shop log files\n\nOne plain-text log line is also written for practice."},
    {"topic":"log-management","section":"Why should you know this?","question":"Which use case from the lesson does this situation show?","options":["Masking card numbers with Sensitive Data Scanner","Dropping health-check logs with an exclusion filter","Jumping from a failing trace to its exact log lines","Keeping error counts for 15 months as a metric"],"correct":2,"explanation":"Use case 1: from a failing trace you jump straight to the exact log lines for that request, made possible by the dd.trace_id and dd.span_id injected into each log.","code":"APM trace: POST /checkout   duration 4.2 s   status: error\n  span: PaymentClient.charge   3.9 s   error\nEngineer clicks the span and opens \"Logs\" tab:\n  09:14:03 ERROR Payment failed for order 5521 in 3901 ms\n  09:14:03 WARN  Retrying card API (attempt 2)\nLogs shown: only lines from this request\nLog setting on the service: dd.logs.injection=true\nTime from trace to log lines: one click"},
    {"topic":"log-management","section":"Pipelines and processors","question":"Which pipeline setup processes these two services' logs correctly?","options":["It works, because pipelines process every log","It misses nginx logs; they need a matching pipeline","It works once a date remapper is added to it","It misses java logs, since URL parsers reject them"],"correct":1,"explanation":"A pipeline only processes logs that match its filter. With filter source:java, the nginx logs never reach the URL parser, so they need a pipeline whose filter matches them.","code":"Logs arriving:\n  order-service    source:java    plain text, needs Grok\n  web-frontend     source:nginx   plain text, needs URL parser\n\nProposed pipeline \"All apps\"\n  filter: source:java\n  processors: Grok parser (payment_failed), URL parser\nExpected: both services parsed"},
    {"topic":"log-management","section":"Correlation, access and cost","question":"Which statement about the lesson's access controls is false?","options":["Restriction queries and roles decide who sees which logs","A role can be limited to service:payment logs only","Sensitive Data Scanner masks card numbers and emails","A restriction query masks card numbers inside each log"],"correct":3,"explanation":"Restriction queries control which logs a role can see; masking values like card numbers and emails is what Sensitive Data Scanner does."},
    {"topic":"log-management","section":"Ingest vs index","question":"Why do health-check logs make a good exclusion filter target?","options":["They are never ingested, so they cost nothing","Datadog refuses to index logs with status 200","They are noisy, rarely searched, but still counted","They break the Grok parser in every pipeline"],"correct":2,"explanation":"Health checks and debug logs are noisy; excluding them from the index saves indexing cost, and metrics can still be generated from them."},
    {"topic":"log-management","section":"Correlation, access and cost","question":"Why generate a metric from error logs instead of keeping the logs indexed for a year?","options":["The metric keeps the trend for 15 months cheaply","Metrics show each log's full message text","Indexing logs for a year is not possible at all","Metrics make the raw logs searchable for longer"],"correct":0,"explanation":"A log-based metric (count of status:error by service) is kept 15 months while raw logs expire in 15 days, giving cheap long-term trends."},
    {"topic":"log-management","section":"Pipelines and processors","question":"A Java team asks how to make their logs need \"almost no parsing\". What does the lesson recommend?","options":["Write plain-text lines and add a Grok rule for each","Send logs over TCP and skip the Agent entirely","A category processor on every log line they write","Logback with logstash-logback-encoder for JSON logs"],"correct":3,"explanation":"Structured logging wins: JSON logs need almost no parsing. In Java, use Logback with logstash-logback-encoder."},
    {"topic":"log-management","section":"Why should you know this?","question":"Why does the lesson call logs the biggest monitoring cost at scale?","options":["Each log line is billed only when someone reads it","Every log is paid to ingest, and more to index","Logs can't be filtered once they are collected","Logs must be kept for 15 months by default"],"correct":1,"explanation":"Logs answer \"what exactly happened?\", but you pay to ingest every log and pay more to index it, so volume drives cost."},
    {"topic":"log-management","section":"Pipelines and processors","question":"What does a pipeline's filter decide?","options":["Which logs the pipeline's processors run on","Which users are allowed to see the logs","Which logs are dropped from the index","How long the logs are kept before expiring"],"correct":0,"explanation":"A pipeline matches logs by a filter, for example source:java; only matching logs go through its processors. Access is restriction queries, and dropping from the index is exclusion filters."},
    {"topic":"log-management","section":"Tailing log files","question":"The Agent is tailing /var/log/shop/*.log but the logs show no service in Explorer. Which config line was likely left out?","options":["type: file","path: /var/log/shop/*.log","service: order-service","logs:"],"correct":2,"explanation":"The lesson's config sets service: order-service and source: java on the tailed files; without the service line the logs arrive without that tag."},
    {"topic":"log-management","section":"A Grok parsing rule","question":"Why is a Grok rule needed for \"Payment failed for order 1234 in 812 ms\"?","options":["The line is JSON, and Grok converts JSON to text","It's plain text, and Grok turns it into attributes","Grok masks the order number before indexing","Grok decides which index the line is stored in"],"correct":1,"explanation":"The Grok parser turns a text line into attributes, here order_id and duration. JSON logs need almost no parsing."},
    {"topic":"log-management","section":"Correlation, access and cost","question":"Which pairing of need and feature is wrong?","options":["Jump from a trace to its logs: dd.logs.injection=true","Only payments team sees service:payment: restriction query","Mask card numbers: Sensitive Data Scanner","Cheap 15-month error trend: exclusion filter"],"correct":3,"explanation":"A cheap long-term trend comes from logs to metrics (kept 15 months). An exclusion filter drops logs from indexing."},
    {"topic":"log-management","section":"Hands-on lab: the full log pipeline","question":"In the lab, how do you get from an error log to its request trace?","options":["Search the trace ID in the APM service list by hand","Add a lookup processor that adds the trace URL","Click the log in Logs > Explorer, then View Trace","Open the log's pipeline and run the Grok rule again"],"correct":2,"explanation":"Lab step 3: in Logs > Explorer, search service:order-service status:error, click a log, then View Trace. It works because the logs carry dd.trace_id."},
    {"topic":"log-management","section":"Ingest vs index","question":"Which statement about ingesting and indexing is true?","options":["Indexing makes logs searchable and costs extra","Indexing is free; only ingesting costs money","Excluded logs are no longer ingested or billed","Only indexed logs can be turned into metrics"],"correct":0,"explanation":"You pay to ingest every log, and pay more to index (make searchable) it; metrics can be generated from excluded logs too."},
    {"topic":"log-management","section":"Ingest vs index","question":"Which plan cuts indexing cost but keeps a daily count of these debug logs?","options":["Stop collecting debug logs in the Agent config","Index everything and build a top list of debug logs","Archive the error logs to S3 and index the debug logs","Exclude debug from the index and generate a metric"],"correct":3,"explanation":"An exclusion filter drops the debug logs from indexing, and logs to metrics can still count them because metrics can be generated from excluded logs. Not collecting them would lose the count.","code":"payment-service, logs per day\n  info      2,000,000\n  error        40,000\n  debug     3,000,000\nTeam needs:\n  - search info and error logs as today\n  - a daily count of debug logs, by service\n  - nobody ever searches the debug text\nBudget: cut the indexing bill"},
  ] as MasterSeedQuestion[]).map(retireFirst(120)),
};
