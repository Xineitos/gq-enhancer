import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "ci-cd-visibility-and-dora-metrics",
  "idPrefix": "dd.dora",
  "questions": [
    {
      "section": "CI Visibility and Test Optimization",
      "question": "What does CI Visibility show?",
      "options": [
        "Pipelines, jobs and steps with duration and failure rate",
        "Only production traces",
        "Only billing",
        "Only logs"
      ],
      "correct": 0,
      "explanation": "Pipeline insight."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "Which CI providers does CI Visibility support?",
      "options": [
        "Only Jenkins",
        "Only GitHub",
        "GitHub Actions, GitLab, Jenkins and others",
        "None"
      ],
      "correct": 2,
      "explanation": "Providers."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "What does CI Visibility help you find?",
      "options": [
        "Slow and flaky jobs and steps",
        "Memory leaks",
        "DNS issues",
        "Billing errors"
      ],
      "correct": 0,
      "explanation": "Quiz answer."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "What does Test Optimization report?",
      "options": [
        "CPU only",
        "Each test's result and flakiness across runs",
        "Only logs",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Test insight."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "How does Test Optimization work for Java?",
      "options": [
        "It doesn't",
        "Only Python",
        "Only via email",
        "Via the same Java tracer"
      ],
      "correct": 3,
      "explanation": "Tracer."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "A test fails one run in ten. What flags it?",
      "options": [
        "Watchdog",
        "RUM",
        "Synthetics",
        "Test Optimization flakiness detection"
      ],
      "correct": 3,
      "explanation": "Flaky test."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "Builds take 25 minutes. What finds the slow step?",
      "options": [
        "DBM",
        "Profiler",
        "RUM",
        "CI Visibility"
      ],
      "correct": 3,
      "explanation": "Pipeline breakdown."
    },
    {
      "section": "DORA metrics",
      "question": "Name the four DORA metrics.",
      "options": [
        "Deployment frequency, lead time for changes, change failure rate, time to restore",
        "CPU, RAM, disk, network",
        "Logs, metrics, traces, profiles",
        "Speed, cost, scope, quality"
      ],
      "correct": 0,
      "explanation": "Delivery metrics."
    },
    {
      "section": "DORA metrics",
      "question": "What does deployment frequency measure?",
      "options": [
        "How long builds take",
        "How often you ship to production",
        "How many tests pass",
        "Server uptime"
      ],
      "correct": 1,
      "explanation": "Cadence."
    },
    {
      "section": "DORA metrics",
      "question": "What does lead time for changes measure?",
      "options": [
        "Incident to recovery",
        "Build duration only",
        "Commit to production",
        "Code review count"
      ],
      "correct": 2,
      "explanation": "Speed of delivery."
    },
    {
      "section": "DORA metrics",
      "question": "What does change failure rate measure?",
      "options": [
        "Deploys that cause an incident",
        "Failed builds only",
        "Failed tests",
        "Errors per request"
      ],
      "correct": 0,
      "explanation": "Stability."
    },
    {
      "section": "DORA metrics",
      "question": "What does time to restore service measure?",
      "options": [
        "Commit to deploy",
        "Incident to recovery",
        "Build time",
        "Test time"
      ],
      "correct": 1,
      "explanation": "Recovery."
    },
    {
      "section": "DORA metrics",
      "question": "Elite deployment frequency?",
      "options": [
        "On demand, many per day",
        "Once a year",
        "Monthly",
        "Never"
      ],
      "correct": 0,
      "explanation": "Elite."
    },
    {
      "section": "DORA metrics",
      "question": "Elite lead time for changes?",
      "options": [
        "Under one day",
        "Six months",
        "One year",
        "One quarter"
      ],
      "correct": 0,
      "explanation": "Elite."
    },
    {
      "section": "DORA metrics",
      "question": "Elite change failure rate?",
      "options": [
        "80%",
        "50%",
        "Low, roughly 0 to 15%",
        "100%"
      ],
      "correct": 2,
      "explanation": "Elite."
    },
    {
      "section": "DORA metrics",
      "question": "Elite time to restore service?",
      "options": [
        "One month",
        "One week",
        "Under one hour",
        "One year"
      ],
      "correct": 2,
      "explanation": "Elite."
    },
    {
      "section": "DORA metrics",
      "question": "Which two event types does Datadog need for change failure rate?",
      "options": [
        "Logs and metrics",
        "Hosts and tags",
        "Traces and profiles",
        "Deployments and incidents"
      ],
      "correct": 3,
      "explanation": "Quiz answer."
    },
    {
      "section": "DORA metrics",
      "question": "Where do deployment events come from?",
      "options": [
        "CI or the datadog-ci CLI",
        "Email",
        "RUM",
        "DNS"
      ],
      "correct": 0,
      "explanation": "Deploy events."
    },
    {
      "section": "DORA metrics",
      "question": "Where do incidents come from?",
      "options": [
        "Datadog Incident Management or PagerDuty",
        "Billing",
        "Host Map",
        "Profiles"
      ],
      "correct": 0,
      "explanation": "Incident sources."
    },
    {
      "section": "DORA metrics",
      "question": "What else does Datadog use to compute DORA?",
      "options": [
        "DNS logs",
        "CPU temperature",
        "Git metadata",
        "CSS"
      ],
      "correct": 2,
      "explanation": "Commits."
    },
    {
      "section": "DORA metrics",
      "question": "Leadership asks if delivery got faster. What answers it?",
      "options": [
        "CPU graphs",
        "Log volume",
        "Host count",
        "DORA metrics"
      ],
      "correct": 3,
      "explanation": "Data."
    },
    {
      "section": "DORA metrics",
      "question": "Which metric improves when you shrink batch size?",
      "options": [
        "Lead time for changes (and deployment frequency)",
        "Change failure rate always worse",
        "Nothing",
        "Host count"
      ],
      "correct": 0,
      "explanation": "Smaller changes."
    },
    {
      "section": "Hands-on lab: pipelines and DORA",
      "question": "Which CI runs in the lab?",
      "options": [
        "Jenkins only",
        "No CI",
        "GitHub Actions running mvn test and building a JAR",
        "Manual builds"
      ],
      "correct": 2,
      "explanation": "Lab CI."
    },
    {
      "section": "Hands-on lab: pipelines and DORA",
      "question": "Where do you connect GitHub in Datadog?",
      "options": [
        "Logs > Pipelines",
        "APM > Services",
        "Software Delivery > CI Visibility > Add provider > GitHub",
        "Host Map"
      ],
      "correct": 2,
      "explanation": "Setup path."
    },
    {
      "section": "Hands-on lab: pipelines and DORA",
      "question": "What do you do on purpose in the lab?",
      "options": [
        "Delete the repo",
        "Make one test fail",
        "Disable CI",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "See failures."
    },
    {
      "section": "Hands-on lab: pipelines and DORA",
      "question": "Which command marks a deployment?",
      "options": [
        "datadog-ci dora deployment",
        "git push --force",
        "mvn deploy only",
        "kubectl apply"
      ],
      "correct": 0,
      "explanation": "Deploy event."
    },
    {
      "section": "Hands-on lab: pipelines and DORA",
      "question": "Where do DD_API_KEY and service/env come from in the workflow?",
      "options": [
        "Hard-coded",
        "Public README",
        "Commit messages",
        "Repository secrets"
      ],
      "correct": 3,
      "explanation": "Secrets."
    },
    {
      "section": "Hands-on lab: pipelines and DORA",
      "question": "Where do you check results after marking deployments?",
      "options": [
        "The DORA page",
        "Host Map",
        "Profiles",
        "Notebooks"
      ],
      "correct": 0,
      "explanation": "DORA view."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "Why track flaky tests?",
      "options": [
        "They're harmless",
        "They speed CI",
        "They waste time and hide real failures",
        "Required"
      ],
      "correct": 2,
      "explanation": "Reliability."
    },
    {
      "section": "DORA metrics",
      "question": "Change failure rate high and time to restore long suggests?",
      "options": [
        "Elite performance",
        "Unstable releases and slow recovery",
        "Nothing",
        "Perfect CI"
      ],
      "correct": 1,
      "explanation": "Interpretation."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "Which view shows duration per pipeline step?",
      "options": [
        "CI Visibility pipeline view",
        "Host Map",
        "RUM",
        "DBM"
      ],
      "correct": 0,
      "explanation": "Step timings."
    },
    {
      "section": "DORA metrics",
      "question": "Is DORA about code quality or delivery?",
      "options": [
        "Only code style",
        "Delivery speed and stability",
        "Only security",
        "Only cost"
      ],
      "correct": 1,
      "explanation": "Delivery."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "Test Impact Analysis does what?",
      "options": [
        "Runs only tests affected by a change",
        "Runs all tests twice",
        "Deletes tests",
        "Writes tests"
      ],
      "correct": 0,
      "explanation": "Faster CI."
    },
    {
      "section": "DORA metrics",
      "question": "Deploying once a quarter affects which DORA metric?",
      "options": [
        "Deployment frequency (low)",
        "Time to restore only",
        "None",
        "Host count"
      ],
      "correct": 0,
      "explanation": "Cadence."
    },
    {
      "section": "DORA metrics",
      "question": "Long code review queues hurt which metric?",
      "options": [
        "Change failure rate only",
        "Lead time for changes",
        "Host count",
        "None"
      ],
      "correct": 1,
      "explanation": "Waiting."
    },
    {
      "section": "DORA metrics",
      "question": "Fast rollbacks improve which metric?",
      "options": [
        "Time to restore service",
        "Deployment frequency only",
        "Lead time only",
        "None"
      ],
      "correct": 0,
      "explanation": "Recovery."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "Why see failure rate per job?",
      "options": [
        "For billing",
        "No reason",
        "To find unreliable stages to fix first",
        "To delete jobs"
      ],
      "correct": 2,
      "explanation": "Prioritization."
    },
    {
      "section": "Hands-on lab: pipelines and DORA",
      "question": "Why run the workflow several times?",
      "options": [
        "To waste minutes",
        "To build data on durations and failures",
        "Required",
        "To delete runs"
      ],
      "correct": 1,
      "explanation": "History."
    },
    {
      "section": "DORA metrics",
      "question": "Which data links a deploy to the commit it shipped?",
      "options": [
        "Git metadata",
        "CPU metrics",
        "DNS logs",
        "RUM"
      ],
      "correct": 0,
      "explanation": "Traceability."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "Datadog can trace CI tests with which tool for Java?",
      "options": [
        "Lighthouse",
        "MAT",
        "jcmd",
        "The Java tracer attached during mvn test"
      ],
      "correct": 3,
      "explanation": "Tracer in CI."
    },
    {
      "section": "DORA metrics",
      "question": "Why measure all four DORA metrics together?",
      "options": [
        "Speed and stability must be balanced",
        "Only one matters",
        "They're identical",
        "To increase cost"
      ],
      "correct": 0,
      "explanation": "Balance."
    },
    {
      "section": "DORA metrics",
      "question": "Elite teams with many daily deploys usually keep failure rate?",
      "options": [
        "Low",
        "Very high",
        "100%",
        "Unmeasured"
      ],
      "correct": 0,
      "explanation": "Speed with stability."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "A pipeline step suddenly doubles in duration. What spots it?",
      "options": [
        "Watchdog for RUM",
        "DBM",
        "CI Visibility duration trends",
        "Billing"
      ],
      "correct": 2,
      "explanation": "Regression."
    },
    {
      "section": "Hands-on lab: pipelines and DORA",
      "question": "What are the lab's two Java services pushed to?",
      "options": [
        "A USB stick",
        "Email",
        "Slack",
        "A GitHub repo"
      ],
      "correct": 3,
      "explanation": "Repo."
    },
    {
      "section": "DORA metrics",
      "question": "Incidents without linked deployments make which metric hard to compute?",
      "options": [
        "Change failure rate",
        "Deployment frequency",
        "Lead time",
        "None"
      ],
      "correct": 0,
      "explanation": "Linking."
    },
    {
      "section": "DORA metrics",
      "question": "Which DORA metric reflects how quickly users are unblocked after an outage?",
      "options": [
        "Lead time",
        "Deployment frequency",
        "Change failure rate",
        "Time to restore service"
      ],
      "correct": 3,
      "explanation": "Recovery."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "Why is a flaky test dangerous?",
      "options": [
        "It speeds builds",
        "It improves coverage",
        "Teams start ignoring failures",
        "No danger"
      ],
      "correct": 2,
      "explanation": "Trust erosion."
    },
    {
      "section": "DORA metrics",
      "question": "Which CLI sends deployment events from CI?",
      "options": [
        "kubectl",
        "datadog-ci",
        "jmeter",
        "jcmd"
      ],
      "correct": 1,
      "explanation": "CLI."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "CI Visibility treats pipeline runs like what?",
      "options": [
        "Logs only",
        "Metrics only",
        "Traces with steps as spans",
        "Dashboards"
      ],
      "correct": 2,
      "explanation": "Trace model."
    },
    {
      "section": "DORA metrics",
      "question": "Why are DORA metrics useful to leadership?",
      "options": [
        "They show CPU",
        "They replace OKRs entirely",
        "No reason",
        "They measure delivery performance objectively"
      ],
      "correct": 3,
      "explanation": "Objective data."
    }
  ]
};
