import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "monitoring-and-testing-tools-at-a-glance",
  "idPrefix": "dd.tools",
  "questions": [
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
    }
  ]
};
