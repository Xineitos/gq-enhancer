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
      "options": [
        "Frequent and vague",
        "Informational only",
        "Actionable, urgent and rare",
        "Silent"
      ],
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
      "options": [
        "Too many noisy alerts that need no action",
        "Alerts are too rare",
        "Alerts are colourful",
        "Alerts are correct"
      ],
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
      "options": [
        "Causes are invisible",
        "Users feel symptoms; causes create noise",
        "Symptoms are cheaper",
        "No reason"
      ],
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
      "options": [
        "Site down",
        "Payments failing",
        "SLO burning fast",
        "Disk 80% or a cert expiring in 14 days"
      ],
      "correct": 3,
      "explanation": "Not urgent."
    },
    {
      "section": "Alert coverage strategy",
      "question": "Every alert should have what?",
      "options": [
        "A meme",
        "An owner, a runbook link and a clear title",
        "No title",
        "Many owners"
      ],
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
      "options": [
        "A joke, a GIF, a link",
        "Only the metric name",
        "Nothing",
        "What's wrong, where/how bad, and a runbook or next step"
      ],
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
      "options": [
        "Adding alerts",
        "Deleting monitors",
        "Changing units",
        "Preventing flapping between alert and OK"
      ],
      "correct": 3,
      "explanation": "Hysteresis."
    },
    {
      "section": "Alert coverage strategy",
      "question": "What is a multi-alert monitor?",
      "options": [
        "Many monitors for one host",
        "An alert sent to many people",
        "A dashboard",
        "One monitor that alerts separately per group, such as host or service"
      ],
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
      "options": [
        "It's never important",
        "Missing data can mean an outage or a broken collector",
        "It saves cost",
        "Required syntax"
      ],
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
      "options": [
        "Recovery text",
        "Dashboard text",
        "Nothing",
        "Text sent only when the monitor alerts"
      ],
      "correct": 3,
      "explanation": "Conditional message."
    },
    {
      "section": "Alert message template",
      "question": "What does {{#is_recovery}} wrap?",
      "options": [
        "Alert text",
        "Warning text",
        "Text sent when the monitor recovers",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Recovery message."
    },
    {
      "section": "Alert message template",
      "question": "What does {{value}} insert?",
      "options": [
        "The host password",
        "The metric value that triggered the alert",
        "A random number",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Template variable."
    },
    {
      "section": "Alert message template",
      "question": "What does @slack-alerts do in a message?",
      "options": [
        "Deletes Slack",
        "Adds a tag",
        "Notifies the alerts Slack channel",
        "Mutes the alert"
      ],
      "correct": 2,
      "explanation": "Notification handle."
    },
    {
      "section": "Hands-on lab: build low-noise monitors",
      "question": "What's the first lab step?",
      "options": [
        "Delete dashboards",
        "Install Java",
        "Connect a notification channel such as Slack or email",
        "Buy servers"
      ],
      "correct": 2,
      "explanation": "Channel."
    },
    {
      "section": "Hands-on lab: build low-noise monitors",
      "question": "Error rate thresholds for the APM monitor?",
      "options": [
        "Alert at 0.0001%",
        "Alert above 5% over 5 minutes, warn at 2%",
        "Alert at 90%",
        "No thresholds"
      ],
      "correct": 1,
      "explanation": "Lab monitor."
    },
    {
      "section": "Hands-on lab: build low-noise monitors",
      "question": "Heap monitor threshold in the lab?",
      "options": [
        "Above 1%",
        "jvm.heap_memory above 85% of max, multi-alert by host",
        "Below 10%",
        "None"
      ],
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
      "options": [
        "CPU or disk",
        "High latency AND high error rate",
        "Billing and DNS",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Both true."
    },
    {
      "section": "Hands-on lab: build low-noise monitors",
      "question": "What SLO does the lab create?",
      "options": [
        "100% forever",
        "99% of order-service requests succeed over 7 days",
        "50% per hour",
        "None"
      ],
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
      "options": [
        "The monitor stays quiet while errors continue",
        "More alerts",
        "Data deleted",
        "Agent stops"
      ],
      "correct": 0,
      "explanation": "Silence."
    },
    {
      "section": "Alert coverage strategy",
      "question": "Alert per host vs multi-alert by service?",
      "options": [
        "Per host is always better",
        "Multi-alert by service groups related alerts and reduces noise",
        "Same",
        "Neither works"
      ],
      "correct": 1,
      "explanation": "Grouping."
    },
    {
      "section": "Monitor types",
      "question": "Which monitor type fits 'certificate expires in 30 days'?",
      "options": [
        "Outlier",
        "Composite",
        "SSL (synthetic) monitor",
        "Process"
      ],
      "correct": 2,
      "explanation": "Expiry."
    },
    {
      "section": "Alert coverage strategy",
      "question": "CPU 80% pages every night but nothing is wrong. Fix?",
      "options": [
        "Page more people",
        "Lower the threshold",
        "Add more CPU alerts",
        "Move it to a dashboard or notify level"
      ],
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
      "options": [
        "A named person or team",
        "Nobody",
        "Everyone",
        "The vendor"
      ],
      "correct": 0,
      "explanation": "Ownership."
    },
    {
      "section": "Monitor types",
      "question": "A burn-rate alert relates to what?",
      "options": [
        "How fast the SLO error budget is consumed",
        "Disk burn",
        "CPU temperature",
        "Cost"
      ],
      "correct": 0,
      "explanation": "Budget consumption."
    },
    {
      "section": "Alert coverage strategy",
      "question": "What does a runbook link give the responder?",
      "options": [
        "Billing info",
        "Nothing",
        "Steps to diagnose and fix",
        "Passwords"
      ],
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
      "options": [
        "Monitors crashing",
        "Too few alerts",
        "People ignoring alerts because there are too many",
        "A Datadog feature"
      ],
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
