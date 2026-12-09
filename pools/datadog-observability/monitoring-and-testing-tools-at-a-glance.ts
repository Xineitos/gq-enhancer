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
      "options": [
        "Synthetics",
        "DBM",
        "RUM with Session Replay",
        "Profiler"
      ],
      "correct": 2,
      "explanation": "Real sessions."
    },
    {
      "section": "Monitoring tools added beyond the course",
      "question": "What does RUM measure?",
      "options": [
        "Scheduled robots",
        "Database queries",
        "CI jobs",
        "Real browser and mobile users: page load, Core Web Vitals, JS errors"
      ],
      "correct": 3,
      "explanation": "Real users."
    },
    {
      "section": "Monitoring tools added beyond the course",
      "question": "What does Error Tracking do?",
      "options": [
        "Creates errors",
        "Deletes logs",
        "Runs tests",
        "Groups similar exceptions into issues with first seen and regressions"
      ],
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
      "options": [
        "CPU per method",
        "Traffic, latency and retransmits between services, hosts and zones",
        "Billing",
        "Test results"
      ],
      "correct": 1,
      "explanation": "Network flows."
    },
    {
      "section": "Monitoring tools added beyond the course",
      "question": "What does serverless monitoring add for Lambda?",
      "options": [
        "Only DNS",
        "Cold starts, duration and traces",
        "Nothing",
        "Only cost"
      ],
      "correct": 1,
      "explanation": "Serverless."
    },
    {
      "section": "Monitoring tools added beyond the course",
      "question": "What does Universal Service Monitoring provide?",
      "options": [
        "Database plans",
        "Browser replays",
        "RED metrics for services with no tracer, using only the Agent",
        "Billing"
      ],
      "correct": 2,
      "explanation": "No-tracer RED."
    },
    {
      "section": "Monitoring tools added beyond the course",
      "question": "Which tool shows Kafka consumer lag between two services?",
      "options": [
        "Data Streams Monitoring",
        "RUM",
        "DBM",
        "Synthetics"
      ],
      "correct": 0,
      "explanation": "Streaming pipelines."
    },
    {
      "section": "Monitoring tools added beyond the course",
      "question": "What does Incident Management and On-Call cover?",
      "options": [
        "Only dashboards",
        "Declaring incidents, paging rotations, timelines and postmortems",
        "Only logs",
        "Only billing"
      ],
      "correct": 1,
      "explanation": "Incident process."
    },
    {
      "section": "Monitoring tools added beyond the course",
      "question": "What does Cloud Cost Management show?",
      "options": [
        "Only CPU",
        "Only traces",
        "Only tests",
        "Cloud spend next to the metrics that drive it"
      ],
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
      "options": [
        "RUM",
        "DBM",
        "CI Visibility and DORA",
        "NPM"
      ],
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
      "options": [
        "RUM",
        "Synthetics",
        "Infrastructure monitoring (Host Map, Processes)",
        "CI Visibility"
      ],
      "correct": 2,
      "explanation": "Infrastructure."
    },
    {
      "section": "Testing tools",
      "question": "What does Continuous Testing do?",
      "options": [
        "Runs synthetic tests inside CI and blocks bad deploys",
        "Runs tests in production only",
        "Deletes tests",
        "Writes unit tests"
      ],
      "correct": 0,
      "explanation": "CI gate."
    },
    {
      "section": "Testing tools",
      "question": "How do you stop a deploy when a synthetic test fails?",
      "options": [
        "Ignore it",
        "Restart Datadog",
        "Continuous Testing with datadog-ci in the pipeline",
        "Email the team"
      ],
      "correct": 2,
      "explanation": "Quiz answer."
    },
    {
      "section": "Testing tools",
      "question": "What does Test Optimization cover?",
      "options": [
        "Only CPU",
        "Only logs",
        "Only billing",
        "JUnit results, flaky and slow tests, test impact analysis"
      ],
      "correct": 3,
      "explanation": "Test insight."
    },
    {
      "section": "Testing tools",
      "question": "What does Mobile App Testing do?",
      "options": [
        "Tests databases",
        "Recorded tests on real iOS and Android devices",
        "Tests DNS",
        "Tests billing"
      ],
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
      "options": [
        "Chaos Mesh, AWS FIS and Gremlin",
        "k6 and Gatling",
        "Grafana",
        "None"
      ],
      "correct": 0,
      "explanation": "Chaos tools."
    },
    {
      "section": "Testing tools",
      "question": "Why combine load or chaos testing with Datadog?",
      "options": [
        "Tests create stress; Datadog shows what broke and whether alerts and automation reacted",
        "To replace monitoring",
        "To lower cost",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Quiz answer."
    },
    {
      "section": "Testing tools",
      "question": "Synthetic monitoring vs RUM?",
      "options": [
        "Synthetics are robots on a schedule; RUM measures real users",
        "Same",
        "RUM is robots",
        "Synthetics are real users"
      ],
      "correct": 0,
      "explanation": "Quiz answer."
    },
    {
      "section": "More Datadog products to know",
      "question": "What do PR Gates do?",
      "options": [
        "Block a pull request when quality or security checks fail",
        "Merge PRs automatically",
        "Delete branches",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "PR checks."
    },
    {
      "section": "More Datadog products to know",
      "question": "What do Deployment Gates do?",
      "options": [
        "Hold a deploy until monitors and tests look healthy",
        "Speed deploys",
        "Skip tests",
        "Delete deploys"
      ],
      "correct": 0,
      "explanation": "Safe rollout."
    },
    {
      "section": "More Datadog products to know",
      "question": "What does Code Coverage show?",
      "options": [
        "CPU usage",
        "Network traffic",
        "Billing",
        "Which code your tests actually run"
      ],
      "correct": 3,
      "explanation": "Coverage."
    },
    {
      "section": "More Datadog products to know",
      "question": "What do Feature Flags do?",
      "options": [
        "Turn features on for some users with built-in monitoring",
        "Delete features",
        "Bill users",
        "Store logs"
      ],
      "correct": 0,
      "explanation": "Progressive delivery."
    },
    {
      "section": "More Datadog products to know",
      "question": "What are Status Pages for?",
      "options": [
        "Billing",
        "Profiles",
        "Public or internal status during incidents",
        "Tests"
      ],
      "correct": 2,
      "explanation": "Communication."
    },
    {
      "section": "More Datadog products to know",
      "question": "What does Change Tracking show?",
      "options": [
        "Only CPU",
        "Only logs",
        "Deploys and config changes next to affected graphs",
        "Only tests"
      ],
      "correct": 2,
      "explanation": "Change context."
    },
    {
      "section": "More Datadog products to know",
      "question": "What do Observability Pipelines do?",
      "options": [
        "Run tests",
        "Store traces",
        "Draw dashboards",
        "Filter and route logs before Datadog to cut cost"
      ],
      "correct": 3,
      "explanation": "Pre-processing."
    },
    {
      "section": "More Datadog products to know",
      "question": "What does Data Observability watch?",
      "options": [
        "Only browsers",
        "Data pipelines and table quality",
        "Only Lambdas",
        "Only DNS"
      ],
      "correct": 1,
      "explanation": "Data quality."
    },
    {
      "section": "More Datadog products to know",
      "question": "Which products cover security?",
      "options": [
        "RUM and Synthetics",
        "Cloud SIEM, Cloud Security, Code Security, App and API Protection",
        "DBM and NPM",
        "Notebooks"
      ],
      "correct": 1,
      "explanation": "Security suite."
    },
    {
      "section": "More Datadog products to know",
      "question": "What does Bits AI do?",
      "options": [
        "Investigates alerts and answers questions about your data",
        "Bills customers",
        "Installs Agents",
        "Writes CSS"
      ],
      "correct": 0,
      "explanation": "AI assistant."
    },
    {
      "section": "More Datadog products to know",
      "question": "Agent Observability and GPU Monitoring cover?",
      "options": [
        "Only CPUs",
        "Only disks",
        "Only DNS",
        "AI agents, LLM calls and GPUs"
      ],
      "correct": 3,
      "explanation": "AI workloads."
    },
    {
      "section": "More Datadog products to know",
      "question": "End User Device Monitoring covers?",
      "options": [
        "Servers only",
        "Employee laptops and devices",
        "Databases",
        "Lambdas"
      ],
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
      "options": [
        "conf.d/postgres.d",
        "application.properties",
        "system-probe.yaml (network_config)",
        "values.yaml only"
      ],
      "correct": 2,
      "explanation": "System probe."
    },
    {
      "section": "Mini-labs for the added tools",
      "question": "Which setting enables Universal Service Monitoring?",
      "options": [
        "dbm: true",
        "logs_enabled",
        "apm: off",
        "service_monitoring_config: enabled: true"
      ],
      "correct": 3,
      "explanation": "USM."
    },
    {
      "section": "Mini-labs for the added tools",
      "question": "Which tracer flag enables Data Streams Monitoring?",
      "options": [
        "-Ddd.data.streams.enabled=true",
        "-Ddd.logs.injection",
        "-Xlog:gc",
        "-Ddd.profiling"
      ],
      "correct": 0,
      "explanation": "DSM flag."
    },
    {
      "section": "Mini-labs for the added tools",
      "question": "Which command runs synthetic tests in CI?",
      "options": [
        "npx @datadog/datadog-ci synthetics run-tests --public-id <test-id>",
        "kubectl test",
        "jmeter -n",
        "mvn deploy"
      ],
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
      "options": [
        "JMeter with 1M users",
        "No load",
        "Lighthouse",
        "k6 with 50 virtual users for 5 minutes on /order"
      ],
      "correct": 3,
      "explanation": "Load lab."
    },
    {
      "section": "Mini-labs for the added tools",
      "question": "Which chaos experiment does the mini-lab run?",
      "options": [
        "Deleting AWS account",
        "Chaos Mesh PodChaos killing payment-service pods every 2 minutes",
        "Dropping the DB",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Chaos lab."
    },
    {
      "section": "Mini-labs for the added tools",
      "question": "Why is Cloud Cost Management reading-only in the course?",
      "options": [
        "It's illegal",
        "Not worth enabling on a lab account",
        "It deletes data",
        "It's free"
      ],
      "correct": 1,
      "explanation": "Lab scope."
    },
    {
      "section": "Official Datadog guides",
      "question": "Where are Datadog's Getting Started guides?",
      "options": [
        "docs.datadoghq.com/getting_started",
        "jmeter.apache.org",
        "web.dev",
        "github.com"
      ],
      "correct": 0,
      "explanation": "Official docs."
    },
    {
      "section": "Official Datadog guides",
      "question": "Why read the official guide before each lab?",
      "options": [
        "It has current menu names and install commands",
        "It's required to log in",
        "It changes pricing",
        "No reason"
      ],
      "correct": 0,
      "explanation": "UI changes."
    },
    {
      "section": "Official Datadog guides",
      "question": "Which free resource offers hands-on labs and certification?",
      "options": [
        "Stack Overflow",
        "Wikipedia",
        "Datadog Learning Center",
        "YouTube only"
      ],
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
      "options": [
        "RUM",
        "Continuous Testing",
        "Watchdog",
        "Notebooks"
      ],
      "correct": 1,
      "explanation": "CI gate."
    }
  ]
};
