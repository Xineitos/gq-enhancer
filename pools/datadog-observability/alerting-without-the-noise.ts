import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "alerting-without-the-noise",
  "idPrefix": "dd.alert",
  "questions": ([
    {
      "section": "Why should you know this?",
      "question": "What makes a good alert?",
      "options": ["Frequent, so nothing is ever missed", "Informational, sent to everyone", "Actionable, urgent and rare", "Silent, shown only on dashboards"],
      "correct": 2,
      "explanation": "Page only when action is needed."
    },
    {
      "section": "Why should you know this?",
      "question": "If nobody needs to act right now, should it page anyone?",
      "options": [
        "Yes",
        "No",
        "Only at night",
        "Only weekends"
      ],
      "correct": 1,
      "explanation": "Avoid noise."
    },
    {
      "section": "Why should you know this?",
      "question": "Why do teams ignore alerts?",
      "options": ["Too many noisy alerts that need no action", "Alerts are too rare to stay familiar with", "Alert messages are too detailed to read", "Alerts are usually correct, so they're trusted"],
      "correct": 0,
      "explanation": "Alert fatigue."
    },
    {
      "section": "Alert coverage strategy",
      "question": "Should you alert on symptoms or causes?",
      "options": [
        "Every cause",
        "Symptoms users feel",
        "Neither",
        "Only CPU"
      ],
      "correct": 1,
      "explanation": "Error rate, latency, availability."
    },
    {
      "section": "Alert coverage strategy",
      "question": "Why alert on symptoms rather than causes?",
      "options": ["Causes can't be measured in Datadog", "Users feel symptoms; causes create noise", "Symptom monitors are cheaper to run", "There's no real reason; it's a convention"],
      "correct": 1,
      "explanation": "Quiz answer."
    },
    {
      "section": "Alert coverage strategy",
      "question": "Where do causes like CPU 80% belong?",
      "options": [
        "In pages at 3 am",
        "On dashboards",
        "Nowhere",
        "In billing"
      ],
      "correct": 1,
      "explanation": "Context, not pages."
    },
    {
      "section": "Alert coverage strategy",
      "question": "What are the two alert levels?",
      "options": [
        "Red and blue",
        "Loud and silent",
        "Page and notify",
        "Always and never"
      ],
      "correct": 2,
      "explanation": "Severity."
    },
    {
      "section": "Alert coverage strategy",
      "question": "Which situation should page?",
      "options": [
        "Disk 80%",
        "Cert expires in 14 days",
        "SLO burn or site down",
        "Weekly report"
      ],
      "correct": 2,
      "explanation": "Urgent."
    },
    {
      "section": "Alert coverage strategy",
      "question": "Which situation should notify (Slack/ticket)?",
      "options": ["The whole site is down for customers", "Payments are failing for most users", "The SLO is burning fast this hour", "Disk 80% or a cert expiring in 14 days"],
      "correct": 3,
      "explanation": "Not urgent."
    },
    {
      "section": "Alert coverage strategy",
      "question": "Every alert should have what?",
      "options": ["An emoji so it stands out in Slack", "An owner, a runbook link and a clear title", "No title, so it isn't biased", "Many owners so someone responds"],
      "correct": 1,
      "explanation": "Actionable."
    },
    {
      "section": "Alert coverage strategy",
      "question": "What should an alert title say?",
      "options": [
        "Just 'Alert'",
        "The author's name",
        "Nothing",
        "What, where and how bad"
      ],
      "correct": 3,
      "explanation": "Clarity."
    },
    {
      "section": "Alert coverage strategy",
      "question": "What three things should every alert message contain?",
      "options": ["A summary, a dashboard link and a graph snapshot", "Only the metric name and its current value", "Nothing beyond the monitor's name and status", "What's wrong, where/how bad, and a runbook or next step"],
      "correct": 3,
      "explanation": "Quiz answer."
    },
    {
      "section": "Alert coverage strategy",
      "question": "How do evaluation windows reduce noise?",
      "options": [
        "They add alerts",
        "They hide recoveries",
        "They delete data",
        "They ignore one-off blips"
      ],
      "correct": 3,
      "explanation": "Sustained conditions."
    },
    {
      "section": "Alert coverage strategy",
      "question": "What is a recovery threshold for?",
      "options": ["Adding a second alert when values stay high", "Deleting the monitor once it has recovered", "Changing the metric's units before alerting", "Preventing flapping between alert and OK"],
      "correct": 3,
      "explanation": "Hysteresis."
    },
    {
      "section": "Alert coverage strategy",
      "question": "What is a multi-alert monitor?",
      "options": ["Many monitors created for one host at once", "An alert sent to many people at once", "A dashboard that shows many alerts together", "One monitor alerting separately per host or service"],
      "correct": 3,
      "explanation": "Grouping."
    },
    {
      "section": "Alert coverage strategy",
      "question": "How do you silence alerts during maintenance?",
      "options": [
        "Delete monitors",
        "Schedule a downtime",
        "Turn off the Agent",
        "Ignore pages"
      ],
      "correct": 1,
      "explanation": "Downtimes."
    },
    {
      "section": "Alert coverage strategy",
      "question": "Why handle 'no data' explicitly?",
      "options": ["It's never important for a healthy service", "Missing data can mean an outage or a broken collector", "Handling it saves on monitor costs", "Datadog requires it in monitor syntax"],
      "correct": 1,
      "explanation": "Silent failures."
    },
    {
      "section": "Monitor types",
      "question": "Which monitor catches traffic unusual for this time of day?",
      "options": [
        "Anomaly",
        "Forecast",
        "Composite",
        "Process"
      ],
      "correct": 0,
      "explanation": "Seasonal baseline."
    },
    {
      "section": "Monitor types",
      "question": "Which monitor predicts 'disk full in 3 days'?",
      "options": [
        "Forecast",
        "Anomaly",
        "Outlier",
        "Log"
      ],
      "correct": 0,
      "explanation": "Trend prediction."
    },
    {
      "section": "Monitor types",
      "question": "Which monitor finds one host behaving differently from its group?",
      "options": [
        "Forecast",
        "Composite",
        "SLO",
        "Outlier"
      ],
      "correct": 3,
      "explanation": "Group comparison."
    },
    {
      "section": "Monitor types",
      "question": "Which monitor alerts only when A and B are both true?",
      "options": [
        "Composite",
        "Anomaly",
        "Log",
        "Process"
      ],
      "correct": 0,
      "explanation": "Combined conditions."
    },
    {
      "section": "Monitor types",
      "question": "Which monitor watches error rate or p95 per service?",
      "options": [
        "Process monitor",
        "Forecast",
        "APM monitor",
        "Host monitor"
      ],
      "correct": 2,
      "explanation": "Service health."
    },
    {
      "section": "Monitor types",
      "question": "Which monitor counts error logs matching a query?",
      "options": [
        "Metric monitor",
        "Synthetic monitor",
        "Outlier",
        "Log monitor"
      ],
      "correct": 3,
      "explanation": "Log-based."
    },
    {
      "section": "Monitor types",
      "question": "Which monitor fires when the error budget burns too fast?",
      "options": [
        "Forecast",
        "Process",
        "SLO / burn rate",
        "Outlier"
      ],
      "correct": 2,
      "explanation": "Reliability."
    },
    {
      "section": "Monitor types",
      "question": "Which monitor catches 'orders dropped to zero at 2 pm on a Tuesday'?",
      "options": [
        "Forecast",
        "Anomaly",
        "Process",
        "SSL"
      ],
      "correct": 1,
      "explanation": "Quiz answer."
    },
    {
      "section": "Monitor types",
      "question": "Which monitor checks CPU or queue depth thresholds?",
      "options": [
        "SLO",
        "Metric monitor",
        "Composite",
        "Log"
      ],
      "correct": 1,
      "explanation": "Threshold."
    },
    {
      "section": "Monitor types",
      "question": "Which monitor detects a process that disappeared?",
      "options": [
        "Process monitor",
        "Forecast",
        "Anomaly",
        "SLO"
      ],
      "correct": 0,
      "explanation": "Process gone."
    },
    {
      "section": "Monitor types",
      "question": "Which monitor detects a host that stopped reporting?",
      "options": [
        "Host monitor",
        "Log monitor",
        "Outlier",
        "Composite"
      ],
      "correct": 0,
      "explanation": "Host down."
    },
    {
      "section": "Alert message template",
      "question": "What does {{#is_alert}} wrap?",
      "options": ["Text sent only when the monitor recovers", "Text shown only on the dashboard widget", "Nothing — it's a comment for authors", "Text sent only when the monitor alerts"],
      "correct": 3,
      "explanation": "Conditional message."
    },
    {
      "section": "Alert message template",
      "question": "What does {{#is_recovery}} wrap?",
      "options": ["Text sent only when the monitor alerts", "Text sent only when it's in warning", "Text sent when the monitor recovers", "Nothing — it's a comment for authors"],
      "correct": 2,
      "explanation": "Recovery message."
    },
    {
      "section": "Alert message template",
      "question": "What does {{value}} insert?",
      "options": ["The host's password from the Agent config", "The metric value that triggered the alert", "A random number used as an alert id", "Nothing unless a variable is defined"],
      "correct": 1,
      "explanation": "Template variable."
    },
    {
      "section": "Alert message template",
      "question": "What does @slack-alerts do in a message?",
      "options": ["Removes the Slack integration", "Adds an alerts tag to the monitor", "Notifies the alerts Slack channel", "Mutes the alert in that channel"],
      "correct": 2,
      "explanation": "Notification handle."
    },
    {
      "section": "Hands-on lab: build low-noise monitors",
      "question": "What's the first lab step?",
      "options": ["Delete the default dashboards first", "Install Java on the lab virtual machine", "Connect a notification channel, e.g. Slack", "Buy extra servers to run the lab on"],
      "correct": 2,
      "explanation": "Channel."
    },
    {
      "section": "Hands-on lab: build low-noise monitors",
      "question": "Error rate thresholds for the APM monitor?",
      "options": ["Alert at 0.0001% over 1 minute, with no warning", "Alert above 5% over 5 minutes, warn at 2%", "Alert at 90% over an hour, warn at 50%", "No thresholds — alert on every single error"],
      "correct": 1,
      "explanation": "Lab monitor."
    },
    {
      "section": "Hands-on lab: build low-noise monitors",
      "question": "Heap monitor threshold in the lab?",
      "options": ["Above 1% of max, alerting once for all hosts", "jvm.heap_memory above 85% of max, multi-alert by host", "Below 10% of max, so idle JVMs are caught", "None — heap is only watched on a dashboard"],
      "correct": 1,
      "explanation": "Per host."
    },
    {
      "section": "Hands-on lab: build low-noise monitors",
      "question": "Which metric gets the anomaly monitor?",
      "options": [
        "system.cpu.idle",
        "shop.orders.placed",
        "aws.ec2.disk",
        "logs.count"
      ],
      "correct": 1,
      "explanation": "Silent sales drop."
    },
    {
      "section": "Hands-on lab: build low-noise monitors",
      "question": "What does the composite monitor combine?",
      "options": ["High CPU OR high disk usage on a host", "High latency AND high error rate", "Billing spikes and DNS failures together", "Nothing — composites only wrap one monitor"],
      "correct": 1,
      "explanation": "Both true."
    },
    {
      "section": "Hands-on lab: build low-noise monitors",
      "question": "What SLO does the lab create?",
      "options": ["100% of requests succeed, measured forever", "99% of order-service requests succeed over 7 days", "50% of requests succeed in each hour", "None — SLOs are created in a later lab"],
      "correct": 1,
      "explanation": "Target."
    },
    {
      "section": "Hands-on lab: build low-noise monitors",
      "question": "How long is the lab downtime?",
      "options": [
        "30 minutes",
        "30 seconds",
        "30 days",
        "Forever"
      ],
      "correct": 0,
      "explanation": "Maintenance window."
    },
    {
      "section": "Hands-on lab: build low-noise monitors",
      "question": "What confirms the downtime works?",
      "options": ["The monitor stays quiet while errors continue", "More alerts are sent during the downtime", "Monitor data is deleted for that window", "The Agent stops collecting during downtime"],
      "correct": 0,
      "explanation": "Silence."
    },
    {
      "section": "Alert coverage strategy",
      "question": "Alert per host vs multi-alert by service?",
      "options": ["Per host is always better, since it's more precise", "Multi-alert by service groups related alerts and reduces noise", "They behave the same, so it doesn't matter", "Neither works for services with many hosts"],
      "correct": 1,
      "explanation": "Grouping."
    },
    {
      "section": "Monitor types",
      "question": "Which monitor type fits 'certificate expires in 30 days'?",
      "options": ["Outlier monitor on certificate age", "Composite monitor on expiry and errors", "SSL (synthetic) monitor", "Process monitor on the web server"],
      "correct": 2,
      "explanation": "Expiry."
    },
    {
      "section": "Alert coverage strategy",
      "question": "CPU 80% pages every night but nothing is wrong. Fix?",
      "options": ["Page more people so someone looks at it", "Lower the threshold so it fires earlier", "Add more CPU alerts to narrow it down", "Move it to a dashboard or notify level"],
      "correct": 3,
      "explanation": "Noise reduction."
    },
    {
      "section": "Monitor types",
      "question": "Endpoint down checks come from which monitor?",
      "options": [
        "Synthetic monitor",
        "Log monitor",
        "Forecast",
        "Outlier"
      ],
      "correct": 0,
      "explanation": "External checks."
    },
    {
      "section": "Alert coverage strategy",
      "question": "Who should own each alert?",
      "options": ["A named person or team", "Nobody — the monitor resolves itself", "Everyone in engineering, equally", "The vendor that supplies the tool"],
      "correct": 0,
      "explanation": "Ownership."
    },
    {
      "section": "Monitor types",
      "question": "A burn-rate alert relates to what?",
      "options": ["How fast the SLO error budget is consumed", "How quickly disks fill up over time", "CPU temperature on monitored hosts", "How fast the monthly bill grows"],
      "correct": 0,
      "explanation": "Budget consumption."
    },
    {
      "section": "Alert coverage strategy",
      "question": "What does a runbook link give the responder?",
      "options": ["Billing info for the affected service", "Nothing beyond the alert's title", "Steps to diagnose and fix", "Passwords needed to log in to hosts"],
      "correct": 2,
      "explanation": "Action."
    },
    {
      "section": "Monitor types",
      "question": "Which monitor suits a business metric threshold like 'payments < 10/min'?",
      "options": [
        "Process",
        "Metric monitor",
        "SSL",
        "Outlier"
      ],
      "correct": 1,
      "explanation": "Custom metrics."
    },
    {
      "section": "Alert coverage strategy",
      "question": "What is alert fatigue?",
      "options": ["Monitors crashing under heavy load", "Too few alerts to cover every service", "People ignoring alerts because of volume", "A Datadog feature that mutes alerts"],
      "correct": 2,
      "explanation": "Noise effect."
    },
    {
      "section": "Monitor types",
      "question": "Which monitor would warn that a queue is trending to overflow?",
      "options": [
        "Process",
        "Forecast",
        "SSL",
        "Composite only"
      ],
      "correct": 1,
      "explanation": "Predictive."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"Which of these monitors breaks the lesson's rule for a good alert?","options":["M3, because nobody needs to act on it right now","M1, because synthetic tests should never page","M2, because SLOs belong on dashboards only","M4, because disk alerts must always page"],"correct":0,"explanation":"A good alert is actionable, urgent and rare; a nightly CPU page with no user impact is the lesson's example of noise.","code":"M1  site down (synthetic)               -> page on-call\nM2  SLO burn rate too high              -> page on-call\nM3  CPU above 80% on any host, nightly,\n    with no user impact ever recorded   -> page on-call\nM4  disk 80% on db-01                   -> Slack ticket"},
    {"section":"Why should you know this?","question":"Sales silently drop to zero on a Tuesday afternoon. Which monitor does the lesson use to catch it?","options":["A forecast monitor on disk space","An outlier monitor on host CPU","An anomaly monitor on the orders metric","A process monitor on the order-service JVM"],"correct":2,"explanation":"Use case 2: an anomaly monitor catches sales dropping to zero when that is unusual for the time of day."},
    {"section":"Why should you know this?","question":"What would have prevented this?","options":["Lowering every threshold so the alerts fire sooner","Scheduling a downtime for the maintenance window","Paging a second person so the load is shared","Deleting the monitors and recreating them on Monday"],"correct":1,"explanation":"Use case 3: a maintenance window triggers fifty alerts that a scheduled downtime would have silenced.","code":"Sat 01:00-03:00  planned DB maintenance (announced Friday)\n01:02  [ALERT] db-01 not reporting\n01:02  [ALERT] order-service error rate 40%\n01:03  [ALERT] payment-service latency high\n...    47 more alerts\n03:01  all recovered"},
    {"section":"Why should you know this?","question":"According to the lesson, why is \"fewer, better alerts\" the goal?","options":["Datadog charges for every alert notification sent","Fewer alerts let dashboards load faster","Monitors with fewer alerts keep data longer","Noisy alerts get ignored, so real problems get missed"],"correct":3,"explanation":"Noisy alerts get ignored, so good alerting is about fewer, better alerts."},
    {"section":"Alert coverage strategy","question":"Which alerts should page someone, per the lesson?","options":["A, B and C","C only","A and C","A, C and E"],"correct":2,"explanation":"Page for SLO burn and site down; disk 80% and certificate expiry are notify level, and CPU is a cause for dashboards.","code":"A. Checkout SLO error budget burning fast\nB. TLS certificate expires in 14 days\nC. Site down for all users\nD. Disk 80% on a log host\nE. CPU 80% on one of twelve web hosts"},
    {"section":"Alert coverage strategy","question":"What is this monitor missing, according to the lesson's alert checklist?","options":["A runbook link","An owner","A clear title saying what, where and how bad","A notification channel"],"correct":0,"explanation":"Every alert has an owner, a runbook link and a clear title; this one has no runbook link.","code":"Name:    Order errors high on prod (above 5%)\nQuery:   order-service error rate, last 5 min, > 5%\nNotify:  @slack-alerts\nOwner:   team-orders\nMessage: Order errors at {{value}}% on {{env.name}}."},
    {"section":"Alert coverage strategy","question":"Which change follows \"alert on symptoms, not causes\"?","options":["Lower each threshold so problems are caught earlier","Add one more page for memory above 80%","Keep them all but send them to a larger team","Page on error rate and latency; move these to a dashboard"],"correct":3,"explanation":"Alert on symptoms users feel (error rate, latency, availability); causes go on dashboards.","code":"Current pages for order-service:\n  - CPU above 80% on any host\n  - JVM GC time above 200 ms\n  - thread count above 300\n(none of them has matched a real outage this year)"},
    {"section":"Alert coverage strategy","question":"The monitor alerts when the error rate is above 5% over 5 minutes. Which minute series triggers it?","options":["Series A","Series B","Series C","Series D"],"correct":1,"explanation":"Only B is above 5% across the 5-minute window; a window longer than one blip ignores A's single bad minute.","code":"Error rate per minute (%), last 5 minutes:\nSeries A: 1, 1, 12, 1, 1    (one bad minute)\nSeries B: 7, 8, 9, 7, 8\nSeries C: 1, 2, 1, 2, 1\nSeries D: 4, 3, 4, 4, 3"},
    {"section":"Alert coverage strategy","question":"Alert above 85%, recovery below 75%. When does the monitor recover?","options":["At 10:15, the first value below 75","At 10:05, the first value below 85","At 10:10, the first value below 80","It never recovers, because 10:20 is above 75"],"correct":0,"explanation":"With a recovery threshold the monitor stays in alert until the value drops below 75, which stops flapping around 85.","code":"heap % each check:\n10:00  88   -> ALERT\n10:05  82\n10:10  78\n10:15  74\n10:20  80"},
    {"section":"Alert coverage strategy","question":"Which monitor setup sends the fewest alerts for this event while still flagging the problem?","options":["Setup 1, 20 alerts","Setup 3, 0 alerts","Setup 2, 1 alert","Setups 1 and 2 send the same number"],"correct":2,"explanation":"Grouping by service turns 20 host alerts into one alert for order-service; a dashboard alone flags nobody.","code":"order-service runs on 20 hosts.\nAt 14:00 a bad deploy makes all 20 hosts return errors.\nSetup 1: one alert per host\nSetup 2: multi-alert by service\nSetup 3: no monitor, dashboard only"},
    {"section":"Alert coverage strategy","question":"The Agent on the only web host crashes and stops sending metrics. What does a monitor with no-data handling turned off do?","options":["It alerts at once, since missing data counts as 100%","It stays quiet, so nobody learns the host stopped reporting","It warns at 09:05 because the value dropped to 0","It deletes itself after 10 minutes without data"],"correct":1,"explanation":"The lesson lists no-data handling as part of a sound monitor; without it, missing data simply produces no alert.","code":"Monitor: web CPU above 90%\n  no data:  do nothing\nTimeline:\n  09:00  CPU 40%\n  09:05  Agent crashes, no more data"},
    {"section":"Alert coverage strategy","question":"Which pairing of alert and level matches the lesson?","options":["Disk 80% pages; site down goes to a ticket","Certificate expiring in 14 days pages; SLO burn goes to Slack","Every alert pages, so nothing is missed","SLO burn pages; certificate expiring in 14 days goes to Slack"],"correct":3,"explanation":"Page for SLO burn or site down; notify (Slack or ticket) for disk 80% or a certificate expiring in 14 days."},
    {"section":"Alert coverage strategy","question":"Which statement about noise reduction is false?","options":["Evaluation windows longer than one blip ignore short spikes","Recovery thresholds stop a monitor flapping around one value","One alert per host is quieter than multi-alert by service","Downtimes silence alerts during planned maintenance"],"correct":2,"explanation":"The lesson recommends grouping (multi-alert by service) instead of one alert per host to reduce noise."},
    {"section":"Alert coverage strategy","question":"Which title best says what, where and how bad?","options":["Title 3","Title 1","Title 2","Title 4"],"correct":0,"explanation":"Title 3 says what (error rate), where (order-service on prod) and how bad (12% against a 5% limit).","code":"Title 1: Alert!\nTitle 2: Monitor 4471 triggered\nTitle 3: order-service error rate 12% on prod (limit 5%)\nTitle 4: Something is wrong with the shop\nTitle 5: CPU"},
    {"section":"Alert coverage strategy","question":"Which of these is a symptom users feel, and so a candidate for a page?","options":["CPU at 80% on a web host","JVM garbage collection taking longer","Thread count rising on payment-service","Checkout latency far above normal"],"correct":3,"explanation":"Alert on symptoms users feel (error rate, latency, availability); causes such as CPU belong on dashboards."},
    {"section":"Monitor types","question":"Which monitor type fits each need?","options":["1 outlier, 2 forecast, 3 anomaly, 4 composite","1 anomaly, 2 forecast, 3 outlier, 4 composite","1 anomaly, 2 metric, 3 outlier, 4 SLO / burn rate","1 forecast, 2 anomaly, 3 outlier, 4 composite"],"correct":1,"explanation":"These four needs are the lesson's own examples for anomaly, forecast, outlier and composite monitors.","code":"1. Traffic that is unusual for this time of day\n2. The disk will be full in 3 days\n3. One host behaving differently from its group\n4. Alert only when latency AND error rate are both high\n(each line is a separate monitor to build)"},
    {"section":"Monitor types","question":"Which monitor type catches the problem in this table?","options":["Outlier","Forecast","Composite","SLO / burn rate"],"correct":0,"explanation":"An outlier monitor finds one host behaving differently from its group, here web-03.","code":"Group: web hosts behind the same load balancer\nhost     cpu   latency\nweb-01   22%   120 ms\nweb-02   21%   118 ms\nweb-03   86%   940 ms\nweb-04   23%   121 ms"},
    {"section":"Monitor types","question":"When does this composite monitor alert?","options":["At 10:00, 10:05 and 10:10","At 10:00 and 10:10","Only at 10:10","At no point"],"correct":2,"explanation":"A composite alerts only when A and B are both true, which happens only at 10:10.","code":"Composite: A && B\nA = latency monitor, B = error-rate monitor\n10:00  A: OK     B: ALERT\n10:05  A: ALERT  B: OK\n10:10  A: ALERT  B: ALERT\n10:15  A: OK     B: OK"},
    {"section":"Monitor types","question":"Which monitor type matches each data source?","options":["1 metric, 2 APM, 3 host, 4 log","1 log, 2 APM, 3 process, 4 metric","1 log, 2 metric, 3 process, 4 APM","1 APM, 2 log, 3 process, 4 metric"],"correct":1,"explanation":"Log monitors count matching logs, APM watches error rate and p95 per endpoint, process monitors spot a gone process, metric monitors check thresholds such as queue depth.","code":"1. Count of error logs matching service:payment status:error\n2. p95 latency per endpoint of order-service\n3. The java process on db-01 is gone\n4. Queue depth above 1,000 messages\n(one monitor per line)"},
    {"section":"Monitor types","question":"Which monitor type fits this situation?","options":["Anomaly","Outlier","Composite","Forecast"],"correct":3,"explanation":"A forecast monitor predicts things like \"the disk will be full in 3 days\" from the trend.","code":"db-01 disk used, daily:\nMon 70%   Tue 75%   Wed 80%   Thu 85%\nGoal: warn the team before it fills, not when it is full.\n(growth is steady at about 5% a day)\nOther disks in the group look the same."},
    {"section":"Monitor types","question":"Which monitor type is built for the error budget burning too fast?","options":["Outlier","Forecast","SLO / burn rate","Process"],"correct":2,"explanation":"SLO / burn-rate monitors alert when the error budget is burning too fast."},
    {"section":"Monitor types","question":"Which pairing of monitor type and example is wrong?","options":["Outlier: the disk will be full in 3 days","Synthetic: an endpoint is down","Host: a host is not reporting","Metric: a custom business metric crosses a threshold"],"correct":0,"explanation":"\"The disk will be full in 3 days\" is the forecast example; outlier is one host behaving differently from its group."},
    {"section":"Monitor types","question":"Login traffic is always low at 03:00 and high at 12:00. Why does a fixed threshold of 100 logins/min fit badly?","options":["A fixed threshold cannot be used on any custom metric","It can only alert per host, never per service or env","It needs a composite monitor to evaluate at all","It fires every night at 03:00, when low traffic is normal"],"correct":3,"explanation":"Anomaly monitors judge traffic against what is usual for this time of day; a fixed line ignores the daily pattern."},
    {"section":"Monitor types","question":"Which two monitor types does the lesson list for \"the error budget is burning\" and \"an endpoint is down\"?","options":["Composite and process","SLO / burn rate and synthetic","Anomaly and host","Forecast and log"],"correct":1,"explanation":"SLO / burn rate covers the error budget; synthetic monitors catch an endpoint that is down."},
    {"section":"Alert message template","question":"The monitor goes into alert at 7.5 on env lab. What is posted to Slack?","options":["Order errors at 7.5% on lab. Runbook: <link>","Order errors back to normal.","Order errors at {{value}}% on {{env.name}}. Runbook: <link>","Order errors at 7.5% on lab. Order errors back to normal."],"correct":0,"explanation":"Only the is_alert block is used when alerting, and {{value}} and {{env.name}} are filled in.","code":"{{#is_alert}}Order errors at {{value}}% on {{env.name}}. Runbook: <link> @slack-alerts{{/is_alert}}\n{{#is_recovery}}Order errors back to normal.{{/is_recovery}}\n(monitor: order-service error rate)\n(value at trigger: 7.5)\n(tag env:lab)"},
    {"section":"Alert message template","question":"The monitor recovers. Which text does the message produce?","options":["Order errors at 0.4% on lab. Runbook: <link>","Nothing, recoveries never send a message","Order errors back to normal.","Both lines, one after the other"],"correct":2,"explanation":"On recovery only the is_recovery block is used.","code":"{{#is_alert}}Order errors at {{value}}% on {{env.name}}. Runbook: <link> @slack-alerts{{/is_alert}}\n{{#is_recovery}}Order errors back to normal.{{/is_recovery}}\n(monitor: order-service error rate)\n(value now: 0.4)\n(tag env:lab)"},
    {"section":"Alert message template","question":"What is wrong with this message?","options":["{{value}} is not allowed inside is_alert","@slack-alerts sits only in the recovery block","The runbook link must go in the recovery block","is_alert blocks cannot span several lines"],"correct":1,"explanation":"In the lesson's template the @slack-alerts mention is inside is_alert, so the alert itself notifies the channel.","code":"{{#is_alert}}\nOrder errors at {{value}}% on {{env.name}}. Runbook: <link>\n{{/is_alert}}\n{{#is_recovery}}Order errors back to normal. @slack-alerts{{/is_recovery}}\n(the team says alerts never reach Slack)"},
    {"section":"Alert message template","question":"Which of the lesson's message requirements does this message miss?","options":["It notifies no channel at all","It has no recovery message block","It uses is_alert where is_recovery belongs","It lacks what, where, how bad and a runbook"],"correct":3,"explanation":"A good message says what is wrong, where and how bad, links the runbook and notifies the right channel.","code":"{{#is_alert}}\nSomething is wrong. Please check. @slack-alerts\n{{/is_alert}}\n{{#is_recovery}}All good again.{{/is_recovery}}\n(monitor: order-service error rate on prod)"},
    {"section":"Alert message template","question":"What does {{env.name}} put into the message?","options":["The monitor's name and id","The name of the Slack channel to use","The env tag's value, e.g. prod or lab","The runbook link for the service"],"correct":2,"explanation":"The template reads \"on {{env.name}}\", filling in which environment is affected."},
    {"section":"Alert message template","question":"Why does the lesson keep a separate recovery message?","options":["So the channel hears when the problem is over","Datadog refuses monitors without such a block","So the alert can page the on-call twice as often","So the runbook link is sent to the channel again"],"correct":0,"explanation":"The lesson's template has a separate recovery message (\"Order errors back to normal.\")."},
    {"section":"Alert message template","question":"Which message follows the lesson's template most closely?","options":["A","C","D","B"],"correct":3,"explanation":"B says what, where and how bad, links the runbook, notifies a channel and has a recovery message.","code":"A: {{#is_alert}}Errors!{{/is_alert}}\nB: {{#is_alert}}Order errors at {{value}}% on {{env.name}}. Runbook: <link> @slack-alerts{{/is_alert}}\n   {{#is_recovery}}Order errors back to normal.{{/is_recovery}}\nC: {{#is_alert}}Order errors at {{value}}%.{{/is_alert}}\nD: {{#is_recovery}}Order errors at {{value}}% @slack-alerts{{/is_recovery}}"},
    {"section":"Hands-on lab: build low-noise monitors","question":"Which setting differs from the lab's APM monitor?","options":["The window, which should be 1 minute","The warning, which should be 2%, below the alert","The alert threshold, which should be 2%","The type, which should be a log monitor"],"correct":1,"explanation":"Lab step 2: error rate above 5% over 5 minutes, warning at 2%.","code":"Monitor: order-service error rate\ntype:     APM\nwindow:   last 5 minutes\nalert:    above 5%\nwarning:  above 8%"},
    {"section":"Hands-on lab: build low-noise monitors","question":"Which state is the lab's APM monitor in for this 5-minute window?","options":["Warning","OK","Alert","No data"],"correct":0,"explanation":"Every minute is above the 2% warning and none is above 5%, so it warns but does not alert.","code":"order-service error rate per minute (%):\n3, 4, 3, 3, 4\nalert:   above 5% over 5 minutes\nwarning: above 2%\n(nothing else in the window)"},
    {"section":"Hands-on lab: build low-noise monitors","question":"Which setting differs from the lab's heap monitor?","options":["The metric, which should be jvm.gc.time","The threshold, which should be 95%","The grouping, which should be multi-alert by host","The channel, which should be email only"],"correct":2,"explanation":"Lab step 3: jvm.heap_memory above 85% of max, multi-alert by host.","code":"Monitor: JVM heap\nmetric:    jvm.heap_memory\nalert:     above 85% of max\ngrouping:  simple alert (one alert for all hosts)\nmessage:   Heap high. @slack-alerts"},
    {"section":"Hands-on lab: build low-noise monitors","question":"With multi-alert by host, how many alerts does the heap monitor raise?","options":["1, one alert for the group","2, for host-a and host-d","3, for host-a, host-b and host-d","4, one per host"],"correct":1,"explanation":"Multi-alert evaluates each host; only host-a (91) and host-d (86) are above 85, and 85 itself is not above 85.","code":"jvm.heap_memory as % of max, threshold 85%:\nhost-a  91%\nhost-b  85%\nhost-c  40%\nhost-d  86%"},
    {"section":"Hands-on lab: build low-noise monitors","question":"Which lab monitor is meant to catch a silent drop in sales?","options":["The composite of latency and error rate","The jvm.heap_memory metric monitor","The SLO burn-rate alert","The anomaly monitor on shop.orders.placed"],"correct":3,"explanation":"Lab step 4 creates an anomaly monitor on shop.orders.placed to catch a silent drop in sales."},
    {"section":"Hands-on lab: build low-noise monitors","question":"Which setting differs from the lab's SLO?","options":["The target, which should be 100%","The service, which should be payment-service","The window, which should be 7 days","The burn-rate alert, which should be removed"],"correct":2,"explanation":"Lab step 6: 99% of order-service requests succeed over 7 days, plus a burn-rate alert.","code":"SLO: order-service availability\ntarget:  99% of requests succeed\nwindow:  30 days\nalerts:  burn-rate alert to @slack-alerts\nservice: order-service"},
    {"section":"Hands-on lab: build low-noise monitors","question":"A 30-minute downtime runs 02:00-02:30. Which of these alerts are silenced?","options":["02:10 and 02:29","Only 02:10","01:55, 02:10 and 02:29","All four"],"correct":0,"explanation":"A downtime silences only what happens inside its window, 02:00 to 02:30.","code":"01:55  error rate above 5%\n02:10  error rate above 5%\n02:29  error rate above 5%\n02:40  error rate above 5%\n(same monitor each time)"},
    {"section":"Hands-on lab: build low-noise monitors","question":"In the last lab step, how do you make the error monitor fire?","options":["Stop the Datadog Agent on the lab host","Lower the alert threshold to 0% for a while","Delete the order-service SLO and its alert","Run the payment code that fails 10% of calls"],"correct":3,"explanation":"Step 7 triggers the error monitor with the 10%-failure payment code, then schedules a 30-minute downtime."},
    {"section":"Hands-on lab: build low-noise monitors","question":"Which order matches the lab's steps?","options":["c, b, a, e, d","b, c, a, e, d","b, c, e, a, d","b, a, c, d, e"],"correct":1,"explanation":"The lab connects a channel first, then APM, heap and anomaly monitors, the composite, the SLO, and last the trigger and downtime.","code":"a) Create the composite: high latency AND high error rate\nb) Connect Slack or email\nc) Create the APM error-rate monitor\nd) Trigger the error monitor and schedule a downtime\ne) Create the SLO and burn-rate alert"},
  ] as SeedQuestion[]).map(retireAt([2,4,6,7,8,11,16,25,27,28,36,39,42,45,50])),
};
