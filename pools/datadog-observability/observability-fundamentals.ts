import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "observability-fundamentals",
  "idPrefix": "dd.obs",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "What does observability mean?",
      "options": ["Logging in to servers and reading files to guess the cause", "Answering what is broken and why from the data systems emit", "Running uptime checks against every public endpoint", "Writing unit tests that cover every failure mode"],
      "correct": 1,
      "explanation": "Data-driven diagnosis."
    },
    {
      "section": "Why should you know this?",
      "question": "Only iPhone users in Brazil are slow and no alert exists. What helps?",
      "options": ["Slicing data by tags to find the pattern", "Restarting the app servers one by one", "Adding CPU alerts on every host", "Ignoring it until someone opens a ticket"],
      "correct": 0,
      "explanation": "Unknown unknowns."
    },
    {
      "section": "How Datadog fits together",
      "question": "What are the four stages in Datadog?",
      "options": ["Collect, store/process, visualize, act", "Plan, code, test and deploy", "Read, write, delete and update", "Login, search, logout and repeat"],
      "correct": 0,
      "explanation": "Mental model."
    },
    {
      "section": "How Datadog fits together",
      "question": "Monitors and automation belong to which stage?",
      "options": [
        "Collecting",
        "Storing",
        "Acting",
        "Visualizing"
      ],
      "correct": 2,
      "explanation": "Respond to data."
    },
    {
      "section": "How Datadog fits together",
      "question": "The Agent and tracers belong to which stage?",
      "options": [
        "Acting",
        "Collecting",
        "Visualizing",
        "Storing"
      ],
      "correct": 1,
      "explanation": "Data collection."
    },
    {
      "section": "How Datadog fits together",
      "question": "Dashboards and notebooks belong to which stage?",
      "options": [
        "Collecting",
        "Visualizing",
        "Acting",
        "Storing"
      ],
      "correct": 1,
      "explanation": "Display."
    },
    {
      "section": "The three pillars (plus one)",
      "question": "Which signal answers 'is something wrong?'",
      "options": [
        "Traces",
        "Metrics",
        "Profiles",
        "Logs only"
      ],
      "correct": 1,
      "explanation": "Numbers over time."
    },
    {
      "section": "The three pillars (plus one)",
      "question": "Which signal answers 'what exactly happened?'",
      "options": [
        "Metrics",
        "Logs",
        "Profiles",
        "Tags"
      ],
      "correct": 1,
      "explanation": "Text events."
    },
    {
      "section": "The three pillars (plus one)",
      "question": "Which signal answers 'where is it slow?'",
      "options": [
        "Logs",
        "Metrics only",
        "Traces",
        "Tags"
      ],
      "correct": 2,
      "explanation": "Request path."
    },
    {
      "section": "The three pillars (plus one)",
      "question": "Which signal answers 'which line of code?'",
      "options": [
        "Metrics",
        "Logs",
        "Profiles",
        "Events"
      ],
      "correct": 2,
      "explanation": "Code-level resource use."
    },
    {
      "section": "The three pillars (plus one)",
      "question": "CPU 92% and 340 requests/sec are examples of?",
      "options": [
        "Metrics",
        "Logs",
        "Traces",
        "Profiles"
      ],
      "correct": 0,
      "explanation": "Numbers."
    },
    {
      "section": "The three pillars (plus one)",
      "question": "'ERROR Payment failed: timeout' is an example of?",
      "options": [
        "A metric",
        "A trace",
        "A tag",
        "A log"
      ],
      "correct": 3,
      "explanation": "Text event."
    },
    {
      "section": "The three pillars (plus one)",
      "question": "checkout > payment > DB taking 2.4 s is an example of?",
      "options": [
        "A metric",
        "A log",
        "A trace",
        "A profile"
      ],
      "correct": 2,
      "explanation": "Request path."
    },
    {
      "section": "The three pillars (plus one)",
      "question": "OrderService.calc() using 60% CPU is an example of?",
      "options": [
        "A log",
        "A metric",
        "A profile",
        "A trace"
      ],
      "correct": 2,
      "explanation": "Code-level."
    },
    {
      "section": "The three pillars (plus one)",
      "question": "Which signal best shows where time goes along a request path?",
      "options": [
        "Logs",
        "Metrics",
        "Traces",
        "SLOs"
      ],
      "correct": 2,
      "explanation": "Quiz answer."
    },
    {
      "section": "Key ideas to remember",
      "question": "What are the four golden signals?",
      "options": [
        "Latency, traffic, errors, saturation",
        "CPU, RAM, disk, network",
        "Logs, metrics, traces, profiles",
        "Speed, cost, quality, scope"
      ],
      "correct": 0,
      "explanation": "Monitor these first."
    },
    {
      "section": "Key ideas to remember",
      "question": "If you monitor nothing else, monitor what?",
      "options": [
        "Disk space only",
        "Log volume",
        "Number of hosts",
        "The golden signals"
      ],
      "correct": 3,
      "explanation": "Core health."
    },
    {
      "section": "Key ideas to remember",
      "question": "Why are tags called the glue?",
      "options": ["They store the raw data for every signal", "They send alerts when a value changes", "They let you filter and group every signal", "They install the Agent on new hosts"],
      "correct": 2,
      "explanation": "env, service, team."
    },
    {
      "section": "Key ideas to remember",
      "question": "What is the number one beginner mistake?",
      "options": [
        "Too many dashboards",
        "Using APM",
        "Bad tagging",
        "Using logs"
      ],
      "correct": 2,
      "explanation": "Tags drive everything."
    },
    {
      "section": "Key ideas to remember",
      "question": "Monitoring vs observability?",
      "options": ["Monitoring flags known failures; observability explores unknown ones", "They're identical, just different words for one practice", "Observability is only logs; monitoring covers everything else", "Monitoring is only traces; observability adds metrics and logs"],
      "correct": 0,
      "explanation": "Known vs unknown."
    },
    {
      "section": "Key ideas to remember",
      "question": "What is an SLI?",
      "options": ["A target, e.g. 99% of requests over 30 days", "A dashboard showing the service's health", "A measurement, e.g. 99.2% of requests under 500 ms", "A log pipeline that counts failed requests"],
      "correct": 2,
      "explanation": "Indicator."
    },
    {
      "section": "Key ideas to remember",
      "question": "What is an SLO?",
      "options": ["A raw measurement, e.g. 99.2% under 500 ms", "A target, e.g. 99% over 30 days", "An alert channel for reliability breaches", "A trace that failed its latency target"],
      "correct": 1,
      "explanation": "Objective."
    },
    {
      "section": "Key ideas to remember",
      "question": "Why do tags matter more than dashboards early on?",
      "options": ["Dashboards are only as good as the tags behind them", "Dashboards are deprecated in newer Datadog plans", "Tags are free, while dashboards are billed per widget", "Dashboards need no data, so tags can wait until later"],
      "correct": 0,
      "explanation": "Foundations."
    },
    {
      "section": "Key ideas to remember",
      "question": "Example of a good tag?",
      "options": [
        "random123",
        "my-cool-host-please",
        "env:prod",
        "!!!"
      ],
      "correct": 2,
      "explanation": "key:value."
    },
    {
      "section": "Key ideas to remember",
      "question": "Which tag identifies ownership?",
      "options": [
        "team:payments",
        "env:prod",
        "version:1.0",
        "region:us"
      ],
      "correct": 0,
      "explanation": "Ownership."
    },
    {
      "section": "Words you will see everywhere",
      "question": "What is a host?",
      "options": [
        "A log line",
        "A server or VM",
        "A trace",
        "A tag"
      ],
      "correct": 1,
      "explanation": "Infrastructure unit."
    },
    {
      "section": "Words you will see everywhere",
      "question": "What is the Agent?",
      "options": ["Datadog's collector program", "A dashboard that lists all hosts", "A monitor that checks each host", "A cloud region where data lives"],
      "correct": 0,
      "explanation": "Runs on hosts."
    },
    {
      "section": "Words you will see everywhere",
      "question": "What is a span?",
      "options": [
        "A whole request",
        "One step inside a trace",
        "A metric",
        "A host"
      ],
      "correct": 1,
      "explanation": "Trace unit."
    },
    {
      "section": "Words you will see everywhere",
      "question": "What is a trace?",
      "options": ["A log file written by each service", "A CPU metric sampled for each request", "The path one request takes through services", "A tag attached to every request made"],
      "correct": 2,
      "explanation": "End to end."
    },
    {
      "section": "Words you will see everywhere",
      "question": "What is a tag?",
      "options": ["A metric value recorded per host", "A log level such as WARN or ERROR", "A key:value label such as env:prod", "A host name, and nothing else"],
      "correct": 2,
      "explanation": "Label."
    },
    {
      "section": "Words you will see everywhere",
      "question": "What is a metric?",
      "options": [
        "A text line",
        "A request path",
        "A number over time",
        "A profile"
      ],
      "correct": 2,
      "explanation": "Time series."
    },
    {
      "section": "How to use this course",
      "question": "When should you start the 14-day trial?",
      "options": ["Before reading any of the material", "After you finish the whole course", "Never — the free tier covers every lab", "The day you begin the lab setup module"],
      "correct": 3,
      "explanation": "Fit trial-heavy labs in."
    },
    {
      "section": "How to use this course",
      "question": "Which modules should fall inside the trial?",
      "options": ["Only the fundamentals module", "Only the GCP integration module", "APM, profiler, logs and Synthetics", "None — the trial isn't needed"],
      "correct": 2,
      "explanation": "Trial-heavy."
    },
    {
      "section": "How to use this course",
      "question": "What should you write after each lab?",
      "options": ["Nothing — the lab speaks for itself", "Your password, in case you forget it", "What you did, what broke and how you fixed it", "A long essay on Datadog's history"],
      "correct": 2,
      "explanation": "Learning notes."
    },
    {
      "section": "How to use this course",
      "question": "Why must you do the labs?",
      "options": ["They're optional extras for keen learners", "Datadog is learned by clicking and breaking things", "Labs are graded and nothing else counts", "To use up the trial's free credits"],
      "correct": 1,
      "explanation": "Hands-on learning."
    },
    {
      "section": "How to use this course",
      "question": "How many hours a week does the 8-week plan expect?",
      "options": [
        "40",
        "6 to 8",
        "1",
        "20 to 25"
      ],
      "correct": 1,
      "explanation": "Schedule."
    },
    {
      "section": "What you need",
      "question": "Which account is optional and used only for one module?",
      "options": [
        "Datadog",
        "AWS",
        "GitHub",
        "GCP"
      ],
      "correct": 3,
      "explanation": "GCP module only."
    },
    {
      "section": "What you need",
      "question": "Which runtime do APM and profiler labs use?",
      "options": ["Java 17+ with Maven", "PHP 5 with Composer", "Ruby 1.8 with Bundler", "COBOL on a mainframe"],
      "correct": 0,
      "explanation": "Java examples."
    },
    {
      "section": "What you need",
      "question": "Which tools run Kubernetes labs on a laptop?",
      "options": ["Excel with a cluster template", "Lighthouse running in Chrome", "Eclipse MAT on heap dumps", "Docker with kind or minikube"],
      "correct": 3,
      "explanation": "Local clusters."
    },
    {
      "section": "Hands-on lab: no account needed",
      "question": "What do you list for an app in the no-account lab?",
      "options": ["Its full source code, line by line", "Its users' passwords for later testing", "A metric, a log line and a trace for an outage", "Nothing — this lab is reading only"],
      "correct": 2,
      "explanation": "Signals."
    },
    {
      "section": "Hands-on lab: no account needed",
      "question": "How many tags do you write for everything?",
      "options": [
        "Zero",
        "Fifty",
        "One per request",
        "Three"
      ],
      "correct": 3,
      "explanation": "e.g. env, service, team."
    },
    {
      "section": "Key ideas to remember",
      "question": "Latency is which golden signal?",
      "options": [
        "How many requests",
        "How long requests take",
        "How many errors",
        "How full resources are"
      ],
      "correct": 1,
      "explanation": "Speed."
    },
    {
      "section": "Key ideas to remember",
      "question": "Saturation measures what?",
      "options": ["The number of requests received", "The number of errors returned", "The response time of each request", "How full a resource is"],
      "correct": 3,
      "explanation": "Capacity."
    },
    {
      "section": "Key ideas to remember",
      "question": "Traffic measures what?",
      "options": ["CPU temperature on each of the hosts", "Demand on the system, e.g. requests/sec", "Error messages logged by each service", "Disk size available on each host"],
      "correct": 1,
      "explanation": "Load."
    },
    {
      "section": "Why should you know this?",
      "question": "Checkout errors spike at 2 am. What lets on-call find the cause fast?",
      "options": ["SSHing into every server to read logs", "Correlated traces, logs and metrics", "Waiting until morning to investigate", "Rebooting everything and hoping"],
      "correct": 1,
      "explanation": "Observability payoff."
    },
    {
      "section": "Key ideas to remember",
      "question": "99% availability over 30 days is an example of?",
      "options": [
        "An SLI",
        "A metric name",
        "An SLO",
        "A tag"
      ],
      "correct": 2,
      "explanation": "Target."
    },
    {
      "section": "Key ideas to remember",
      "question": "Why do teams set SLOs?",
      "options": ["To reduce the volume of logs collected", "To install the Agent on every host", "To build dashboards automatically for teams", "To set a reliability target and error budget"],
      "correct": 3,
      "explanation": "Reliability goals."
    },
    {
      "section": "Words you will see everywhere",
      "question": "A log is…",
      "options": [
        "A number over time",
        "A request path",
        "A label",
        "A text line an app writes"
      ],
      "correct": 3,
      "explanation": "Text event."
    },
    {
      "section": "How Datadog fits together",
      "question": "When you feel lost in Datadog, which question helps?",
      "options": ["Which colour is this widget showing?", "Who built this dashboard originally?", "Am I collecting, storing, or acting?", "How old is the data on this page?"],
      "correct": 2,
      "explanation": "Orientation."
    },
    {
      "section": "Key ideas to remember",
      "question": "Observability helps most with which problems?",
      "options": [
        "Only known disk-full alerts",
        "Only billing",
        "Only UI bugs",
        "Unknown, unexpected ones"
      ],
      "correct": 3,
      "explanation": "Unknown unknowns."
    }
  ]
};
