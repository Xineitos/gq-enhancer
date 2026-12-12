import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "observability-fundamentals",
  "idPrefix": "dd.obs",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"Which idea from the lesson does this on-call timeline show?","options":["An SLO answering leadership's question in one number","Finding the cause from a trace instead of SSHing around","Slicing data by tags to find a problem with no alert","Using a profile to find the slow line of Java code"],"correct":1,"explanation":"This is the lesson's first use case: the cause comes from a trace, not from logging into ten servers.","code":"02:04  Alert: checkout error rate at 8%\n02:06  On-call opens the trace of one failed POST /checkout\n02:07  Span payment-api -> card-gateway: 30 s timeout\n02:09  Root cause found; nobody logged into a server\n02:10  Fix rolled out, errors back to normal"},
    {"section":"Why should you know this?","question":"No alert fired for this problem. What made it visible?","options":["An alert on the overall checkout latency","A profile of the checkout service's code","Tags that let the data be sliced and grouped","An SLO evaluated over the last 30 days"],"correct":2,"explanation":"The overall number looks fine; only slicing by tags such as device and country exposes the iPhone-in-Brazil problem.","code":"p95 latency, service:checkout, last 1 h\n  overall                   : 410 ms\n  by device   : android 390 ms | iphone 980 ms\n  by country  : BR 1.6 s       | US 400 ms\n  iphone + BR : 2.9 s          | all others ~400 ms"},
    {"section":"Why should you know this?","question":"Leadership asks whether checkout meets its reliability target. What answers in one number?","options":["A trace of one checkout request","A dashboard of host CPU usage","A log search for checkout errors","An SLO for the checkout service"],"correct":3,"explanation":"The lesson's third use case: an SLO answers the reliability question in one number."},
    {"section":"Why should you know this?","question":"Observability lets you answer which question from the data your systems emit?","options":["Which server should I log into first?","What is broken, and why is it broken?","Who deployed the most recent change?","How much does the platform cost us?"],"correct":1,"explanation":"Observability means answering \"what is broken and why?\" from emitted data, without logging into servers and guessing."},
    {"section":"How to use this course","question":"This learner chose the 4-week fast track. Which two entries go against the course advice?","options":["Hours per week and the notebook entry","Weeks available and hours per week","Trial start day and skipping the labs","Trial start day and the notebook entry"],"correct":2,"explanation":"13 h/week fits the 4-week track and 3 notebook lines are advised; the trial should start at lab setup and labs must not be skipped.","code":"Learner plan\n  Weeks available : 4\n  Hours per week  : 13\n  Trial started   : day 1, while reading the fundamentals\n  Labs            : will skip them to save time\n  Notebook        : 3 lines after each module"},
    {"section":"How to use this course","question":"Why does the course say to start the 14-day trial on the day you begin the lab setup module?","options":["So the trial ends before any paid features are used","So the AWS free tier and the trial run out together","So APM, profiler, logs and Synthetics fall inside it","So the fundamentals module can use the trial data"],"correct":2,"explanation":"Starting at lab setup keeps the trial-heavy modules (APM, profiler, logs, Synthetics) inside the 14 days."},
    {"section":"How to use this course","question":"Which notebook entry follows the course's 3-line advice?","options":["Entry A","Entry B","Entry C","Entry D"],"correct":1,"explanation":"The course asks for three lines: what you did, what broke and how you fixed it; only entry B has all three.","code":"# Notebook entries written after module 3\nA: Read the concepts. Took the test. Scored 80%.\nB: Did: ran the lab. Broke: no data showed. Fixed: a tag typo.\nC: Datadog has four stages and three pillars plus one.\nD: Did: read the concepts. Next: read them again."},
    {"section":"How to use this course","question":"Which two plans match the schedules the course suggests?","options":["Plans X and Y","Plans X and Z","Plans Y and W","Plans Z and W"],"correct":0,"explanation":"The course suggests 6 to 8 hours a week over 8 weeks, or 12 to 15 hours a week on a 4-week fast track.","code":"Plan X: 8 weeks x 7 hours a week\nPlan Y: 4 weeks x 14 hours a week\nPlan Z: 4 weeks x 7 hours a week\nPlan W: 8 weeks x 14 hours a week\n(course: 17 sections, 66 lectures, about 9 hours)"},
    {"section":"How to use this course","question":"In which order does the course say to work through each module?","options":["2, 1, 4, 3","4, 2, 1, 3","2, 4, 1, 3","1, 2, 4, 3"],"correct":2,"explanation":"Read the concepts, do the lab, take the topic test, then write the 3 notebook lines.","code":"Module routine (steps shuffled)\n1. Take the topic test\n2. Read the concepts\n3. Write 3 lines in a notebook\n4. Do the lab in your own environment"},
    {"section":"What you need","question":"Which item on this checklist blocks the APM, profiler and custom metric labs?","options":["Java 11, since those labs need Java 17+","No GCP account, which those labs need","kind, since those labs need minikube","GitHub, since those labs need GitLab"],"correct":0,"explanation":"The APM, profiler and custom metric labs need Java 17+ and Maven; GCP is only for the GCP module.","code":"Laptop checklist\n  [x] Terminal\n  [x] Java 11 + Maven\n  [x] Docker + kind\n  [x] GitHub account\n  [ ] GCP account"},
    {"section":"What you need","question":"Which labs can this learner not do yet?","options":["The APM and profiler labs that use Java","Most AWS labs, as the free tier is too small","The GCP module and the CI/CD and AIOps labs","Every lab, because a GCP account is required"],"correct":2,"explanation":"GCP is needed only for the GCP module and GitHub for the CI/CD and AIOps labs; the AWS free tier covers most labs.","code":"Accounts I have\n  Datadog : 14-day trial, starting at lab setup\n  AWS     : free tier\n  GCP     : none\n  GitHub  : none"},
    {"section":"What you need","question":"What does the lesson say new GCP users get?","options":["A 14-day free trial","$300 of free credit","A free tier for most labs","$100 of free credit"],"correct":1,"explanation":"The optional GCP account comes with $300 credit for new users."},
    {"section":"What you need","question":"Which statement about the course requirements is false?","options":["The AWS free tier covers most of the labs","A GCP account is needed only for one module","Kubernetes labs use Docker and kind or minikube","The Datadog free trial runs for 30 days"],"correct":3,"explanation":"The Datadog trial is 14 days; the other three statements match the lesson."},
    {"section":"Words you will see everywhere","question":"How many traces and spans does this excerpt show?","options":["3 traces and 1 span","1 trace and 4 spans","4 traces and 3 spans","1 trace and 3 spans"],"correct":3,"explanation":"A trace is the path of one request; each span is one step inside it, and the tags line is not a span.","code":"trace 7781  POST /checkout                 2.4 s\n  span  checkout-api  handle_request       2.4 s\n  span  payment-api   charge_card          1.9 s\n  span  postgres      SELECT orders        0.3 s\n  tags  env:prod  service:checkout"},
    {"section":"Words you will see everywhere","question":"Which mapping of these items is correct?","options":["a host, b metric, c log, d tag","a host, b log, c metric, d tag","a tag, b metric, c log, d host","a host, b metric, c trace, d tag"],"correct":0,"explanation":"A host is a server or VM, a metric is a number over time, a log is a text line an app writes, and a tag is a key:value label.","code":"# Four items from one incident\na) web-01 (an EC2 VM running Ubuntu)\nb) system.cpu.user = 42, 44, 91 at 10:00, 10:01, 10:02\nc) 2026-12-01 10:00:03 WARN Retry 2 for order 91\nd) team:payments"},
    {"section":"Words you will see everywhere","question":"Which lines follow the lesson's tag format?","options":["Only env:prod and team:payments","All four of the lines","Only service checkout","Only version=1.4 and env:prod"],"correct":0,"explanation":"A tag is a key:value label such as env:prod; a space or an equals sign is not that format.","code":"# tags on web-01\nenv:prod\nservice checkout\nteam:payments\nversion=1.4"},
    {"section":"Words you will see everywhere","question":"A trace is made up of which smaller units?","options":["Tags","Hosts","Spans","Metrics"],"correct":2,"explanation":"A span is one step inside a trace."},
    {"section":"Words you will see everywhere","question":"One request goes checkout > payment > DB. Which statement is true?","options":["It is one trace with a span for each step","It is three traces, one for each service","It is one span that holds three traces","It is one metric sampled three times"],"correct":0,"explanation":"A trace is one request's path; each step along it is a span."},
    {"section":"How Datadog fits together","question":"How many of these items belong to the collecting stage?","options":["Two of them","Three of them","Four of them","All six"],"correct":1,"explanation":"Collecting is the Agent, integrations and tracers (1-3); the dashboard visualizes, and the monitor and workflow act.","code":"1. Agent on web-01\n2. AWS integration\n3. Java tracer in checkout\n4. Dashboard \"Checkout overview\"\n5. Monitor \"error rate > 5%\"\n6. Workflow that restarts a service"},
    {"section":"How Datadog fits together","question":"What is wrong with this team wiki page?","options":["Tracers belong in the acting stage","Integrations belong in the storing stage","Monitors and notebooks are swapped","Nothing; it matches the lesson"],"correct":2,"explanation":"Notebooks belong with dashboards in visualizing; monitors belong with alerts and automation in acting.","code":"# Team wiki: Datadog stages\nCollecting  : Agent, integrations, tracers\nStoring     : processing incoming data\nVisualizing : dashboards, monitors\nActing      : notebooks, alerts, automation"},
    {"section":"How Datadog fits together","question":"Asking \"am I collecting, storing, or acting?\", where does this ticket's problem sit?","options":["Visualizing: the dashboard is broken","Acting: the monitor threshold is wrong","Storing: the data is being deleted","Collecting: nothing sends data yet"],"correct":3,"explanation":"With no Agent, nothing is collected, so the dashboard and monitor downstream have nothing to show or act on.","code":"# Ticket 412\nService   : billing-api\nDashboard : every widget says \"No data\"\nMonitor   : state \"No data\", never alerted\nAgent     : not installed on the billing hosts"},
    {"section":"How Datadog fits together","question":"Which of the four stages does this setup leave out?","options":["Collecting","Storing","Visualizing","Acting"],"correct":2,"explanation":"There are no dashboards or notebooks, so the visualizing stage is missing.","code":"Our setup for the order app\n  - Agent and Java tracer send data to Datadog\n  - Datadog stores and processes the data\n  - Monitors page on-call when errors rise\n  - A workflow restarts a stuck worker"},
    {"section":"The three pillars (plus one)","question":"Which signals answer Q1 to Q4, in order?","options":["Metrics, logs, traces, profiles","Metrics, traces, logs, profiles","Logs, traces, metrics, profiles","Metrics, traces, profiles, logs"],"correct":1,"explanation":"Metrics say something is wrong, traces say where it is slow, logs say what happened and profiles say which code.","code":"# Questions during the checkout incident\nQ1 Is checkout unhealthy right now?\nQ2 Which service on the checkout path takes the time?\nQ3 What error did payment-api write at 10:02?\nQ4 Which method in OrderService burns the CPU?"},
    {"section":"The three pillars (plus one)","question":"With only these logs and metrics, which question is still open?","options":["Is something wrong with checkout?","What exactly happened to payments?","Did traffic rise before the errors?","Where along the request is it slow?"],"correct":3,"explanation":"Metrics show something is wrong and logs show what happened; \"where is it slow?\" needs a trace.","code":"# Data on hand during the 02:00 incident\n02:04:11 ERROR Payment failed: timeout\n02:04:12 ERROR Payment failed: timeout\ncheckout requests/sec : 340, 352, 410, 980\ncheckout errors/min   : 2, 3, 41, 57"},
    {"section":"The three pillars (plus one)","question":"A metric shows CPU at 92% on the checkout hosts. Which signal finds the line of code responsible?","options":["A finer-grained CPU metric","A search of the error logs","A trace of one slow request","A profile of the service"],"correct":3,"explanation":"Profiles show which code uses CPU and memory; they answer \"which line of code?\"."},
    {"section":"The three pillars (plus one)","question":"What does this signal tell you that a CPU metric cannot?","options":["What exactly happened to order 91","How many requests per second arrive","Which method uses the most CPU","How long each service took per request"],"correct":0,"explanation":"Logs are timestamped text events that answer \"what exactly happened?\".","code":"02:04:09 INFO  POST /checkout order=91\n02:04:10 INFO  calling payment-api\n02:04:11 ERROR Payment failed: timeout\n02:04:11 INFO  POST /checkout status=500\n02:04:12 INFO  POST /checkout order=92"},
    {"section":"The three pillars (plus one)","question":"Which signal is the \"plus one\" added to the three pillars?","options":["Tags","Events","Profiles","SLOs"],"correct":2,"explanation":"The three pillars are metrics, logs and traces; profiles are the plus one."},
    {"section":"The three pillars (plus one)","question":"What does this metric tell you, and what does it not?","options":["The exact error message of each failure","Which line of code threw the errors","Something broke at 10:01, not what happened","Which span on the path was the slowest"],"correct":2,"explanation":"Metrics answer \"is something wrong?\"; what exactly happened needs logs.","code":"metric: checkout.errors (per minute)\n09:58  2\n09:59  3\n10:00  2\n10:01  41\n10:02  57"},
    {"section":"Key ideas to remember","question":"What is the SLI, and is the SLO met?","options":["SLI 99.2%; the 99% SLO is met","SLI 99%; the 99.2% SLO is missed","SLI 99.2%; the 99% SLO is missed","SLO 99.2%; the 99% SLI is met"],"correct":0,"explanation":"The SLI is the measurement (992,000 / 1,000,000 = 99.2%); the SLO is the 99% target, so it is met.","code":"checkout reliability report\n  window                 : last 30 days\n  requests total         : 1,000,000\n  requests under 500 ms  :   992,000\n  target                 : 99% under 500 ms over 30 days"},
    {"section":"Key ideas to remember","question":"What is the SLI here, and is the SLO met?","options":["98.5%, so the SLO is met","98.5%, so the SLO is missed","99.85%, so the SLO is met","1.5%, so the SLO is met"],"correct":1,"explanation":"30,000 of 2,000,000 is 1.5% slow, so 98.5% are under 500 ms, below the 99% target.","code":"service: search\nSLO    : 99% of requests under 500 ms over 30 days\n# 30-day window\nrequests total         : 2,000,000\nrequests over 500 ms   :    30,000"},
    {"section":"Key ideas to remember","question":"Which golden signals does this panel cover?","options":["Only latency and errors","Latency, traffic and errors only","Traffic and saturation only","All four golden signals"],"correct":3,"explanation":"Response time is latency, requests/sec is traffic, 5xx responses are errors and CPU used is saturation.","code":"checkout panel\n  p95 response time     : 420 ms\n  requests per second   : 340\n  5xx responses per sec : 4\n  CPU used              : 92%"},
    {"section":"Key ideas to remember","question":"Which practice fits each case?","options":["1 monitoring, 2 observability","1 observability, 2 monitoring","Both cases are monitoring","Both cases are observability"],"correct":0,"explanation":"Monitoring tells you a known thing broke (disk full); observability helps with unknown problems.","code":"# Two problems this week\nCase 1: alert \"disk /var > 95%\" fires on db-01\nCase 2: only iPhone users in Brazil see slow checkout;\n        nobody wrote an alert for it\n# Which practice fits each case?"},
    {"section":"Key ideas to remember","question":"Which hosts does this query include?","options":["Only web-01","web-01 and web-02","web-01 and web-03","All three hosts"],"correct":0,"explanation":"Only web-01 has exactly env:prod; inconsistent tags drop web-02 and web-03, which is why bad tagging is the top beginner mistake.","code":"# host tags\nweb-01  env:prod, service:checkout, team:payments\nweb-02  env:production, service:checkout\nweb-03  environment:prod, service:checkout, team:payments\n# query\navg CPU where env:prod AND service:checkout"},
    {"section":"Key ideas to remember","question":"Which statement is false?","options":["An SLI is a measurement; an SLO is the target","Tags let you filter and group everything","Monitoring is best for unknown, unexpected problems","Golden signals include latency and saturation"],"correct":2,"explanation":"Monitoring tells you a known thing broke; observability is what helps with unknown problems."},
    {"section":"Key ideas to remember","question":"Which three tags does the lesson use as examples of the glue?","options":["host:web-01, region:us and os:linux","env:prod, service:checkout and team:payments","env:prod, version:1.0 and region:us","service:checkout, host:web-01 and os:linux"],"correct":1,"explanation":"The lesson names env:prod, service:checkout and team:payments."},
    {"section":"Hands-on lab: no account needed","question":"Which command does the lab use to run a Spring Boot hello-world?","options":["A","B","C","D"],"correct":1,"explanation":"The refresher step runs a Spring Boot hello-world with mvn spring-boot:run.","code":"# candidate commands\nA  mvn spring-boot:start\nB  mvn spring-boot:run\nC  java -jar spring-boot:run\nD  mvn run spring-boot"},
    {"section":"Hands-on lab: no account needed","question":"Compared with the lab steps, what is missing from this write-up?","options":["A profile for the outage","An SLO for the site","A third tag, such as team","A second metric to watch"],"correct":2,"explanation":"The lab asks for three tags on everything, for example env, service and team.","code":"App      : hobby recipe site\nDrawing  : four-stage picture done\nMetric   : page load time (ms)\nLog      : \"ERROR DB connection refused\"\nTrace    : GET /recipe > api > db, 1.8 s\nTags     : env, service"},
    {"section":"Hands-on lab: no account needed","question":"Which Linux commands does the lab's refresher step list?","options":["ps, du -sh and service status","htop, free -m and journalctl","top, df -h and systemctl status","top, du -h and systemctl start"],"correct":2,"explanation":"The refresher is: SSH into a Linux box and run top, df -h and systemctl status."},
    {"section":"Hands-on lab: no account needed","question":"Why does the lab ask for one metric, one log line and one trace for an outage?","options":["They are the three tags put on everything","Each one answers a different outage question","Datadog bills for exactly three signal types","A trace is built from one metric and one log"],"correct":1,"explanation":"Metrics say something is wrong, logs say what happened and traces say where it is slow."},
    {"section":"Hands-on lab: no account needed","question":"Which step of this lab needs a Datadog account?","options":["Writing the three tags","Listing a metric, log and trace","Running the Spring Boot app","None of them"],"correct":3,"explanation":"The lab is \"no account needed\": drawing, listing signals, choosing tags and the Linux/Spring refresher all work offline."},
  ] as SeedQuestion[]).map(retireAt([3,15,19,23,24,26,31,34,36,38,39,40,41,47,50])),
};
