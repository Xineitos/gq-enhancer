import type { MasterPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "jmeter-performance",
  "domain": "apis-ci-and-monitoring",
  "idPrefix": "jm.m.api",
  "questions": [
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
    }
  ]
};
