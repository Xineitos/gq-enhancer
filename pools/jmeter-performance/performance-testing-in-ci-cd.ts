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
      "options": [
        "To replace functional tests",
        "Because it's free",
        "To catch regressions the day they're introduced",
        "To skip load tests"
      ],
      "correct": 2,
      "explanation": "Early feedback."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "Recommended split between CI and full tests?",
      "options": [
        "Full load every commit",
        "No CI tests",
        "Short smoke test every build; full load nightly or pre-release",
        "Only manual tests"
      ],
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
      "options": [
        "They don't need assertions",
        "They're faster",
        "They need a production-like environment and time",
        "They can't run in CI"
      ],
      "correct": 2,
      "explanation": "Depth."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "What should be stored in Git?",
      "options": [
        "Only the report",
        "The .jmx, CSV data and properties",
        "Nothing",
        "JMeter binaries"
      ],
      "correct": 1,
      "explanation": "Version control."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "Name ways to run JMeter in a pipeline.",
      "options": [
        "Only the GUI",
        "Docker image, jmeter-maven-plugin or Taurus",
        "Only on a laptop",
        "Only via email"
      ],
      "correct": 1,
      "explanation": "Options."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "What is Taurus (bzt)?",
      "options": [
        "A database",
        "A JVM profiler",
        "A browser",
        "A tool that runs JMeter tests with pass/fail rules"
      ],
      "correct": 3,
      "explanation": "Automation wrapper."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "How do NFRs become pipeline gates?",
      "options": [
        "By emailing results",
        "By opening the GUI",
        "Pass/fail criteria such as Taurus passfail or a script reading statistics.json",
        "They can't"
      ],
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
      "options": [
        "To delete it",
        "So anyone can inspect results from the build",
        "To speed up the build",
        "Required by Git"
      ],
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
      "options": [
        "Ignore it",
        "Fail the build on the performance gate",
        "Deploy anyway",
        "Delete the test"
      ],
      "correct": 1,
      "explanation": "Catch regressions."
    },
    {
      "section": "GitHub Actions example",
      "question": "In the example, how is JMeter installed?",
      "options": [
        "apt install jmeter",
        "Downloaded and unzipped with wget and tar",
        "It's preinstalled everywhere",
        "From npm"
      ],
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
      "options": [
        "Uploads the report folder",
        "Installs JMeter",
        "Runs the test",
        "Checks out code"
      ],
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
      "options": [
        "groovy gate.groovy report/statistics.json",
        "tar xzf",
        "actions/checkout",
        "upload-artifact"
      ],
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
      "options": [
        "Total is checked for overall error rate; transactions for p95",
        "Total has no data",
        "It's a bug",
        "Random choice"
      ],
      "correct": 0,
      "explanation": "Different criteria."
    },
    {
      "section": "Hands-on lab: API load test plus a pipeline gate",
      "question": "Where is the login token saved in the lab?",
      "options": [
        "A cookie only",
        "The report",
        "Hard-coded",
        "A property from a setUp group"
      ],
      "correct": 3,
      "explanation": "Shared token."
    },
    {
      "section": "Hands-on lab: API load test plus a pipeline gate",
      "question": "Which calls make up the main group?",
      "options": [
        "Only GET",
        "Only DELETE",
        "GET list, POST create, GET by id, PUT update, DELETE",
        "Only login"
      ],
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
      "options": [
        "Delete the gate",
        "Ignore it",
        "Lower the threshold on purpose and see the build fail",
        "Run in GUI"
      ],
      "correct": 2,
      "explanation": "Test the gate."
    },
    {
      "section": "Hands-on lab: API load test plus a pipeline gate",
      "question": "Gate thresholds in the lab?",
      "options": [
        "Any error fails",
        "p50 over 10 s",
        "No thresholds",
        "Error rate over 1% or p95 over 1,500 ms fails"
      ],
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
      "options": [
        "Spotting gradual performance degradation",
        "Deleting old builds",
        "Speeding builds",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Trends."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "Which plugin analyzes results in Maven builds?",
      "options": [
        "Surefire",
        "Checkstyle",
        "Javadoc",
        "JMeter Maven analysis plugin"
      ],
      "correct": 3,
      "explanation": "Analysis plugin."
    },
    {
      "section": "Interview questions",
      "question": "How do you add performance testing to CI/CD?",
      "options": [
        "Version scripts, smoke load per build, gate on errors and percentiles, publish report, full tests nightly",
        "Run GUI tests manually",
        "Skip it",
        "Only email reports"
      ],
      "correct": 0,
      "explanation": "Standard answer."
    },
    {
      "section": "GitHub Actions example",
      "question": "What does -Jusers=10 do in the run step?",
      "options": [
        "Creates 10 builds",
        "Sets Java 10",
        "Runs 10 times",
        "Sets the users property to 10"
      ],
      "correct": 3,
      "explanation": "Property."
    },
    {
      "section": "The NFR gate script",
      "question": "In statistics.json, what is errorPct?",
      "options": [
        "Error count",
        "Throughput",
        "CPU",
        "The error percentage"
      ],
      "correct": 3,
      "explanation": "Percent of failed samples."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "Should CI smoke tests replace full load tests?",
      "options": [
        "Yes",
        "No, they complement them",
        "Only for APIs",
        "Only on Fridays"
      ],
      "correct": 1,
      "explanation": "Different purposes."
    },
    {
      "section": "GitHub Actions example",
      "question": "Why use archive.apache.org for the download?",
      "options": [
        "It's faster always",
        "It's the only mirror",
        "Stable URLs for specific releases",
        "It includes plugins"
      ],
      "correct": 2,
      "explanation": "Pinned version."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "What is a performance gate?",
      "options": [
        "A firewall",
        "A load balancer",
        "A timer",
        "An automated pass/fail check on performance results"
      ],
      "correct": 3,
      "explanation": "Gate."
    },
    {
      "section": "The NFR gate script",
      "question": "What would happen if the gate script never exits non-zero?",
      "options": [
        "The build would never fail on performance",
        "The test would stop",
        "JMeter would crash",
        "Nothing changes"
      ],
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
      "options": [
        "None",
        "JSON and Duration Assertions",
        "Size only",
        "XPath only"
      ],
      "correct": 1,
      "explanation": "Validation."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "What is the main risk of not versioning test scripts?",
      "options": [
        "Faster tests",
        "Fewer errors",
        "Results can't be reproduced or compared",
        "Smaller reports"
      ],
      "correct": 2,
      "explanation": "Reproducibility."
    },
    {
      "section": "GitHub Actions example",
      "question": "What does actions/checkout do?",
      "options": [
        "Installs Java",
        "Uploads results",
        "Checks out the repository code",
        "Runs JMeter"
      ],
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
      "options": [
        "Unit testing",
        "Linting",
        "Code review",
        "Deep checks without slowing every commit"
      ],
      "correct": 3,
      "explanation": "Depth."
    },
    {
      "section": "How performance fits in a pipeline",
      "question": "Which properties make one script reusable in CI?",
      "options": [
        "Hard-coded values",
        "GUI settings",
        "Listener options",
        "Host, users and duration via __P()"
      ],
      "correct": 3,
      "explanation": "Parameterized."
    },
    {
      "section": "Hands-on lab: API load test plus a pipeline gate",
      "question": "Which file defines the GitHub workflow?",
      "options": [
        "pom.xml",
        "package.json",
        ".github/workflows/perf.yml",
        "jmeter.properties"
      ],
      "correct": 2,
      "explanation": "Workflow file."
    }
  ]
};
