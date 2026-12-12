import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "dashboards",
  "idPrefix": "dd.dash",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"What can the on-call engineer conclude in five seconds?","options":["Errors jumped right after the 2.8.0 deploy marker","Errors rose slowly all afternoon, long before the deploy","The service is healthy, as errors are under 10%","The deploy fixed a spike that started at 14:00"],"correct":0,"explanation":"The error rate is flat until the deploy at 14:12 and jumps right after it, the lesson's first use case. The note says healthy means errors under 1%.","code":"Orders: Service Health    env=prod  service=order-service\n  time      14:00  14:05  14:10  14:15  14:20  14:25\n  error %    0.3    0.3    0.4    6.8    7.1    7.4\n  events                         ^ deploy version 2.8.0 (14:12)\nNotes: Healthy = p95 < 300 ms, errors < 1%"},
    {"section":"Why should you know this?","question":"What does the lesson suggest instead of this list?","options":["Keep them, but give each copy its own colours","Merge all 40 into one page with every widget","One dashboard with env and service template variables","Replace them with a single Watchdog view"],"correct":2,"explanation":"Template variables turn one dashboard into many, so one dashboard replaces forty copies.","code":"Dashboards (40)\n  Orders - prod - order-service\n  Orders - prod - payment-service\n  Orders - staging - order-service\n  Orders - staging - payment-service\n  ... 36 more, one per service and environment"},
    {"section":"Why should you know this?","question":"Which widget answers this email?","options":["A heatmap of checkout latency","A table of checkout services","A top list of slow endpoints","An SLO widget with error budget"],"correct":3,"explanation":"An executive needs SLO status and error budget left, not 30 timeseries; the SLO widget shows exactly that.","code":"From: VP Engineering\n  \"Is checkout meeting its reliability target this month,\n   and how much room do we have left?\"\nCurrent dashboard: 30 timeseries graphs\nAudience: executive"},
    {"section":"Why should you know this?","question":"Why does the lesson say dashboard design matters?","options":["Dashboards are where most people experience your monitoring","Datadog bills per widget, so fewer widgets cost less","Badly designed dashboards stop monitors from firing","Watchdog only reads data that is shown on a dashboard"],"correct":0,"explanation":"Dashboards are where most people experience your monitoring, so a cluttered one makes the whole setup look and work worse."},
    {"section":"Why should you know this?","question":"Which statement about dashboards is false?","options":["A good one shows fast whether the service is healthy","Template variables let one dashboard replace many copies","One dashboard should serve on-call, leads and executives","Executives need SLO status more than 30 timeseries graphs"],"correct":2,"explanation":"The lesson says one audience per dashboard; mixing on-call, team leads and executives produces clutter."},
    {"section":"Why should you know this?","question":"A dashboard has 30 timeseries of every metric, and it takes a minute to tell whether checkout is healthy. What goal does it miss?","options":["Showing every metric the service emits on one page","Keeping the widget count low enough to stay cheap","Letting Watchdog read every graph on the page","Telling fast whether it's healthy and, if not, where"],"correct":3,"explanation":"A good dashboard answers one question fast: is my service healthy, and if not, where is it broken?"},
    {"section":"Design rules","question":"What is wrong with this layout?","options":["Nothing; detail first helps on-call dig in fast","Row 1 needs a top list instead of the host table","The summary is at the bottom; it belongs in row 1","The SLO status belongs on its own dashboard only"],"correct":2,"explanation":"Top to bottom is summary to detail: golden signals and SLO status go in the first row, breakdowns by endpoint, host and dependency below.","code":"Checkout dashboard, on-call audience\n  Row 1: table of 40 hosts with CPU per host\n  Row 2: p95 latency per endpoint\n  Row 3: timeseries per dependency\n  Row 4: golden signals and SLO status"},
    {"section":"Design rules","question":"Which widget breaks a design rule?","options":["Widget A","Widget B","Widget C","Widget D"],"correct":0,"explanation":"Red means bad everywhere. Widget A turns red when the error rate is good and green when it is bad.","code":"Checkout dashboard colours\n  Widget A \"Error %\":      red = below 1%,  green = above 5%\n  Widget B \"p95 latency\":  red = above 300 ms\n  Widget C \"Orders/min\":   red = below 10\n  Widget D \"SLO\":          red = budget below 10%"},
    {"section":"Design rules","question":"Which rule does this dashboard break?","options":["One audience per dashboard","Summary at the top, detail below","Same time range and units everywhere","Add deploy events as overlays"],"correct":2,"explanation":"The widgets mix ms with s and 1h with 4h and 1d, so they cannot be compared at a glance. The lesson says to use the same time range, units and colours everywhere.","code":"Widget \"p95 latency, checkout\":   unit ms,  range last 1h\nWidget \"p95 latency, payment\":    unit s,   range last 4h\nWidget \"Error %, checkout\":       unit %,   range last 1h\nWidget \"Error %, payment\":        unit %,   range last 1d\nAudience: on-call engineer"},
    {"section":"Design rules","question":"What does this part of the dashboard JSON give you?","options":["Two separate dashboards, one per variable","A fixed filter of env:prod that cannot change","An alert for each env and service pair","One dashboard you can switch by env and service"],"correct":3,"explanation":"Template variables ($env, $service) turn one dashboard into many: pick another env or service and every widget follows.","code":"{\n  \"title\": \"Orders: Service Health\",\n  \"template_variables\": [\n    {\"name\": \"env\", \"prefix\": \"env\", \"default\": \"prod\"},\n    {\"name\": \"service\", \"prefix\": \"service\", \"default\": \"order-service\"}\n  ]\n}"},
    {"section":"Design rules","question":"You set $env to staging and $service to payment-service, but the graphs don't change. Why?","options":["The queries hard-code env and service instead of using them","Template variables only change the dashboard title","Staging data is never shown on a service dashboard","The queries need user_id to know what to filter on"],"correct":0,"explanation":"Widgets only follow a template variable when their queries use it ($env, $service); hard-coded values ignore the switch.","code":"Template variables: $env, $service\nWidget \"Error %\"\n  query: sum:orders.errors{env:prod,service:order-service}\nWidget \"Requests/sec\"\n  query: sum:orders.requests{env:prod,service:order-service}"},
    {"section":"Design rules","question":"The unchecked items all belong to which design rule?","options":["One audience per dashboard","Top to bottom is summary to detail","Same time range, units and colours","Add context"],"correct":3,"explanation":"Deploy overlays, Notes widgets explaining what good looks like and runbook links are the lesson's \"add context\" rule.","code":"Review checklist, Orders: Service Health\n  [x] golden signals and SLO status in row 1\n  [x] template variables $env and $service\n  [ ] deploy events as overlays\n  [ ] a Notes widget on what \"good\" looks like\n  [ ] links to runbooks"},
    {"section":"Design rules","question":"Which design rule does this dashboard break, and what is the fix?","options":["Same units everywhere; convert all rows to ms","One audience per dashboard; split it by audience","Summary to detail; move row 4 to the top","Add context; put a Notes widget in each row"],"correct":1,"explanation":"Mixing on-call, team lead and executive views produces clutter. Build one dashboard per audience.","code":"Dashboard \"Checkout - everything\"\n  Row 1: SLO status, error budget left    (for the VP)\n  Row 2: p95 per endpoint and per host    (for on-call)\n  Row 3: open tickets per engineer        (for team lead)\n  Row 4: monitor summary                  (for on-call)"},
    {"section":"Design rules","question":"Which template variables does the lesson give as examples?","options":["$user_id, $order_id and $session_id","$host, $pid and $thread","$date, $time and $timezone","$env, $service and $region"],"correct":3,"explanation":"$env, $service and $region are the examples; low-cardinality tags like these turn one dashboard into hundreds."},
    {"section":"Design rules","question":"Why do golden signals go at the top and breakdowns lower down?","options":["The page reads summary to detail, so health is seen first","Datadog loads the top row first, so it must be cheap","Breakdowns only work on the lower rows of a dashboard","Executives never scroll past the first row of a page"],"correct":0,"explanation":"Top to bottom is summary to detail: first see whether the service is healthy, then drill into endpoints, hosts and dependencies."},
    {"section":"Design rules","question":"Which of these is NOT context the lesson asks you to add?","options":["Deploy events as overlays","A Notes widget on what good looks like","Links to runbooks","A raw stream of every request's logs"],"correct":3,"explanation":"The context the lesson lists is deploy overlays, Notes widgets explaining what good looks like, and runbook links."},
    {"section":"Design rules","question":"Where do breakdowns by endpoint, host and dependency belong?","options":["In the first row, above the golden signals","In the lower rows, below the summary","On a separate dashboard for executives","In a Notes widget as a written list"],"correct":1,"explanation":"The first row is golden signals and SLO status; lower rows break down by endpoint, host and dependency."},
    {"section":"Widget types worth knowing","question":"Which widgets fit needs 1 to 5, in order?","options":["Timeseries, heatmap, table, SLO, top list","Query value, heatmap, top list, monitor summary, table","Query value, timeseries, table, monitor summary, top list","Query value, heatmap, top list, SLO, service map"],"correct":1,"explanation":"One big number is a query value, spread is a heatmap, worst endpoints a top list, firing alerts a monitor summary and many services side by side a table.","code":"Need 1: error rate right now, as one big number\nNeed 2: latency spread and outliers over time\nNeed 3: the 10 slowest endpoints\nNeed 4: which alerts are firing\nNeed 5: 25 services side by side"},
    {"section":"Widget types worth knowing","question":"Which widget would show the problem this one hides?","options":["A heatmap / distribution of latency","A top list of the busiest hosts","A second query value of the average","A monitor summary of firing alerts"],"correct":0,"explanation":"An average hides the slow tail. A heatmap or distribution shows the latency spread and outliers.","code":"Widget: query value \"Avg latency\"     140 ms\nSame period:\n  p50 latency      120 ms\n  p99 latency    2,900 ms\nComplaint: \"Some users wait 3 seconds, the dashboard says 140 ms\""},
    {"section":"Widget types worth knowing","question":"Which widget type belongs in \"type\" for this widget?","options":["timeseries","toplist","heatmap","query_value"],"correct":3,"explanation":"One big number such as the error rate now is a query value widget.","code":"{\n  \"type\": \"?\",\n  \"title\": \"Error % right now\",\n  \"requests\": [{\"q\": \"sum:orders.errors{$service}\"}],\n  \"precision\": 2\n}"},
    {"section":"Widget types worth knowing","question":"Which widget answers this question?","options":["A query value of payment-service errors","A heatmap of payment-service latency","A service map / topology widget","An SLO widget for payment-service"],"correct":2,"explanation":"The service map / topology widget shows how services connect.","code":"Incident channel, 14:20\n  \"payment-service is slow.\n   Which services call it,\n   and what does it depend on?\"\nDashboard today: timeseries only"},
    {"section":"Widget types worth knowing","question":"Which statement about widget types is false?","options":["A timeseries shows trends such as latency over time","A top list shows one big number, such as error rate now","A table puts many services side by side","An SLO widget shows status and error budget left"],"correct":1,"explanation":"One big number is a query value. A top list ranks the worst endpoints or busiest hosts."},
    {"section":"Widget types worth knowing","question":"Which widget fits this goal better?","options":["Heatmap","Top list","Service map","Query value"],"correct":3,"explanation":"A query value shows one big number such as the error rate now, which is what the summary row needs.","code":"Widget:  timeseries \"Error % now\"\n         shows the last 4 hours as a line\nGoal:    on-call sees the current error rate\n         in a single glance\nRow:     1 (summary row)"},
    {"section":"Widget types worth knowing","question":"Which widget replaces these graphs?","options":["A table","A query value","A heatmap","A note"],"correct":0,"explanation":"A table puts many services side by side, one row each, which is easy to compare.","code":"Team wants:  25 services, each with req/s, error % and p95\nToday:       75 timeseries widgets, 3 per service\nComplaint:   \"We can't compare services at a glance\"\nAudience:    team lead\nRange:       last 1h"},
    {"section":"Widget types worth knowing","question":"Which widget has the wrong type for its title?","options":["Error rate right now","Latency trend, last 24h","Busiest hosts this hour","Latency spread by minute"],"correct":1,"explanation":"A trend over time belongs in a timeseries; a query value shows one number.","code":"{\n  \"widgets\": [\n    {\"definition\": {\"type\": \"query_value\", \"title\": \"Error rate right now\"}},\n    {\"definition\": {\"type\": \"query_value\", \"title\": \"Latency trend, last 24h\"}},\n    {\"definition\": {\"type\": \"toplist\",     \"title\": \"Busiest hosts this hour\"}},\n    {\"definition\": {\"type\": \"slo\",         \"title\": \"Checkout error budget left\"}},\n    {\"definition\": {\"type\": \"heatmap\",     \"title\": \"Latency spread by minute\"}}\n  ]\n}"},
    {"section":"Widget types worth knowing","question":"Which widget and use are wrongly paired?","options":["Timeseries: trends such as latency and traffic","Table: many services side by side","Top list: the busiest hosts","Monitor summary: error budget left"],"correct":3,"explanation":"Error budget left is the SLO widget. A monitor summary shows which alerts are firing."},
    {"section":"Widget types worth knowing","question":"Which widget does the on-call engineer want next to the graphs?","options":["Monitor summary","Top list","Heatmap","SLO"],"correct":0,"explanation":"The monitor summary widget shows which alerts are firing.","code":"14:05  Pager: 3 alerts for order-service\n14:06  On-call opens the service dashboard\nWant:  which alerts are firing right now,\n       next to the graphs\nHave:  timeseries and query values only"},
    {"section":"AI-based monitoring","question":"What does this show?","options":["Watchdog only works after a monitor is created","Bits AI wrote a monitor for checkout at 03:12","The latency jump was found by the dashboard","Watchdog flagged it automatically, with no setup"],"correct":3,"explanation":"Watchdog runs automatically and flags anomalies such as latency jumps and error spikes without any configuration.","code":"Mon 03:10  p95 checkout latency 180 ms -> 1.4 s\nMon 03:12  Watchdog: \"Latency anomaly on checkout\"\nMonitors on checkout latency: none\nSetup done for Watchdog: none\nDashboard: no one watching at 03:10"},
    {"section":"AI-based monitoring","question":"A manager wants to delete the dashboards because Watchdog and Bits AI exist. What does the lesson say?","options":["Agree; Watchdog finds every problem without help","Agree; Bits AI replaces dashboards on every plan","Keep them; AI is a second pair of eyes, not a replacement","Keep them, as Watchdog needs a dashboard per anomaly"],"correct":2,"explanation":"Use Watchdog and Bits AI as a second pair of eyes, not a replacement for dashboards."},
    {"section":"AI-based monitoring","question":"Which statement about AI-based monitoring is false?","options":["Watchdog needs a monitor on a metric before it flags it","Watchdog flags latency jumps and error spikes","Bits AI answers questions in plain English","Bits AI is available where your plan includes it"],"correct":0,"explanation":"Watchdog runs automatically without any configuration; it does not depend on monitors you created."},
    {"section":"AI-based monitoring","question":"Which statement fits this account?","options":["Neither feature works, since Bits AI is missing","Watchdog stories need Bits AI to be switched on","Watchdog still runs; Bits AI depends on the plan","Watchdog only runs once a monitor is created"],"correct":2,"explanation":"Watchdog runs automatically; Bits AI answers plain-English questions only where your plan includes it.","code":"Bits AI panel:   \"Not available on your plan\"\nWatchdog page:   2 stories this week\n  - Error spike on payment-service\n  - Latency jump on checkout\nMonitors set up: 0"},
    {"section":"Hands-on lab: build a service health dashboard","question":"What does the \"events\" part add to this widget?","options":["A query value with the current version","Deployment events overlaid on the graph","A filter that hides all old versions","A note listing every release so far"],"correct":1,"explanation":"Lab step 4 adds an event overlay for deployments (tags:version), so you can see whether a change started at a deploy.","code":"{\n  \"type\": \"timeseries\",\n  \"title\": \"p95 latency\",\n  \"requests\": [{\"q\": \"p95:orders.latency{$env,$service}\"}],\n  \"events\": [{\"q\": \"tags:version\"}]\n}"},
    {"section":"Hands-on lab: build a service health dashboard","question":"By the lab's Notes widget, is the service healthy right now?","options":["Yes; p95 is under 300 ms","Yes; both values are under their limits","No; p95 is above 300 ms","No; errors are above 1%"],"correct":3,"explanation":"Healthy needs both p95 < 300 ms and errors < 1%. p95 is fine at 280 ms but errors are 1.4%.","code":"Notes widget:  \"Healthy = p95 < 300 ms, errors < 1%\"\nRow 1 query values, now:\n  requests/sec   420\n  error %        1.4\n  p95 latency    280 ms"},
    {"section":"Hands-on lab: build a service health dashboard","question":"You switch $service from order-service to payment-service. What does this widget do?","options":["It shows payment-service's data, ranked by payment_method","It keeps showing order-service, as top lists ignore variables","It shows both services added together in one ranking","It breaks, since a top list can't use a template variable"],"correct":0,"explanation":"The query uses $env and $service, so switching the variable re-filters the widget, which is the point of lab step 3.","code":"{\n  \"type\": \"toplist\",\n  \"title\": \"Orders by payment method\",\n  \"requests\": [\n    {\"q\": \"sum:shop.orders.placed{$env,$service} by {payment_method}\"}\n  ]\n}"},
    {"section":"Hands-on lab: build a service health dashboard","question":"In lab step 3 you cannot switch to payment-service. Why?","options":["The default env should be prod, not lab","Query value widgets can't use variables","There is no service template variable","$service must come before $env"],"correct":2,"explanation":"Lab step 3 adds both env and service template variables; this dashboard only defines env.","code":"{\n  \"template_variables\": [\n    {\"name\": \"env\", \"prefix\": \"env\", \"default\": \"lab\"}\n  ],\n  \"widgets\": [\n    {\"definition\": {\"type\": \"query_value\", \"title\": \"Error %\",\n       \"requests\": [{\"q\": \"sum:orders.errors{$env,$service}\"}]}}\n  ]\n}"},
    {"section":"Hands-on lab: build a service health dashboard","question":"In what order does the lab do these steps?","options":["d, b, a, e, c, f","b, d, a, e, c, f","b, d, e, a, f, c","b, a, d, c, e, f"],"correct":1,"explanation":"Clone and study JVM Metrics, build the dashboard, add env and service variables, add the deploy overlay, add the Notes widget, then open Watchdog.","code":"a) Add template variables env and service\nb) Clone the JVM Metrics dashboard and study its layout\nc) Add a Notes widget saying what healthy means\nd) Build \"Orders: Service Health\" from scratch\ne) Add a deployment event overlay\nf) Open Watchdog"},
    {"section":"Hands-on lab: build a service health dashboard","question":"Why does the lab put the same three metrics in row 1 as query values and in row 2 as timeseries?","options":["Row 1 gives the number now; row 2 shows how it moved","Row 2 is a backup in case row 1 fails to load","Query values need a timeseries below them to work","Row 2 is for executives and row 1 is for on-call"],"correct":0,"explanation":"Query values give one big number for right now; timeseries show trends over time, so together they cover status and history."},
    {"section":"Hands-on lab: build a service health dashboard","question":"Why does the lab start by cloning the out-of-the-box JVM Metrics dashboard?","options":["To get a dashboard with template variables already set","To see how a ready-made dashboard is laid out","Because custom dashboards must start from a clone","To copy its widgets into Orders: Service Health"],"correct":1,"explanation":"Step 1 is to clone it and look at how it is laid out; step 2 builds Orders: Service Health from scratch."},
    {"section":"Hands-on lab: build a service health dashboard","question":"How should you treat these Watchdog stories, per the lesson?","options":["As proof the dashboards and monitors can go","As false alarms, since no monitor fired","As a second pair of eyes beside dashboards","As billing events for the earlier labs"],"correct":2,"explanation":"Watchdog flagged the break-it labs with no setup. The lesson says to use it as a second pair of eyes, not a replacement for dashboards.","code":"Watchdog, last 7 days\n  Story 1: CPU anomaly on order-service\n  Story 2: Heap growth on order-service\n  Story 3: Latency anomaly on /lock\nMonitors created for these: none"},
    {"section":"Hands-on lab: build a service health dashboard","question":"Which change makes this draft match the lab?","options":["Turn row 2 into query values","Turn row 1 into query values","Turn row 3 into timeseries","Remove the $service variable"],"correct":1,"explanation":"The lab's row 1 is requests/sec, error % and p95 latency as query values; row 2 is timeseries of the same.","code":"Orders: Service Health (draft)\n  Row 1: timeseries  requests/sec | error % | p95 latency\n  Row 2: timeseries  requests/sec | error % | p95 latency\n  Row 3: top list    slowest endpoints | orders by payment_method\nVariables: $env, $service"},
  ] as SeedQuestion[]).map(retireAt([2,9,10,22,24,27,28,33,35,39,42,45,47,49,50])),
};
