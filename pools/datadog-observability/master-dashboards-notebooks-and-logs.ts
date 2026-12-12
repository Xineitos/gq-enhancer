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
    }
  ]
};
