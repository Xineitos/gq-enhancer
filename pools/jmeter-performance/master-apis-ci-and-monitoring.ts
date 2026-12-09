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
      "options": [
        "Content-Type: application/json",
        "Accept-Language: en",
        "Cache-Control: none",
        "No header"
      ],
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
      "options": [
        "Add it in Parameters (or ?page=2 in the path) for a GET",
        "Body Data for GET always",
        "Header only",
        "Cookie"
      ],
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
      "options": [
        "Body Data",
        "Headers only",
        "Files Upload with the parameter name and MIME type",
        "Not possible"
      ],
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
      "options": [
        "Hard-code a token forever",
        "Skip auth",
        "Use cookies only",
        "Call /auth once, extract the token, send Authorization: Bearer ${token}"
      ],
      "correct": 3,
      "explanation": "Token flow."
    },
    {
      "topic": "api-performance-testing",
      "section": "Authentication patterns",
      "question": "Token expires every 15 minutes in a 1-hour test. What do you do?",
      "options": [
        "Ignore failures",
        "Shorten the test only",
        "Refresh the token when it expires (If Controller on time or 401)",
        "Use one token"
      ],
      "correct": 2,
      "explanation": "Refresh."
    },
    {
      "topic": "api-performance-testing",
      "section": "Authentication patterns",
      "question": "Which element handles Basic auth for many URLs?",
      "options": [
        "Cookie Manager",
        "Timer",
        "Listener",
        "HTTP Authorization Manager"
      ],
      "correct": 3,
      "explanation": "Auth manager."
    },
    {
      "topic": "api-performance-testing",
      "section": "Authentication patterns",
      "question": "OAuth2 client credentials flow needs what in JMeter?",
      "options": [
        "Browser login",
        "Nothing",
        "A POST to the token endpoint with client_id and client_secret, then extract access_token",
        "SSH keys"
      ],
      "correct": 2,
      "explanation": "OAuth."
    },
    {
      "topic": "api-performance-testing",
      "section": "Authentication patterns",
      "question": "Where should client secrets come from in a pipeline?",
      "options": [
        "Hard-coded in JMX on GitHub",
        "Public CSV",
        "Environment variables or CI secrets passed as properties",
        "Comments"
      ],
      "correct": 2,
      "explanation": "Secret handling."
    },
    {
      "topic": "api-performance-testing",
      "section": "Assertions and chaining",
      "question": "Assert the JSON field status equals 'CREATED'. Which element?",
      "options": [
        "JSON Assertion with path $.status and expected value",
        "Duration Assertion",
        "Size Assertion",
        "Constant Timer"
      ],
      "correct": 0,
      "explanation": "JSON assertion."
    },
    {
      "topic": "api-performance-testing",
      "section": "Assertions and chaining",
      "question": "Fail requests slower than 2 s. Which assertion?",
      "options": [
        "Size Assertion",
        "XPath Assertion",
        "Duration Assertion 2000 ms",
        "MD5 Assertion"
      ],
      "correct": 2,
      "explanation": "Time limit."
    },
    {
      "topic": "api-performance-testing",
      "section": "Assertions and chaining",
      "question": "API returns 200 with an error message in the body. What catches it?",
      "options": [
        "Status code check only",
        "Timer",
        "Nothing",
        "A Response or JSON Assertion on the body"
      ],
      "correct": 3,
      "explanation": "Body check."
    },
    {
      "topic": "api-performance-testing",
      "section": "Assertions and chaining",
      "question": "Create an order then fetch it. How is it chained?",
      "options": [
        "Extract orderId from the create response, use ${orderId} in the GET path",
        "Hard-code the ID",
        "Random ID",
        "Fetch all orders"
      ],
      "correct": 0,
      "explanation": "Chaining."
    },
    {
      "topic": "api-performance-testing",
      "section": "Assertions and chaining",
      "question": "Expect 201 instead of 200 for create. How?",
      "options": [
        "Response Assertion on Response Code equals 201",
        "Default success",
        "Duration Assertion",
        "Ignore"
      ],
      "correct": 0,
      "explanation": "Status."
    },
    {
      "topic": "api-performance-testing",
      "section": "Assertions and chaining",
      "question": "Should every API step assert something?",
      "options": [
        "No",
        "Only the last",
        "Only failures",
        "Yes, at least status and a key field"
      ],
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
      "options": [
        "JMS Publisher/Subscriber",
        "JDBC",
        "LDAP",
        "FTP"
      ],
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
      "options": [
        "JDBC Connection Configuration",
        "CSV only",
        "Cookie Manager",
        "Header Manager"
      ],
      "correct": 0,
      "explanation": "Connection pool."
    },
    {
      "topic": "api-performance-testing",
      "section": "Other protocols to know",
      "question": "GraphQL APIs in JMeter are tested how?",
      "options": [
        "JDBC",
        "SMTP",
        "Impossible",
        "HTTP Request (or GraphQL HTTP Request) posting query JSON"
      ],
      "correct": 3,
      "explanation": "GraphQL."
    },
    {
      "topic": "api-performance-testing",
      "section": "Interview questions",
      "question": "Interviewer: how do you test a REST API that needs login?",
      "options": [
        "Skip login",
        "Hard-code",
        "Login request, extract token, header manager with Bearer token, assertions",
        "Browser only"
      ],
      "correct": 2,
      "explanation": "Flow."
    },
    {
      "topic": "api-performance-testing",
      "section": "Interview questions",
      "question": "Interviewer: how do you validate an API response under load?",
      "options": [
        "Look at one response",
        "Assertions on status, key JSON fields and response time",
        "No validation",
        "Count bytes only"
      ],
      "correct": 1,
      "explanation": "Validation."
    },
    {
      "topic": "api-performance-testing",
      "section": "Interview questions",
      "question": "Interviewer: API rate limits return 429. What does it mean for your test?",
      "options": [
        "Server healthy",
        "Script perfect",
        "Ignore",
        "You've hit throttling; adjust load or coordinate limits with the team"
      ],
      "correct": 3,
      "explanation": "Rate limit."
    },
    {
      "topic": "api-performance-testing",
      "section": "Interview questions",
      "question": "Interviewer: how do you avoid creating junk data in shared environments?",
      "options": [
        "Ignore",
        "Use test accounts and clean up via tearDown or API deletes",
        "Use production",
        "Delete the DB"
      ],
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
      "options": [
        "Slower tests",
        "Required for GET only",
        "No reason",
        "Reuses connections like real clients"
      ],
      "correct": 3,
      "explanation": "Connection reuse."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "How performance fits in a pipeline",
      "question": "Which test runs on every pull request?",
      "options": [
        "A 24-hour soak",
        "A short smoke performance test with key APIs",
        "Full stress test",
        "Nothing"
      ],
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
      "options": [
        "Fails the build when NFRs are breached",
        "Deploys faster",
        "Adds users",
        "Formats code"
      ],
      "correct": 0,
      "explanation": "Gate."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "How performance fits in a pipeline",
      "question": "Why compare against a baseline in CI?",
      "options": [
        "To catch regressions from one build to the next",
        "To make graphs",
        "Required by GitHub",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Regression."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "How performance fits in a pipeline",
      "question": "Where should CI performance tests run?",
      "options": [
        "Production at peak",
        "Against a stable, production-like test environment",
        "A random laptop",
        "Nowhere"
      ],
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
      "options": [
        "pull_request",
        "schedule with a cron expression",
        "release",
        "fork"
      ],
      "correct": 1,
      "explanation": "Nightly."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "GitHub Actions example",
      "question": "How do you keep the HTML report from a run?",
      "options": [
        "Commit to main",
        "Email",
        "Delete",
        "Upload it with actions/upload-artifact"
      ],
      "correct": 3,
      "explanation": "Artifacts."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "GitHub Actions example",
      "question": "How do you install JMeter in a workflow?",
      "options": [
        "It's preinstalled always",
        "pip install jmeter",
        "Download and unzip the release (or use a container image)",
        "Not possible"
      ],
      "correct": 2,
      "explanation": "Setup."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "GitHub Actions example",
      "question": "How do you pass users=20 to JMeter in the workflow?",
      "options": [
        "jmeter -n -t plan.jmx -Jusers=20",
        "export users",
        "--users 20",
        "-u 20"
      ],
      "correct": 0,
      "explanation": "Properties."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "GitHub Actions example",
      "question": "Where should the target URL live for the workflow?",
      "options": [
        "Hard-coded in JMX",
        "README",
        "Repository variable or secret passed as -Jhost",
        "Commit message"
      ],
      "correct": 2,
      "explanation": "Config."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "The NFR gate script",
      "question": "What does the gate script read?",
      "options": [
        "The JMX",
        "The Dockerfile",
        "The README",
        "The results JTL (or statistics.json)"
      ],
      "correct": 3,
      "explanation": "Input."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "The NFR gate script",
      "question": "Gate rule: p95 over 800 ms. What should the script do?",
      "options": [
        "Print and pass",
        "Restart JMeter",
        "Delete results",
        "Exit with non-zero code to fail the job"
      ],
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
      "options": [
        "So developers see what failed without opening reports",
        "Required",
        "To slow CI",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Feedback."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "Hands-on lab: API load test plus a pipeline gate",
      "question": "Lab steps in order?",
      "options": [
        "Deploy first",
        "Write report first",
        "Write API test, run in CLI, parse results, fail build on breach",
        "Only GUI run"
      ],
      "correct": 2,
      "explanation": "Order."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "Hands-on lab: API load test plus a pipeline gate",
      "question": "How do you prove the gate works?",
      "options": [
        "Lower the threshold to force a failure and see the job fail",
        "Trust it",
        "Delete the gate",
        "Skip"
      ],
      "correct": 0,
      "explanation": "Test the gate."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "Hands-on lab: API load test plus a pipeline gate",
      "question": "Pipeline log shows 'p95 1200 > 800'. What happens?",
      "options": [
        "Merge continues",
        "Nothing",
        "The job fails and the PR is blocked",
        "Users added"
      ],
      "correct": 2,
      "explanation": "Gate action."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "Interview questions",
      "question": "Interviewer: how do you add performance testing to CI/CD?",
      "options": [
        "Only manual tests",
        "Only in production",
        "Not possible",
        "Short smoke tests on PRs, nightly full tests, automatic NFR gates and stored reports"
      ],
      "correct": 3,
      "explanation": "Strategy."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "Interview questions",
      "question": "Interviewer: why not run full load tests on every commit?",
      "options": [
        "They're cheap",
        "Required",
        "No reason",
        "Too slow and costly; use short checks per commit and full tests on a schedule"
      ],
      "correct": 3,
      "explanation": "Balance."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "Interview questions",
      "question": "Interviewer: what makes CI performance results noisy?",
      "options": [
        "Using CLI",
        "Using JTL",
        "Shared or changing environments and inconsistent data",
        "Gates"
      ],
      "correct": 2,
      "explanation": "Stability."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "Interview questions",
      "question": "Interviewer: what tools besides GitHub Actions run JMeter in CI?",
      "options": [
        "Excel",
        "Photoshop",
        "Slack",
        "Jenkins, GitLab CI, Azure DevOps"
      ],
      "correct": 3,
      "explanation": "CI tools."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "How performance fits in a pipeline",
      "question": "Where can results also be pushed for trends across builds?",
      "options": [
        "Nowhere",
        "Only email",
        "InfluxDB/Grafana or a test results dashboard",
        "Printer"
      ],
      "correct": 2,
      "explanation": "Trends."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "GitHub Actions example",
      "question": "Which runner is commonly used for JMeter jobs?",
      "options": [
        "windows-xp",
        "macOS 9",
        "ubuntu-latest with Java installed",
        "None"
      ],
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
      "options": [
        "No",
        "Yes, use if: always() so the evidence is kept",
        "Only on success",
        "Never upload"
      ],
      "correct": 1,
      "explanation": "Evidence."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "How performance fits in a pipeline",
      "question": "Shift-left performance means what?",
      "options": [
        "Testing only after release",
        "Moving servers left",
        "Testing performance earlier in development",
        "Skipping tests"
      ],
      "correct": 2,
      "explanation": "Early."
    },
    {
      "topic": "performance-testing-in-ci-cd",
      "section": "The NFR gate script",
      "question": "Gate reads the JTL and computes p95. What must the JTL include?",
      "options": [
        "Screenshots",
        "Elapsed time per sample (CSV)",
        "Request bodies only",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Data."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Server-side metrics to watch",
      "question": "Which server metrics do you watch during a test?",
      "options": [
        "Only colours",
        "Only logs size",
        "Nothing",
        "CPU, memory, disk I/O, network, threads and DB connections"
      ],
      "correct": 3,
      "explanation": "Resources."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Server-side metrics to watch",
      "question": "CPU stays at 100% while throughput plateaus. Likely bottleneck?",
      "options": [
        "Network idle",
        "Client too fast",
        "Nothing",
        "CPU-bound application server"
      ],
      "correct": 3,
      "explanation": "CPU saturation."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Server-side metrics to watch",
      "question": "DB connection pool is maxed out and requests wait. What do you see?",
      "options": [
        "Lower response times",
        "Higher throughput",
        "Nothing",
        "Rising response times with idle CPU"
      ],
      "correct": 3,
      "explanation": "Pool bottleneck."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Server-side metrics to watch",
      "question": "Load average on Linux tells you what?",
      "options": [
        "Disk size",
        "Memory size",
        "How many processes are running or waiting for CPU",
        "Network speed"
      ],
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
      "options": [
        "ls",
        "cat",
        "top (or htop)",
        "pwd"
      ],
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
      "options": [
        "df -h",
        "uname",
        "ping",
        "free -m (or vmstat)"
      ],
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
      "options": [
        "They replace JMeter",
        "They show slow code paths, DB calls and traces under load",
        "They create load",
        "No help"
      ],
      "correct": 1,
      "explanation": "Root cause."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Live results with InfluxDB and Grafana",
      "question": "Which JMeter element sends metrics to InfluxDB?",
      "options": [
        "Simple Data Writer",
        "View Results Tree",
        "Aggregate Report",
        "Backend Listener (InfluxDB client)"
      ],
      "correct": 3,
      "explanation": "Streaming."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Live results with InfluxDB and Grafana",
      "question": "What does Grafana do in this setup?",
      "options": [
        "Visualises live JMeter and server metrics",
        "Generates load",
        "Stores JMX",
        "Runs Java"
      ],
      "correct": 0,
      "explanation": "Dashboards."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Live results with InfluxDB and Grafana",
      "question": "Why watch results live instead of only at the end?",
      "options": [
        "No reason",
        "Required",
        "Stop bad tests early and spot issues as they start",
        "Reports break"
      ],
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
      "options": [
        "APDEX table",
        "Request summary pie",
        "Transactions per second over time",
        "Errors list"
      ],
      "correct": 2,
      "explanation": "Throughput graph."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Reading the HTML report",
      "question": "Which graph helps relate active users to response times?",
      "options": [
        "Response Time vs Threads (or Active Threads over time)",
        "Bytes throughput only",
        "Latency vs request",
        "None"
      ],
      "correct": 0,
      "explanation": "Concurrency."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Reading the HTML report",
      "question": "Top 5 errors by sampler shows what?",
      "options": [
        "Which requests failed most and with which messages",
        "Fastest samplers",
        "Heap size",
        "CPU"
      ],
      "correct": 0,
      "explanation": "Error triage."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Reading the HTML report",
      "question": "Response time percentiles over time show spikes every 10 minutes. Possible cause?",
      "options": [
        "JMeter version",
        "Scheduled jobs or GC pauses on the server",
        "Report theme",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Periodic spikes."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "The classic bottleneck pattern",
      "question": "Classic bottleneck pattern?",
      "options": [
        "Throughput rises forever",
        "Throughput flattens while response time and errors rise as load grows",
        "Response time drops",
        "Errors vanish"
      ],
      "correct": 1,
      "explanation": "Knee point."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "The classic bottleneck pattern",
      "question": "Where is the 'knee' in a load curve?",
      "options": [
        "The load level where response time starts rising sharply",
        "The start of the test",
        "The end of ramp-down",
        "Nowhere"
      ],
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
      "options": [
        "Confirm the load generator isn't the bottleneck",
        "Blame the database",
        "Rerun with more users",
        "Delete results"
      ],
      "correct": 0,
      "explanation": "Validate client."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Analysis method",
      "question": "How do you correlate client and server data?",
      "options": [
        "Ignore servers",
        "Look at one number",
        "Guess",
        "Line up test timeline with server metrics and APM traces"
      ],
      "correct": 3,
      "explanation": "Correlation."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Analysis method",
      "question": "Change one thing between runs. Why?",
      "options": [
        "Faster",
        "Required",
        "No reason",
        "So you know which change caused the difference"
      ],
      "correct": 3,
      "explanation": "Scientific method."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Hands-on lab: full picture test",
      "question": "Lab output should include what?",
      "options": [
        "Only screenshots",
        "JMeter results, server metrics and a written conclusion",
        "Only JMX",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Full picture."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Hands-on lab: full picture test",
      "question": "During the lab, CPU is low but response time is high. Where do you look next?",
      "options": [
        "CPU again",
        "JMeter theme",
        "Nothing",
        "DB, locks, thread pools and external calls"
      ],
      "correct": 3,
      "explanation": "Waiting not working."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Interview questions",
      "question": "Interviewer: how do you identify a bottleneck?",
      "options": [
        "Guess",
        "Run once",
        "Look at averages only",
        "Increase load step by step and correlate response time with server metrics and traces"
      ],
      "correct": 3,
      "explanation": "Method."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Interview questions",
      "question": "Interviewer: response time rises but CPU is 30%. What could it be?",
      "options": [
        "CPU bound",
        "Nothing",
        "Lock contention, slow DB queries, connection or thread pool limits",
        "Network always"
      ],
      "correct": 2,
      "explanation": "Diagnosis."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Interview questions",
      "question": "Interviewer: how do you know JMeter itself isn't the bottleneck?",
      "options": [
        "Trust it",
        "Use GUI",
        "Add listeners",
        "Monitor the load generator's CPU, memory and network"
      ],
      "correct": 3,
      "explanation": "Client check."
    },
    {
      "topic": "server-monitoring-and-bottleneck-analysis",
      "section": "Interview questions",
      "question": "Interviewer: what's in a good performance test report?",
      "options": [
        "Only charts",
        "Only pass/fail",
        "Goals, setup, results vs NFRs, bottlenecks, evidence and recommendations",
        "Raw JTL"
      ],
      "correct": 2,
      "explanation": "Report."
    },
    {
      "topic": "client-side-performance",
      "section": "Why should you know this?",
      "question": "Server API returns in 200 ms but the page takes 6 s. Where's the time?",
      "options": [
        "Client side: downloading, parsing and rendering assets",
        "Server only",
        "JMeter error",
        "Network idle"
      ],
      "correct": 0,
      "explanation": "Front-end time."
    },
    {
      "topic": "client-side-performance",
      "section": "Why should you know this?",
      "question": "Why can't JMeter measure page render time?",
      "options": [
        "It can easily",
        "It needs more heap",
        "Only in GUI",
        "It doesn't execute JavaScript or render pages"
      ],
      "correct": 3,
      "explanation": "Protocol tool."
    },
    {
      "topic": "client-side-performance",
      "section": "Lighthouse and Core Web Vitals",
      "question": "Which metric measures when the main content becomes visible?",
      "options": [
        "CLS",
        "Largest Contentful Paint (LCP)",
        "INP",
        "TTFB only"
      ],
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
      "options": [
        "Cumulative Layout Shift (CLS)",
        "LCP",
        "INP",
        "FCP"
      ],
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
      "options": [
        "LCP",
        "Interaction to Next Paint (INP)",
        "CLS",
        "TTFB"
      ],
      "correct": 1,
      "explanation": "Responsiveness."
    },
    {
      "topic": "client-side-performance",
      "section": "Lighthouse and Core Web Vitals",
      "question": "Good INP target?",
      "options": [
        "5 s",
        "200 ms or less",
        "2 s",
        "50 s"
      ],
      "correct": 1,
      "explanation": "Threshold."
    },
    {
      "topic": "client-side-performance",
      "section": "Lighthouse and Core Web Vitals",
      "question": "Where can you run Lighthouse?",
      "options": [
        "Only JMeter",
        "Only Excel",
        "Chrome DevTools, CLI or PageSpeed Insights",
        "Only on servers"
      ],
      "correct": 2,
      "explanation": "Tooling."
    },
    {
      "topic": "client-side-performance",
      "section": "Lighthouse and Core Web Vitals",
      "question": "Lighthouse lab data vs field data?",
      "options": [
        "Lab is a simulated run; field is from real users",
        "Same",
        "Field is simulated",
        "Lab is real users"
      ],
      "correct": 0,
      "explanation": "Difference."
    },
    {
      "topic": "client-side-performance",
      "section": "Common fixes",
      "question": "Large hero image slows LCP. Fix?",
      "options": [
        "Add more images",
        "Compress, resize and serve modern formats like WebP/AVIF",
        "Increase heap",
        "Remove CSS"
      ],
      "correct": 1,
      "explanation": "Image optimisation."
    },
    {
      "topic": "client-side-performance",
      "section": "Common fixes",
      "question": "Ads load and push content down. Fix for CLS?",
      "options": [
        "Load ads later without space",
        "Add animations",
        "Nothing",
        "Reserve space with width/height or aspect ratio"
      ],
      "correct": 3,
      "explanation": "Reserve space."
    },
    {
      "topic": "client-side-performance",
      "section": "Common fixes",
      "question": "Long JavaScript tasks block clicks. Fix for INP?",
      "options": [
        "Add more JS",
        "Use bigger fonts",
        "Split long tasks and defer non-critical JS",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Main thread."
    },
    {
      "topic": "client-side-performance",
      "section": "Common fixes",
      "question": "Render-blocking CSS and JS in head. Fix?",
      "options": [
        "Inline critical CSS and defer or async scripts",
        "Move more to head",
        "Duplicate files",
        "Nothing"
      ],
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
      "options": [
        "Loads off-screen images only when needed",
        "Loads all at once",
        "Deletes images",
        "Blurs images"
      ],
      "correct": 0,
      "explanation": "Deferred loading."
    },
    {
      "topic": "client-side-performance",
      "section": "WebDriver Sampler",
      "question": "Which JMeter plugin drives a real browser?",
      "options": [
        "JDBC Request",
        "WebDriver Sampler (Selenium)",
        "FTP Request",
        "TCP Sampler"
      ],
      "correct": 1,
      "explanation": "Browser."
    },
    {
      "topic": "client-side-performance",
      "section": "WebDriver Sampler",
      "question": "Why run only a few WebDriver users?",
      "options": [
        "Real browsers use lots of CPU and memory",
        "License limits",
        "They're faster",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Resource heavy."
    },
    {
      "topic": "client-side-performance",
      "section": "WebDriver Sampler",
      "question": "Typical hybrid test design?",
      "options": [
        "Only WebDriver",
        "Only HTTP with no browser",
        "Many HTTP threads for load plus a few WebDriver threads for user experience",
        "No load"
      ],
      "correct": 2,
      "explanation": "Hybrid."
    },
    {
      "topic": "client-side-performance",
      "section": "WebDriver Sampler",
      "question": "Which config element sets up the browser for WebDriver Sampler?",
      "options": [
        "CSV Data Set",
        "Cookie Manager",
        "Chrome (or Firefox) Driver Config",
        "Header Manager"
      ],
      "correct": 2,
      "explanation": "Driver config."
    },
    {
      "topic": "client-side-performance",
      "section": "Groovy: record server timing as a metric",
      "question": "Server-Timing header lists db;dur=120. How can Groovy use it?",
      "options": [
        "Ignore it",
        "Parse the header and add it as a custom metric or sub-result",
        "It's invalid",
        "Only browsers read it"
      ],
      "correct": 1,
      "explanation": "Server timing."
    },
    {
      "topic": "client-side-performance",
      "section": "Groovy: record server timing as a metric",
      "question": "Groovy: read a response header?",
      "options": [
        "vars.headers",
        "log.headers",
        "prev.getResponseHeaders()",
        "ctx.header()"
      ],
      "correct": 2,
      "explanation": "Headers."
    },
    {
      "topic": "client-side-performance",
      "section": "Hands-on lab: client side under load",
      "question": "Lab: what do you measure while JMeter applies load?",
      "options": [
        "Lighthouse or WebDriver page timings on the same pages",
        "Nothing",
        "Only CPU",
        "Only logs"
      ],
      "correct": 0,
      "explanation": "Front end under load."
    },
    {
      "topic": "client-side-performance",
      "section": "Hands-on lab: client side under load",
      "question": "Lab result: LCP grows from 2 s to 5 s under load. What does it show?",
      "options": [
        "No relation",
        "Front end got faster",
        "Server slowness under load hurts user experience",
        "Lighthouse broken"
      ],
      "correct": 2,
      "explanation": "Combined view."
    },
    {
      "topic": "client-side-performance",
      "section": "Interview questions",
      "question": "Interviewer: how do you test client-side performance?",
      "options": [
        "Only JMeter HTTP",
        "Only CPU graphs",
        "Not possible",
        "Lighthouse, Core Web Vitals, WebDriver timings and field data (RUM)"
      ],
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
      "options": [
        "JMeter renders pages",
        "No reason",
        "JMeter creates load; the browser shows what users actually experience",
        "Browser creates load"
      ],
      "correct": 2,
      "explanation": "Complementary."
    },
    {
      "topic": "client-side-performance",
      "section": "Lighthouse and Core Web Vitals",
      "question": "Time to First Byte (TTFB) mostly reflects what?",
      "options": [
        "Image decoding",
        "Server and network response before content arrives",
        "Layout shift",
        "Font rendering"
      ],
      "correct": 1,
      "explanation": "Server side."
    },
    {
      "topic": "client-side-performance",
      "section": "Common fixes",
      "question": "Fonts cause invisible text while loading. Fix?",
      "options": [
        "Bigger fonts",
        "More fonts",
        "Nothing",
        "font-display: swap and preload key fonts"
      ],
      "correct": 3,
      "explanation": "Font loading."
    }
  ]
};
