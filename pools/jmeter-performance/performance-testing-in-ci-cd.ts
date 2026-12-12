import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "performance-testing-in-ci-cd",
  "idPrefix": "jm.ci",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"How performance fits in a pipeline","question":"A reviewer reads this draft plan. Which change to the push trigger matches the lesson?","options":["Run a short smoke test per push and the full test nightly","Keep the 1-hour test per push but halve it to 250 users","Keep the 1-hour test per push but only on Fridays","Drop performance runs from the pipeline altogether"],"correct":0,"explanation":"CI needs fast, cheap feedback, so every push gets a short smoke test; the full load test runs nightly or before release in a production-like environment.","code":"Draft performance plan\n- Trigger: every push\n- Test: full 1-hour load test, 500 users\n- Environment: the shared CI runner\n- Report: kept as a build artifact\n- Scripts: .jmx and CSV files in Git"},
    {"section":"How performance fits in a pipeline","question":"A fresh CI run fails because the test data file is missing. What is the cause?","options":["report/ is ignored, so statistics.json is never made","Ignoring *.jtl stops JMeter writing out.jtl","The CSV test data is ignored, so it never reaches Git","gate.groovy is tracked, so it overwrites the data"],"correct":2,"explanation":"The lesson says to store the .jmx, CSV data and properties in Git; ignoring *.csv leaves the data file out. The report and .jtl are generated by each run, so ignoring them is fine.","code":"$ cat .gitignore\n*.csv\nreport/\n*.jtl\n$ git ls-files\napi.jmx\ngate.groovy\n.github/workflows/perf.yml"},
    {"section":"How performance fits in a pipeline","question":"The gate fails when p95 is over 1,500 ms. What does this trend show?","options":["A sudden regression introduced in build 106 alone","A steady slowdown that hasn't reached the gate yet","Nothing to act on, since every build passed the gate","A gate threshold that is being lowered each build"],"correct":1,"explanation":"p95 rises 70 to 90 ms every build (610 to 1,030 ms over six builds). Each build passes, but trending results over builds reveals the gradual degradation a single pass/fail check misses.","code":"Build   p95 (ms)   Gate\n101     610        pass\n102     680        pass\n103     760        pass\n104     850        pass\n105     940        pass\n106     1,030      pass"},
    {"section":"How performance fits in a pipeline","question":"Which of these is NOT one of the lesson's ways to turn NFRs into pass/fail criteria?","options":["Taurus passfail rules","The JMeter Maven analysis plugin","A small script that reads statistics.json","Reviewing the HTML report by eye after each build"],"correct":3,"explanation":"The lesson lists Taurus passfail rules, the JMeter Maven analysis plugin and a script that reads statistics.json. A manual review is not an automated gate."},
    {"section":"How performance fits in a pipeline","question":"In the lesson's third use case, which two runs are paired?","options":["A 2-minute test nightly and a 1-hour test per push","A 10-minute smoke test per push and an 8-hour soak weekly","A 2-minute smoke test per push and a 1-hour test nightly","A 2-minute smoke test per release and a 1-hour test per push"],"correct":2,"explanation":"Use case 3: the full 1-hour load test runs nightly, while every push gets a 2-minute smoke test."},
    {"section":"How performance fits in a pipeline","question":"Which of the lesson's ways of running JMeter in a pipeline is this CI step?","options":["Plain JMeter CLI inside a Docker image","Taurus (bzt) with passfail rules","The jmeter-maven-plugin in a Maven build","The JMeter GUI started on the CI runner"],"correct":0,"explanation":"justb4/jmeter is the Docker image the lesson names; the container runs JMeter's normal CLI options, so this is plain CLI in Docker.","code":"# CI step: run the smoke test\ndocker run --rm -v \"$PWD\":/tests justb4/jmeter \\\n  -n -t /tests/api.jmx \\\n  -Jusers=10 -Jduration=120 \\\n  -l /tests/out.jtl -e -o /tests/report"},
    {"section":"How performance fits in a pipeline","question":"Which statement about CI performance tests is false?","options":["They give fast, cheap feedback on every build","They can fail the build when an NFR gate is broken","Their reports should be published and trended","They make a pre-release full load test unnecessary"],"correct":3,"explanation":"Smoke tests complement full tests; they don't replace them. The full load test still runs nightly or before release in a production-like environment."},
    {"section":"How performance fits in a pipeline","question":"What is wrong with this schedule?","options":["The smoke test should be the same length as the full test","The full load tests need a production-like environment","The smoke test should use 500 users like the full test","The report should not be kept as a build artifact"],"correct":1,"explanation":"CI suits fast, cheap smoke tests; full load tests need a production-like environment and time, not the CI runner.","code":"Run          Trigger       Users   Length   Environment\nsmoke        every push    10      2 min    CI runner\nfull load    nightly       500     60 min   CI runner\nfull load    pre-release   500     60 min   CI runner\nReport       HTML report uploaded as a build artifact"},
    {"section":"How performance fits in a pipeline","question":"What does this pipeline run show?","options":["The smoke gate caught a slowdown before it reached staging","The nightly full load test failed and blocked the release","Staging was down, so the perf step failed and deploy was skipped","The unit tests let an error through to the perf step"],"correct":0,"explanation":"This is use case 1: the per-push smoke test's gate failed on a p95 over 1,500 ms, so the build stopped before deploying to staging.","code":"Pipeline #418 (push)\n  build            passed    1m 10s\n  unit-tests       passed    2m 05s\n  perf-smoke       failed    2m 40s   FAIL: 04_Orders p95 2380.0 ms > 1500 ms\n  deploy-staging   skipped"},
    {"section":"GitHub Actions example","question":"The Gate on NFRs step fails on this run. What happens to the report?","options":["It is uploaded, because artifact steps always run at the end","It is uploaded, but only the statistics.json file is kept","It isn't uploaded, because the upload step lacks if: always()","It is uploaded before the gate, because uses: steps run first"],"correct":2,"explanation":"Without if: always(), the upload step is skipped once an earlier step fails, which is exactly when you need the report. The lesson's workflow adds if: always() for this reason.","code":"      - name: Run test\n        run: apache-jmeter-5.6.3/bin/jmeter -n -t api.jmx -Jusers=10 -Jduration=120 -l out.jtl -e -o report\n      # (Gate on NFRs step here: it fails on this run)\n      - uses: actions/upload-artifact@v4\n        with: { name: jmeter-report, path: report }"},
    {"section":"GitHub Actions example","question":"Why does the lesson use version B for the gate step?","options":["It runs the gate inside the JMeter test as a JSR223 sampler","It uses the Groovy jars in JMeter's lib folder, so no Groovy install","Version A can't read JSON files without an extra plugin","Version B reads the .jtl file instead of statistics.json"],"correct":1,"explanation":"The gate runs gate.groovy with the Groovy jars that ship in JMeter's lib folder, so the runner needs no separate Groovy install.","code":"# version A\n- name: Gate on NFRs\n  run: groovy gate.groovy report/statistics.json\n# version B\n- name: Gate on NFRs\n  run: java -cp \"apache-jmeter-5.6.3/lib/*\" groovy.ui.GroovyMain gate.groovy report/statistics.json"},
    {"section":"GitHub Actions example","question":"The gate step, which reads report/statistics.json, fails with a file-not-found error. What is wrong?","options":["The gate must read out.jtl rather than statistics.json","The upload step must come before the gate step","if: always() stops the gate from finding the file","The report goes to results/, but the gate and upload use report/"],"correct":3,"explanation":"The run step writes the HTML report to results/, so report/statistics.json doesn't exist; the gate and upload paths must match the -o folder.","code":"      - name: Run test\n        run: apache-jmeter-5.6.3/bin/jmeter -n -t api.jmx -Jusers=10 -Jduration=120 -l out.jtl -e -o results\n      # (Gate on NFRs step here: the lesson's version)\n      - uses: actions/upload-artifact@v4\n        if: always()\n        with: { name: jmeter-report, path: report }"},
    {"section":"GitHub Actions example","question":"Which step fails first in this job?","options":["Install JMeter, because tar can't unpack a .tgz file","Run test, because -Jusers must come after -l out.jtl","Run test, because the apache-jmeter-5.6.2 folder doesn't exist","Install JMeter, because wget -q hides the download"],"correct":2,"explanation":"The archive unpacks to apache-jmeter-5.6.3/, but the run step calls apache-jmeter-5.6.2/bin/jmeter, a path that was never created.","code":"      - name: Install JMeter\n        run: |\n          wget -q https://archive.apache.org/dist/jmeter/binaries/apache-jmeter-5.6.3.tgz\n          tar xzf apache-jmeter-5.6.3.tgz\n      - name: Run test\n        run: apache-jmeter-5.6.2/bin/jmeter -n -t api.jmx -Jusers=10 -Jduration=120 -l out.jtl -e -o report"},
    {"section":"GitHub Actions example","question":"Why does the upload step in the lesson's workflow have if: always()?","options":["So the report is still saved when the gate step fails","So the report is uploaded before the gate step runs","So the artifact is kept forever instead of expiring","So the step runs on every branch, not only on main"],"correct":0,"explanation":"The upload runs even after a failed gate, and a failed gate is exactly when you need the report."},
    {"section":"GitHub Actions example","question":"What does this job log show?","options":["The gate passed and only printed a warning line","The upload ran because the gate step passed","JMeter crashed before writing statistics.json","The gate failed the build, and the report was still uploaded"],"correct":3,"explanation":"The FAIL line and exit code 1 come from gate.groovy failing the step; the upload still ran because of if: always().","code":"Gate on NFRs\n  FAIL: 03_Checkout p95 1712.0 ms > 1500 ms\n  Error: Process completed with exit code 1.\nactions/upload-artifact@v4\n  Artifact jmeter-report uploaded"},
    {"section":"GitHub Actions example","question":"The gate fails on this run. What will the team find in the artifact?","options":["The full HTML report folder, including statistics.json","Only the raw out.jtl results file, not the HTML report","Nothing, since the gate failure skips the upload step","Only statistics.json, copied over by the gate step"],"correct":1,"explanation":"if: always() makes the upload run, but path points at out.jtl, so the HTML report folder (report) is not uploaded. The lesson's workflow uploads path: report.","code":"      - name: Run test\n        run: apache-jmeter-5.6.3/bin/jmeter -n -t api.jmx -Jusers=10 -Jduration=120 -l out.jtl -e -o report\n      # (Gate on NFRs step here: it fails on this run)\n      - uses: actions/upload-artifact@v4\n        if: always()\n        with: { name: jmeter-report, path: out.jtl }"},
    {"section":"GitHub Actions example","question":"The steps were reordered as shown. What ends up in the jmeter-report artifact?","options":["No report, because the upload runs before the test writes it","The full report, because if: always() makes it upload last","The report from the previous run of the same workflow","Only statistics.json, because the gate hasn't run yet"],"correct":0,"explanation":"Steps run in the order listed, so the upload looks for report/ before the Run test step has created it. The lesson's workflow runs the test, then the gate, then the upload.","code":"      - uses: actions/upload-artifact@v4\n        if: always()\n        with: { name: jmeter-report, path: report }\n      - name: Run test\n        run: apache-jmeter-5.6.3/bin/jmeter -n -t api.jmx -Jusers=10 -Jduration=120 -l out.jtl -e -o report\n      # (Gate on NFRs step follows)"},
    {"section":"GitHub Actions example","question":"Which JMeter release does the lesson's workflow download?","options":["5.4.1","5.5","5.6.3","5.6.2"],"correct":2,"explanation":"The install step downloads apache-jmeter-5.6.3.tgz from archive.apache.org and unpacks it."},
    {"section":"GitHub Actions example","question":"In the lesson's workflow, which Java distribution does setup-java install?","options":["Corretto","Temurin","Zulu","Oracle"],"correct":1,"explanation":"The step is actions/setup-java@v4 with distribution: temurin and java-version: '17'."},
    {"section":"The NFR gate script","question":"gate.groovy reads this statistics.json. What is the outcome?","options":["FAIL for the Total row's p95 of 1620.0 ms","FAIL for 02_Search's error rate of 2.5%","FAIL for 02_Search's p95 of 1500.0 ms","All NFRs passed, and the step exits with code 0"],"correct":3,"explanation":"The Total row is only checked for errorPct (0.8 is not over 1.0), transactions are only checked for p95, and 1500.0 is not over 1500.","code":"{\n  \"Total\":       { \"errorPct\": 0.8, \"pct2ResTime\": 1620.0 },\n  \"01_Login\":    { \"errorPct\": 0.0, \"pct2ResTime\": 640.0 },\n  \"02_Search\":   { \"errorPct\": 2.5, \"pct2ResTime\": 1500.0 },\n  \"03_Checkout\": { \"errorPct\": 0.0, \"pct2ResTime\": 1490.0 }\n}"},
    {"section":"The NFR gate script","question":"How many FAIL lines does gate.groovy print for this file?","options":["0","2","1","3"],"correct":2,"explanation":"Only 01_Login fails (1501 > 1500). Total's 1.0% is not over 1.0, Checkout's 1500 is not over 1500, and per-transaction error rates aren't checked.","code":"{\n  \"Total\":       { \"errorPct\": 1.0, \"pct2ResTime\": 1200.0 },\n  \"01_Login\":    { \"errorPct\": 0.0, \"pct2ResTime\": 1501.0 },\n  \"02_Search\":   { \"errorPct\": 0.0, \"pct2ResTime\": 900.0 },\n  \"03_Checkout\": { \"errorPct\": 3.0, \"pct2ResTime\": 1500.0 }\n}"},
    {"section":"The NFR gate script","question":"Someone edits the gate loop as shown. What changes compared with the lesson's gate?","options":["The Total row's p95 is now checked against 1,500 ms too","Each transaction's error rate is now checked against 1%","The Total row's error rate is no longer checked at all","Nothing changes; both versions behave the same way"],"correct":0,"explanation":"Replacing else if with a separate if means the p95 check now runs for every row, including Total. Error rates are still only checked on Total.","code":"def failures = []\nstats.each { name, s ->\n    if (name == \"Total\") {\n        if (s.errorPct > 1.0) failures << \"Error rate ${s.errorPct}% > 1%\"\n    }\n    if (s.pct2ResTime > 1500) {\n        failures << \"${name} p95 ${s.pct2ResTime} ms > 1500 ms\"\n    }\n}"},
    {"section":"The NFR gate script","question":"What does gate.groovy print for this file?","options":["One line: FAIL: Error rate 3.2% > 1%","One line: FAIL: 03_Checkout p95 2100.0 ms > 1500 ms","Two FAIL lines followed by All NFRs passed","Two FAIL lines: the Total error rate, then 03_Checkout p95"],"correct":3,"explanation":"Total's 3.2% is over 1% and Checkout's 2100.0 ms is over 1500 ms, so two FAIL lines print in file order, then System.exit(1) stops the script before the success message.","code":"{\n  \"Total\":       { \"errorPct\": 3.2, \"pct2ResTime\": 1400.0 },\n  \"01_Login\":    { \"errorPct\": 0.0, \"pct2ResTime\": 600.0 },\n  \"03_Checkout\": { \"errorPct\": 9.0, \"pct2ResTime\": 2100.0 }\n}"},
    {"section":"The NFR gate script","question":"The last lines of the gate were changed as shown. 02_Search has a p95 of 2,100 ms. What happens?","options":["The FAIL line prints and the build fails as before","Both the FAIL line and All NFRs passed print; the build passes","Only All NFRs passed prints, and the build passes","The script throws an error because exit is missing"],"correct":1,"explanation":"Without System.exit(1) the script carries on, prints the success line and exits with 0, so the pipeline step stays green even though an NFR failed.","code":"if (failures) {\n    failures.each { println \"FAIL: $it\" }\n}\nprintln \"All NFRs passed\"\n\n// the rest of gate.groovy is unchanged"},
    {"section":"The NFR gate script","question":"Every 04_Pay request failed fast with an error. Does the lesson's gate fail the build?","options":["No, it only checks errors on Total, which is 0.9%","Yes, because 04_Pay's error rate is 100%","Yes, because 04_Pay's p95 is far too low","No, because rows with errors are skipped entirely"],"correct":0,"explanation":"The gate checks error rate only on the Total row (0.9% is not over 1%) and only p95 on transactions; 04_Pay's 35 ms p95 passes, so the build stays green.","code":"{\n  \"Total\":     { \"errorPct\": 0.9, \"pct2ResTime\": 700.0 },\n  \"01_Home\":   { \"errorPct\": 0.0, \"pct2ResTime\": 450.0 },\n  \"02_Search\": { \"errorPct\": 0.0, \"pct2ResTime\": 980.0 },\n  \"04_Pay\":    { \"errorPct\": 100.0, \"pct2ResTime\": 35.0 }\n}"},
    {"section":"The NFR gate script","question":"In the lesson's gate, which statistics.json rows are checked against the 1% error-rate limit?","options":["Every transaction row","Total and every transaction row","Only the Total row","Only rows with a p95 over 1,500 ms"],"correct":2,"explanation":"The if (name == \"Total\") branch checks errorPct; every other row goes to the else if branch, which checks only pct2ResTime."},
    {"section":"The NFR gate script","question":"A team's NFR is a 99th percentile under 2 seconds. Can they reuse gate.groovy unchanged?","options":["Yes, pct2ResTime is the 99th percentile by default","No, it checks pct2ResTime (p95 by default) against 1,500 ms","Yes, the gate checks every percentile in the file","No, statistics.json contains no percentiles at all"],"correct":1,"explanation":"The gate compares pct2ResTime, the 95th percentile by default, with 1,500 ms, so a p99 under 2 s NFR needs a different field and threshold."},
    {"section":"Hands-on lab: API load test plus a pipeline gate","question":"Compared with the lab steps, what is different about this plan?","options":["The CRUD calls are in the wrong order for the lab","The POST create should use a fixed body, not a dynamic one","The JSON Extractor belongs on the GET list request","Login runs in every user's loop, not once in a setUp group"],"correct":3,"explanation":"In the lab, a setUp Thread Group logs in once, extracts the token with a JSON Extractor and saves it to a property; the main group only does the CRUD calls.","code":"Thread Group: Main (50 users)\n  POST /login        + JSON Extractor -> token\n  GET  /items\n  POST /items        (dynamic body)\n  GET  /items/${id}\n  PUT  /items/${id}\n  DELETE /items/${id}"},
    {"section":"Hands-on lab: API load test plus a pipeline gate","question":"CI runs this plan with the command shown. What load is applied?","options":["10 threads for 120 seconds","10 threads for 30 seconds","50 threads for 120 seconds","50 threads until stopped"],"correct":2,"explanation":"-Jusers=10 has no effect because the thread count is hard-coded to 50; only host and duration are read with __P(). The lab parameterizes host, users and duration.","code":"Thread Group: Main\n  Number of Threads: 50\n  Ramp-up (s): 30\n  Duration (s): ${__P(duration)}\nHTTP Request Defaults: Server name ${__P(host)}\n\nCI: jmeter -n -t api.jmx -Jhost=test.local -Jusers=10 -Jduration=120 -l out.jtl"},
    {"section":"Hands-on lab: API load test plus a pipeline gate","question":"With the lesson's gate.groovy, does this local lab run pass the error-rate NFR?","options":["Yes, 60 errors in 6,000 samples is exactly 1.0%","No, the Total error rate is 1.25%","No, GET by id has a 4% error rate","Yes, no single transaction is above 5%"],"correct":0,"explanation":"0 + 6 + 48 + 0 + 6 = 60 errors out of 5 × 1,200 = 6,000 samples, which is 1.0%. The gate fails only when Total errorPct is over 1.0, and per-transaction error rates aren't checked.","code":"Label         Samples   Errors\nGET list      1200      0\nPOST create   1200      6\nGET by id     1200      48\nPUT update    1200      0\nDELETE        1200      6"},
    {"section":"Hands-on lab: API load test plus a pipeline gate","question":"Lab step 5 asks for 50 users for 5 minutes. What is wrong with this command?","options":["-Jusers must be 300 to run for five minutes","-Jhost must come after -l out.jtl to take effect","-Jduration is in hours, so it should be 0.08","-Jduration is in seconds, so it should be 300"],"correct":3,"explanation":"The lesson's CI run uses -Jduration=120 for a 2-minute test, so duration is in seconds: 5 minutes is 300.","code":"jmeter -n -t api.jmx \\\n  -Jhost=localhost \\\n  -Jusers=50 \\\n  -Jduration=5 \\\n  -l out.jtl -e -o report"},
    {"section":"Hands-on lab: API load test plus a pipeline gate","question":"Which transactions does the lab gate (p95 over 1,500 ms) flag in this run?","options":["PUT update and DELETE","Only PUT update","PUT update and Total","PUT update, DELETE and Total"],"correct":1,"explanation":"Only PUT update is over 1,500 ms. DELETE is exactly 1,500 (not over), and Total is checked for error rate only (0.1% passes).","code":"Label         p95 (ms)   Error %\nGET list      420        0.0\nPOST create   1,180      0.4\nGET by id     310        0.0\nPUT update    1,560      0.0\nDELETE        1,500      0.0\nTotal         1,620      0.1"},
    {"section":"Hands-on lab: API load test plus a pipeline gate","question":"For lab step 8 the p95 limit in gate.groovy is lowered from 1500 to 500. What is the result for this file?","options":["3 FAIL lines and exit code 1, so the build fails","4 FAIL lines, Total included, and exit code 1","1 FAIL line, because the script stops at the first one","No FAIL lines, because the limit applies to Total only"],"correct":0,"explanation":"GET list (640), POST create (980) and PUT update (1210) are over 500; GET by id (480) is not and Total isn't p95-checked. All failures are collected, then System.exit(1) fails the build, which is what step 8 wants to see.","code":"{\n  \"Total\":      { \"errorPct\": 0.2, \"pct2ResTime\": 900.0 },\n  \"GET list\":   { \"errorPct\": 0.0, \"pct2ResTime\": 640.0 },\n  \"POST create\":{ \"errorPct\": 0.0, \"pct2ResTime\": 980.0 },\n  \"PUT update\": { \"errorPct\": 0.0, \"pct2ResTime\": 1210.0 },\n  \"GET by id\":  { \"errorPct\": 0.0, \"pct2ResTime\": 480.0 }\n}"},
    {"section":"Hands-on lab: API load test plus a pipeline gate","question":"The lab runs 50 users for 5 minutes locally, but CI runs 10 users for 2 minutes. Why?","options":["The CI runner can only start 10 JMeter threads","The gate can only read short statistics.json files","CI needs fast, cheap feedback; long runs belong elsewhere","10 users give more accurate percentiles than 50"],"correct":2,"explanation":"Pipeline runs are short smoke tests for fast, low-cost feedback; bigger and longer runs happen locally, nightly or before release."},
    {"section":"Hands-on lab: API load test plus a pipeline gate","question":"Which is one of the lab's suggested test APIs you control?","options":["A public payment provider's production API","Juice Shop's REST API","The company's live customer API","A third-party weather API"],"correct":1,"explanation":"Lab step 1 suggests an API you control, such as a local json-server, Juice Shop's REST API or a small Spring Boot app."},
    {"section":"Interview questions","question":"Against the lesson's model answer, what is this candidate missing?","options":["Running the full load test on every build","Switching from Docker to the JMeter GUI","Deleting the report after every build","Gating on error rate and percentiles"],"correct":3,"explanation":"The model answer is: version the scripts, run a short smoke load per build, gate on error rate and percentiles, publish the report, and run full tests nightly or pre-release.","code":"Candidate's answer:\n1. Keep the .jmx and CSV files in Git.\n2. Run a short smoke load on every build in Docker.\n3. Publish the HTML report as a build artifact.\n4. Run the full load test nightly or pre-release."},
    {"section":"Interview questions","question":"Which point in this answer disagrees with the lesson?","options":["Point 1","Point 3","Point 2","Point 5"],"correct":2,"explanation":"CI needs fast, cheap feedback, so every build gets a short smoke test; the full load test runs nightly or before release.","code":"1. Version the scripts in Git.\n2. Run the full 1-hour load test on every build.\n3. Gate on error rate and percentiles.\n4. Publish the HTML report as an artifact.\n5. Trend the results across builds."},
    {"section":"Interview questions","question":"Asked to name two ways to run JMeter in a pipeline, which pair is correct?","options":["jmeter-maven-plugin and Taurus","Jenkins Performance Plugin and Taurus","The JMeter GUI and jmeter-maven-plugin","Jenkins Performance Plugin and the GUI"],"correct":0,"explanation":"The lesson's answer: plain CLI in a Docker image, jmeter-maven-plugin, or Taurus. The Performance Plugin trends results; it doesn't run the test."},
    {"section":"Interview questions","question":"In the model answer, where does the short smoke load run on every build?","options":["On a developer laptop in the JMeter GUI","In production during peak traffic","Only inside the nightly full test","In Docker or with Taurus"],"correct":3,"explanation":"The model answer: run a short smoke load on every build in Docker or with Taurus, gate on the results and publish the report."},
    {"section":"Interview questions","question":"A candidate says they'd open the JMeter GUI on the build agent to watch the CI test. What's the better answer?","options":["Use the GUI, but only for the nightly full load test","Run JMeter from a CLI step and publish the report","Skip CI tests and watch production dashboards","Record a screen video of the GUI as the artifact"],"correct":1,"explanation":"Pipelines run JMeter with a CLI step (Docker, Maven plugin or Taurus), gate on the results and publish the HTML report as an artifact."},
  ] as SeedQuestion[]).map(retireAt([3,6,16,19,21,22,23,25,29,32,33,38,40,45,46])),
};
