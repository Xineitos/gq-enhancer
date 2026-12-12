import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "alerting-without-the-noise",
  "idPrefix": "dd.alert",
  "questions": [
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
    }
  ]
};
