import type { MasterPool, MasterSeedQuestion } from "../types";

// 2026-12-12: all 120 original questions retired (kept so ids keep their positions) and replaced by
// harder, lesson-only questions — two thirds code snippets, verified by running them.
const retireFirst = (n: number) => (q: MasterSeedQuestion, i: number): MasterSeedQuestion =>
  i < n ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "jmeter-performance",
  "domain": "apis-ci-and-monitoring",
  "idPrefix": "jm.m.api",
  "questions": ([
    {
      "topic": "api-performance-testing",
      "section": "Building an API request in JMeter",
      "question": "POST JSON to /orders. Which header must you add?",
      "options": ["Content-Type: application/json", "Accept: application/json", "Cache-Control: no-cache", "X-Body-Format: json"],
      "correct": 0,
      "explanation": "Body type."
    },
    {
      "topic": "api-performance-testing",
      "section": "Building an API request in JMeter",
      "question": "Where do you put a JSON payload in an HTTP Request?",
      "options": [
        "Parameters tab only",
        "Body Data tab",
        "Files Upload",
        "URL path"
      ],
      "correct": 1,
      "explanation": "Raw body."
    },
    {
      "topic": "api-performance-testing",
      "section": "Building an API request in JMeter",
      "question": "How do you send a query parameter page=2?",
      "options": ["In Parameters (or ?page=2 in the path)", "In Body Data, which GET requests send too", "In a custom request header named page", "In a cookie set by the Cookie Manager"],
      "correct": 0,
      "explanation": "Query string."
    },
    {
      "topic": "api-performance-testing",
      "section": "Building an API request in JMeter",
      "question": "Which HTTP method updates part of a resource?",
      "options": [
        "GET",
        "PATCH",
        "HEAD",
        "OPTIONS"
      ],
      "correct": 1,
      "explanation": "Partial update."
    },
    {
      "topic": "api-performance-testing",
      "section": "Building an API request in JMeter",
      "question": "Which method should be idempotent and replace a resource?",
      "options": [
        "POST",
        "PUT",
        "PATCH always",
        "CONNECT"
      ],
      "correct": 1,
      "explanation": "Replace."
    },
    {
      "topic": "api-performance-testing",
      "section": "Building an API request in JMeter",
      "question": "Upload a file to an API. Which tab?",
      "options": ["Body Data with a file path", "Headers with a file name", "Files Upload, with name and MIME", "It isn't possible in JMeter"],
      "correct": 2,
      "explanation": "Multipart."
    },
    {
      "topic": "api-performance-testing",
      "section": "Building an API request in JMeter",
      "question": "Which implementation is the usual default for HTTP samplers?",
      "options": [
        "Java 1.0",
        "HttpClient4",
        "Telnet",
        "FTP"
      ],
      "correct": 1,
      "explanation": "Implementation."
    },
    {
      "topic": "api-performance-testing",
      "section": "Authentication patterns",
      "question": "API needs a bearer token from /auth. How do you script it?",
      "options": ["Hard-code a token from your browser", "Skip auth on the test environment", "Rely on the Cookie Manager alone", "Call /auth once, extract, send as Bearer"],
      "correct": 3,
      "explanation": "Token flow."
    },
    {
      "topic": "api-performance-testing",
      "section": "Authentication patterns",
      "question": "Token expires every 15 minutes in a 1-hour test. What do you do?",
      "options": ["Ignore the 401 failures", "Shorten the test to 15 min", "Refresh it on expiry or 401", "Reuse one token throughout"],
      "correct": 2,
      "explanation": "Refresh."
    },
    {
      "topic": "api-performance-testing",
      "section": "Authentication patterns",
      "question": "Which element handles Basic auth for many URLs?",
      "options": ["HTTP Cookie Manager", "HTTP Header Manager", "HTTP Request Defaults", "HTTP Authorization Manager"],
      "correct": 3,
      "explanation": "Auth manager."
    },
    {
      "topic": "api-performance-testing",
      "section": "Authentication patterns",
      "question": "OAuth2 client credentials flow needs what in JMeter?",
      "options": ["A browser login recorded by the proxy", "Nothing — JMeter handles OAuth itself", "POST client_id/secret to /token, extract access_token", "An SSH key pair uploaded to the auth server"],
      "correct": 2,
      "explanation": "OAuth."
    },
    {
      "topic": "api-performance-testing",
      "section": "Authentication patterns",
      "question": "Where should client secrets come from in a pipeline?",
      "options": ["Hard-coded in the JMX on GitHub", "A shared CSV in the repository", "Env vars or CI secrets, as properties", "Comments in the pipeline file"],
      "correct": 2,
      "explanation": "Secret handling."
    },
    {
      "topic": "api-performance-testing",
      "section": "Assertions and chaining",
      "question": "Assert the JSON field status equals 'CREATED'. Which element?",
      "options": ["JSON Assertion on $.status", "Duration Assertion", "Size Assertion", "Response Assertion on code"],
      "correct": 0,
      "explanation": "JSON assertion."
    },
    {
      "topic": "api-performance-testing",
      "section": "Assertions and chaining",
      "question": "Fail requests slower than 2 s. Which assertion?",
      "options": ["Size Assertion, 2000 bytes", "XPath Assertion on time", "Duration Assertion, 2000 ms", "Response Assertion on 2000"],
      "correct": 2,
      "explanation": "Time limit."
    },
    {
      "topic": "api-performance-testing",
      "section": "Assertions and chaining",
      "question": "API returns 200 with an error message in the body. What catches it?",
      "options": ["A status code check only", "A timer after the request", "Nothing — 200 means success", "A Response or JSON Assertion"],
      "correct": 3,
      "explanation": "Body check."
    },
    {
      "topic": "api-performance-testing",
      "section": "Assertions and chaining",
      "question": "Create an order then fetch it. How is it chained?",
      "options": ["Extract orderId; use ${orderId} in the GET", "Hard-code a known order ID in the GET", "Use a random ID within the range", "Fetch all orders and pick the last one"],
      "correct": 0,
      "explanation": "Chaining."
    },
    {
      "topic": "api-performance-testing",
      "section": "Assertions and chaining",
      "question": "Expect 201 instead of 200 for create. How?",
      "options": ["Response Assertion: code equals 201", "Leave the default success check on", "A Duration Assertion of 201 ms", "Ignore the code; check the body"],
      "correct": 0,
      "explanation": "Status."
    },
    {
      "topic": "api-performance-testing",
      "section": "Assertions and chaining",
      "question": "Should every API step assert something?",
      "options": ["No — status alone is enough", "Only the last step in the flow", "Only the steps that tend to fail", "Yes — status and a key field"],
      "correct": 3,
      "explanation": "Validation."
    },
    {
      "topic": "api-performance-testing",
      "section": "Other protocols to know",
      "question": "Which JMeter sampler tests a database directly?",
      "options": [
        "FTP Request",
        "SMTP Sampler",
        "TCP Sampler",
        "JDBC Request"
      ],
      "correct": 3,
      "explanation": "Database."
    },
    {
      "topic": "api-performance-testing",
      "section": "Other protocols to know",
      "question": "Which sampler tests a message queue like ActiveMQ?",
      "options": ["JMS Publisher/Subscriber", "JDBC Request with a queue", "LDAP Extended Request", "TCP Sampler with a topic"],
      "correct": 0,
      "explanation": "Messaging."
    },
    {
      "topic": "api-performance-testing",
      "section": "Other protocols to know",
      "question": "WebSocket testing in JMeter usually needs what?",
      "options": [
        "Built-in HTTP only",
        "JDBC",
        "A WebSocket plugin sampler",
        "Not possible"
      ],
      "correct": 2,
      "explanation": "Plugin."
    },
    {
      "topic": "api-performance-testing",
      "section": "Other protocols to know",
      "question": "gRPC load testing in JMeter requires what?",
      "options": [
        "The FTP sampler",
        "Nothing",
        "A gRPC plugin",
        "XPath"
      ],
      "correct": 2,
      "explanation": "Plugin."
    },
    {
      "topic": "api-performance-testing",
      "section": "Other protocols to know",
      "question": "Which config element is needed with JDBC Request?",
      "options": ["JDBC Connection Configuration", "CSV Data Set Config for the DSN", "HTTP Request Defaults for the DB", "User Defined Variables for the URL"],
      "correct": 0,
      "explanation": "Connection pool."
    },
    {
      "topic": "api-performance-testing",
      "section": "Other protocols to know",
      "question": "GraphQL APIs in JMeter are tested how?",
      "options": ["JDBC Request against its store", "SMTP Sampler with a query body", "It can't be tested in JMeter", "HTTP Request posting query JSON"],
      "correct": 3,
      "explanation": "GraphQL."
    },
    {
      "topic": "api-performance-testing",
      "section": "Interview questions",
      "question": "Interviewer: how do you test a REST API that needs login?",
      "options": ["Skip login on the test environment", "Hard-code a token copied from Postman", "Login, extract token, Bearer header, assertions", "Drive a real browser login for every user"],
      "correct": 2,
      "explanation": "Flow."
    },
    {
      "topic": "api-performance-testing",
      "section": "Interview questions",
      "question": "Interviewer: how do you validate an API response under load?",
      "options": ["Eyeball one response in the GUI", "Assert status, key JSON fields and time", "No validation — errors show up anyway", "Count response bytes only"],
      "correct": 1,
      "explanation": "Validation."
    },
    {
      "topic": "api-performance-testing",
      "section": "Interview questions",
      "question": "Interviewer: API rate limits return 429. What does it mean for your test?",
      "options": ["The server is healthy under load", "The script is working perfectly", "Ignore it — it's a client issue", "Throttling — adjust load or agree limits"],
      "correct": 3,
      "explanation": "Rate limit."
    },
    {
      "topic": "api-performance-testing",
      "section": "Interview questions",
      "question": "Interviewer: how do you avoid creating junk data in shared environments?",
      "options": ["Ignore it — shared envs get reset", "Test accounts, plus tearDown/API cleanup", "Run against production data instead", "Drop the database after each run"],
      "correct": 1,
      "explanation": "Cleanup."
    },
    {
      "topic": "api-performance-testing",
      "section": "Authentication patterns",
      "question": "API key passed as header X-API-Key. Which element sets it?",
      "options": [
        "HTTP Header Manager",
        "Cookie Manager",
        "CSV only",
        "Listener"
      ],
      "correct": 0,
      "explanation": "Header."
    },
    {
      "topic": "api-performance-testing",
      "section": "Building an API request in JMeter",
      "question": "Why enable 'Use KeepAlive'?",
      "options": ["It slows tests down realistically", "It's required for GET requests", "There's no real reason to", "It reuses connections like real clients"],
      "correct": 3,
      "explanation": "Connection reuse."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "How performance fits in a pipeline",
      "question": "Which test runs on every pull request?",
      "options": ["A 24-hour soak test", "A short smoke test on key APIs", "A full stress test", "Nothing — PRs skip perf"],
      "correct": 1,
      "explanation": "Fast feedback."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "How performance fits in a pipeline",
      "question": "Where do long soak and stress tests run?",
      "options": [
        "On every commit",
        "Never",
        "On developer laptops only",
        "Nightly or scheduled pipelines"
      ],
      "correct": 3,
      "explanation": "Schedule."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "How performance fits in a pipeline",
      "question": "What does a performance gate do?",
      "options": ["Fails the build when NFRs are breached", "Deploys the build faster", "Adds users when results look good", "Formats the test scripts"],
      "correct": 0,
      "explanation": "Gate."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "How performance fits in a pipeline",
      "question": "Why compare against a baseline in CI?",
      "options": ["To catch build-to-build regressions", "To produce nicer trend graphs for reports", "GitHub Actions requires a baseline file", "To decide how many users the test needs"],
      "correct": 0,
      "explanation": "Regression."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "How performance fits in a pipeline",
      "question": "Where should CI performance tests run?",
      "options": ["Production at peak hours", "A stable, prod-like test env", "Any developer's laptop", "Nowhere — CI can't run it"],
      "correct": 1,
      "explanation": "Consistency."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "GitHub Actions example",
      "question": "Which trigger runs a workflow manually?",
      "options": [
        "push only",
        "workflow_dispatch",
        "cron only",
        "issue"
      ],
      "correct": 1,
      "explanation": "Manual."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "GitHub Actions example",
      "question": "Which trigger runs nightly?",
      "options": ["pull_request on main", "schedule with a cron expression", "release when published", "workflow_dispatch by hand"],
      "correct": 1,
      "explanation": "Nightly."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "GitHub Actions example",
      "question": "How do you keep the HTML report from a run?",
      "options": ["Commit it to main", "Email it to the team", "Delete it after the run", "Upload with upload-artifact"],
      "correct": 3,
      "explanation": "Artifacts."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "GitHub Actions example",
      "question": "How do you install JMeter in a workflow?",
      "options": ["It's preinstalled on every runner", "pip install jmeter on the runner", "Download and unzip it (or a container)", "It can't be installed in a workflow"],
      "correct": 2,
      "explanation": "Setup."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "GitHub Actions example",
      "question": "How do you pass users=20 to JMeter in the workflow?",
      "options": ["jmeter -n -t plan.jmx -Jusers=20", "jmeter -n -t plan.jmx -Gusers 20", "export users=20 && jmeter plan.jmx", "jmeter -n -t plan.jmx --users 20"],
      "correct": 0,
      "explanation": "Properties."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "GitHub Actions example",
      "question": "Where should the target URL live for the workflow?",
      "options": ["Hard-coded inside the JMX file", "Written in the repository README", "Repo variable/secret passed as -Jhost", "Set in each commit message"],
      "correct": 2,
      "explanation": "Config."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "The NFR gate script",
      "question": "What does the gate script read?",
      "options": ["The JMX test plan itself", "The runner's Dockerfile", "The project's README", "The JTL or statistics.json"],
      "correct": 3,
      "explanation": "Input."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "The NFR gate script",
      "question": "Gate rule: p95 over 800 ms. What should the script do?",
      "options": ["Print it and let the job pass", "Restart JMeter and retry", "Delete the results file", "Exit non-zero to fail the job"],
      "correct": 3,
      "explanation": "Fail fast."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "The NFR gate script",
      "question": "Which statistics file in the HTML report is easy to parse?",
      "options": [
        "index.html",
        "statistics.json",
        "content.js",
        "jmeter.log"
      ],
      "correct": 1,
      "explanation": "JSON stats."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "The NFR gate script",
      "question": "Gate also checks error percentage. Typical limit?",
      "options": [
        "Under 50%",
        "Under 1%",
        "Exactly 0 always",
        "Under 90%"
      ],
      "correct": 1,
      "explanation": "Errors."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "The NFR gate script",
      "question": "Why print a summary table in the gate output?",
      "options": ["Devs see what failed without the report", "It's required by GitHub Actions", "It slows CI down on purpose", "There's no real reason"],
      "correct": 0,
      "explanation": "Feedback."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "Hands-on lab: API load test plus a pipeline gate",
      "question": "Lab steps in order?",
      "options": ["Deploy first, then write the test", "Write the report first, then test", "Write test, run CLI, parse, fail on breach", "Only run it once in the GUI"],
      "correct": 2,
      "explanation": "Order."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "Hands-on lab: API load test plus a pipeline gate",
      "question": "How do you prove the gate works?",
      "options": ["Lower the threshold to force a failure", "Trust that it works as written", "Delete the gate and compare", "Skip the check entirely"],
      "correct": 0,
      "explanation": "Test the gate."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "Hands-on lab: API load test plus a pipeline gate",
      "question": "Pipeline log shows 'p95 1200 > 800'. What happens?",
      "options": ["The merge continues anyway", "Nothing — it's just a log line", "The job fails; the PR is blocked", "More users are added to compensate"],
      "correct": 2,
      "explanation": "Gate action."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "Interview questions",
      "question": "Interviewer: how do you add performance testing to CI/CD?",
      "options": ["Only manual tests before each release", "Only monitoring in production", "It isn't possible to add it", "PR smoke tests, nightly runs, NFR gates, reports"],
      "correct": 3,
      "explanation": "Strategy."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "Interview questions",
      "question": "Interviewer: why not run full load tests on every commit?",
      "options": ["They're cheap enough to run every time", "It's required for compliance", "There's no real reason not to", "Too slow and costly; schedule full runs"],
      "correct": 3,
      "explanation": "Balance."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "Interview questions",
      "question": "Interviewer: what makes CI performance results noisy?",
      "options": ["Running JMeter in CLI mode", "Writing results to a JTL file", "Shared or changing envs and data", "Having performance gates"],
      "correct": 2,
      "explanation": "Stability."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "Interview questions",
      "question": "Interviewer: what tools besides GitHub Actions run JMeter in CI?",
      "options": ["Postman and Newman runners", "Selenium Grid and BrowserStack", "Slack and Teams webhooks", "Jenkins, GitLab, Azure DevOps"],
      "correct": 3,
      "explanation": "CI tools."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "How performance fits in a pipeline",
      "question": "Where can results also be pushed for trends across builds?",
      "options": ["Nowhere — CI results are one-off", "Only an email to the team", "InfluxDB/Grafana or a results dashboard", "Only a printed copy"],
      "correct": 2,
      "explanation": "Trends."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "GitHub Actions example",
      "question": "Which runner is commonly used for JMeter jobs?",
      "options": ["windows-xp", "macos-9", "ubuntu-latest with Java", "No runner is needed"],
      "correct": 2,
      "explanation": "Runner."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "GitHub Actions example",
      "question": "Which action installs Java?",
      "options": [
        "actions/setup-node",
        "actions/checkout only",
        "actions/setup-java",
        "actions/cache only"
      ],
      "correct": 2,
      "explanation": "Java."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "The NFR gate script",
      "question": "Language often used for a gate script?",
      "options": [
        "CSS",
        "HTML",
        "Python or Groovy",
        "SQL only"
      ],
      "correct": 2,
      "explanation": "Scripting."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "Hands-on lab: API load test plus a pipeline gate",
      "question": "Should you upload the report even when the gate fails?",
      "options": ["No — only when the gate passes", "Yes — if: always() keeps the evidence", "Only on scheduled nightly runs", "Never — reports are too large"],
      "correct": 1,
      "explanation": "Evidence."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "How performance fits in a pipeline",
      "question": "Shift-left performance means what?",
      "options": ["Testing only after release", "Moving servers to the left", "Testing performance earlier", "Skipping performance tests"],
      "correct": 2,
      "explanation": "Early."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "The NFR gate script",
      "question": "Gate reads the JTL and computes p95. What must the JTL include?",
      "options": ["Screenshots of each run", "Per-sample elapsed time (CSV)", "Request bodies only", "Nothing in particular"],
      "correct": 1,
      "explanation": "Data."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Server-side metrics to watch",
      "question": "Which server metrics do you watch during a test?",
      "options": ["Only the colours of the graphs", "Only the size of the log files", "Nothing — client data is enough", "CPU, memory, I/O, network, threads, DB"],
      "correct": 3,
      "explanation": "Resources."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Server-side metrics to watch",
      "question": "CPU stays at 100% while throughput plateaus. Likely bottleneck?",
      "options": ["The network sitting idle", "The client sending too fast", "Nothing — that's normal", "A CPU-bound app server"],
      "correct": 3,
      "explanation": "CPU saturation."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Server-side metrics to watch",
      "question": "DB connection pool is maxed out and requests wait. What do you see?",
      "options": ["Lower response times", "Higher throughput", "No change at all", "Rising latency, idle CPU"],
      "correct": 3,
      "explanation": "Pool bottleneck."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Server-side metrics to watch",
      "question": "Load average on Linux tells you what?",
      "options": ["How full the disks are", "How much memory is free", "Processes running or waiting for CPU", "How fast the network link is"],
      "correct": 2,
      "explanation": "CPU queue."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Server-side metrics to watch",
      "question": "High disk I/O wait during tests suggests what?",
      "options": [
        "Storage is a bottleneck",
        "CPU idle is good",
        "Network fine",
        "JMeter error"
      ],
      "correct": 0,
      "explanation": "I/O."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Monitoring tools",
      "question": "Which Linux command shows live CPU and memory per process?",
      "options": ["ls -l", "cat /proc", "top (or htop)", "pwd -P"],
      "correct": 2,
      "explanation": "Process view."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Monitoring tools",
      "question": "Which command shows disk I/O stats?",
      "options": [
        "iostat",
        "netstat only",
        "free",
        "whoami"
      ],
      "correct": 0,
      "explanation": "Disk."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Monitoring tools",
      "question": "Which command shows memory and swap quickly?",
      "options": ["df -h for disk usage", "uname -a for the kernel", "iostat -x for disk I/O", "free -m (or vmstat)"],
      "correct": 3,
      "explanation": "Memory."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Monitoring tools",
      "question": "Which JMeter plugin collected server metrics with an agent?",
      "options": [
        "Debug Sampler",
        "PerfMon Server Agent",
        "Gaussian Timer",
        "Recorder"
      ],
      "correct": 1,
      "explanation": "PerfMon."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Monitoring tools",
      "question": "APM tools like Datadog or Dynatrace help how?",
      "options": ["They replace JMeter for load tests", "They show slow code, DB calls and traces", "They generate the load themselves", "They only alert on server downtime"],
      "correct": 1,
      "explanation": "Root cause."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Live results with InfluxDB and Grafana",
      "question": "Which JMeter element sends metrics to InfluxDB?",
      "options": ["Simple Data Writer (to a JTL)", "View Results Tree (save to file)", "Aggregate Report (write results)", "Backend Listener (InfluxDB)"],
      "correct": 3,
      "explanation": "Streaming."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Live results with InfluxDB and Grafana",
      "question": "What does Grafana do in this setup?",
      "options": ["Visualises live JMeter and server metrics", "Generates load from several machines", "Stores the JMX files under version control", "Runs the Java app under test"],
      "correct": 0,
      "explanation": "Dashboards."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Live results with InfluxDB and Grafana",
      "question": "Why watch results live instead of only at the end?",
      "options": ["There's no real benefit to it", "It's required by JMeter", "Stop bad runs early; see issues start", "The reports break otherwise"],
      "correct": 2,
      "explanation": "Live insight."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Live results with InfluxDB and Grafana",
      "question": "InfluxDB is what kind of database?",
      "options": [
        "Relational OLTP",
        "Graph",
        "Document only",
        "Time-series database"
      ],
      "correct": 3,
      "explanation": "Time series."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Reading the HTML report",
      "question": "Which graph shows how throughput changed during the test?",
      "options": ["APDEX table", "Request summary pie chart", "Transactions per second over time", "Errors list"],
      "correct": 2,
      "explanation": "Throughput graph."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Reading the HTML report",
      "question": "Which graph helps relate active users to response times?",
      "options": ["Response Time vs Threads (or Active Threads)", "Bytes Throughput Over Time only", "Latency vs Request for each sampler", "None — use the summary table"],
      "correct": 0,
      "explanation": "Concurrency."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Reading the HTML report",
      "question": "Top 5 errors by sampler shows what?",
      "options": ["Which requests failed most, and why", "The fastest samplers in the run", "Heap size over the run", "CPU use per sampler"],
      "correct": 0,
      "explanation": "Error triage."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Reading the HTML report",
      "question": "Response time percentiles over time show spikes every 10 minutes. Possible cause?",
      "options": ["The JMeter version being used", "Scheduled jobs or GC on the server", "The colour theme of the report", "Nothing — it's just random noise"],
      "correct": 1,
      "explanation": "Periodic spikes."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "The classic bottleneck pattern",
      "question": "Classic bottleneck pattern?",
      "options": ["Throughput keeps rising as users are added", "Throughput flattens as latency and errors rise", "Response time drops as load keeps growing", "Errors disappear once load gets high enough"],
      "correct": 1,
      "explanation": "Knee point."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "The classic bottleneck pattern",
      "question": "Where is the 'knee' in a load curve?",
      "options": ["Where response time starts climbing sharply", "The very start of the test, during ramp-up", "The end of the ramp-down period", "Nowhere — load curves are always linear"],
      "correct": 0,
      "explanation": "Saturation."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "The classic bottleneck pattern",
      "question": "Load doubles, throughput stays the same. Conclusion?",
      "options": [
        "Perfect scaling",
        "Client faster",
        "A resource is saturated",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Saturation."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Analysis method",
      "question": "First step when results look bad?",
      "options": ["Make sure the generator isn't the limit", "Blame the database straight away", "Rerun with even more users", "Delete the results and start over"],
      "correct": 0,
      "explanation": "Validate client."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Analysis method",
      "question": "How do you correlate client and server data?",
      "options": ["Ignore the servers; trust client numbers", "Look at a single number, like the average", "Guess the cause from past experience", "Line up timeline, metrics and traces"],
      "correct": 3,
      "explanation": "Correlation."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Analysis method",
      "question": "Change one thing between runs. Why?",
      "options": ["It makes the runs go faster", "JMeter requires it", "There's no real reason", "You know which change mattered"],
      "correct": 3,
      "explanation": "Scientific method."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Hands-on lab: full picture test",
      "question": "Lab output should include what?",
      "options": ["Only screenshots of the Grafana graphs", "JMeter results, server metrics, a conclusion", "Only the JMX plan and its CSV data", "Only the raw JTL with no written notes"],
      "correct": 1,
      "explanation": "Full picture."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Hands-on lab: full picture test",
      "question": "During the lab, CPU is low but response time is high. Where do you look next?",
      "options": ["CPU again, more closely", "The JMeter theme settings", "Nothing — it's fine", "DB, locks, pools, external calls"],
      "correct": 3,
      "explanation": "Waiting not working."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Interview questions",
      "question": "Interviewer: how do you identify a bottleneck?",
      "options": ["Guess from the code and the error logs", "Run a single test and read the summary", "Compare the averages across several runs", "Step load; match latency to metrics/traces"],
      "correct": 3,
      "explanation": "Method."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Interview questions",
      "question": "Interviewer: response time rises but CPU is 30%. What could it be?",
      "options": ["It's CPU-bound regardless of the 30%", "Nothing — 30% CPU means it's healthy", "Locks, slow queries or pool limits", "It's always the network in that case"],
      "correct": 2,
      "explanation": "Diagnosis."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Interview questions",
      "question": "Interviewer: how do you know JMeter itself isn't the bottleneck?",
      "options": ["Trust it — it's rarely the limit", "Run it in GUI mode to watch", "Add more listeners to measure", "Monitor its CPU, memory, network"],
      "correct": 3,
      "explanation": "Client check."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Interview questions",
      "question": "Interviewer: what's in a good performance test report?",
      "options": ["Only charts exported from the HTML dashboard", "Only a pass/fail line for each of the NFRs", "Goals, setup, NFR results, bottlenecks, evidence, advice", "The raw JTL file attached in full for reviewers"],
      "correct": 2,
      "explanation": "Report."
    },
    {
      "topic": "client-side-performance",
      "section": "Why should you know this?",
      "question": "Server API returns in 200 ms but the page takes 6 s. Where's the time?",
      "options": ["Client side: download, parse, render", "Server side only, after the API", "A JMeter measurement error", "An idle network link"],
      "correct": 0,
      "explanation": "Front-end time."
    },
    {
      "topic": "client-side-performance",
      "section": "Why should you know this?",
      "question": "Why can't JMeter measure page render time?",
      "options": ["It can, with enough tuning", "It needs more heap to do it", "Only when run in GUI mode", "It doesn't run JS or render"],
      "correct": 3,
      "explanation": "Protocol tool."
    },
    {
      "topic": "client-side-performance",
      "section": "Lighthouse and Core Web Vitals",
      "question": "Which metric measures when the main content becomes visible?",
      "options": ["Cumulative Layout Shift (CLS)", "Largest Contentful Paint (LCP)", "Interaction to Next Paint (INP)", "Time to First Byte (TTFB)"],
      "correct": 1,
      "explanation": "Loading."
    },
    {
      "topic": "client-side-performance",
      "section": "Lighthouse and Core Web Vitals",
      "question": "Good LCP target?",
      "options": [
        "10 s",
        "30 s",
        "2.5 s or less",
        "Under 0.01 s"
      ],
      "correct": 2,
      "explanation": "Threshold."
    },
    {
      "topic": "client-side-performance",
      "section": "Lighthouse and Core Web Vitals",
      "question": "Which metric measures layout jumping around?",
      "options": ["Cumulative Layout Shift (CLS)", "Largest Contentful Paint (LCP)", "Interaction to Next Paint (INP)", "First Contentful Paint (FCP)"],
      "correct": 0,
      "explanation": "Stability."
    },
    {
      "topic": "client-side-performance",
      "section": "Lighthouse and Core Web Vitals",
      "question": "Good CLS target?",
      "options": [
        "0.1 or less",
        "5",
        "1.0",
        "100"
      ],
      "correct": 0,
      "explanation": "Threshold."
    },
    {
      "topic": "client-side-performance",
      "section": "Lighthouse and Core Web Vitals",
      "question": "Which metric measures responsiveness to clicks and taps?",
      "options": ["Largest Contentful Paint (LCP)", "Interaction to Next Paint (INP)", "Cumulative Layout Shift (CLS)", "Time to First Byte (TTFB)"],
      "correct": 1,
      "explanation": "Responsiveness."
    },
    {
      "topic": "client-side-performance",
      "section": "Lighthouse and Core Web Vitals",
      "question": "Good INP target?",
      "options": ["500 ms or less", "200 ms or less", "2 s or less", "1 s or less"],
      "correct": 1,
      "explanation": "Threshold."
    },
    {
      "topic": "client-side-performance",
      "section": "Lighthouse and Core Web Vitals",
      "question": "Where can you run Lighthouse?",
      "options": ["Only inside JMeter as a sampler", "Only as an Excel add-in", "DevTools, CLI or PageSpeed Insights", "Only on the application server"],
      "correct": 2,
      "explanation": "Tooling."
    },
    {
      "topic": "client-side-performance",
      "section": "Lighthouse and Core Web Vitals",
      "question": "Lighthouse lab data vs field data?",
      "options": ["Lab is simulated; field is real users", "They're the same thing", "Field is simulated; lab is real users", "Both come from real users"],
      "correct": 0,
      "explanation": "Difference."
    },
    {
      "topic": "client-side-performance",
      "section": "Common fixes",
      "question": "Large hero image slows LCP. Fix?",
      "options": ["Add more images around it", "Compress, resize, use WebP/AVIF", "Increase the server heap", "Remove the page's CSS"],
      "correct": 1,
      "explanation": "Image optimisation."
    },
    {
      "topic": "client-side-performance",
      "section": "Common fixes",
      "question": "Ads load and push content down. Fix for CLS?",
      "options": ["Load ads later, with no space set", "Add animations as ads appear", "Nothing — CLS can't be fixed", "Reserve space (size or aspect-ratio)"],
      "correct": 3,
      "explanation": "Reserve space."
    },
    {
      "topic": "client-side-performance",
      "section": "Common fixes",
      "question": "Long JavaScript tasks block clicks. Fix for INP?",
      "options": ["Add more JavaScript to pre-load", "Use larger fonts for buttons", "Split long tasks; defer extra JS", "Nothing — INP can't be changed"],
      "correct": 2,
      "explanation": "Main thread."
    },
    {
      "topic": "client-side-performance",
      "section": "Common fixes",
      "question": "Render-blocking CSS and JS in head. Fix?",
      "options": ["Inline critical CSS; defer/async scripts", "Move even more files into the head", "Duplicate the files for redundancy", "Nothing — they have to block"],
      "correct": 0,
      "explanation": "Render path."
    },
    {
      "topic": "client-side-performance",
      "section": "Common fixes",
      "question": "Static assets re-downloaded on every visit. Fix?",
      "options": [
        "Disable caching",
        "Bigger images",
        "Cache headers and a CDN",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Caching."
    },
    {
      "topic": "client-side-performance",
      "section": "Common fixes",
      "question": "What does lazy-loading images do?",
      "options": ["Loads off-screen images when needed", "Loads every image at once", "Deletes images below the fold", "Blurs images until scrolled to"],
      "correct": 0,
      "explanation": "Deferred loading."
    },
    {
      "topic": "client-side-performance",
      "section": "WebDriver Sampler",
      "question": "Which JMeter plugin drives a real browser?",
      "options": ["JDBC Request", "WebDriver Sampler (Selenium)", "HTTP(S) Test Script Recorder", "TCP Sampler"],
      "correct": 1,
      "explanation": "Browser."
    },
    {
      "topic": "client-side-performance",
      "section": "WebDriver Sampler",
      "question": "Why run only a few WebDriver users?",
      "options": ["Real browsers use lots of CPU and RAM", "Licences limit browser threads", "Browser threads run faster", "There's no real reason"],
      "correct": 0,
      "explanation": "Resource heavy."
    },
    {
      "topic": "client-side-performance",
      "section": "WebDriver Sampler",
      "question": "Typical hybrid test design?",
      "options": ["Only WebDriver users, no protocol load", "Only HTTP threads, no browser at all", "Many HTTP threads plus a few browsers", "No load — just a browser check"],
      "correct": 2,
      "explanation": "Hybrid."
    },
    {
      "topic": "client-side-performance",
      "section": "WebDriver Sampler",
      "question": "Which config element sets up the browser for WebDriver Sampler?",
      "options": ["CSV Data Set Config for the driver", "HTTP Cookie Manager for the session", "Chrome (or Firefox) Driver Config", "HTTP Request Defaults for the browser"],
      "correct": 2,
      "explanation": "Driver config."
    },
    {
      "topic": "client-side-performance",
      "section": "Groovy: record server timing as a metric",
      "question": "Server-Timing header lists db;dur=120. How can Groovy use it?",
      "options": ["Ignore it — it's for browsers only", "Parse it into a custom metric or sub-result", "It's invalid, so strip it", "Only browsers can read it"],
      "correct": 1,
      "explanation": "Server timing."
    },
    {
      "topic": "client-side-performance",
      "section": "Groovy: record server timing as a metric",
      "question": "Groovy: read a response header?",
      "options": ["vars.getHeaders()", "log.headers()", "prev.getResponseHeaders()", "ctx.getHeader()"],
      "correct": 2,
      "explanation": "Headers."
    },
    {
      "topic": "client-side-performance",
      "section": "Hands-on lab: client side under load",
      "question": "Lab: what do you measure while JMeter applies load?",
      "options": ["Lighthouse or WebDriver timings on the same pages", "Nothing extra beyond the JMeter results", "Only CPU use on the load generator", "Only the server's application logs"],
      "correct": 0,
      "explanation": "Front end under load."
    },
    {
      "topic": "client-side-performance",
      "section": "Hands-on lab: client side under load",
      "question": "Lab result: LCP grows from 2 s to 5 s under load. What does it show?",
      "options": ["No relation between them", "The front end got faster", "Server slowness hurts user experience", "Lighthouse is broken under load"],
      "correct": 2,
      "explanation": "Combined view."
    },
    {
      "topic": "client-side-performance",
      "section": "Interview questions",
      "question": "Interviewer: how do you test client-side performance?",
      "options": ["Only JMeter HTTP samplers at load", "Only server CPU and memory graphs", "It isn't possible to test client-side", "Lighthouse, Web Vitals, WebDriver, RUM"],
      "correct": 3,
      "explanation": "Approach."
    },
    {
      "topic": "client-side-performance",
      "section": "Interview questions",
      "question": "Interviewer: name the three Core Web Vitals.",
      "options": [
        "CPU, RAM, disk",
        "TTFB, DNS, TLS",
        "LCP, CLS and INP",
        "FCP, FID, DOM"
      ],
      "correct": 2,
      "explanation": "Current vitals."
    },
    {
      "topic": "client-side-performance",
      "section": "Interview questions",
      "question": "Interviewer: what replaced FID as a Core Web Vital?",
      "options": [
        "CLS",
        "INP",
        "LCP",
        "TTFB"
      ],
      "correct": 1,
      "explanation": "2024 change."
    },
    {
      "topic": "client-side-performance",
      "section": "Interview questions",
      "question": "Interviewer: why combine JMeter with a browser-based check?",
      "options": ["JMeter renders the pages itself", "There's no real reason to", "JMeter loads; the browser shows real UX", "The browser creates the load"],
      "correct": 2,
      "explanation": "Complementary."
    },
    {
      "topic": "client-side-performance",
      "section": "Lighthouse and Core Web Vitals",
      "question": "Time to First Byte (TTFB) mostly reflects what?",
      "options": ["Image decoding time in the browser", "Server and network time before content", "Layout shift as content loads", "Font rendering in the browser"],
      "correct": 1,
      "explanation": "Server side."
    },
    {
      "topic": "client-side-performance",
      "section": "Common fixes",
      "question": "Fonts cause invisible text while loading. Fix?",
      "options": ["Use bigger font sizes", "Add more web fonts", "Nothing — it's unavoidable", "font-display: swap + preload"],
      "correct": 3,
      "explanation": "Font loading."
    },

    // 2026-12-12: replacement set.
    {"topic":"api-performance-testing","section":"Authentication patterns","question":"The login in the setUp group succeeds, yet every request in the main Thread Group gets 401. What is the cause?","options":["The JSON Extractor must be a PreProcessor of the login call","Variables don't cross thread groups; share the token as a property","The Header Manager must sit under each sampler, not the group","Bearer tokens only work through the HTTP Authorization Manager"],"correct":1,"explanation":"Variables belong to one thread, so ${token} is empty in the main group. The lesson's shared-token pattern stores the token in a property in the setUp group (read it with ${__P(token)}).","code":"Test Plan: orders-api\n  setUp Thread Group (1 thread, 1 loop)\n    POST /auth/login\n      JSON Extractor -> variable token, path $.access_token\n  Thread Group (50 threads, loop forever)\n    HTTP Header Manager\n      Content-Type = application/json\n      Authorization = Bearer ${token}\n    GET  /orders\n    POST /orders  (Body Data {\"sku\":\"A1\",\"qty\":2})"},
    {"topic":"api-performance-testing","section":"Authentication patterns","question":"The token lives 60 minutes. With this plan, how often does each user actually call the login request?","options":["Once, on the first iteration, then never again for that user","Every iteration, since needLogin is never reset to false","Only after a request comes back with a 401 response code","Once every 60 minutes, when the shared token expires"],"correct":1,"explanation":"needLogin starts as true and nothing ever sets it to false after a successful login, so the If Controller runs the login on every loop. The login step should reset the flag.","code":"// User Defined Variables: needLogin = true\n// JSR223 PostProcessor on every API call\nif (prev.getResponseCode() == \"401\") {\n    vars.put(\"needLogin\", \"true\")\n}\n\n// Thread Group (loop forever)\n//   If Controller ${needLogin}\n//     POST /auth/login   (JSON Extractor sets token)\n//   GET  /orders          Authorization: Bearer ${token}\n//   POST /orders          Authorization: Bearer ${token}"},
    {"topic":"api-performance-testing","section":"Authentication patterns","question":"Ignoring failures, how many token requests (POST /auth/login plus POST /oauth/token) does this whole run send?","options":["26","1,001","40","41"],"correct":3,"explanation":"The setUp group sends one client-credentials call; the Once Only Controller runs the login once per user, so 40 more. 41 in total, not 40 × 25.","code":"setUp Thread Group: 1 thread, 1 loop\n  POST /oauth/token     (client credentials, saved to property apiToken)\nThread Group: 40 threads, loop count 25\n  Once Only Controller\n    POST /auth/login    (JSON Extractor -> token)\n  GET  /catalog\n  POST /cart            (Authorization: Bearer ${token})\n  GET  /cart"},
    {"topic":"api-performance-testing","section":"Authentication patterns","question":"What change makes the second hour of this run valid?","options":["Fetch the token once per user with a Once Only Controller","Raise the Duration Assertion so slow 401s still pass","Refresh the token on a 401 response or on a timer before expiry","Move the token request into a tearDown Thread Group"],"correct":2,"explanation":"The shared token expired after 3600 s and nobody refreshed it (the lesson's use case 3). A per-user token fetched once would expire just the same.","code":"09:00:00  setUp  POST /oauth/token  200  (expires_in 3600)\n09:00:01  main group starts: 200 users, duration 7200 s\n09:30:00  GET /orders  200  p95 410 ms\n09:59:58  GET /orders  200  p95 420 ms\n10:00:02  GET /orders  401  error rate 100%\n10:30:00  GET /orders  401  error rate 100%\n10:59:59  GET /orders  401  error rate 100%\n11:00:01  test ends"},
    {"topic":"api-performance-testing","section":"Building an API request in JMeter","question":"The API answers 400 \"request body is not valid JSON\" for every create. Which change fixes the request?","options":["Change the method to PUT so the body is sent as raw JSON","Send Content-Type twice so the server reads the body as JSON","Remove the Accept header so the server skips validation","Put the raw JSON in the Body Data tab instead of a parameter"],"correct":3,"explanation":"Parameters are sent as form fields (payload=...), not as a raw body. The lesson puts raw JSON in the Body Data tab, with Content-Type: application/json in the Header Manager.","code":"HTTP Request \"Create order\"\n  Method ............ POST\n  Path .............. /api/orders\n  Parameters tab .... name payload, value {\"sku\":\"A1\",\"qty\":2}\n  Body Data tab ..... (empty)\nHTTP Header Manager\n  Content-Type ...... application/json\n  Accept ............ application/json\n  Authorization ..... Bearer ${token}"},
    {"topic":"api-performance-testing","section":"Building an API request in JMeter","question":"This request was brought in with Tools > Import from cURL. It works for one user but fails for most users later in the run. Which two values must the clean-up replace?","options":["The item id 7731 and the hard-coded Bearer token","The PUT method and the host name in the URL","The qty and note fields inside the JSON body","The Content-Type and Accept header values"],"correct":0,"explanation":"An import copies one captured call. The hard-coded token expires and every user would update the same item 7731, so both become variables (${token}, ${id}) during the clean-up the lesson asks for.","code":"curl -X PUT 'https://api.shop.test/items/7731' \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.dGVzdA.x1' \\\n  --data-raw '{\"qty\": 3, \"note\": \"gift\"}'\n\n# Planned run: 100 users for 90 minutes.\n# Each user first creates its own item with a POST."},
    {"topic":"api-performance-testing","section":"Assertions and chaining","question":"The team changes the Response Code assertion to the code a successful create returns. How many of these five samples still fail?","options":["0","1","4","5"],"correct":1,"explanation":"A create answers 201, so the assertion should expect 201. Then only #4 fails: it is a 500 and has no id.","code":"Sampler: POST /api/orders\n  Response Assertion: Response Code equals 200\n  JSON Assertion: $.id exists\n\nResults (first five samples)\n  #1  201 Created  {\"id\":901,\"status\":\"NEW\"}   FAIL\n  #2  201 Created  {\"id\":902,\"status\":\"NEW\"}   FAIL\n  #3  201 Created  {\"id\":903,\"status\":\"NEW\"}   FAIL\n  #4  500 Error    {\"error\":\"db timeout\"}      FAIL\n  #5  201 Created  {\"id\":905,\"status\":\"NEW\"}   FAIL"},
    {"topic":"api-performance-testing","section":"Assertions and chaining","question":"The payment team says about 30% of payments failed during this test. Why does the report show 0% errors?","options":["JMeter can't read JSON bodies, so a JDBC Request must count them","The Duration Assertion hides errors, so it should be removed","Only code and time are asserted; a JSON Assertion on status is missing","A 200 code proves the payment worked, so the payment team is wrong"],"correct":2,"explanation":"The API reports the failure inside a 200 response. Only a body check such as a JSON Assertion (status equals \"APPROVED\") marks these samples as errors.","code":"POST /api/payments  ->  200 OK\n{\n  \"status\": \"DECLINED\",\n  \"reason\": \"gateway timeout\",\n  \"paymentId\": null\n}\n\nAssertions on the sampler: Response Code = 200, Duration < 800 ms\nReport: 12,400 samples, error rate 0.00%, p95 310 ms"},
    {"topic":"api-performance-testing","section":"Assertions and chaining","question":"Steps 4 and 5 fail in every iteration. Which change fixes them and still leaves no test data behind?","options":["Remove step 3 and leave the tearDown group empty","Replace the PUT with a POST so step 4 recreates the item","Move the DELETE to the end, after the update and the read","Add a second JSON Extractor before step 4 to get a fresh id"],"correct":2,"explanation":"The chain must be create, read, update, then delete. Deleting at step 3 leaves nothing to update or read; moving it last fixes the chain and still cleans up.","code":"Thread Group: 20 threads, loop 10\n  1  POST   /items           JSON Extractor id = $.id\n  2  GET    /items/${id}     Response Code 200\n  3  DELETE /items/${id}     Response Code 204\n  4  PUT    /items/${id}     body {\"qty\":5}, Response Code 200\n  5  GET    /items/${id}     JSON Assertion $.qty equals 5\ntearDown Thread Group\n  (empty)"},
    {"topic":"api-performance-testing","section":"Assertions and chaining","question":"Before the run the items table holds 500 rows and nothing else writes to it. How many rows does it hold after the run?","options":["500","1,499","1,500","1,000"],"correct":2,"explanation":"25 × 40 = 1,000 items are created. The tearDown thread has its own variables, so ${id} is not set there and its DELETE removes nothing: 500 + 1,000 = 1,500.","code":"Thread Group: 25 threads, 40 loops\n  POST /items          creates one item, id saved in variable ${id}\n  GET  /items/${id}\n  PUT  /items/${id}\ntearDown Thread Group: 1 thread, 1 loop\n  DELETE /items/${id}\nNo other element in the plan reads or writes ${id}\nAll requests in the main group pass their assertions"},
    {"topic":"api-performance-testing","section":"Other protocols to know","question":"A SOAP call returns this response and the next request needs the balance. Which JMeter set-up matches the lesson?","options":["A JMS sampler, then a JSON Extractor on the balance","A JDBC Request, then a JSON Extractor on the result","An HTTP Request with an XML body, then an XPath2 Extractor","A WebSocket plugin sampler, then an XPath2 Extractor"],"correct":2,"explanation":"SOAP is plain HTTP with an XML body, so the lesson uses an HTTP Request and pulls values out with an XPath2 Extractor.","code":"<soapenv:Envelope xmlns:soapenv=\"http://schemas.xmlsoap.org/soap/envelope/\"\n                  xmlns:acc=\"http://bank.test/accounts\">\n  <soapenv:Body>\n    <acc:GetBalanceResponse>\n      <acc:accountId>ACC-1001</acc:accountId>\n      <acc:balance currency=\"EUR\">2500.00</acc:balance>\n    </acc:GetBalanceResponse>\n  </soapenv:Body>\n</soapenv:Envelope>"},
    {"topic":"api-performance-testing","section":"Other protocols to know","question":"According to the lesson, which items in this scope need a plugin rather than a built-in JMeter sampler?","options":["B and D","A and F","C and E","D and E"],"correct":3,"explanation":"gRPC and WebSocket are tested through plugins. REST and SOAP use the HTTP Request, direct database load uses the JDBC Request, and an API key is just a header.","code":"Load test scope: payments platform\n  A  REST checkout API (JSON over HTTPS)\n  B  Legacy SOAP account service\n  C  Postgres reporting queries run directly\n  D  Fraud scoring service over gRPC\n  E  Live price feed over WebSocket\n  F  Partner API secured with an API key\nBudget: one JMeter plan, plugins allowed"},
    {"topic":"api-performance-testing","section":"Authentication patterns","question":"Which planned set-up does NOT follow the lesson for its API?","options":["pricing: a Bearer token from a login call made by every user","orders: login in a Once Only Controller, refreshed on a 401","inventory: HTTP Authorization Manager with the user and password","reports: one token from a setUp group in a property, refreshed"],"correct":0,"explanation":"An API key simply goes in a header (a Header Manager with x-api-key); there is nothing to log in for. The other three match the lesson's patterns.","code":"API         Auth scheme                            Token life\ninventory   Basic (user + password)                n/a\norders      Bearer, per user from POST /login      15 min\nreports     OAuth2 client credentials, shared      60 min\npricing     API key in header x-api-key            never expires\n\nRun: 300 users for 2 hours\nEach user has its own login in users.csv"},
    {"topic":"api-performance-testing","section":"Assertions and chaining","question":"This JSR223 Assertion checks the response shown in the first comment. What is the result?","options":["Fails with \"bad status PAID; no items\"","Fails with \"id is not a number\" only","Passes, because \"77\" can be read as a number","Fails with \"id is not a number; no items\""],"correct":3,"explanation":"\"77\" is a String, not an Integer, and the items list is empty; PAID is an allowed status. Both problems are joined into one failure message.","code":"// response: {\"id\":\"77\",\"status\":\"PAID\",\"items\":[]}\nimport groovy.json.JsonSlurper\n\ndef body = new JsonSlurper().parseText(prev.getResponseDataAsString())\ndef problems = []\nif (!(body.id instanceof Integer)) problems << \"id is not a number\"\nif (!(body.status in [\"NEW\", \"PAID\"])) problems << \"bad status ${body.status}\"\nif (body.items.size() < 1) problems << \"no items\"\nif (problems) {\n    AssertionResult.setFailure(true)\n    AssertionResult.setFailureMessage(problems.join(\"; \"))\n}"},
    {"topic":"api-performance-testing","section":"Assertions and chaining","question":"How many of these six samples are marked as failed?","options":["4","3","2","5"],"correct":0,"explanation":"Samples 2, 5 and 6 run longer than 800 ms, and sample 3 has the wrong code even though it was fast. Sample 4 at 799 ms passes.","code":"GET /api/search?q=shoes\n  Duration Assertion: 800 ms\n  Response Assertion: Response Code equals 200\n\nSample  Code  Time (ms)\n  1     200      640\n  2     200      910\n  3     503      120\n  4     200      799\n  5     200     1430\n  6     200      805"},
    {"topic":"api-performance-testing","section":"Building an API request in JMeter","question":"Every POST from this plan is rejected with \"415 Unsupported Media Type\"; GET calls work. Which fix matches the lesson?","options":["Set Content-Type to application/json for the JSON body","Change Accept to application/x-www-form-urlencoded as well","Move the Authorization header into the Body Data tab","Switch the method to GET so no body has to be sent"],"correct":0,"explanation":"Content-Type tells the server what the body is. The body is JSON but the header claims a form, so the server refuses it; the lesson's API header set is Content-Type: application/json.","code":"HTTP Header Manager (Thread Group level, copied from a recorded web script)\n  Content-Type ...... application/x-www-form-urlencoded\n  Accept ............ application/json\n  Authorization ..... Bearer ${token}\nHTTP Request \"Create cart\"\n  Method ............ POST\n  Path .............. /api/carts\n  Body Data ......... {\"userId\":\"${userId}\",\"items\":[]}"},
    {"topic":"api-performance-testing","section":"Authentication patterns","question":"Each user has its own account in users.csv. The real system sees one login per session, but here logins are a third of all traffic. What does the lesson suggest?","options":["Wrap the login in a Once Only Controller so each user logs in once","Put the login in a tearDown group so it isn't measured","Move the login to a setUp group and share one token for all","Add a second Constant Timer so logins happen less often"],"correct":0,"explanation":"A per-user token is fetched once per user with a Once Only Controller. Sharing one token would break per-user data, and a timer only slows everything down.","code":"Thread Group: 100 threads, duration 1800 s\n  CSV Data Set Config: users.csv (username, password)\n  POST /auth/login     body {\"user\":\"${username}\",\"pass\":\"${password}\"}\n    JSON Extractor: token = $.token\n  GET  /account        Authorization: Bearer ${token}\n  GET  /account/orders Authorization: Bearer ${token}\n  Constant Timer: 2000 ms\n\nSummary: POST /auth/login  48,200 samples (33% of traffic)"},
    {"topic":"api-performance-testing","section":"Authentication patterns","question":"A user's token was fetched 14 minutes 30 seconds ago. What happens before the next call?","options":["It keeps the token, which is still valid for 30 more seconds","It keeps the token until the server answers with a 401","It logs in again, because 870 s is past the 900 s token life","It logs in again, because 870 s is past the 840 s refresh point"],"correct":3,"explanation":"14 min 30 s is 870 s, which is over 840, so needLogin becomes true. The 840 s limit refreshes the token a minute before its 900 s expiry, the lesson's \"refresh on a timer\".","code":"// JSR223 PreProcessor before every API call; the token lives 900 s\nlong now = System.currentTimeMillis()\nlong fetchedAt = (vars.get(\"tokenAt\") ?: \"0\") as long\nlong ageSec = (now - fetchedAt) / 1000\nif (ageSec > 840) {\n    vars.put(\"needLogin\", \"true\")\n} else {\n    vars.put(\"needLogin\", \"false\")\n}\n// If Controller ${needLogin}: POST /auth/login, then a PostProcessor\n// stores vars.put(\"tokenAt\", String.valueOf(System.currentTimeMillis()))"},
    {"topic":"api-performance-testing","section":"Assertions and chaining","question":"What broke this create-read-update-delete chain?","options":["The path misses the nesting; it should be $.item.id","The POST returned 201, so the chain needs a 200 first","The id must be read from a header, not the body","GET, PUT and DELETE need their own JSON Extractors"],"correct":0,"explanation":"The id sits inside \"item\", so $.id finds nothing and the default NOT_FOUND is used in every later URL. Extracting $.item.id fixes the whole chain.","code":"POST /items  -> 201  {\"item\":{\"id\":5521,\"name\":\"mug\"}}\n  JSON Extractor: variable id, path $.id, default NOT_FOUND\nGET    /items/${id}  -> 404\nPUT    /items/${id}  -> 404\nDELETE /items/${id}  -> 404\n\nResults Tree listener, request line of the GET:\n  GET https://api.shop.test/items/NOT_FOUND"},
    {"topic":"api-performance-testing","section":"Assertions and chaining","question":"Under load the product API sometimes answers 200 with a 2 KB error page instead of the usual 40 KB product list. Which assertion from the lesson catches that cheaply?","options":["A second Response Code assertion for 503","A shorter Duration Assertion of 500 ms","A Response Code assertion for 201","A Size Assertion on the response size"],"correct":3,"explanation":"Code and time look fine for the faulty page; only its size gives it away. The lesson lists the Size Assertion for exactly this kind of check (a JSON Assertion would also work).","code":"GET /api/products?page=1\n  normal:  200 OK, 40,960 bytes, JSON list of 50 products\n  faulty:  200 OK,  2,048 bytes, HTML \"Service temporarily degraded\"\nAssertions today\n  Response Code equals 200\n  Duration Assertion 1000 ms\nReport today\n  error rate 0.0%, p95 380 ms"},
    {"topic":"api-performance-testing","section":"Interview questions","question":"Which statement about testing at API level is FALSE?","options":["An API test shows the full page time users see in the browser","Loading the API directly isolates the backend from the browser","API scripts survive UI changes that break recorded scripts","API tests can run earlier, before the UI is finished"],"correct":0,"explanation":"An API test measures the backend only; JMeter does not render pages or run JavaScript. The other three are the lesson's reasons for testing at API level."},
    {"topic":"api-performance-testing","section":"Authentication patterns","question":"All virtual users call a reporting API with the same OAuth2 client-credentials token. Where should the token come from?","options":["A login call in every iteration of the main Thread Group","A setUp group that fetches it once and stores it in a property","A Once Only Controller in each user, saved in a variable","A tearDown group that fetches it after the run ends"],"correct":1,"explanation":"A token all users share is fetched once in a setUp group and kept in a property, which every thread can read. Fetching it per user or per loop only adds fake login load."},
    {"topic":"api-performance-testing","section":"Authentication patterns","question":"Each virtual user must see only its own cart and orders. Which token approach fits?","options":["One shared token from a setUp group, kept in a property","An API key in a Header Manager at Test Plan level","A login per user in a Once Only Controller, token in a variable","Basic auth through the Authorization Manager with one account"],"correct":2,"explanation":"A per-user token is fetched once per user with a Once Only Controller and kept in that user's variable. A shared token or one account would make every user the same customer."},
    {"topic":"api-performance-testing","section":"Assertions and chaining","question":"Your API test creates orders. After a week of nightly runs the test database is full of fake orders. What does the lesson recommend?","options":["Assert on 201 so that failed creates are not counted","Chain create, read, update and delete, or clean up in a tearDown group","Run the creates in a setUp group so they happen only once","Lower the number of users so that fewer orders are created"],"correct":1,"explanation":"The lesson keeps data clean by chaining CRUD in the same flow or cleaning up in a tearDown Thread Group. The other options change the test, not the leftover data."},
    {"topic":"api-performance-testing","section":"Other protocols to know","question":"A team must load an ActiveMQ order queue and a legacy SOAP service in the same plan. Which pairing matches the lesson?","options":["A WebSocket plugin for the queue, a JDBC Request for SOAP","A gRPC plugin for the queue, a JSON Extractor for SOAP","A JMS sampler for the queue, an HTTP Request with XML for SOAP","An HTTP Request for the queue, a JMS sampler for SOAP"],"correct":2,"explanation":"The lesson names JMS for message queues and an HTTP Request with an XML body (plus an XPath2 Extractor) for SOAP."},
    {"topic":"api-performance-testing","section":"Building an API request in JMeter","question":"You were given a Postman collection with 40 API calls for the test. What is the lesson's route into JMeter?","options":["Re-record every call through the browser with the recorder","Load the collection file directly as a CSV Data Set Config","Copy each call into a JSR223 Sampler as Groovy code","Convert it with a converter tool, then clean up the requests"],"correct":3,"explanation":"Requests can come from cURL (Tools > Import from cURL) or from Postman and Swagger via converters, and are then cleaned up (variables, tokens, ids, assertions)."},
    {"topic":"api-performance-testing","section":"Building an API request in JMeter","question":"Which statement about the three headers the lesson adds to API calls is correct?","options":["Accept tells the server what format the request body is in","Content-Type describes the body sent; Accept asks for JSON back","Authorization: Bearer ${token} only works for GET requests","Content-Type is needed on GET calls but not on POST calls"],"correct":1,"explanation":"Content-Type: application/json describes the body you send, Accept: application/json asks for JSON in the response, and Authorization carries the token on every call."},
    {"topic":"api-performance-testing","section":"Authentication patterns","question":"Which statement about token handling is FALSE?","options":["Basic auth can be handled by the HTTP Authorization Manager","A Once Only Controller token stays valid for the whole test","Tokens expire, so a long test needs a refresh on 401 or a timer","An API key is sent in a header and needs no login call"],"correct":1,"explanation":"A Once Only Controller fetches a token once per user, but that token still expires; a long run must refresh it, which is the lesson's use case 3."},
    {"topic":"api-performance-testing","section":"Assertions and chaining","question":"A contract change sometimes returns price as a string instead of a number. Which check from the lesson catches it?","options":["A Duration Assertion on the product request","A JSON Schema check written in Groovy","A Response Code assertion expecting 200","A Size Assertion on the response body"],"correct":1,"explanation":"Code, time and size don't change when a field's type changes. The lesson lists JSON Schema checks in Groovy for validating the shape and types of a response."},
    {"topic":"api-performance-testing","section":"Interview questions","question":"A 3-hour API test needs a token per user that expires every 20 minutes. Which flow matches the lesson's interview answer?","options":["Log in once per user, extract the token, send it as Bearer, refresh on 401 or expiry","Log in on every request so that no token can ever expire during the run","Hard-code one token from Postman in the Header Manager and rerun every 20 minutes","Fetch one token in a tearDown group and copy it to every user as a variable"],"correct":0,"explanation":"Get the token once per user (or in setUp when shared), extract it with a JSON Extractor, send it in the Authorization header and refresh it on 401 or before expiry."},
    {"topic":"performance-testing-in-ci-cd","section":"The NFR gate script","question":"The lesson's gate.groovy reads this statistics.json. What does the gate step print?","options":["FAIL: POST /pay error rate 4.0% > 1%","All NFRs passed","FAIL: Error rate 0.89% > 1%","FAIL: POST /pay p95 1480 ms > 1500 ms"],"correct":1,"explanation":"The gate checks the error rate only on the Total row (0.89 is not over 1.0) and only p95 on the other rows; POST /pay's 4% errors are never compared. Every p95 is at or under 1500, so it prints \"All NFRs passed\".","code":"{\n  \"Total\":       { \"sampleCount\": 11000, \"errorPct\": 0.89,\n                   \"pct2ResTime\": 1180 },\n  \"GET /orders\": { \"sampleCount\": 9000,  \"errorPct\": 0.2,\n                   \"pct2ResTime\": 640 },\n  \"POST /pay\":   { \"sampleCount\": 2000,  \"errorPct\": 4.0,\n                   \"pct2ResTime\": 1480 }\n}"},
    {"topic":"performance-testing-in-ci-cd","section":"The NFR gate script","question":"What does gate.groovy print for this statistics.json, and how does the step end?","options":["One line, \"FAIL: Error rate 1.2% > 1%\", then exit code 1","Two FAIL lines, error rate and GET /search p95, then exit code 1","\"FAIL: GET /search p95 1500.0 ms > 1500 ms\", then exit code 1","\"All NFRs passed\", because 1.2% rounds down to 1%"],"correct":0,"explanation":"1.2 > 1.0 fails the Total check, but 1500.0 > 1500 is false, so the search transaction passes. With one failure the script prints it and calls System.exit(1).","code":"{\n  \"Total\": {\n    \"errorPct\": 1.2,\n    \"pct2ResTime\": 1500.0\n  },\n  \"GET /search\": {\n    \"errorPct\": 0.4,\n    \"pct2ResTime\": 1500.0\n  }\n}"},
    {"topic":"performance-testing-in-ci-cd","section":"GitHub Actions example","question":"Build #48 fails at the gate. The team opens the run to read the HTML report and finds no artifact. Why?","options":["The upload step has no if: always(), so it is skipped after a failure","upload-artifact can only upload single files, not folders","The report folder is deleted when a step exits with code 1","The gate must run after the upload for the report to exist"],"correct":0,"explanation":"Steps after a failed step are skipped unless they say if: always(). The lesson adds it to the upload exactly so the report is saved when the gate fails, which is when you need it.","code":"    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-java@v4\n        with: { distribution: temurin, java-version: '17' }\n      - name: Run test\n        run: apache-jmeter-5.6.3/bin/jmeter -n -t api.jmx -l out.jtl -e -o report\n      - name: Gate on NFRs\n        run: java -cp \"apache-jmeter-5.6.3/lib/*\" groovy.ui.GroovyMain gate.groovy report/statistics.json\n      - uses: actions/upload-artifact@v4\n        with: { name: jmeter-report, path: report }"},
    {"topic":"performance-testing-in-ci-cd","section":"GitHub Actions example","question":"The gate step crashes with \"FileNotFoundException: report/statistics.json\". What is wrong in this job?","options":["The Groovy jars are not in JMeter's lib folder","The run has no -e -o report, so no HTML report is generated","statistics.json is only written by Taurus, not JMeter","The -Jusers and -Jduration values must come first"],"correct":1,"explanation":"statistics.json is part of the HTML report, which JMeter writes only with -e -o <folder>. Without it the gate and the upload have nothing to read.","code":"      - name: Install JMeter\n        run: |\n          wget -q https://archive.apache.org/dist/jmeter/binaries/apache-jmeter-5.6.3.tgz\n          tar xzf apache-jmeter-5.6.3.tgz\n      - name: Run test\n        run: apache-jmeter-5.6.3/bin/jmeter -n -t api.jmx -Jusers=10 -Jduration=120 -l out.jtl\n      - name: Gate on NFRs\n        run: java -cp \"apache-jmeter-5.6.3/lib/*\" groovy.ui.GroovyMain gate.groovy report/statistics.json\n      - uses: actions/upload-artifact@v4\n        if: always()\n        with: { name: jmeter-report, path: report }"},
    {"topic":"performance-testing-in-ci-cd","section":"How performance fits in a pipeline","question":"Developers complain that this workflow makes every push take over an hour. What does the lesson recommend?","options":["Drop the gate so the job ends as soon as the test is done","Run a short smoke test per push; run the full test nightly","Cut the users to 50 but keep the 1-hour run on every push","Move the full test to a tearDown Thread Group in the .jmx"],"correct":1,"explanation":"CI needs fast, cheap feedback, so every push gets a short smoke test (the lesson's 2 minutes, 10 users) and the full load test runs nightly or before release in a production-like environment.","code":"name: perf\non: [push]\njobs:\n  jmeter:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - name: Full load test\n        run: jmeter -n -t shop.jmx -Jusers=500 -Jduration=3600 -l out.jtl -e -o report\n      - name: Gate on NFRs\n        run: java -cp \"$JMETER_HOME/lib/*\" groovy.ui.GroovyMain gate.groovy report/statistics.json"},
    {"topic":"performance-testing-in-ci-cd","section":"The NFR gate script","question":"In build #31 the log shows two FAIL lines, yet the job is green. Which edit to the lesson's gate caused this?","options":["The each loop skips the Total row, so errors are lost","println writes to stderr, which the runner ignores","The thresholds are compared as text, so 1500 always passes","The System.exit(1) call was removed, so the step exits with 0"],"correct":3,"explanation":"A pipeline step fails only on a non-zero exit code. Printing FAIL lines is not enough; the lesson's script ends with System.exit(1) when failures is not empty.","code":"import groovy.json.JsonSlurper\n\ndef stats = new JsonSlurper().parse(new File(args[0]))\ndef failures = []\nstats.each { name, s ->\n    if (name == \"Total\") {\n        if (s.errorPct > 1.0) failures << \"Error rate ${s.errorPct}% > 1%\"\n    } else if (s.pct2ResTime > 1500) {\n        failures << \"${name} p95 ${s.pct2ResTime} ms > 1500 ms\"\n    }\n}\nfailures.each { println \"FAIL: $it\" }\nif (!failures) println \"All NFRs passed\""},
    {"topic":"performance-testing-in-ci-cd","section":"Hands-on lab: API load test plus a pipeline gate","question":"For lab step 8 the 1500 in both places of the gate is lowered to 300 to prove the build can fail. With this statistics.json, how many FAIL lines are printed?","options":["2","4","3","1"],"correct":0,"explanation":"Only 03_create (410) and 05_update (360) are over 300; 02_list at exactly 300 is not \"> 300\". The Total row is checked only for errors (0.3%), and 06_delete's 1.4% errors are never compared.","code":"{\n  \"Total\":         { \"errorPct\": 0.3, \"pct2ResTime\": 410 },\n  \"01_login\":      { \"errorPct\": 0.0, \"pct2ResTime\": 290 },\n  \"02_list\":       { \"errorPct\": 0.1, \"pct2ResTime\": 300 },\n  \"03_create\":     { \"errorPct\": 0.9, \"pct2ResTime\": 410 },\n  \"04_get_by_id\":  { \"errorPct\": 0.0, \"pct2ResTime\": 120 },\n  \"05_update\":     { \"errorPct\": 0.0, \"pct2ResTime\": 360 },\n  \"06_delete\":     { \"errorPct\": 1.4, \"pct2ResTime\": 95 }\n}"},
    {"topic":"performance-testing-in-ci-cd","section":"How performance fits in a pipeline","question":"The NFR gate passed on every one of these builds. What does the table show, and what does the lesson add for it?","options":["A slow regression the gate misses; trend results over builds","Higher error rates, so the gate should check errors first","Normal noise, so no action is needed until the gate fails","A broken gate, because p95 should never change between builds"],"correct":0,"explanation":"Each build is under 1500 ms, but p95 has grown by over a third in ten builds (the lesson's use case 2). Trending results over builds, for example with Jenkins' Performance Plugin, makes the drift visible.","code":"Build   p95 checkout (ms)   Error %   Gate\n  41          620             0.1      pass\n  42          640             0.1      pass\n  43          655             0.2      pass\n  44          690             0.1      pass\n  45          700             0.2      pass\n  46          735             0.1      pass\n  47          760             0.2      pass\n  48          790             0.1      pass\n  49          820             0.2      pass\n  50          845             0.1      pass"},
    {"topic":"performance-testing-in-ci-cd","section":"The NFR gate script","question":"Which lines does the lesson's gate print for this statistics.json, in which order? (pct1, pct2 and pct3 are the 90th, 95th and 99th percentiles.)","options":["POST /order error rate 9%, then POST /order p95","Error rate 2.5%, then GET /search and POST /order","Error rate 2.5%, then POST /order p95 1600 ms","GET /search p99 2900 ms, then POST /order p95 1600 ms"],"correct":2,"explanation":"Total fails on errors (2.5 > 1). Of the transactions, only POST /order has pct2ResTime over 1500; GET /search's 2900 is its p99 (pct3), which the gate doesn't read.","code":"{\n  \"Total\":       { \"errorPct\": 2.5, \"pct1ResTime\": 900,\n                   \"pct2ResTime\": 1300, \"pct3ResTime\": 2900 },\n  \"GET /search\": { \"errorPct\": 0.0, \"pct1ResTime\": 1200,\n                   \"pct2ResTime\": 1400, \"pct3ResTime\": 2900 },\n  \"POST /order\": { \"errorPct\": 9.0, \"pct1ResTime\": 700,\n                   \"pct2ResTime\": 1600, \"pct3ResTime\": 1900 },\n  \"GET /home\":   { \"errorPct\": 0.0, \"pct1ResTime\": 150,\n                   \"pct2ResTime\": 210, \"pct3ResTime\": 400 }\n}"},
    {"topic":"performance-testing-in-ci-cd","section":"The NFR gate script","question":"A teammate \"simplified\" the error check. The run had 0.5% errors. What does the build log show?","options":["\"All NFRs passed\", because 0.5% is under the 1% limit","\"FAIL: Error rate 0.005% > 1%\", and the build fails","\"FAIL: Error rate 0.5% > 1%\", and the build fails","Nothing, because errorPct is null in statistics.json"],"correct":2,"explanation":"errorPct in statistics.json is already a percentage (0.5 means 0.5%), not a fraction. Comparing it with 0.01 fails almost any run, and the message misleadingly still says \"> 1%\".","code":"import groovy.json.JsonSlurper\n\ndef stats = new JsonSlurper().parse(new File(args[0]))\ndef failures = []\nstats.each { name, s ->\n    if (name == \"Total\") {\n        if (s.errorPct > 0.01) failures << \"Error rate ${s.errorPct}% > 1%\"\n    } else if (s.pct2ResTime > 1500) {\n        failures << \"${name} p95 ${s.pct2ResTime} ms > 1500 ms\"\n    }\n}\nif (failures) { failures.each { println \"FAIL: $it\" }; System.exit(1) }\nprintln \"All NFRs passed\""},
    {"topic":"performance-testing-in-ci-cd","section":"GitHub Actions example","question":"JMeter can't find api.jmx and the \"Run test\" step exits with an error. Which later steps run?","options":["All three, because the job only stops at the end","The gate and the upload, but not the chat summary","None of them, because a failed step cancels the job","Only the upload step, because it has if: always()"],"correct":3,"explanation":"After a failed step, later steps are skipped unless they have a condition such as if: always(). Only the upload runs here (and finds little or nothing to upload).","code":"      - name: Run test\n        run: apache-jmeter-5.6.3/bin/jmeter -n -t api.jmx -Jusers=10 -Jduration=120 -l out.jtl -e -o report\n      - name: Gate on NFRs\n        run: java -cp \"apache-jmeter-5.6.3/lib/*\" groovy.ui.GroovyMain gate.groovy report/statistics.json\n      - name: Post summary to chat\n        run: ./notify.sh report/statistics.json\n      - uses: actions/upload-artifact@v4\n        if: always()   # upload the report even when the gate fails\n        with: { name: jmeter-report, path: report }"},
    {"topic":"performance-testing-in-ci-cd","section":"How performance fits in a pipeline","question":"Which of these paths belong in a build artifact rather than in Git, according to the lesson?","options":["The .jmx, the CSV data and the properties file","results/out.jtl and the report folder","gate.groovy and the workflow file","data/users.csv and report/statistics.json"],"correct":1,"explanation":"Scripts, CSV data and properties are versioned in Git (with the gate and workflow). Results and the HTML report are produced by each run and published as build artifacts.","code":"perf/\n  api.jmx\n  data/users.csv\n  config/ci.properties\n  gate.groovy\n  results/out.jtl\n  report/index.html\n  report/statistics.json\n.github/workflows/perf.yml"},
    {"topic":"performance-testing-in-ci-cd","section":"GitHub Actions example","question":"Why can this job run gate.groovy on a fresh Ubuntu runner without installing Groovy?","options":["setup-java@v4 installs Groovy together with the Temurin JDK","java runs .groovy files by itself since Java 17 or later","The ubuntu-latest runner image already has Groovy installed","Groovy's jars ship in JMeter's lib folder, put on the classpath"],"correct":3,"explanation":"The gate runs groovy.ui.GroovyMain from the Groovy jars that come with JMeter, via -cp \"apache-jmeter-5.6.3/lib/*\", so no separate Groovy install is needed.","code":"      - uses: actions/setup-java@v4\n        with: { distribution: temurin, java-version: '17' }\n      - name: Install JMeter\n        run: |\n          wget -q https://archive.apache.org/dist/jmeter/binaries/apache-jmeter-5.6.3.tgz\n          tar xzf apache-jmeter-5.6.3.tgz\n      - name: Run test\n        run: apache-jmeter-5.6.3/bin/jmeter -n -t api.jmx -l out.jtl -e -o report\n      - name: Gate on NFRs\n        run: java -cp \"apache-jmeter-5.6.3/lib/*\" groovy.ui.GroovyMain gate.groovy report/statistics.json"},
    {"topic":"performance-testing-in-ci-cd","section":"GitHub Actions example","question":"Upload warns \"No files were found with the provided path: report\" although the gate passed. What is wrong?","options":["The report is written to results/html but the upload looks in report","The gate deletes the report after reading statistics.json from it","if: always() makes the upload run before the report exists","-e -o can only write the report into a folder named report"],"correct":0,"explanation":"-o results/html puts the report (and statistics.json, which the gate read fine) in results/html. The upload path must point at the same folder.","code":"      - name: Run test\n        run: >\n          apache-jmeter-5.6.3/bin/jmeter -n -t api.jmx\n          -Jusers=10 -Jduration=120 -l out.jtl -e -o results/html\n      - name: Gate on NFRs\n        run: >\n          java -cp \"apache-jmeter-5.6.3/lib/*\" groovy.ui.GroovyMain\n          gate.groovy results/html/statistics.json\n      - uses: actions/upload-artifact@v4\n        if: always()\n        with: { name: jmeter-report, path: report }"},
    {"topic":"performance-testing-in-ci-cd","section":"How performance fits in a pipeline","question":"Which row of this test schedule goes against the lesson's advice?","options":["soak on every pull request","load nightly on the perf environment","smoke on every push","trend graphs on every build"],"correct":0,"explanation":"CI runs should be short and cheap; an 8-hour soak on a CI runner for every pull request is the opposite. Long tests belong nightly or pre-release on a production-like environment.","code":"Test        Trigger             Users   Length   Environment\nsmoke       every push          10      2 min    CI runner\nload        nightly             300     60 min   perf (prod-like)\nstress      before release      600     45 min   perf (prod-like)\nsoak        every pull request  200     8 h      CI runner\ngate        every smoke run     n/a     seconds  CI runner\nreport      every run           n/a     n/a      build artifact\ntrend       every build         n/a     n/a      Performance Plugin\nscripts     every change        n/a     n/a      Git"},
    {"topic":"performance-testing-in-ci-cd","section":"How performance fits in a pipeline","question":"In Jenkins, which part of this pipeline plays the role of if: always() in the lesson's GitHub workflow?","options":["post { always { ... } }, which archives even when the gate fails","The second sh step, which runs only after the first passes","stage('Perf smoke'), which groups the test and the gate","agent any, which lets the stage run on any free node"],"correct":0,"explanation":"The post always block runs whatever the stage result, so the report is archived even when the gate exits with 1, just like if: always() on the upload step.","code":"pipeline {\n  agent any\n  stages {\n    stage('Perf smoke') {\n      steps {\n        sh 'jmeter -n -t api.jmx -Jusers=10 -Jduration=120 -l out.jtl -e -o report'\n        sh 'java -cp \"$JMETER_HOME/lib/*\" groovy.ui.GroovyMain gate.groovy report/statistics.json'\n      }\n    }\n  }\n  post {\n    always { archiveArtifacts artifacts: 'report/**' }\n  }\n}"},
    {"topic":"performance-testing-in-ci-cd","section":"The NFR gate script","question":"The team wants the gate to also fail when any single transaction has more than 5% errors. Which change to the lesson's loop does that?","options":["if (s.errorPct > 0.05) failures << \"${name} errors\"","if (name == \"Total\" && s.errorPct > 5) failures << \"${name} errors\"","if (name != \"Total\" && s.errorPct > 5) failures << \"${name} errors\"","if (s.pct2ResTime > 5) failures << \"${name} errors\""],"correct":2,"explanation":"Transaction rows are every name except Total, and errorPct is already in percent, so the test is > 5. Using 0.05 treats it as a fraction, and the Total-only version checks the wrong row.","code":"stats.each { name, s ->\n    if (name == \"Total\") {\n        if (s.errorPct > 1.0) failures << \"Error rate ${s.errorPct}% > 1%\"\n    } else if (s.pct2ResTime > 1500) {\n        failures << \"${name} p95 ${s.pct2ResTime} ms > 1500 ms\"\n    }\n    // the extra check goes here, inside the loop\n}\nif (failures) { failures.each { println \"FAIL: $it\" }; System.exit(1) }\nprintln \"All NFRs passed\""},
    {"topic":"performance-testing-in-ci-cd","section":"Hands-on lab: API load test plus a pipeline gate","question":"The workflow passes -Jusers=10 -Jduration=120. Which Thread Group settings in api.jmx make those values take effect, as lab step 4 asks?","options":["A for threads and A for duration","B for threads and C for duration","A for threads and C for duration","B for threads and A for duration"],"correct":1,"explanation":"Only __P() reads the -J properties, so the same .jmx runs 10 users for 120 s in CI and 300 users for an hour at night. Hard-coded values (A) would ignore both commands.","code":"Thread Group \"API users\"\n  Number of threads ....... A: 10           B: ${__P(users)}\n  Ramp-up period (s) ...... A: 10           B: 10\n  Duration (s) ............ A: 120          C: ${__P(duration)}\n  Loop count .............. infinite\n\nCI run ..... jmeter -n -t api.jmx -Jusers=10 -Jduration=120 -l out.jtl -e -o report\nNightly .... jmeter -n -t api.jmx -Jusers=300 -Jduration=3600 -l out.jtl -e -o report\nB and C read JMeter properties; A is typed into the field\nLoop count stays infinite, so duration ends the run"},
    {"topic":"performance-testing-in-ci-cd","section":"How performance fits in a pipeline","question":"Which option for running JMeter in a pipeline is NOT one the lesson names?","options":["Option 1, the justb4/jmeter Docker image","Option 2, jmeter-maven-plugin","Option 3, Taurus (bzt)","Option 4, the GUI on the build agent"],"correct":3,"explanation":"The lesson runs JMeter in CI in Docker, with jmeter-maven-plugin, with Taurus or as a plain CLI step. A GUI run on a headless agent gives no automated result.","code":"Options collected by the team\n  1  docker run justb4/jmeter with the .jmx mounted\n  2  mvn verify with jmeter-maven-plugin\n  3  bzt api.yml with Taurus\n  4  open the JMeter GUI on the build agent and press Start\n  5  plain CLI: jmeter -n -t api.jmx -l out.jtl -e -o report\nConstraint: build agents are headless Linux machines\nConstraint: the run must end with a pass/fail exit code"},
    {"topic":"performance-testing-in-ci-cd","section":"GitHub Actions example","question":"The gate step fails with \"Could not find or load main class groovy.ui.GroovyMain\". What is wrong?","options":["gate.groovy must be compiled with groovyc before it can run","The classpath points at 5.6.2, but the job unpacked JMeter 5.6.3","Java 17 can't load Groovy classes without a separate install","The report folder must be on the classpath next to the jars"],"correct":1,"explanation":"The Groovy jars are found through JMeter's lib folder; -cp names a folder (apache-jmeter-5.6.2) that doesn't exist on the runner, so the main class can't be loaded.","code":"      - name: Install JMeter\n        run: |\n          wget -q https://archive.apache.org/dist/jmeter/binaries/apache-jmeter-5.6.3.tgz\n          tar xzf apache-jmeter-5.6.3.tgz\n      - name: Run test\n        run: apache-jmeter-5.6.3/bin/jmeter -n -t api.jmx -l out.jtl -e -o report\n      - name: Gate on NFRs\n        run: java -cp \"apache-jmeter-5.6.2/lib/*\" groovy.ui.GroovyMain gate.groovy report/statistics.json\n      - uses: actions/upload-artifact@v4\n        if: always()\n        with: { name: jmeter-report, path: report }"},
    {"topic":"performance-testing-in-ci-cd","section":"How performance fits in a pipeline","question":"Which statement about NFR pass/fail criteria in a pipeline is FALSE?","options":["Taurus passfail rules can turn NFRs into pass/fail criteria","The JMeter Maven analysis plugin can gate a build on results","The HTML report alone fails the build when an NFR is missed","A small script can read statistics.json from the HTML report"],"correct":2,"explanation":"The HTML report only shows results; something has to compare them with the NFRs and exit non-zero (Taurus passfail, the Maven analysis plugin or a script like gate.groovy)."},
    {"topic":"performance-testing-in-ci-cd","section":"Interview questions","question":"Why does the lesson keep CI performance tests short and run the full load test separately?","options":["CI needs fast, cheap feedback; full tests need a prod-like setup and time","Short tests find more bugs per minute than long tests","Full load tests can't run in Docker, so they need a laptop","JMeter can't run tests longer than a few minutes from the CLI"],"correct":0,"explanation":"Every build gets quick, cheap feedback from a smoke test, while the full test needs a production-like environment and an hour or more."},
    {"topic":"performance-testing-in-ci-cd","section":"How performance fits in a pipeline","question":"A developer adds an N+1 query on Tuesday. Why does the lesson want the pipeline, not the release test, to catch it?","options":["Only CI tools can detect N+1 queries in the code","The release test uses production data and hides the problem","Pipelines run longer tests than release environments do","Problems are cheapest to fix the day they are introduced"],"correct":3,"explanation":"The day it's introduced, the change is small and fresh in the developer's mind; weeks later it's buried under other changes. That's the lesson's first use case."},
    {"topic":"performance-testing-in-ci-cd","section":"Hands-on lab: API load test plus a pipeline gate","question":"Why does lab step 8 ask you to lower the threshold and watch the build fail?","options":["To measure how long the gate takes to run","To create a failed build for the trend graph","To prove the gate can actually fail the pipeline","To check that the HTML report shows fewer rows"],"correct":2,"explanation":"A gate that has never failed might be silently broken (no exit code, wrong file, wrong field). Breaking it on purpose proves it fails the build."},
    {"topic":"performance-testing-in-ci-cd","section":"GitHub Actions example","question":"Why does the lesson's workflow upload the report with if: always()?","options":["So that the report replaces the previous build's report","So that the upload runs before the gate step starts","Because artifacts are deleted when a step succeeds","Because a failed gate is exactly when you need the report"],"correct":3,"explanation":"Without if: always() the upload is skipped after the gate fails, losing the report you need to see why it failed."},
    {"topic":"performance-testing-in-ci-cd","section":"How performance fits in a pipeline","question":"Where should the full one-hour load test run, according to the lesson?","options":["On every push, on the shared CI runner, against dev","Only once, before the first release of the product","Nightly or before release, in a production-like environment","On developers' laptops, before they open a pull request"],"correct":2,"explanation":"The full test needs a production-like environment and time, so it runs nightly or before release; pushes get the short smoke test."},
    {"topic":"performance-testing-in-ci-cd","section":"Interview questions","question":"Which set of steps matches the lesson's answer to \"How do you add performance testing to CI/CD?\"","options":["Record a script in the GUI, run it once before go-live, share the screenshots","Run the full soak test on every commit and email the JTL file to the team","Version scripts, smoke test each build, gate on errors and percentiles, publish the report","Add Lighthouse to the build and skip JMeter because the browser covers it"],"correct":2,"explanation":"Version the scripts, run a short smoke load on every build (Docker or Taurus), gate on error rate and percentiles, publish the report, and run full tests nightly or pre-release."},
    {"topic":"performance-testing-in-ci-cd","section":"How performance fits in a pipeline","question":"A team gates only on average response time. Which change best follows the lesson's gate?","options":["Gate on the maximum response time of each sample instead","Gate on error rate plus a percentile such as each transaction's p95","Gate on throughput only, since it already includes errors","Gate on the number of samples, so the load is always reached"],"correct":1,"explanation":"The lesson turns NFRs into checks on error rate and percentiles (p95 under 1,500 ms, errors under 1%). Averages hide the slow tail that users feel."},
    {"topic":"performance-testing-in-ci-cd","section":"How performance fits in a pipeline","question":"Which statement about trend results over builds is correct?","options":["Trend graphs replace the NFR gate, so the gate can go","Trend graphs need the full load test on every single build","Trends only work in Jenkins, not in GitHub Actions or GitLab","Trend graphs show slow drift that a fixed threshold misses"],"correct":3,"explanation":"A fixed gate passes everything under the threshold; trends over builds show p95 creeping up. Jenkins has the Performance Plugin, and other CI tools do the same with a CLI step."},
    {"topic":"performance-testing-in-ci-cd","section":"GitHub Actions example","question":"Which statement about this CI run is correct?","options":["The gate failed only on errors; the p95 line is just a warning","The job failed at the gate and the report is there to explain why","The upload ran first, so the gate read an empty report folder","The job passed, because the artifact upload was the last step"],"correct":1,"explanation":"Both NFRs failed, the script exited with 1, and the job failed. Thanks to if: always() the upload still ran, so the report is available for the analysis.","code":"Run gate.groovy on report/statistics.json\nFAIL: Error rate 3.4% > 1%\nFAIL: 02_search p95 2310 ms > 1500 ms\nError: Process completed with exit code 1.\nRun actions/upload-artifact@v4\n  with name jmeter-report, path report\n  Artifact jmeter-report uploaded, 2.1 MB\nJob jmeter: failed"},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"The classic bottleneck pattern","question":"Think time Z is 1 s. If throughput stays capped at 60 per second, what average response time does Little's Law predict at 200 users?","options":["3.33 s","1.50 s","2.00 s","2.33 s"],"correct":3,"explanation":"R = N ÷ X − Z = 200 ÷ 60 − 1 ≈ 2.33 s. Once X can't grow, every extra user only adds waiting time; forgetting to subtract Z gives 3.33 s.","code":"Step load, Concurrency Thread Group, think time 1 s\n\nUsers   Throughput (req/s)   Avg response (ms)\n  10          9.8                  20\n  25         24.5                  20\n  50         48.1                  40\n 100         60.0                 667\n 150         60.0               1,500\n 200          ?                   ?"},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"The classic bottleneck pattern","question":"Where is the knee, and which resource hit its limit first?","options":["Around 150 users; the app server's CPU saturated first","Around 100 users; the Tomcat thread pool filled first","Around 75 users; the database connection pool filled first","Around 50 users; the app server's CPU saturated first"],"correct":2,"explanation":"Throughput flattens and p95 climbs from 75 users, exactly when the DB pool reaches 20/20. The Tomcat pool fills later because its threads wait for connections; CPU never passes about 54%.","code":"Users  TPS   p95 (ms)  App CPU  DB pool (active/max)  Tomcat busy/max\n  10    20     180       12%          3/20                 8/200\n  25    50     190       25%          7/20                20/200\n  50    98     210       41%         14/20                45/200\n  75   120     650       52%         20/20               110/200\n 100   121   1,400       53%         20/20               200/200\n 150   120   2,900       54%         20/20               200/200\nNFR: p95 under 1,000 ms"},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Server-side metrics to watch","question":"What does this vmstat output from the app host show during the 100-user step?","options":["CPU saturation, because the run queue r is above 4","A healthy box: idle CPU never drops under 30%","A disk failure, because bo grows in every sample","Memory pressure: swap used grows and si/so show active swapping"],"correct":3,"explanation":"swpd climbs from 0 to about 500 MB with heavy swap-in/swap-out (si/so) while free memory stays low. Swapping is the lesson's memory warning sign; the extra I/O and wait time follow from it.","code":"$ vmstat 5\nprocs -----------memory---------- ---swap-- -----io---- -system-- ------cpu-----\n r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st\n 3  0      0 412000  21000 900000    0    0     4    20  900 1500 35  5 60  0  0\n 4  1  81200  60300   2100 210000  610  920   700 1100 1200 2300 30 10 42 18  0\n 5  2 240500  51000   1800 150000 1800 2600  2100 3200 1500 2900 22 14 34 30  0\n 6  3 402300  49800   1500 120000 2400 3100  2900 4100 1600 3100 18 15 32 35  0\n 6  4 498700  48200   1400 110000 2600 3300  3100 4400 1700 3300 17 15 30 38  0"},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Server-side metrics to watch","question":"What share of the 5 seconds between these two jstat samples did the JVM spend in GC?","options":["About 6%, inside the normal range","About 50%, because old gen is over 80% full","About 1%, because only one full GC happened","About 21%, well over the 5 to 10% warning level"],"correct":3,"explanation":"GCT grew from 18.111 to 19.183 s, so 1.072 s of the 5 s went to GC, about 21%. The lesson's JVM warning sign is GC over 5 to 10% of the time.","code":"$ jstat -gcutil 4211 5000\n  S0     S1     E      O      M     CCS    YGC    YGCT   FGC   FGCT   CGC  CGCT    GCT\n  0.00  98.10  44.20  71.30  95.20  91.00  1210  14.211    6  3.900    0  0.000  18.111\n  0.00  97.60  12.90  83.60  95.20  91.00  1228  14.533    7  4.650    0  0.000  19.183\n\n# GCT = total GC time in seconds since the JVM started\n# FGCT = full GC time, YGCT = young GC time\n# Samples are taken every 5000 ms"},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Server-side metrics to watch","question":"These lines are the old generation (O) right after each full GC during a 6-hour soak test. What do they point to?","options":["A CPU bottleneck, because response times grow under fixed load","Normal JVM warm-up that will level off after a few more hours","A leak: old gen climbs after each full GC and GC runs more often","A full thread pool, because full GCs only run when threads queue"],"correct":2,"explanation":"Under constant load, heap after full GC should stay flat. A staircase that never drops, with full GCs getting more frequent, is the lesson's leak warning sign.","code":"time    FGC   O after full GC (%)   p95 (ms)\n00:30     3          41                 310\n01:30     5          47                 330\n02:30     8          53                 360\n03:30    12          60                 420\n04:30    17          68                 510\n05:30    23          77                 690\nheap -Xmx 2 GB, load held steady at 150 users"},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Server-side metrics to watch","question":"Which device shows the lesson's disk warning signs in these three iostat samples?","options":["nvme0n1, because it does the most writes","sdb: await keeps rising and %util is near 100","Neither; under 2,000 IOPS is normal","Both, because their write rates rise together"],"correct":1,"explanation":"The lesson's disk signs are await rising and utilization near 100%. sdb goes 71% to 99.8% with w_await 12 to 96 ms; nvme0n1 stays flat at about 38%.","code":"$ iostat -x 5\nDevice     r/s     w/s   r_await  w_await  aqu-sz  %util\nnvme0n1   12.0   410.0      0.4      1.1     0.5    38.0\nsdb      180.0  1500.0      9.0     12.0    18.0    71.0\n\nnvme0n1   11.0   402.0      0.4      1.0     0.5    37.5\nsdb      210.0  1790.0     21.0     45.0    92.0    94.0\n\nnvme0n1   12.0   415.0      0.5      1.1     0.5    38.2\nsdb      220.0  1850.0     38.0     96.0   176.0    99.8"},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Analysis method","question":"What should the engineer conclude first from this run?","options":["The test is invalid: the load generator itself was overloaded","The NFR is missed, so the release must be blocked today","The app servers are the bottleneck and need more instances","The database is the bottleneck, because it has the least CPU"],"correct":0,"explanation":"Step 1 of the analysis is to confirm the test was valid. The JMeter host is at 97% CPU while every server is mostly idle, so the slow times come from the generator (the lesson's use case 2).","code":"Planned: 1,000 users, p95 NFR 800 ms\nReport: p95 2,450 ms, throughput 310 req/s, errors 0.2%\n\nHost            CPU    Memory   Network\njmeter-gen-1    97%    91%      62%\napp-1           34%    48%      12%\napp-2           31%    45%      11%\ndb-1            22%    40%       5%"},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Reading the HTML report","question":"Which transactions miss the NFRs in this Statistics table?","options":["03_add_cart and 04_checkout","02_search and 04_checkout","Only 04_checkout","None, because TOTAL passes both NFRs"],"correct":0,"explanation":"03_add_cart has 1.6% errors and 04_checkout has a p95 of 1,720 ms. 02_search's 2,800 ms is its p99, not its p95, and a passing TOTAL hides per-transaction failures.","code":"NFR: p95 under 1,500 ms and errors under 1%, per transaction\n\nLabel         Samples   Error %   90th pct   95th pct   99th pct\n01_home        24,000     0.05%       310        420        900\n02_search      18,000     0.40%       980      1,240      2,800\n03_add_cart     9,000     1.60%       700        810      1,100\n04_checkout     4,500     0.20%     1,350      1,720      2,100\n05_confirm      4,500     0.00%       400        480        620\nTOTAL          60,000     0.40%       880      1,150      2,300"},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Server-side metrics to watch","question":"Which area from the lesson's list of server-side metrics does this snapshot point to?","options":["CPU, because 38% is above the idle baseline","Network connections: piles of TIME_WAIT and connection errors","Disk, because connection errors come from slow writes","Network bandwidth, because the NIC is saturated"],"correct":1,"explanation":"Almost 30,000 sockets sit in TIME_WAIT and connections are refused or time out, which are the lesson's network warning signs. Bandwidth is far from saturated, and CPU, memory, disk and heap look fine.","code":"$ ss -s\nTotal: 31250\nTCP:   30980 (estab 820, closed 29900, orphaned 12, timewait 29850)\n\nApp log, 10:41-10:44\n  java.net.ConnectException: Connection refused (x 1,240)\n  java.net.SocketTimeoutException: connect timed out (x 310)\nCPU 38%   memory 52%   disk %util 9%   heap after GC flat\nNIC throughput 180 Mbit/s of 10 Gbit/s"},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"The classic bottleneck pattern","question":"Using Little's Law, what is the average response time in this run?","options":["2.0 s","3.5 s","0.5 s","0.33 s"],"correct":2,"explanation":"R = 500 ÷ 250 − 1.5 = 2 − 1.5 = 0.5 s. Leaving out the think time gives 2.0 s.","code":"Results summary, steady state (30 minutes)\n  Active users N ............ 500\n  Throughput X .............. 250 transactions per second\n  Think time Z .............. 1.5 s per transaction (Constant Timer)\n  Errors .................... 0.1%\n\nLittle's Law in the lesson: R = N / X - Z\nGenerator CPU 45%, so the run is valid"},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Analysis method","question":"Which step of the lesson's analysis method did this engineer skip or break?","options":["Step 7, changing one thing and retesting","Step 3, finding the knee","Step 4, correlating with server metrics","Step 1, confirming the test was valid"],"correct":0,"explanation":"Four changes at once make it impossible to know which one fixed the problem, so \"all four were needed\" is unproven. The method is one root-cause hypothesis, one change, then a retest.","code":"Notes, run 7 (checkout too slow at 120 users)\n- confirmed generator CPU 40%, no script errors\n- p95 checkout 3.1 s vs NFR 1.5 s\n- knee at about 100 users, DB pool 30/30 at the same time\n- slow log shows the cart query doing full table scans\n- changes for run 8: pool 30 -> 60, heap 2 -> 4 GB,\n  index on cart.user_id, Tomcat threads 200 -> 400\n- run 8: p95 0.9 s, so all four changes were needed"},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Server-side metrics to watch","question":"At the knee, which item in this app-server snapshot is the lesson's warning sign?","options":["CPU at 46%, which is too high for a web server","The heap at 38%, because it should be under 30%","A full thread pool with 340 requests queued","GC at 2%, because any GC time is a warning"],"correct":2,"explanation":"For the app server the lesson watches busy threads against the maximum and the queue length; a full pool with queued requests is the warning sign. The other values are within normal ranges.","code":"App server metrics at 10:32 (120 users)\n  Tomcat busy threads ......... 200 of maxThreads 200\n  Request queue length ........ 340\n  CPU ......................... 46%\n  Heap after GC ............... 38%, flat\n  GC time ..................... 2%\n  Disk %util .................. 12%\n  DB active connections ....... 18 of 50"},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Server-side metrics to watch","question":"Which of the lesson's CPU warning signs does this snapshot of an 8-core app host show?","options":["Swapping, because the swap line is shown","About 82% busy for 20 minutes, mostly system time","High I/O wait, because wa is above zero","None; load average under 12 is fine on 8 cores"],"correct":1,"explanation":"100 − 17.9 idle ≈ 82% busy, sustained, and system time (49.6%) is higher than user time. Both are the lesson's CPU warning signs; swap is unused and wa is only 0.4%.","code":"$ top -b -n 1 | head -5\ntop - 10:42:11 up 12 days,  2 users,  load average: 11.80, 10.95, 8.40\nTasks: 214 total,  14 running, 200 sleeping,   0 stopped,   0 zombie\n%Cpu(s): 31.2 us, 49.6 sy,  0.0 ni, 17.9 id,  0.4 wa,  0.0 hi,  0.9 si\nMiB Mem :  15890.0 total,   6120.4 free,   7020.3 used,   2749.3 buff/cache\nMiB Swap:   2048.0 total,   2048.0 free,      0.0 used\n\nSame picture in every sample for the last 20 minutes"},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Analysis method","question":"Can these results be compared with the NFRs yet?","options":["Yes: p95 is well under the NFR and the generator was healthy","No: the generator must always stay under 50% CPU","Yes: errors don't count, because they come from the network","No: the load applied was below plan and the error rate is high"],"correct":3,"explanation":"Before trusting a result, check generator health, script errors and the actual load against the plan. Only 140 of 200 users ran and 12% of requests failed, so the low p95 means little.","code":"Plan: 200 users, ramp-up 10 min, hold 30 min\n\nHTML report\n  Active Threads Over Time ... peaks at 140, never reaches 200\n  Errors ..................... 12.4%\n  Top error .................. Non HTTP response code: java.net.ConnectException\n  Statistics p95 ............. 640 ms (NFR 1,000 ms)\nGenerator CPU 55%, app CPU 30%"},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Live results with InfluxDB and Grafana","question":"What does this Backend Listener set-up give the team that the HTML report alone does not?","options":["A pass/fail exit code for the pipeline based on the NFRs","Live response times, throughput and errors on the same timeline as server graphs","An HTML report with more percentiles than the default one","A replacement for server monitoring, since JMeter now measures it"],"correct":1,"explanation":"The Backend Listener streams results to InfluxDB while the test runs, so Grafana shows JMeter's response times, throughput and errors next to the server graphs on one timeline.","code":"Backend Listener\n  Implementation ... InfluxdbBackendListenerClient\n  influxdbUrl ...... http://influx:8086/write?db=jmeter\n  application ...... shop\n  measurement ...... jmeter\n  percentiles ...... 90;95;99\nGrafana\n  dashboard ........ JMeter dashboard (imported)\n  panels added ..... node_exporter CPU, memory, disk from Prometheus"},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Monitoring tools","question":"The team watches the app host with these three terminals. Which area from the lesson's metric list is NOT covered?","options":["CPU usage, load average and the run queue","Disk IOPS, await and utilization numbers","Heap after GC, GC pause time and frequency","Database connections, slow queries and locks"],"correct":3,"explanation":"vmstat covers CPU and memory, iostat covers disk and jstat covers the JVM heap and GC. Database pools, slow queries and locks need the database's own metrics, an APM tool or the slow log.","code":"Terminal 1 (app host)\n  $ vmstat 5\nTerminal 2 (app host)\n  $ iostat -x 5\nTerminal 3 (app host)\n  $ jstat -gcutil 4211 5000\n\nApp and database both run on the app host for this test\nJMeter runs on a separate machine"},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Server-side metrics to watch","question":"Which two database warning signs from the lesson does this slow-log entry show?","options":["Lock waits and a full table scan","An exhausted pool and a low cache hit ratio","Swapping and a saturated network card","A full thread pool and queued requests"],"correct":0,"explanation":"Almost 4 of the 4.8 seconds were spent waiting for a lock, and 2.48 million rows were read to return one (type=ALL, no index): lock waits and full table scans are both on the lesson's database list.","code":"# Time: 2026-11-03T10:14:22\n# Query_time: 4.81  Lock_time: 3.95  Rows_sent: 1  Rows_examined: 2480113\nSELECT id, status, total\nFROM orders\nWHERE customer_email = 'ana@shop.test'\nORDER BY created_at DESC\nLIMIT 1;\n# EXPLAIN: type=ALL, key=NULL (no index used)"},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Hands-on lab: full picture test","question":"Lab step 6 asks for a 1-page test report. Which required part is missing from this draft?","options":["The NFR pass/fail table","The key graphs","The summary","The recommendations"],"correct":0,"explanation":"The lab's report has a summary, an NFR pass/fail table, key graphs, the bottleneck and recommendations. Without the pass/fail table the reader can't see which targets were met.","code":"Performance test report: shop v2.3 (draft)\n1. Summary: knee at about 100 users, 61 TPS, p95 1.4 s at the knee\n2. Key graphs: response time vs threads, TPS, app CPU, DB pool\n3. Bottleneck: DB connection pool full at 100 users (20/20)\n4. Recommendations: fix the cart query, then re-check the pool size\nAppendix: test set-up and environment\nReviewers: app team lead, DBA\nAuthor: perf team, 14 Nov"},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Hands-on lab: full picture test","question":"The lab's step load holds each step for 3 minutes. Ignoring ramp time, how long does the whole step load run?","options":["3 minutes","9 minutes","15 minutes","45 minutes"],"correct":2,"explanation":"Five steps × 3 minutes = 15 minutes of load. The step sizes (10 to 150 users) don't change the duration.","code":"Concurrency Thread Group\n  Steps ......... 10, 25, 50, 100, 150 users\n  Hold per step . 3 min\nBackend Listener -> InfluxDB, dashboard in Grafana\nMonitoring on the app host\n  vmstat 5\n  jstat -gcutil <pid> 5000\nGoal: find the knee, note users, TPS and p95 there"},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Monitoring tools","question":"A team wants long-lived server monitoring for every future test. Which choice fits the lesson?","options":["The PerfMon plugin with ServerAgent on every server","Prometheus with node_exporter and Grafana dashboards","jstat -gcutil in a terminal on each server","The JMeter HTML report's server graphs"],"correct":1,"explanation":"PerfMon with ServerAgent is simple but no longer actively developed, so the lesson prefers the open stack (Prometheus, node_exporter, Grafana) or an APM tool for anything long-lived."},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"The classic bottleneck pattern","question":"Past the knee, throughput stays flat while response time climbs. Which explanation fits the lesson?","options":["A resource is saturated, so extra users only add waiting time","JMeter sends fewer requests, so each one waits longer","The server gets faster, but the network slows everything down","Think time grows automatically as the number of users rises"],"correct":0,"explanation":"Once X can't grow, R = N ÷ X − Z rises with every extra user: the saturated resource serves the same number of requests and the rest queue."},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Analysis method","question":"Which order matches the lesson's analysis method?","options":["Find the knee, change one thing, check generator health, compare NFRs","Compare NFRs, change several things, retest, then find the knee","Drill into traces, state many hypotheses, then validate the test","Check validity, compare NFRs, find the knee, correlate, drill down"],"correct":3,"explanation":"Confirm the test was valid, compare with the NFRs, find the knee, correlate it with server metrics, drill into the slowest transaction, state one hypothesis, change one thing and retest."},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Hands-on lab: full picture test","question":"Which 5-line finding is the kind lab step 5 asks for?","options":["\"Knee at 100 users, 61 TPS, p95 1.4 s; DB pool hit 20/20 then.\"","\"p95 was high. Maybe the database, maybe the network.\"","\"The system is slow under load and needs more servers.\"","\"CPU was 54%, heap 40%, disk 12%, network 5%, GC 2%.\""],"correct":0,"explanation":"The finding names the knee (users, TPS, p95) and the resource that saturated at the same time. The others are vague or list metrics without a bottleneck."},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Reading the HTML report","question":"Where does the lesson tell you to start reading the HTML report?","options":["Active Threads Over Time, to check the ramp-up first","Response Time vs Threads, to find the knee straight away","The Statistics table: p90, p95, p99 and errors per transaction","Transactions per Second, to see the peak throughput"],"correct":2,"explanation":"Start with the Statistics table, then Errors and Top 5 errors, and then the time graphs (response times, active threads, TPS, response time vs threads)."},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Analysis method","question":"How do you make sure the load generator was not the bottleneck?","options":["Check that the HTML report has no errors at all","Run the test in the JMeter GUI so you can see the load live","Watch its CPU, memory and network, and keep CPU under about 70%","Compare the generator's p95 with the server's p95 afterwards"],"correct":2,"explanation":"Monitor the JMeter machine itself, keep it under about 70% CPU, and use CLI mode or distributed generators when one isn't enough."},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Server-side metrics to watch","question":"Which statement about server-side warning signs is FALSE?","options":["Old gen climbing after each full GC points to a leak","Disk await rising with utilization near 100% is a warning","An exhausted DB pool and lock waits are database warnings","High system CPU time is fine as long as user time is low"],"correct":3,"explanation":"The lesson lists high system time as a CPU warning sign on its own, next to over 70 to 80% sustained usage."},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Live results with InfluxDB and Grafana","question":"Why does the lesson put JMeter's results and the server graphs on one timeline?","options":["You can match the moment of the knee to the resource that saturated","It removes the need to check the generator's health","Grafana makes the test run faster than the HTML report does","InfluxDB stores more samples than a .jtl file can hold"],"correct":0,"explanation":"Seeing response times, throughput and errors next to CPU, memory, pool and GC graphs lets you line up the knee with the resource that hit its limit first."},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Analysis method","question":"The slowest transaction is checkout. After correlating the knee with server metrics, what does the lesson do next?","options":["Double the hardware and run the full test again","Drill into checkout with APM traces and the DB slow log","Rerun the test with fewer users to hide the knee","Change the NFR so checkout's p95 passes next time"],"correct":1,"explanation":"Step 5 drills into the slowest transaction with APM traces and the database slow log, so you can state one root-cause hypothesis before changing anything."},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Monitoring tools","question":"Which tool family from the lesson gives per-request traces down to the slow method or query?","options":["OS tools such as vmstat, iostat and sar","APM tools such as Dynatrace, New Relic or Datadog","JDK tools such as jstat -gcutil and jcmd","JMeter's PerfMon plugin with ServerAgent"],"correct":1,"explanation":"OS and JDK tools show resource usage; APM tools (Dynatrace, AppDynamics, New Relic, Datadog, Elastic APM) trace requests so you can drill into the slowest transaction."},
    {"topic":"server-monitoring-and-bottleneck-analysis","section":"Server-side metrics to watch","question":"During a soak test, free memory drops a little every hour and never comes back. What does the lesson call this?","options":["Normal caching that the OS will release on its own","A memory warning sign: steady growth that never drops","A disk warning sign, because memory pages go to disk","A network sign, because buffers fill with connections"],"correct":1,"explanation":"The lesson's memory warning signs are swapping or steady growth that never drops; in a soak test that pattern needs investigating."},
    {"topic":"client-side-performance","section":"Lighthouse and Core Web Vitals","question":"Which Core Web Vital in this Lighthouse run is outside the \"good\" range?","options":["LCP","INP","CLS","None of them"],"correct":0,"explanation":"LCP is good under 2.5 s, so 3.1 s fails. INP (150 ms, good under 200 ms) and CLS (0.05, good under 0.1) are fine.","code":"Lighthouse report: http://localhost:3000/ (mobile)\n  Performance score ........... 71\n  Largest Contentful Paint .... 3.1 s\n  Interaction to Next Paint ... 150 ms\n  Cumulative Layout Shift ..... 0.05\n  First Contentful Paint ...... 1.2 s\n  Total Blocking Time ......... 160 ms\n  Time to First Byte .......... 0.4 s"},
    {"topic":"client-side-performance","section":"Lighthouse and Core Web Vitals","question":"How many of the three Core Web Vitals are in the \"good\" range on this page?","options":["0","2","1","3"],"correct":2,"explanation":"Only LCP (2.4 s, under 2.5 s) is good. INP 240 ms is over 200 ms and CLS 0.12 is over 0.1; FCP, TBT and TTFB are not Core Web Vitals.","code":"Lighthouse report: http://localhost:3000/product/42\n  Largest Contentful Paint .... 2.4 s\n  Interaction to Next Paint ... 240 ms\n  Cumulative Layout Shift ..... 0.12\n  First Contentful Paint ...... 0.9 s\n  Total Blocking Time ......... 410 ms\n  Time to First Byte .......... 0.2 s\n  Performance score ........... 64"},
    {"topic":"client-side-performance","section":"Groovy: record server timing as a metric","question":"The 02_search response carries the header in the comment. What does this JSR223 PostProcessor log?","options":["02_search db time 212.7 ms","02_search has no db timing","02_search db time 3 ms","02_search db time 212 ms"],"correct":3,"explanation":"(\\d+) captures digits only, so it stops at the decimal point: 212. The regex starts at \"db;dur=\", so cache's 3.4 is never read.","code":"// Response header of 02_search:\n// Server-Timing: cache;dur=3.4, db;dur=212.7, app;dur=40.1\ndef h = prev.getResponseHeaders()\ndef m = (h =~ /db;dur=(\\d+)/)\nif (m.find()) {\n    log.info(\"${prev.getSampleLabel()} db time ${m.group(1)} ms\")\n} else {\n    log.info(\"${prev.getSampleLabel()} has no db timing\")\n}"},
    {"topic":"client-side-performance","section":"Groovy: record server timing as a metric","question":"For this response, what does the lesson's Server-Timing PostProcessor log?","options":["03_checkout db time 310 ms","03_checkout db time 95 ms","Nothing, because \"db;dur=\" never appears in the header","An error, because the header has a desc field"],"correct":2,"explanation":"The regex needs the literal text db;dur= but this server writes db;desc=\"Postgres\";dur=310, so find() is false and nothing is logged.","code":"// Response headers of 03_checkout:\n// Content-Type: application/json\n// Server-Timing: db;desc=\"Postgres\";dur=310, app;dur=95\ndef h = prev.getResponseHeaders()\ndef m = (h =~ /db;dur=(\\d+)/)\nif (m.find()) {\n    log.info(\"${prev.getSampleLabel()} db time ${m.group(1)} ms\")\n}\n// nothing else runs in this PostProcessor"},
    {"topic":"client-side-performance","section":"Groovy: record server timing as a metric","question":"This response has two Server-Timing headers. What is logged?","options":["01_home db time 40 ms, then 01_home db time 95 ms","01_home db time 95 ms","01_home db time 135 ms","01_home db time 40 ms"],"correct":3,"explanation":"find() is called once, so only the first match (40) is logged. Getting both, or their sum, would need a loop over all matches.","code":"// Response headers of 01_home:\n// Server-Timing: db;dur=40\n// Server-Timing: db;dur=95\n// Cache-Control: max-age=60\ndef h = prev.getResponseHeaders()\ndef m = (h =~ /db;dur=(\\d+)/)\nif (m.find()) {\n    log.info(\"${prev.getSampleLabel()} db time ${m.group(1)} ms\")\n}"},
    {"topic":"client-side-performance","section":"WebDriver Sampler","question":"Loading the page takes 2.1 s and the click takes 0.4 s. About how long is the sample's recorded time?","options":["2.5 s","0.4 s","2.1 s","0 s"],"correct":1,"explanation":"sampleStart() is called after get(), so the page load is outside the measured part; only the find-and-click is timed. The lesson's version starts the timer first and records about 2.5 s.","code":"import org.openqa.selenium.By\n\ndef home = \"http://localhost:3000\"\nWDS.browser.get(home)\nWDS.sampleResult.sampleStart()\nWDS.browser.findElement(By.cssSelector(\"mat-card\")).click()\nWDS.sampleResult.sampleEnd()\n// Page load ............. 2.1 s\n// Find and click ........ 0.4 s\n// Lesson's version starts the timer before browser.get"},
    {"topic":"client-side-performance","section":"WebDriver Sampler","question":"The same run gives these numbers. Which explanation matches the lesson?","options":["JMeter's HTTP samplers don't render pages or run JavaScript; the browser does","The WebDriver Sampler adds about 3 s of overhead, so B is wrong","The 3 browser users overload the server, so their pages are slower","A's samples are cached, so they skip the server entirely"],"correct":0,"explanation":"Protocol samplers only time the response; the browser also downloads, parses, runs JavaScript and renders. That client-side time is what B measures.","code":"Thread Group A: 300 protocol users (HTTP Request samplers)\nThread Group B: 3 browser users (WebDriver Sampler, Chrome)\n\nLabel                        Avg     p95\nA  GET /product/42          180 ms  280 ms\nB  Open product page        3.1 s   3.9 s\n\nServer CPU 41%, DB pool 12/50, no errors\nGenerator CPU 48%"},
    {"topic":"client-side-performance","section":"Hands-on lab: client side under load","question":"Lighthouse ran with no load and again during the 100-user step. What do the numbers show?","options":["Lighthouse is unreliable under load, so only the first run counts","The front end got slower under load, so the bundles need splitting","The server slowed under load; the browser-side work barely changed","Layout shift caused the slowdown, because CLS was measured twice"],"correct":2,"explanation":"TTFB jumps by 2.1 s and LCP by 2.3 s, while TBT (JavaScript work) and CLS are almost unchanged, so the extra time is server time under load, matching the full DB pool.","code":"Lighthouse, home page         No load    100-user step\n  Time to First Byte ........  0.3 s       2.4 s\n  First Contentful Paint ....  0.9 s       3.0 s\n  Largest Contentful Paint ..  1.9 s       4.2 s\n  Total Blocking Time .......  180 ms      190 ms\n  Cumulative Layout Shift ...  0.03        0.03\nJMeter step at 100 users: p95 2.6 s\nServer: DB pool 20/20 at the 100-user step"},
    {"topic":"client-side-performance","section":"Common fixes","question":"Which fix from the lesson targets the biggest problem in these Lighthouse diagnostics?","options":["Resize the images, since they are listed under diagnostics","Defer non-critical scripts and reduce the third-party tags","Add cache headers, since two resources lack a cache policy","Move the site to a CDN, so the server answers faster"],"correct":1,"explanation":"Almost all of the 1.9 s blocking time is third-party JavaScript. Deferring non-critical scripts and cutting tags attacks it directly; the image and cache findings are small.","code":"Lighthouse diagnostics, home page\n  Total Blocking Time ............ 1,900 ms\n  Reduce the impact of third-party code\n    tagmanager.js ...... 1,120 ms main-thread time\n    chat-widget.js ..... 540 ms main-thread time\n    heatmap.js ......... 310 ms main-thread time\n  Properly size images ........... 120 KB savings\n  Serve static assets with an efficient cache policy: 2 resources"},
    {"topic":"client-side-performance","section":"Common fixes","question":"Which fix from the lesson addresses the main problem in this network trace?","options":["Lazy load hero.jpg so it loads after the rest of the page","Defer app.js so the hero image can start downloading first","Minify styles.css and split it into smaller files","Compress and resize hero.jpg to the size it is shown at"],"correct":3,"explanation":"The LCP element is a 4.8 MB image five times wider than it is shown. Compressing and resizing it cuts the 3.2 s download; lazy loading it would make LCP even later.","code":"Network panel, home page (first visit)\n  Name           Type     Size      Time    Notes\n  index.html     doc      18 KB     120 ms\n  app.js         script   410 KB    380 ms\n  hero.jpg       image    4.8 MB    3.2 s   4000x2600, shown at 800x520\n  logo.svg       image    6 KB      40 ms\n  styles.css     style    38 KB     90 ms\nLCP element: hero.jpg\nLCP: 3.6 s"},
    {"topic":"client-side-performance","section":"Common fixes","question":"Lighthouse flags this page's LCP. What is wrong with the markup?","options":["The review images are lazy loaded but should load first","The hero is above the fold and is the LCP element, yet it is lazy loaded","The width and height attributes make the browser wait for the image","WebP images can't be the LCP element, so it should be a JPEG"],"correct":1,"explanation":"The lesson lazy loads below-the-fold content only. Lazy loading the hero, which is visible at once and is the LCP element, delays LCP; the reviews further down are fine to lazy load.","code":"<body>\n  <header class=\"top-bar\">...</header>\n  <main>\n    <img src=\"/img/hero-800.webp\" alt=\"Winter sale\"\n         width=\"800\" height=\"520\" loading=\"lazy\">\n    <h1>Winter sale</h1>\n    <section class=\"reviews\">\n      <img src=\"/img/review-1.webp\" width=\"200\" height=\"200\" loading=\"lazy\">\n      <img src=\"/img/review-2.webp\" width=\"200\" height=\"200\" loading=\"lazy\">\n    </section>\n  </main>\n</body>"},
    {"topic":"client-side-performance","section":"Common fixes","question":"Repeat visits download app.js and styles.css again every time. Which fix from the lesson applies?","options":["Minify the files, because they are downloaded twice","Lazy load the script so it is fetched after the page","Set cache headers so the versioned files are cached","Reduce third-party tags, since they block the cache"],"correct":2,"explanation":"no-store tells the browser never to keep the files. These files have a version hash in their name, so long cache headers are safe and repeat visits skip the download.","code":"GET /static/app.4f9c2a.js        200  412 KB\n  Cache-Control: no-store\n  ETag: (none)\nGET /static/styles.81b0e3.css    200   38 KB\n  Cache-Control: no-store\nGET /index.html                  200   18 KB\n  Cache-Control: no-cache\nSecond visit: same three downloads, same sizes"},
    {"topic":"client-side-performance","section":"Why should you know this?","question":"In this navigation timing, what share of the user's wait is server time, and where should most of the effort go?","options":["About 85%; tune the server first","About 35%; split the work evenly","About 50%; server and browser are equal","About 9%; most of the wait is browser work"],"correct":3,"explanation":"350 ÷ 4,100 ≈ 8.5%. As the lesson says, server time is often under 20% of the wait; the rest is downloading, parsing, running JavaScript and rendering.","code":"Navigation timing, product page (one user, no load)\n  Request sent ............... 0 ms\n  Time to First Byte ......... 350 ms   (server done)\n  HTML downloaded ............ 420 ms\n  CSS and JS parsed .......... 1,600 ms\n  JavaScript executed ........ 2,900 ms\n  Largest Contentful Paint ... 3,700 ms\n  Page fully usable .......... 4,100 ms"},
    {"topic":"client-side-performance","section":"Lighthouse and Core Web Vitals","question":"A user clicks \"Add to cart\" and the page reacts only after this handler finishes. Which Core Web Vital suffers?","options":["LCP, because the cart total is the largest element","INP, because the next paint comes about 490 ms after the click","CLS, because the prices change after the click","TTFB, because the handler talks to the server"],"correct":1,"explanation":"Interaction to Next Paint measures the time from an interaction to the next paint; 490 ms is well over the 200 ms \"good\" limit. Splitting or deferring the JavaScript work helps.","code":"Performance panel, click on \"Add to cart\"\n  Input delay ................ 30 ms\n  Event handler (cart.js) .... 420 ms  long task\n    recalculatePrices() ...... 310 ms\n    renderRecommendations() .. 110 ms\n  Presentation delay ......... 40 ms\n  Next paint after click ..... 490 ms\nOther runs show the same"},
    {"topic":"client-side-performance","section":"Lighthouse and Core Web Vitals","question":"Which Core Web Vital does this filmstrip describe?","options":["LCP, because the hero image arrives at 1.4 s","INP, because users tap the wrong link","CLS, because visible content jumps when the banner loads","TTFB, because the banner comes from a third party"],"correct":2,"explanation":"Cumulative Layout Shift measures visible content moving after it is shown. The late banner pushes the text down (the overlay cookie bar does not); reducing third-party tags is one of the lesson's fixes.","code":"Filmstrip, article page (mobile)\n  0.8 s  headline and first paragraph visible\n  1.4 s  hero image visible\n  2.6 s  promo banner from a third-party tag appears at the top\n  2.6 s  headline and text jump down by 180 px\n  3.0 s  cookie bar slides in at the bottom (overlay, no shift)\n  3.4 s  page stable\nUsers report tapping the wrong link while reading"},
    {"topic":"client-side-performance","section":"WebDriver Sampler","question":"This WebDriver Sampler script uses the JavaScript style of older plugin versions. Which statement is correct?","options":["It runs without a browser, because WebDriver is simulated","Older plugin versions use JavaScript; newer ones also support Groovy","It measures the server response only, like an HTTP Request","It must run in a JSR223 Sampler, not in the WebDriver Sampler"],"correct":1,"explanation":"The WebDriver Sampler drives a real browser through Selenium. Newer plugin versions support Groovy, older ones use JavaScript; both time the real page between sampleStart and sampleEnd.","code":"var pkg = JavaImporter(org.openqa.selenium)\n\nWDS.sampleResult.sampleStart()\nWDS.browser.get('http://localhost:3000')\nvar card = WDS.browser.findElement(pkg.By.cssSelector('mat-card'))\ncard.click()\nWDS.sampleResult.sampleEnd()\n\n// The lesson's version of this test is written in Groovy"},
    {"topic":"client-side-performance","section":"Common fixes","question":"Which pair of fixes from the lesson fits this bundle report?","options":["Minify the JavaScript and split the bundle by page","Lazy load the images and use a CDN for main.js","Compress the images and add cache headers to them","Reduce third-party tags and defer the cookie bar"],"correct":0,"explanation":"One unminified 2.9 MB bundle makes every page download and parse admin and chart code it never uses. Minifying and splitting the bundle is the lesson's fix.","code":"Build output (production)\n  main.js ........ 2.9 MB  (not minified, one file)\n    admin-dashboard ..... 1.1 MB  (used only on /admin)\n    charts library ...... 0.7 MB  (used only on /reports)\n    shop pages .......... 0.6 MB\n    vendor utilities .... 0.5 MB\nEvery page downloads main.js\nTotal Blocking Time on the home page: 1,300 ms"},
    {"topic":"client-side-performance","section":"Common fixes","question":"Which fix from the lesson fits this timing table?","options":["Lazy load all images for visitors outside Europe","Serve the static assets from a CDN close to the users","Minify the JavaScript bundle for far-away visitors","Defer the third-party tags only for Asian visitors"],"correct":1,"explanation":"The files are already small and cacheable; the delay grows with distance from the single origin. A CDN serves them from locations near the users.","code":"Static assets, same files, from one origin in Frankfurt\n  Visitor location   TTFB (static)   LCP\n  Frankfurt              40 ms        1.6 s\n  London                 70 ms        1.8 s\n  New York              260 ms        2.9 s\n  Singapore             910 ms        4.4 s\n  Sydney              1,050 ms        4.9 s\nImages already compressed, cache headers already set"},
    {"topic":"client-side-performance","section":"WebDriver Sampler","question":"Why does this plan use only 3 browser users next to 300 protocol users?","options":["The plugin allows at most 3 browser users per test plan","Browser users create most of the load, so 3 equal 300 protocol users","A few real browsers measure page time while protocol users make the load","Protocol users can't run at the same time as browser users"],"correct":2,"explanation":"The lesson runs a few browser users alongside hundreds of protocol users: the protocol users generate the load cheaply and the browsers measure real page time under it. Three browsers already cost 17% CPU.","code":"Test Plan: shop under load\n  Thread Group \"protocol\" ... 300 users, HTTP Request samplers\n  Thread Group \"browser\" .... 3 users, WebDriver Sampler (Chrome)\n    home -> product page, timed with sampleStart / sampleEnd\n\nGenerator: c6i.xlarge, 4 vCPU, 8 GB\n  CPU with protocol users only ..... 35%\n  CPU with 3 browsers added ........ 52%"},
    {"topic":"client-side-performance","section":"Interview questions","question":"JMeter shows 300 ms responses but users say the page takes 4 seconds. Which explanation is right?","options":["JMeter's clock is wrong under load, so its numbers are too low","The users' Wi-Fi is slow, so their numbers can be ignored","JMeter does not render pages or run JavaScript like a browser","The server answers JMeter faster because it is on the same LAN"],"correct":2,"explanation":"JMeter measures the server response. Everything the browser does afterwards (download, parse, JavaScript, render) is invisible to protocol-level tests."},
    {"topic":"client-side-performance","section":"Interview questions","question":"Which pair correctly separates server-side from client-side performance?","options":["Server-side: Lighthouse score; client-side: JMeter p95","Server-side: page render time; client-side: the database query time","Server-side: TTFB only; client-side: CPU and memory of the server","Server-side: time to produce the response; client-side: browser work after"],"correct":3,"explanation":"Server-side is the time to produce the response under load; client-side is what the browser does after (download, parse, JavaScript, render), measured with Lighthouse and Core Web Vitals."},
    {"topic":"client-side-performance","section":"Lighthouse and Core Web Vitals","question":"Which statement about Core Web Vitals thresholds is FALSE?","options":["TBT is good under 2.5 s","INP is good under 200 ms","CLS is good under 0.1","LCP is good under 2.5 s"],"correct":0,"explanation":"The three Core Web Vitals are LCP (under 2.5 s), INP (under 200 ms) and CLS (under 0.1). Total Blocking Time is a metric to watch, not a Core Web Vital, and 2.5 s of blocking would be very poor."},
    {"topic":"client-side-performance","section":"Why should you know this?","question":"A marketing tag adds two seconds to every page, yet the JMeter load test is green. Why did only Lighthouse reveal it?","options":["The tag only loads when more than 100 users are active","JMeter averages away the two seconds across all requests","Lighthouse runs on a faster machine than the JMeter generator","JMeter doesn't run the page's JavaScript, so the tag never executes"],"correct":3,"explanation":"Protocol-level tests never run the page's scripts, so third-party tags cost them nothing. Lighthouse loads the page in a real browser and shows the cost."},
    {"topic":"client-side-performance","section":"Hands-on lab: client side under load","question":"What does the lab compare in step 3?","options":["A WebDriver Sampler's page time with the protocol-level time","Lighthouse scores of the home page on two different days","LCP with no load against LCP during the 150-user step","The HTML report's p95 with the Grafana dashboard's p95"],"correct":0,"explanation":"Step 3 adds a WebDriver Sampler with 2 browser users timing home to product and compares that real page time with the protocol-level time for the same flow."},
    {"topic":"client-side-performance","section":"WebDriver Sampler","question":"Which statement about the WebDriver Sampler is correct?","options":["It drives a real browser through Selenium inside JMeter","It measures only the server's response, like a protocol sampler","It replaces the HTTP Request sampler for every load test","It runs Lighthouse audits for each virtual user automatically"],"correct":0,"explanation":"The plugin drives a real browser (Selenium) inside JMeter, so it can measure real page time under load. It is used for a few users next to protocol users."},
    {"topic":"client-side-performance","section":"Common fixes","question":"Which statement about the lesson's common fixes is FALSE?","options":["Lazy loading the LCP image makes LCP faster","A CDN brings static files closer to users","Deferring non-critical scripts frees the main thread","Lazy loading suits images below the fold"],"correct":0,"explanation":"The lesson lazy loads below-the-fold content. The LCP image is visible straight away, so lazy loading it delays the very paint LCP measures."},
    {"topic":"client-side-performance","section":"Lighthouse and Core Web Vitals","question":"Besides the three Core Web Vitals, which metrics does the lesson say to also watch?","options":["p90, p95 and p99 from the HTML report","TTFB, FCP and Total Blocking Time","Heap after GC, GC pauses and thread count","Throughput, error rate and active threads"],"correct":1,"explanation":"Lighthouse also reports Time to First Byte, First Contentful Paint and Total Blocking Time, which help explain LCP and INP. The other lists are server-side or JMeter metrics."},
    {"topic":"client-side-performance","section":"Groovy: record server timing as a metric","question":"Why does the lesson read a Server-Timing header in a JSR223 PostProcessor?","options":["To make JMeter render the page like a browser does","To log how much of each request's time was database time","To turn the header into a Core Web Vital for Lighthouse","To fail the sample whenever the header is present"],"correct":1,"explanation":"If the app sends Server-Timing: db;dur=123, the PostProcessor pulls out the database time per request, splitting server time without an APM tool."},
    {"topic":"client-side-performance","section":"Why should you know this?","question":"A team only runs JMeter and wants to know real page times under load. What does the lesson suggest?","options":["Raise the JMeter user count until page times match users' reports","Replace all protocol users with browser users for the whole test","Add a Duration Assertion of 4 s to every HTTP Request","Run a few browser users alongside hundreds of protocol users"],"correct":3,"explanation":"The lesson's use case 3: a few WebDriver browser users measure real page time while hundreds of protocol users generate the load."},
    {"topic":"client-side-performance","section":"Common fixes","question":"First Contentful Paint is late and Total Blocking Time is high. Which change from the lesson fits this page head best?","options":["Defer non-critical scripts and drop unneeded tags","Resize the stylesheet's background images","Lazy load every image on the page","Move site.css to the bottom of the body"],"correct":0,"explanation":"Five scripts load and run before anything is painted, four of them non-critical (chat, ads, heatmap, analytics). Deferring them and cutting third-party tags is the lesson's fix.","code":"<head>\n  <link rel=\"stylesheet\" href=\"/css/site.css\">\n  <script src=\"/js/app.js\"></script>\n  <script src=\"https://chat.vendor.test/widget.js\"></script>\n  <script src=\"https://ads.vendor.test/tag.js\"></script>\n  <script src=\"https://heatmap.vendor.test/rec.js\"></script>\n  <script src=\"/js/analytics.js\"></script>\n  <title>Shop</title>\n</head>"},
  ] as MasterSeedQuestion[]).map(retireFirst(120)),
};
