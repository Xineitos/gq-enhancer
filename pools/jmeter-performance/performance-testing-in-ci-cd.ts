import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "performance-testing-in-ci-cd",
  "idPrefix": "jm.ci",
  "questions": [
    {
      "section": "How performance fits in a pipeline",
      "question": "Why run performance tests in CI/CD?",
      "options": ["To replace the functional test suite", "Because CI minutes are free", "To catch regressions the day they appear", "To skip the full load tests entirely"],
      "correct": 2,
      "explanation": "Early feedback."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "Recommended split between CI and full tests?",
      "options": ["A full load test on every commit", "No performance tests in CI at all", "Smoke per build; full load nightly", "Only manual, ad-hoc test runs"],
      "correct": 2,
      "explanation": "Speed vs depth."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "Why keep CI performance tests short?",
      "options": [
        "Long tests are illegal",
        "JMeter limits CI",
        "Fast feedback and low cost",
        "Short tests find more bugs"
      ],
      "correct": 2,
      "explanation": "Pipeline speed."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "Why run full load tests separately?",
      "options": ["They don't need any assertions", "They finish faster on their own", "They need prod-like envs and time", "They can't run in CI at all"],
      "correct": 2,
      "explanation": "Depth."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "What should be stored in Git?",
      "options": ["Only the final HTML report", "The .jmx, CSV data and properties", "Nothing — rebuild each time", "The JMeter binaries"],
      "correct": 1,
      "explanation": "Version control."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "Name ways to run JMeter in a pipeline.",
      "options": ["Only the JMeter GUI", "Docker, Maven plugin or Taurus", "Only from a laptop", "Only via scheduled email"],
      "correct": 1,
      "explanation": "Options."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "What is Taurus (bzt)?",
      "options": ["A database for test results", "A JVM profiler for the app", "A headless browser for UI tests", "Runs JMeter tests with pass/fail rules"],
      "correct": 3,
      "explanation": "Automation wrapper."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "How do NFRs become pipeline gates?",
      "options": ["By emailing results to the team", "By opening the report in the GUI", "Pass/fail rules, e.g. Taurus or a script", "They can't — gates are manual"],
      "correct": 2,
      "explanation": "Automated gates."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "Which file in the HTML report has per-transaction stats?",
      "options": [
        "statistics.json",
        "index.html only",
        "results.csv only",
        "jmeter.log"
      ],
      "correct": 0,
      "explanation": "Machine-readable stats."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "What does pct2ResTime mean by default?",
      "options": [
        "The 95th percentile",
        "The average",
        "The 50th percentile",
        "The maximum"
      ],
      "correct": 0,
      "explanation": "pct1 90th, pct2 95th, pct3 99th."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "Why publish the HTML report as an artifact?",
      "options": ["So it's deleted after the build", "So anyone can inspect the results", "To speed up later builds", "Git requires artifacts"],
      "correct": 1,
      "explanation": "Visibility."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "Which Jenkins plugin trends performance results?",
      "options": [
        "Performance Plugin",
        "Blue Ocean only",
        "Git Plugin",
        "Docker Plugin"
      ],
      "correct": 0,
      "explanation": "Trend graphs."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "A developer adds an N+1 query. What should the pipeline do?",
      "options": ["Ignore it until users complain", "Fail the build on the perf gate", "Deploy anyway and monitor", "Delete the failing test"],
      "correct": 1,
      "explanation": "Catch regressions."
    },
    {
      "section": "GitHub Actions example",
      "question": "In the example, how is JMeter installed?",
      "options": ["apt install jmeter on the runner", "Downloaded and unzipped with wget/tar", "It's preinstalled on every runner", "Installed globally from npm"],
      "correct": 1,
      "explanation": "Archive download."
    },
    {
      "section": "GitHub Actions example",
      "question": "Which action sets up Java?",
      "options": [
        "actions/checkout",
        "actions/upload-artifact",
        "actions/setup-java",
        "actions/cache"
      ],
      "correct": 2,
      "explanation": "Java setup."
    },
    {
      "section": "GitHub Actions example",
      "question": "Which Java version does the workflow use?",
      "options": [
        "17",
        "8",
        "6",
        "21 only"
      ],
      "correct": 0,
      "explanation": "Temurin 17."
    },
    {
      "section": "GitHub Actions example",
      "question": "What load does the CI run use?",
      "options": [
        "1,000 users for an hour",
        "1 user for 1 second",
        "10 users for 120 seconds",
        "No users"
      ],
      "correct": 2,
      "explanation": "Short smoke."
    },
    {
      "section": "GitHub Actions example",
      "question": "What does actions/upload-artifact do here?",
      "options": ["Uploads the report folder", "Installs JMeter on the runner", "Runs the JMeter test", "Checks out the repo code"],
      "correct": 0,
      "explanation": "Publish results."
    },
    {
      "section": "GitHub Actions example",
      "question": "When does this workflow run?",
      "options": [
        "Only manually",
        "On every push",
        "Once a year",
        "Never"
      ],
      "correct": 1,
      "explanation": "on: [push]."
    },
    {
      "section": "GitHub Actions example",
      "question": "Which step decides pass or fail on NFRs?",
      "options": ["groovy gate.groovy report/statistics.json", "jmeter -n -t plan.jmx -l results.jtl", "actions/checkout@v4 with fetch-depth", "actions/upload-artifact@v4 with report/"],
      "correct": 0,
      "explanation": "Gate step."
    },
    {
      "section": "The NFR gate script",
      "question": "What does the gate fail on for the Total row?",
      "options": [
        "Error rate over 1%",
        "Any request",
        "Throughput below 1",
        "CPU"
      ],
      "correct": 0,
      "explanation": "errorPct > 1.0."
    },
    {
      "section": "The NFR gate script",
      "question": "What does the gate fail on for each transaction?",
      "options": [
        "Average over 100 ms",
        "Errors over 50%",
        "Any 200",
        "p95 over 1,500 ms"
      ],
      "correct": 3,
      "explanation": "pct2ResTime > 1500."
    },
    {
      "section": "The NFR gate script",
      "question": "How does the script fail the pipeline?",
      "options": [
        "Printing OK",
        "Deleting files",
        "System.exit(1)",
        "Throwing nothing"
      ],
      "correct": 2,
      "explanation": "Non-zero exit."
    },
    {
      "section": "The NFR gate script",
      "question": "Which class reads statistics.json?",
      "options": [
        "JsonOutput",
        "XmlSlurper",
        "CSVReader",
        "JsonSlurper"
      ],
      "correct": 3,
      "explanation": "Parse JSON."
    },
    {
      "section": "The NFR gate script",
      "question": "What is printed when all NFRs pass?",
      "options": [
        "All NFRs passed",
        "FAIL",
        "Nothing",
        "Error"
      ],
      "correct": 0,
      "explanation": "Success message."
    },
    {
      "section": "The NFR gate script",
      "question": "Why does the script skip the Total row for p95 checks?",
      "options": ["Total checks error rate; transactions check p95", "Total has no data inside statistics.json", "It's a bug left in the gate script", "The Total row's p95 is always zero"],
      "correct": 0,
      "explanation": "Different criteria."
    },
    {
      "section": "Hands-on lab: API load test plus a pipeline gate",
      "question": "Where is the login token saved in the lab?",
      "options": ["A cookie only", "The HTML report", "Hard-coded in the JMX", "A property set in setUp"],
      "correct": 3,
      "explanation": "Shared token."
    },
    {
      "section": "Hands-on lab: API load test plus a pipeline gate",
      "question": "Which calls make up the main group?",
      "options": ["Only GET list requests, repeated", "Only POST create requests, repeated", "List, create, get, update, delete", "Login, then a single GET by id"],
      "correct": 2,
      "explanation": "CRUD."
    },
    {
      "section": "Hands-on lab: API load test plus a pipeline gate",
      "question": "What load is run locally before the pipeline?",
      "options": [
        "50 users for 5 minutes",
        "1 user for 1 loop",
        "5,000 users",
        "None"
      ],
      "correct": 0,
      "explanation": "Local run."
    },
    {
      "section": "Hands-on lab: API load test plus a pipeline gate",
      "question": "How do you confirm the gate works?",
      "options": ["Delete the gate step and re-run", "Read its output and trust it", "Lower the threshold to force a failure", "Run the same test in the GUI instead"],
      "correct": 2,
      "explanation": "Test the gate."
    },
    {
      "section": "Hands-on lab: API load test plus a pipeline gate",
      "question": "Gate thresholds in the lab?",
      "options": ["Any single error fails the build", "p50 over 10 s fails the build", "No thresholds — it only reports", "Errors over 1% or p95 over 1.5 s"],
      "correct": 3,
      "explanation": "NFR gate."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "Which Docker image is mentioned for JMeter?",
      "options": [
        "justb4/jmeter",
        "nginx",
        "postgres",
        "redis"
      ],
      "correct": 0,
      "explanation": "Containerized JMeter."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "GitLab CI and GitHub Actions run JMeter how?",
      "options": [
        "With a CLI step",
        "Only in GUI",
        "Not possible",
        "Via email"
      ],
      "correct": 0,
      "explanation": "Same approach."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "What is trending results over builds useful for?",
      "options": ["Spotting gradual degradation", "Pruning old build artifacts", "Speeding up later builds", "Choosing which tests to skip"],
      "correct": 0,
      "explanation": "Trends."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "Which plugin analyzes results in Maven builds?",
      "options": ["Maven Surefire plugin", "Checkstyle plugin", "Javadoc plugin", "JMeter Maven analysis plugin"],
      "correct": 3,
      "explanation": "Analysis plugin."
    },
    {
      "section": "Interview questions",
      "question": "How do you add performance testing to CI/CD?",
      "options": ["Version scripts, smoke per build, gate, publish, nightly full runs", "Run GUI tests by hand before each release, then sign off", "Skip it — performance is only measured in production", "Run a full load on every commit and email the report"],
      "correct": 0,
      "explanation": "Standard answer."
    },
    {
      "section": "GitHub Actions example",
      "question": "What does -Jusers=10 do in the run step?",
      "options": ["Creates 10 parallel builds", "Selects Java 10 for the run", "Repeats the test 10 times", "Sets the users property to 10"],
      "correct": 3,
      "explanation": "Property."
    },
    {
      "section": "The NFR gate script",
      "question": "In statistics.json, what is errorPct?",
      "options": ["The raw error count", "Requests per second", "CPU usage percentage", "The error percentage"],
      "correct": 3,
      "explanation": "Percent of failed samples."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "Should CI smoke tests replace full load tests?",
      "options": ["Yes — they're equivalent", "No, they complement them", "Only for API services", "Only on release weeks"],
      "correct": 1,
      "explanation": "Different purposes."
    },
    {
      "section": "GitHub Actions example",
      "question": "Why use archive.apache.org for the download?",
      "options": ["It's always the fastest", "It's the only mirror left", "Stable URLs per release", "It bundles all plugins"],
      "correct": 2,
      "explanation": "Pinned version."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "What is a performance gate?",
      "options": ["A network firewall rule", "A load balancer health check", "A JMeter timer", "An automated pass/fail check"],
      "correct": 3,
      "explanation": "Gate."
    },
    {
      "section": "The NFR gate script",
      "question": "What would happen if the gate script never exits non-zero?",
      "options": ["The build would never fail on performance", "The test would stop early at the gate", "JMeter would crash when the run ends", "The report would not get published"],
      "correct": 0,
      "explanation": "Exit code matters."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "Where should full load tests run?",
      "options": [
        "A developer laptop",
        "A production-like environment",
        "The CI runner only",
        "Production during peak"
      ],
      "correct": 1,
      "explanation": "Representative env."
    },
    {
      "section": "Hands-on lab: API load test plus a pipeline gate",
      "question": "Which assertions are added to API calls in the lab?",
      "options": ["None at all", "JSON and Duration Assertions", "Size Assertions only", "XPath Assertions only"],
      "correct": 1,
      "explanation": "Validation."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "What is the main risk of not versioning test scripts?",
      "options": ["Tests run faster", "Fewer errors occur", "Results can't be reproduced", "Reports get smaller"],
      "correct": 2,
      "explanation": "Reproducibility."
    },
    {
      "section": "GitHub Actions example",
      "question": "What does actions/checkout do?",
      "options": ["Installs Java", "Uploads results", "Checks out the repo", "Runs JMeter"],
      "correct": 2,
      "explanation": "Code checkout."
    },
    {
      "section": "The NFR gate script",
      "question": "Which field holds the p95 per transaction?",
      "options": [
        "meanResTime",
        "errorCount",
        "throughput",
        "pct2ResTime"
      ],
      "correct": 3,
      "explanation": "95th percentile."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "Nightly full load tests are best for…",
      "options": ["Unit testing each class in isolation", "Linting the codebase for style issues", "Supporting code review on pull requests", "Deep checks without slowing commits"],
      "correct": 3,
      "explanation": "Depth."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "Which properties make one script reusable in CI?",
      "options": ["Hard-coded values in samplers", "Settings saved in the GUI", "Listener options in the JMX", "Host, users, duration via __P()"],
      "correct": 3,
      "explanation": "Parameterized."
    },
    {
      "section": "Hands-on lab: API load test plus a pipeline gate",
      "question": "Which file defines the GitHub workflow?",
      "options": [".gitlab-ci.yml", ".github/actions/perf.json", ".github/workflows/perf.yml", ".circleci/config.yml"],
      "correct": 2,
      "explanation": "Workflow file."
    }
  ]
};
