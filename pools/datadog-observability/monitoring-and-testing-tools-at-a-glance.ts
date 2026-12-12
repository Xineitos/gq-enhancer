import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "monitoring-and-testing-tools-at-a-glance",
  "idPrefix": "dd.tools",
  "questions": ([
    {
      "section": "Monitoring tools added beyond the course",
      "question": "Which tool shows what a real user saw when an error happened?",
      "options": ["Synthetics, replaying a scripted browser test", "DBM, showing the queries behind the error", "RUM with Session Replay", "The Profiler, showing CPU at the time"],
      "correct": 2,
      "explanation": "Real sessions."
    },
    {
      "section": "Monitoring tools added beyond the course",
      "question": "What does RUM measure?",
      "options": ["Scheduled robots that visit pages on a timer", "Database queries run by the web backend", "CI jobs that build and test the frontend", "Real users: page loads, Web Vitals, JS errors"],
      "correct": 3,
      "explanation": "Real users."
    },
    {
      "section": "Monitoring tools added beyond the course",
      "question": "What does Error Tracking do?",
      "options": ["Creates sample errors to test alerting", "Deletes logs once errors are resolved", "Runs tests against the failing endpoint", "Groups similar exceptions into tracked issues"],
      "correct": 3,
      "explanation": "Issue grouping."
    },
    {
      "section": "Monitoring tools added beyond the course",
      "question": "Cloud Network Monitoring was formerly called?",
      "options": [
        "APM",
        "NPM",
        "RUM",
        "DBM"
      ],
      "correct": 1,
      "explanation": "Network Performance Monitoring."
    },
    {
      "section": "Monitoring tools added beyond the course",
      "question": "What does Cloud Network Monitoring show?",
      "options": ["CPU time spent in each method of a service", "Traffic, latency and retransmits between services", "Billing for network traffic between regions", "Test results for network-dependent code"],
      "correct": 1,
      "explanation": "Network flows."
    },
    {
      "section": "Monitoring tools added beyond the course",
      "question": "What does serverless monitoring add for Lambda?",
      "options": ["Only DNS lookups made by each function", "Cold starts, duration and traces", "Nothing beyond the CloudWatch metrics", "Only the cost of each invocation"],
      "correct": 1,
      "explanation": "Serverless."
    },
    {
      "section": "Monitoring tools added beyond the course",
      "question": "What does Universal Service Monitoring provide?",
      "options": ["Database explain plans for each service", "Browser session replays for each service", "RED metrics for untraced services, Agent only", "Billing reports for untraced services"],
      "correct": 2,
      "explanation": "No-tracer RED."
    },
    {
      "section": "Monitoring tools added beyond the course",
      "question": "Which tool shows Kafka consumer lag between two services?",
      "options": ["Data Streams Monitoring", "RUM, showing user sessions", "DBM, showing query samples", "Synthetics, with API tests"],
      "correct": 0,
      "explanation": "Streaming pipelines."
    },
    {
      "section": "Monitoring tools added beyond the course",
      "question": "What does Incident Management and On-Call cover?",
      "options": ["Only dashboards shared during incidents", "Declaring incidents, paging, timelines, postmortems", "Only the logs collected during incidents", "Only billing for paging and on-call seats"],
      "correct": 1,
      "explanation": "Incident process."
    },
    {
      "section": "Monitoring tools added beyond the course",
      "question": "What does Cloud Cost Management show?",
      "options": ["Only CPU usage across all hosts", "Only traces from cloud services", "Only test results from CI pipelines", "Cloud spend next to the metrics that drive it"],
      "correct": 3,
      "explanation": "Cost visibility."
    },
    {
      "section": "Monitoring tools covered in this course",
      "question": "Which tool provides automatic anomaly detection?",
      "options": [
        "Watchdog",
        "Notebooks",
        "Archives",
        "Synthetics"
      ],
      "correct": 0,
      "explanation": "Automatic."
    },
    {
      "section": "Monitoring tools covered in this course",
      "question": "Which tool watches pipelines and delivery speed?",
      "options": ["RUM, through user sessions", "DBM, through query samples", "CI Visibility and DORA", "NPM, through network flows"],
      "correct": 2,
      "explanation": "Delivery."
    },
    {
      "section": "Monitoring tools covered in this course",
      "question": "Which tool correlates alerts and events?",
      "options": [
        "Event Management",
        "Host Map",
        "RUM",
        "Profiler"
      ],
      "correct": 0,
      "explanation": "Correlation."
    },
    {
      "section": "Monitoring tools covered in this course",
      "question": "Which tool watches servers, CPU and processes?",
      "options": ["RUM sessions from real browsers", "Synthetics tests on a schedule", "Infrastructure monitoring (Host Map)", "CI Visibility for pipelines"],
      "correct": 2,
      "explanation": "Infrastructure."
    },
    {
      "section": "Testing tools",
      "question": "What does Continuous Testing do?",
      "options": ["Runs synthetic tests inside CI and blocks bad deploys", "Runs tests in production only, never in CI", "Deletes tests that fail more than once", "Writes unit tests from production traffic"],
      "correct": 0,
      "explanation": "CI gate."
    },
    {
      "section": "Testing tools",
      "question": "How do you stop a deploy when a synthetic test fails?",
      "options": ["Ignore it and monitor production closely", "Restart Datadog's synthetic test runners", "Continuous Testing with datadog-ci in the pipeline", "Email the team so they can decide later"],
      "correct": 2,
      "explanation": "Quiz answer."
    },
    {
      "section": "Testing tools",
      "question": "What does Test Optimization cover?",
      "options": ["Only the CPU usage of the CI test runners", "Only the logs written during each test run", "Only billing for the CI minutes each run uses", "JUnit results, flaky/slow tests, impact analysis"],
      "correct": 3,
      "explanation": "Test insight."
    },
    {
      "section": "Testing tools",
      "question": "What does Mobile App Testing do?",
      "options": ["Tests database queries made by mobile apps", "Recorded tests on real iOS and Android devices", "Tests DNS resolution from mobile networks", "Tests billing flows in the app stores"],
      "correct": 1,
      "explanation": "Mobile."
    },
    {
      "section": "Testing tools",
      "question": "Which external tools are named for load testing?",
      "options": [
        "k6, Gatling and JMeter",
        "MAT and VisualVM",
        "Lighthouse only",
        "None"
      ],
      "correct": 0,
      "explanation": "Load tools."
    },
    {
      "section": "Testing tools",
      "question": "Which tools are named for chaos testing?",
      "options": ["Chaos Mesh, AWS FIS and Gremlin", "k6 and Gatling for load tests", "Grafana dashboards and alerts", "None — chaos tools aren't covered"],
      "correct": 0,
      "explanation": "Chaos tools."
    },
    {
      "section": "Testing tools",
      "question": "Why combine load or chaos testing with Datadog?",
      "options": ["Tests add stress; Datadog shows what broke and what reacted", "To replace monitoring with scheduled stress tests", "To lower the overall cost of the monitoring setup", "There's no real reason to combine the two at all"],
      "correct": 0,
      "explanation": "Quiz answer."
    },
    {
      "section": "Testing tools",
      "question": "Synthetic monitoring vs RUM?",
      "options": ["Synthetics are robots on a schedule; RUM measures real users", "They're the same thing with two names", "RUM uses robots; Synthetics uses real users", "Synthetics measure real users; RUM is scheduled"],
      "correct": 0,
      "explanation": "Quiz answer."
    },
    {
      "section": "More Datadog products to know",
      "question": "What do PR Gates do?",
      "options": ["Block a pull request when quality or security checks fail", "Merge pull requests automatically once tests pass", "Delete stale branches after a pull request closes", "Nothing — they're only a reporting dashboard"],
      "correct": 0,
      "explanation": "PR checks."
    },
    {
      "section": "More Datadog products to know",
      "question": "What do Deployment Gates do?",
      "options": ["Hold a deploy until monitors and tests look healthy", "Speed deploys up by skipping slow checks", "Skip tests for small, low-risk deploys", "Delete deploys that fail their monitors"],
      "correct": 0,
      "explanation": "Safe rollout."
    },
    {
      "section": "More Datadog products to know",
      "question": "What does Code Coverage show?",
      "options": ["CPU usage while the tests run", "Network traffic generated by tests", "Billing for the test runners", "Which code your tests actually run"],
      "correct": 3,
      "explanation": "Coverage."
    },
    {
      "section": "More Datadog products to know",
      "question": "What do Feature Flags do?",
      "options": ["Enable features for some users, with monitoring", "Delete features that nobody is using anymore", "Bill users when they use premium features", "Store logs separately for each feature"],
      "correct": 0,
      "explanation": "Progressive delivery."
    },
    {
      "section": "More Datadog products to know",
      "question": "What are Status Pages for?",
      "options": ["Billing details for each customer", "Profiles of the affected services", "Public or internal status during incidents", "Test results for each release"],
      "correct": 2,
      "explanation": "Communication."
    },
    {
      "section": "More Datadog products to know",
      "question": "What does Change Tracking show?",
      "options": ["Only CPU usage on each host", "Only logs for each deploy", "Deploys and config changes beside graphs", "Only test results for each release"],
      "correct": 2,
      "explanation": "Change context."
    },
    {
      "section": "More Datadog products to know",
      "question": "What do Observability Pipelines do?",
      "options": ["Run tests against logs before release", "Store traces for longer than APM", "Draw dashboards from raw log data", "Filter and route logs before Datadog to cut cost"],
      "correct": 3,
      "explanation": "Pre-processing."
    },
    {
      "section": "More Datadog products to know",
      "question": "What does Data Observability watch?",
      "options": ["Only browser sessions and page loads", "Data pipelines and table quality", "Only Lambda functions and their logs", "Only DNS lookups between services"],
      "correct": 1,
      "explanation": "Data quality."
    },
    {
      "section": "More Datadog products to know",
      "question": "Which products cover security?",
      "options": ["RUM and Synthetics for user-facing checks", "Cloud SIEM, Cloud/Code Security, App & API Protection", "DBM and NPM for database and network checks", "Notebooks and dashboards for audit reports"],
      "correct": 1,
      "explanation": "Security suite."
    },
    {
      "section": "More Datadog products to know",
      "question": "What does Bits AI do?",
      "options": ["Investigates alerts and answers data questions", "Bills customers based on their usage", "Installs Agents on new hosts automatically", "Writes CSS for dashboards and reports"],
      "correct": 0,
      "explanation": "AI assistant."
    },
    {
      "section": "More Datadog products to know",
      "question": "Agent Observability and GPU Monitoring cover?",
      "options": ["Only CPUs on Kubernetes nodes", "Only disks on database hosts", "Only DNS for AI endpoints", "AI agents, LLM calls and GPUs"],
      "correct": 3,
      "explanation": "AI workloads."
    },
    {
      "section": "More Datadog products to know",
      "question": "End User Device Monitoring covers?",
      "options": ["Servers in the datacenter only", "Employee laptops and devices", "Databases used by employees", "Lambdas run by employee tools"],
      "correct": 1,
      "explanation": "Devices."
    },
    {
      "section": "Mini-labs for the added tools",
      "question": "Which setting links RUM browser clicks to backend traces?",
      "options": [
        "logs_enabled",
        "allowedTracingUrls",
        "dbm: true",
        "apm_config"
      ],
      "correct": 1,
      "explanation": "RUM-APM link."
    },
    {
      "section": "Mini-labs for the added tools",
      "question": "Which file enables network monitoring?",
      "options": ["conf.d/postgres.d/conf.yaml", "application.properties", "system-probe.yaml (network_config)", "values.yaml only"],
      "correct": 2,
      "explanation": "System probe."
    },
    {
      "section": "Mini-labs for the added tools",
      "question": "Which setting enables Universal Service Monitoring?",
      "options": ["dbm: true in the postgres check", "logs_enabled: true in datadog.yaml", "apm_config: enabled: false", "service_monitoring_config: enabled: true"],
      "correct": 3,
      "explanation": "USM."
    },
    {
      "section": "Mini-labs for the added tools",
      "question": "Which tracer flag enables Data Streams Monitoring?",
      "options": ["-Ddd.data.streams.enabled=true", "-Ddd.logs.injection=true", "-Xlog:gc*:file=gc.log", "-Ddd.profiling.enabled=true"],
      "correct": 0,
      "explanation": "DSM flag."
    },
    {
      "section": "Mini-labs for the added tools",
      "question": "Which command runs synthetic tests in CI?",
      "options": ["datadog-ci synthetics run-tests --public-id <id>", "kubectl test synthetics --all -n ci", "jmeter -n -t synthetics.jmx -l out.jtl", "mvn deploy -Dsynthetics.run=true"],
      "correct": 0,
      "explanation": "Continuous Testing."
    },
    {
      "section": "Mini-labs for the added tools",
      "question": "Which secrets does Continuous Testing need?",
      "options": [
        "DD_API_KEY and DD_APP_KEY",
        "AWS root password",
        "None",
        "SSH keys"
      ],
      "correct": 0,
      "explanation": "Keys."
    },
    {
      "section": "Mini-labs for the added tools",
      "question": "How is serverless monitoring added to a Lambda?",
      "options": [
        "The Datadog Lambda extension layer",
        "SSH into Lambda",
        "Installing the Agent on Lambda hosts",
        "Email"
      ],
      "correct": 0,
      "explanation": "Layer."
    },
    {
      "section": "Mini-labs for the added tools",
      "question": "Which load test does the mini-lab run?",
      "options": ["JMeter with one million users for an hour", "No load — the lab only uses dashboards", "Lighthouse scoring the order page in CI", "k6 with 50 virtual users for 5 minutes on /order"],
      "correct": 3,
      "explanation": "Load lab."
    },
    {
      "section": "Mini-labs for the added tools",
      "question": "Which chaos experiment does the mini-lab run?",
      "options": ["Deleting the AWS account halfway through a test", "Chaos Mesh killing payment-service pods every 2 min", "Dropping the orders database while it's under load", "Nothing — chaos testing is reading-only here"],
      "correct": 1,
      "explanation": "Chaos lab."
    },
    {
      "section": "Mini-labs for the added tools",
      "question": "Why is Cloud Cost Management reading-only in the course?",
      "options": ["It's not allowed on trial accounts", "Not worth enabling on a lab account", "It deletes data from the account", "It's free, so there's nothing to set up"],
      "correct": 1,
      "explanation": "Lab scope."
    },
    {
      "section": "Official Datadog guides",
      "question": "Where are Datadog's Getting Started guides?",
      "options": ["docs.datadoghq.com/getting_started", "jmeter.apache.org/usermanual", "web.dev/learn/performance", "github.com/DataDog/examples"],
      "correct": 0,
      "explanation": "Official docs."
    },
    {
      "section": "Official Datadog guides",
      "question": "Why read the official guide before each lab?",
      "options": ["It has current menu names and install commands", "Datadog requires it before you log in", "It changes the pricing of the products", "There's no real reason to read it"],
      "correct": 0,
      "explanation": "UI changes."
    },
    {
      "section": "Official Datadog guides",
      "question": "Which free resource offers hands-on labs and certification?",
      "options": ["Stack Overflow's Datadog tag", "Wikipedia's monitoring articles", "Datadog Learning Center", "YouTube tutorials only"],
      "correct": 2,
      "explanation": "Learning."
    },
    {
      "section": "Monitoring tools added beyond the course",
      "question": "A JS error spikes for real users. Which tool shows it best?",
      "options": [
        "DBM",
        "CI Visibility",
        "RUM",
        "NPM"
      ],
      "correct": 2,
      "explanation": "Frontend errors."
    },
    {
      "section": "Monitoring tools added beyond the course",
      "question": "Exceptions in many traces need grouping and assigning. Which tool?",
      "options": [
        "Synthetics",
        "Notebooks",
        "Archives",
        "Error Tracking"
      ],
      "correct": 3,
      "explanation": "Issues."
    },
    {
      "section": "Testing tools",
      "question": "Which testing tool would block a bad deploy automatically?",
      "options": ["RUM, watching real users", "Continuous Testing", "Watchdog anomalies", "Notebooks and reports"],
      "correct": 1,
      "explanation": "CI gate."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"Which tool shows exactly what this customer saw?","options":["RUM Session Replay of the customer's session","A synthetic browser test of the checkout page","An APM trace of the checkout request","Log Management search for the customer's ID"],"correct":0,"explanation":"Session Replay replays real users' sessions, so you can see what the customer saw, including JavaScript errors the backend never logged.","code":"Ticket #4411   from: customer\n\"I clicked Pay and nothing happened. No error was shown.\"\nbrowser: Chrome 131      time: 14:22 UTC\nbackend logs 14:20-14:25: no failed requests\nconsole errors: unknown"},
    {"section":"Why should you know this?","question":"What is happening in this pipeline run?","options":["Test Optimization flagged a flaky unit test in CI","Watchdog found an anomaly and paused the release","Continuous Testing blocked the deploy on a failed test","A Deployment Gate waited on a Status Page update"],"correct":2,"explanation":"Continuous Testing runs your synthetic tests inside CI and blocks a bad deploy, as in the lesson's second use case.","code":"pipeline release-142\n  stage build              passed\n  stage deploy-staging     passed\n  stage synthetic-tests    failed   (checkout API test: HTTP 500)\n  stage deploy-prod        blocked"},
    {"section":"Why should you know this?","question":"Which tool shows the lag between these two services?","options":["Cloud Network Monitoring","Data Streams Monitoring","Universal Service Monitoring","Database Monitoring"],"correct":1,"explanation":"Data Streams Monitoring shows Kafka, SQS and RabbitMQ pipeline latency and consumer lag between services. Network traffic is fine here; the consumer is behind.","code":"order-service --(Kafka topic order-created)--> inventory-service\nproduced:  1,200 msgs/min\nconsumed:    700 msgs/min\ninventory updates are now 9 minutes behind orders\nnetwork latency between the two hosts: normal"},
    {"section":"Monitoring tools covered in this course","question":"Which of these tools is covered in the course itself, not added beyond it?","options":["Real User Monitoring","Error Tracking","Data Streams Monitoring","Database Monitoring"],"correct":3,"explanation":"Database Monitoring is one of the course's modules; RUM, Error Tracking and Data Streams Monitoring are added beyond the course."},
    {"section":"Monitoring tools covered in this course","question":"Which course tool fits each problem?","options":["A Profiler, B APM, C Database Monitoring, D Watchdog","A APM, B Profiler, C Log Management, D Watchdog","A APM, B Profiler, C Database Monitoring, D Event Management","A DBM, B APM, C Profiler, D Event Management"],"correct":2,"explanation":"Spans are APM and distributed tracing, CPU per method is the Continuous Profiler, query plans are Database Monitoring and grouping alerts is Event Management.","code":"A  p95 of /checkout went up and you need the slow span\nB  one Java method is burning most of the CPU\nC  one SQL query is slow and you need its explain plan\nD  three alerts from one outage should become one case\n(match each problem to a tool covered in the course)"},
    {"section":"Monitoring tools covered in this course","question":"Which statement about the tools covered in this course is false?","options":["RUM and Session Replay are core course modules","Monitors and SLOs are covered in the course","CI Visibility with DORA is covered in the course","Watchdog and Event Management are covered too"],"correct":0,"explanation":"RUM and Session Replay are listed as tools added beyond the course, not ones it covers."},
    {"section":"Monitoring tools added beyond the course","question":"What does Error Tracking show about this issue?","options":["A new error that first appeared today","A synthetic test that failed 1,284 times","1,284 separate issues, one per exception","A resolved issue is back, and nobody owns it"],"correct":3,"explanation":"Error Tracking groups similar exceptions into one issue, with first seen, regressions and assignees: this one regressed after v2.4 and has no assignee.","code":"APM > Error Tracking\nissue: PaymentDeclinedException in PaymentService.charge\n  occurrences (24h): 1,284      first seen: 3 days ago\n  status: regression (was resolved, seen again after v2.4)\n  assignee: none"},
    {"section":"Monitoring tools added beyond the course","question":"Which tool gives RED metrics for this service?","options":["APM with the Java tracer","Universal Service Monitoring","RUM with Session Replay","The Continuous Profiler"],"correct":1,"explanation":"Universal Service Monitoring provides RED metrics for services with no tracer, using the Agent only.","code":"service: legacy-billing\nlanguage: C++ binary, no Datadog tracer available\nDatadog Agent: installed on the host\nneed: request rate, error rate and duration per endpoint\nlimits: code can't be changed"},
    {"section":"Monitoring tools added beyond the course","question":"Which tool fits this investigation?","options":["Cloud Network Monitoring","Data Streams Monitoring","Error Tracking","Universal Service Monitoring"],"correct":0,"explanation":"Cloud Network Monitoring (formerly NPM) shows traffic, latency and retransmits between services, hosts and zones.","code":"cart-service -> payment-service calls slow, but only across zones\nTCP retransmits us-east-1a -> us-east-1c:   8%\nTCP retransmits us-east-1a -> us-east-1a:   0.1%\nno queue or Kafka topic between the services\nerror counts unchanged in both services"},
    {"section":"Monitoring tools added beyond the course","question":"Which tool shows the cause of this pattern?","options":["Universal Service Monitoring","Continuous Profiler, for CPU hotspots","Serverless monitoring, for cold starts","Database Monitoring, for slow queries"],"correct":2,"explanation":"Serverless monitoring shows Lambda cold starts, duration and traces; a slow first call after idle is a cold start.","code":"Lambda: order-events-handler\nfirst request after 20 min idle:   2,900 ms\nnext requests:                       180 ms\npattern repeats every morning at 08:00\nno host or Agent to install on"},
    {"section":"Monitoring tools added beyond the course","question":"A team needs paging rotations, an incident timeline and a postmortem. Which tool?","options":["Error Tracking with issue assignees","Incident Management and On-Call","Status Pages for public updates","Event Management with grouped cases"],"correct":1,"explanation":"Incident Management and On-Call covers declaring incidents, paging rotations, timelines and postmortems."},
    {"section":"Monitoring tools added beyond the course","question":"Which tool answers finance's question?","options":["Change Tracking","Observability Pipelines","Data Observability","Cloud Cost Management"],"correct":3,"explanation":"Cloud Cost Management shows cloud spend next to the metrics that drive it.","code":"From: finance\n\"Our AWS bill went from $18k to $31k this month.\n Which services drove it, and did traffic go up too?\"\nCurrent tools: APM, logs, infrastructure monitoring\nNeeded: spend shown next to the metrics that drive it"},
    {"section":"Monitoring tools added beyond the course","question":"Which tool measures this problem?","options":["A second synthetic test from us-east-1","Cloud Network Monitoring between zones","Real User Monitoring","Universal Service Monitoring for the web tier"],"correct":2,"explanation":"RUM measures real browser and mobile users, including page load and Core Web Vitals; a synthetic robot in one place doesn't see their experience.","code":"complaint: product page \"takes forever\" on phones\nregion: Brazil, mobile browsers only\nsynthetic test from us-east-1 (desktop): loads in 1.1 s\nerror rate on the backend: normal\nneed: page load and Core Web Vitals for those real users"},
    {"section":"Monitoring tools added beyond the course","question":"Which line pairs the problem with the wrong tool?","options":["Line 1","Line 2","Line 3","Line 4"],"correct":2,"explanation":"Kafka consumer lag is Data Streams Monitoring. Cloud Network Monitoring covers traffic, latency and retransmits between services, hosts and zones.","code":"1  exceptions to group and assign      -> Error Tracking\n2  RED metrics with no tracer          -> Universal Service Monitoring\n3  Kafka consumer lag                  -> Cloud Network Monitoring\n4  Lambda cold starts                  -> Serverless monitoring\n5  paging rotations and postmortems    -> Incident Management and On-Call"},
    {"section":"Monitoring tools added beyond the course","question":"Which systems does Data Streams Monitoring cover?","options":["Kafka only, through the Java tracer","SQS only, through the AWS integration","Postgres and MySQL replication","Kafka, SQS and RabbitMQ pipelines"],"correct":3,"explanation":"Data Streams Monitoring shows pipeline latency and consumer lag for Kafka, SQS and RabbitMQ."},
    {"section":"Testing tools","question":"Which testing tool was added beyond the course, not covered in it?","options":["Multistep API tests across endpoints","Mobile App Testing on real devices","SSL certificate tests on a schedule","Private locations inside your network"],"correct":1,"explanation":"The course covers HTTP and API tests, multistep API tests, browser tests, SSL tests and private locations. Mobile App Testing on real iOS and Android devices is an addition."},
    {"section":"Testing tools","question":"Which tool could have caught this before 07:05?","options":["A synthetic test running on a schedule","RUM, from the first real sessions","Session Replay of the complaining users","Error Tracking, from real users' errors"],"correct":0,"explanation":"Synthetics are robots on a schedule that find issues before users. RUM and Session Replay need real users, and there were none until 07:05.","code":"03:00         release deployed; product page now returns errors\n03:00-07:00   no real users online\n03:00         no synthetic tests configured\n07:05         first customer complaints arrive\n07:10         on-call paged by the support team"},
    {"section":"Testing tools","question":"What does this k6 run show on the dashboard?","options":["CPU is the bottleneck, so the hosts need more cores","k6 itself is broken, as CPU barely moved","Memory pressure: heap fills up and p95 follows","Nothing, since p95 under load is always slow"],"correct":2,"explanation":"Load tests create the stress and Datadog shows what broke and where: CPU barely moves while the heap fills and GC pauses grow alongside p95.","code":"k6 run: 50 virtual users, 5 minutes, POST /order\nDatadog dashboard during the run:\n  p95 latency    180 ms  ->  2.4 s from minute 3\n  CPU            35%     ->  41%\n  heap           55%     ->  97%, GC pauses climbing"},
    {"section":"Testing tools","question":"What is chaos testing with Chaos Mesh, AWS FIS or Gremlin used to check?","options":["That the app's unit tests still pass","That alerts and self-healing actually work","That the page loads fast for real users","That the cloud bill stays under budget"],"correct":1,"explanation":"Chaos tests break things on purpose so you can check that alerts and self-healing work, while Datadog shows what broke and how automation reacted."},
    {"section":"Testing tools","question":"Which of these is NOT part of Test Optimization?","options":["JUnit results","Flaky and slow test detection","Test impact analysis","Tests on real iOS and Android devices"],"correct":3,"explanation":"Test Optimization covers JUnit results, flaky tests, slow tests and test impact analysis. Real-device testing is Mobile App Testing."},
    {"section":"Testing tools","question":"Compared with the Continuous Testing mini-lab, what is wrong with this pipeline?","options":["The synthetic tests should run after prod deploys","datadog-ci can't run synthetic tests from CI","The tests run before the deploy, so they test the old version","mvn package must run after the synthetic tests"],"correct":2,"explanation":"The lab adds the synthetic test step after deploy, so a broken API makes the pipeline fail before it goes further. Here the new build isn't deployed yet.","code":"steps:\n  - run: mvn package\n  - run: npx @datadog/datadog-ci synthetics run-tests --public-id abc-123-xyz\n  - run: ./deploy.sh staging\n  - run: ./deploy.sh prod"},
    {"section":"Testing tools","question":"Which of these are chaos testing tools?","options":["Gremlin, AWS FIS and Chaos Mesh","k6, Gatling and JMeter","Gremlin, Gatling and Chaos Mesh","k6, AWS FIS and JMeter"],"correct":0,"explanation":"k6, Gatling and JMeter are load testing tools. Chaos Mesh, AWS FIS and Gremlin are chaos testing tools.","code":"k6\nGremlin\nGatling\nAWS FIS\nJMeter\nChaos Mesh"},
    {"section":"More Datadog products to know","question":"Which product shows what is marked on this graph?","options":["Status Pages","Feature Flags","Code Coverage","Change Tracking"],"correct":3,"explanation":"Change Tracking shows deploys and config changes next to the graphs they affected.","code":"graph: checkout error rate (last 2 hours)\n  14:00-14:04   0.3%\n  14:05         deploy checkout v5.1   <- marker\n  14:06         config change: payment timeout 5s -> 1s   <- marker\n  14:07-14:30   6.8%"},
    {"section":"More Datadog products to know","question":"Which product cuts this cost before the logs reach Datadog?","options":["Data Observability","Observability Pipelines","Change Tracking","Cloud Cost Management"],"correct":1,"explanation":"Observability Pipelines filter and route logs before they reach Datadog, to cut cost.","code":"log volume by level (per day)\n  DEBUG    410 GB\n  INFO      60 GB\n  ERROR      2 GB\ngoal: drop most DEBUG lines and route the rest, before ingestion"},
    {"section":"More Datadog products to know","question":"A team wants a new checkout for 5% of users and to watch its errors. Which product?","options":["Feature Flags","Deployment Gates","Status Pages","PR Gates"],"correct":0,"explanation":"Feature Flags turn features on for some users, with built-in monitoring."},
    {"section":"More Datadog products to know","question":"Customers need to see outage updates during an incident. Which product?","options":["Change Tracking","Incident timelines","Status Pages","Bits AI"],"correct":2,"explanation":"Status Pages publish status during incidents."},
    {"section":"More Datadog products to know","question":"Which line pairs the need with the wrong product?","options":["Line 1","Line 2","Line 3","Line 4"],"correct":3,"explanation":"LLM calls and AI agents are covered by Agent Observability. Data Observability watches data pipelines and table quality.","code":"1  block a deploy when a monitor fails   -> Deployment Gates\n2  which code the tests actually run     -> Code Coverage\n3  employee laptops                      -> End User Device Monitoring\n4  LLM calls made by an AI agent         -> Data Observability\n5  investigate an alert in plain English -> Bits AI"},
    {"section":"More Datadog products to know","question":"Which product would have flagged this before the report broke?","options":["Error Tracking","Change Tracking","Universal Service Monitoring","Data Observability"],"correct":3,"explanation":"Data Observability watches data pipelines and table quality, such as a table that suddenly loads zero rows.","code":"nightly job: load_orders -> table analytics.orders\n  Mon   48,210 rows\n  Tue   47,905 rows\n  Wed        0 rows   (job reported success)\nThu 09:00  sales dashboard shows no orders for Wednesday"},
    {"section":"More Datadog products to know","question":"On-call wants to ask \"why did checkout errors rise at 14:05?\" and get an investigation. Which product?","options":["Status Pages","Feature Flags","Bits AI","Code Coverage"],"correct":2,"explanation":"Bits AI investigates alerts and answers questions about your data."},
    {"section":"Mini-labs for the added tools","question":"In the RUM mini-lab, what does this setup still lack for a browser click to link to its backend trace?","options":["The allowedTracingUrls option","A higher sessionReplaySampleRate","A second clientToken for APM","The site set to the trace endpoint"],"correct":0,"explanation":"The mini-lab turns on allowedTracingUrls so a browser click links to the backend trace.","code":"import { datadogRum } from '@datadog/browser-rum';\nconst apiUrl = 'http://order-service:8080';\ndatadogRum.init({\n  applicationId: '<app-id>',\n  clientToken: '<client-token>',\n  site: 'datadoghq.com',\n  service: 'order-web',\n  sessionReplaySampleRate: 100,\n});"},
    {"section":"Mini-labs for the added tools","question":"After restarting with this system-probe.yaml, which mini-lab works?","options":["Universal Service Monitoring, but not Cloud Network Monitoring","Both, because system-probe enables them together","Neither, as both belong in datadog.yaml","Cloud Network Monitoring, but not Universal Service Monitoring"],"correct":3,"explanation":"network_config enables Cloud Network Monitoring and service_monitoring_config enables Universal Service Monitoring, both in system-probe.yaml. Only the first is on.","code":"# system-probe.yaml\nnetwork_config:\n  enabled: true\nservice_monitoring_config:\n  enabled: false"},
    {"section":"Mini-labs for the added tools","question":"In the Data Streams mini-lab, latency and consumer lag don't appear. What does this command lack?","options":["-Ddd.logs.injection=true","-Ddd.data.streams.enabled=true","-Ddd.profiling.enabled=false","-Ddd.service=kafka"],"correct":1,"explanation":"The mini-lab produces and consumes order-created events with -Ddd.data.streams.enabled=true; without it, Data Streams Monitoring has no data.","code":"java -javaagent:dd-java-agent.jar \\\n  -Ddd.service=order-service \\\n  -Ddd.env=lab \\\n  -Ddd.profiling.enabled=true \\\n  -jar order-service.jar"},
    {"section":"Mini-labs for the added tools","question":"How does this k6 run differ from the load-testing mini-lab?","options":["It runs 5 users for 50 minutes, not 50 for 5","It targets /order instead of /checkout","It uses POST, which k6 can't send","It matches the mini-lab exactly"],"correct":0,"explanation":"The mini-lab hits /order with 50 virtual users for 5 minutes; this run swaps the two numbers.","code":"# order-load.js sends POST /order to order-service\nk6 run \\\n  --vus 5 \\\n  --duration 50m \\\n  order-load.js"},
    {"section":"Mini-labs for the added tools","question":"Which mini-lab step was skipped for this function?","options":["Installing the Agent on the Lambda's host","Enabling network_config in system-probe.yaml","Adding the Datadog Lambda extension layer","Adding -Ddd.data.streams.enabled=true"],"correct":2,"explanation":"The serverless mini-lab adds the Datadog Lambda extension layer to the function to see cold starts and traces.","code":"Lambda: order-events-handler\nRuntime: java21\nLayers: (none)\nDatadog Serverless view: not listed\nCold starts and traces: no data"},
    {"section":"Mini-labs for the added tools","question":"In the Error Tracking mini-lab, what do you do once you find the payment exception issue?","options":["Mark it resolved so it stops alerting","Assign it to yourself","Delete it from APM > Error Tracking","Turn it into a synthetic test"],"correct":1,"explanation":"With the 10% payment exceptions running, you open APM > Error Tracking, find the issue and assign it to yourself."},
    {"section":"Mini-labs for the added tools","question":"What is the order of the Incident Management and On-Call mini-lab?","options":["Declare incident, create team, route monitor, postmortem","Route monitor, postmortem, create team, declare incident","Create team, declare incident, postmortem, route monitor","Create team, route monitor, declare incident, postmortem"],"correct":3,"explanation":"You create an On-Call team, route your error monitor to it, declare an incident and then generate a postmortem."},
    {"section":"Mini-labs for the added tools","question":"After several CI runs with the Java tracer attached, how should Test Optimization flag this test?","options":["As passing, since it passes most runs","As broken, since it failed at least once","As flaky, since results change on the same code","As slow, since random numbers take time"],"correct":2,"explanation":"The mini-lab adds a randomly failing test and checks that Test Optimization flags it as flaky.","code":"class RandomTest {\n    @Test\n    void sometimesFails() {\n        assertTrue(Math.random() > 0.3);\n    }\n}"},
    {"section":"Mini-labs for the added tools","question":"What does this experiment do, and what do you confirm in Datadog?","options":["Kills payment pods every 2 min; check self-heal","Kills order-service pods; check RUM sessions","Slows payment traffic every 2 min; check DSM lag","Kills one payment pod once; check Error Tracking"],"correct":0,"explanation":"The chaos mini-lab kills payment-service pods every 2 minutes and confirms the restart monitor and self-heal workflow respond.","code":"kind: Schedule\nspec:\n  schedule: \"@every 2m\"\n  type: PodChaos\n  podChaos:\n    action: pod-kill\n    selector:\n      labelSelectors:\n        app: payment-service"},
    {"section":"Official Datadog guides","question":"A lab says \"Digital Experience > RUM\", but your UI shows a different menu. What does the lesson advise?","options":["Skip the lab, since the product was removed","Use the menu names from the course regardless","Ask Bits AI to restore the old menu name","Read the matching Getting Started guide first"],"correct":3,"explanation":"Read the matching Getting Started guide before each lab: it has the current menu names and install commands, which change between releases."},
    {"section":"Official Datadog guides","question":"Which statement about Datadog's Getting Started docs is false?","options":["They live at docs.datadoghq.com/getting_started","They cover only the Agent and APM tracing","They include Continuous Testing and Session Replay","They list current install commands for each lab"],"correct":1,"explanation":"The Getting Started docs have a short guide for most modules, from the UI and the Agent to Workflow Automation, Incident Management and Session Replay."},
  ] as SeedQuestion[]).map(retireAt([4,11,13,16,19,25,35,40,41,44,46,47,48,49,50])),
};
