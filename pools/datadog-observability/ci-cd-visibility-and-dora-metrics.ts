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
      "options": ["Pipelines, jobs and steps with timing and failures", "Only the production traces from each deploy", "Only the billing for CI usage per pipeline", "Only the logs written by each CI job"],
      "correct": 0,
      "explanation": "Pipeline insight."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "Which CI providers does CI Visibility support?",
      "options": ["Only Jenkins, through its plugin", "Only GitHub, through a GitHub App", "GitHub Actions, GitLab, Jenkins, etc.", "None — it only reads build logs"],
      "correct": 2,
      "explanation": "Providers."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "What does CI Visibility help you find?",
      "options": ["Slow and flaky jobs and steps", "Memory leaks in production services", "DNS issues between build agents", "Billing errors in CI usage"],
      "correct": 0,
      "explanation": "Quiz answer."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "What does Test Optimization report?",
      "options": ["CPU usage of each test runner", "Each test's result and flakiness across runs", "Only logs from each test run", "Nothing beyond pass or fail totals"],
      "correct": 1,
      "explanation": "Test insight."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "How does Test Optimization work for Java?",
      "options": ["It doesn't support Java tests", "It only supports Python tests", "Only by emailing test reports", "Via the same Java tracer"],
      "correct": 3,
      "explanation": "Tracer."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "A test fails one run in ten. What flags it?",
      "options": ["Watchdog anomaly detection", "Real User Monitoring sessions", "Synthetics browser tests", "Test Optimization flakiness detection"],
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
      "options": ["Deploy frequency, lead time, change failure rate, restore time", "CPU, RAM, disk and network usage on build servers", "Logs, metrics, traces and profiles from each service", "Speed, cost, scope and quality of each project"],
      "correct": 0,
      "explanation": "Delivery metrics."
    },
    {
      "section": "DORA metrics",
      "question": "What does deployment frequency measure?",
      "options": ["How long each build takes", "How often you ship to production", "How many tests pass per run", "How long servers stay up"],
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
      "options": ["Deploys that cause an incident", "Builds that fail on the main branch", "Tests that fail in a pipeline run", "Errors returned per request served"],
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
      "options": ["On demand, many per day", "Once a year, after a release review", "Monthly, at the end of each sprint", "Never, with continuous delivery off"],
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
      "options": ["80% of deploys cause incidents", "50% of deploys cause incidents", "Low, roughly 0 to 15%", "100% of deploys need a fix"],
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
      "options": ["CI or the datadog-ci CLI", "Emails sent to the release manager", "RUM sessions after each release", "DNS changes made by each deploy"],
      "correct": 0,
      "explanation": "Deploy events."
    },
    {
      "section": "DORA metrics",
      "question": "Where do incidents come from?",
      "options": ["Datadog Incident Management or PagerDuty", "The billing page for each team", "The Host Map, from host restarts", "Continuous profiles of each service"],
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
      "options": ["Lead time for changes (and deployment frequency)", "Change failure rate always gets worse", "Nothing — batch size has no effect", "The number of hosts in production"],
      "correct": 0,
      "explanation": "Smaller changes."
    },
    {
      "section": "Hands-on lab: pipelines and DORA",
      "question": "Which CI runs in the lab?",
      "options": ["Jenkins only, with a freestyle job", "No CI — builds are run by hand", "GitHub Actions running mvn test and a build", "Manual builds uploaded to S3"],
      "correct": 2,
      "explanation": "Lab CI."
    },
    {
      "section": "Hands-on lab: pipelines and DORA",
      "question": "Where do you connect GitHub in Datadog?",
      "options": ["Logs > Pipelines > Add GitHub source", "APM > Services > Connect repository", "Software Delivery > CI Visibility > Add GitHub", "Host Map > Settings > Add GitHub"],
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
      "options": ["datadog-ci dora deployment", "git push --force to main", "mvn deploy without arguments", "kubectl apply -f deploy.yaml"],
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
      "options": ["They're harmless, if a little noisy", "They make the CI pipeline run faster", "They waste time and hide real failures", "They're required for test coverage"],
      "correct": 2,
      "explanation": "Reliability."
    },
    {
      "section": "DORA metrics",
      "question": "Change failure rate high and time to restore long suggests?",
      "options": ["Elite delivery performance overall", "Unstable releases and slow recovery", "Nothing meaningful about delivery", "A near-perfect CI pipeline setup"],
      "correct": 1,
      "explanation": "Interpretation."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "Which view shows duration per pipeline step?",
      "options": ["CI Visibility pipeline view", "The Host Map, grouped by job", "RUM session replays", "Database Monitoring samples"],
      "correct": 0,
      "explanation": "Step timings."
    },
    {
      "section": "DORA metrics",
      "question": "Is DORA about code quality or delivery?",
      "options": ["Only code style and linting rules", "Delivery speed and stability", "Only security scans in pipelines", "Only the cost of running CI"],
      "correct": 1,
      "explanation": "Delivery."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "Test Impact Analysis does what?",
      "options": ["Runs only tests affected by a change", "Runs every test twice per change", "Deletes tests that rarely fail", "Writes new tests for each change"],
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
      "options": ["To charge each team for its CI", "There's no real reason to", "To find unreliable stages to fix first", "To decide which jobs to delete"],
      "correct": 2,
      "explanation": "Prioritization."
    },
    {
      "section": "Hands-on lab: pipelines and DORA",
      "question": "Why run the workflow several times?",
      "options": ["To use up the spare CI minutes", "To build data on durations and failures", "It's required by GitHub Actions", "So old runs can be deleted later"],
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
      "options": ["Lighthouse, run in the browser", "Eclipse MAT, on heap dumps", "jcmd, attached to the build JVM", "The Java tracer attached during mvn test"],
      "correct": 3,
      "explanation": "Tracer in CI."
    },
    {
      "section": "DORA metrics",
      "question": "Why measure all four DORA metrics together?",
      "options": ["Speed and stability must be balanced", "Only one of them really matters", "They measure the same thing", "To increase monitoring cost"],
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
      "options": ["Watchdog for RUM sessions", "Database Monitoring samples", "CI Visibility duration trends", "The billing usage page"],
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
      "options": ["It speeds up every build", "It improves test coverage", "Teams start ignoring failures", "There's no real danger"],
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
      "options": ["Logs only, with no structure", "Metrics only, per pipeline", "Traces with steps as spans", "Dashboards, one per pipeline"],
      "correct": 2,
      "explanation": "Trace model."
    },
    {
      "section": "DORA metrics",
      "question": "Why are DORA metrics useful to leadership?",
      "options": ["They show CPU usage for each team", "They replace OKRs entirely for teams", "There's no real reason to show them", "They measure delivery performance objectively"],
      "correct": 3,
      "explanation": "Objective data."
    }
  ]
};
