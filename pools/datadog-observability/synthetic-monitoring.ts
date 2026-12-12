import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "synthetic-monitoring",
  "idPrefix": "dd.synth",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "What are synthetic tests?",
      "options": ["Real user sessions recorded in each person's browser", "Load tests that run against a site for an hour at a time", "Robots calling endpoints or clicking sites on a schedule", "Log pipelines that replay previously recorded traffic"],
      "correct": 2,
      "explanation": "Proactive checks."
    },
    {
      "section": "Why should you know this?",
      "question": "Main benefit of Synthetics?",
      "options": ["Replacing every other kind of test", "Finding outages before users do", "Lowering the monthly cloud bill", "Writing code for new endpoints"],
      "correct": 1,
      "explanation": "Proactive."
    },
    {
      "section": "Test types",
      "question": "Which test checks status, latency, body and headers?",
      "options": [
        "Browser test",
        "SSL test",
        "HTTP API test",
        "DNS test only"
      ],
      "correct": 2,
      "explanation": "API checks."
    },
    {
      "section": "Test types",
      "question": "Which test chains calls passing values between steps?",
      "options": [
        "SSL test",
        "Browser test",
        "Multistep API test",
        "TCP test"
      ],
      "correct": 2,
      "explanation": "Workflow."
    },
    {
      "section": "Test types",
      "question": "Which test type checks a login-then-order flow across several API calls?",
      "options": [
        "SSL test",
        "Multistep API test",
        "Single HTTP test",
        "DNS test"
      ],
      "correct": 1,
      "explanation": "Quiz answer."
    },
    {
      "section": "Test types",
      "question": "Which test checks certificate validity and expiry?",
      "options": [
        "Browser test",
        "HTTP test",
        "Multistep",
        "SSL test"
      ],
      "correct": 3,
      "explanation": "Certificates."
    },
    {
      "section": "Test types",
      "question": "Which test uses real Chrome to click through pages?",
      "options": [
        "Browser test",
        "HTTP test",
        "TCP test",
        "SSL test"
      ],
      "correct": 0,
      "explanation": "UI journey."
    },
    {
      "section": "Test types",
      "question": "Which tests check lower-level availability?",
      "options": ["TCP, DNS, gRPC and WebSocket API tests", "Browser tests clicking through pages", "SSL certificate checks only", "None — only HTTP is supported"],
      "correct": 0,
      "explanation": "Network level."
    },
    {
      "section": "Test types",
      "question": "Example HTTP API assertion?",
      "options": ["The page looks visually correct", "CPU stays under 50% on the host", "Logs exist for each request", "GET /health returns 200 under 500 ms"],
      "correct": 3,
      "explanation": "Status and latency."
    },
    {
      "section": "Test types",
      "question": "Example DNS/TCP check?",
      "options": ["The button colour matches the design", "DNS resolves or port 5432 is open", "The JS bundle stays under 500 KB", "JVM heap usage stays under 80%"],
      "correct": 1,
      "explanation": "Connectivity."
    },
    {
      "section": "Test types",
      "question": "Example browser journey?",
      "options": ["SELECT 1 run against the orders database", "ping sent to the web server's public IP", "Home > search > add to cart > checkout", "ls run on the server's web root folder"],
      "correct": 2,
      "explanation": "User path."
    },
    {
      "section": "Concepts",
      "question": "What are managed locations?",
      "options": ["Your laptop, running the test locally", "Your database server, as a test runner", "Kubernetes nodes in your own cluster only", "Public test locations around the world run by Datadog"],
      "correct": 3,
      "explanation": "Global checks."
    },
    {
      "section": "Concepts",
      "question": "When do you need a private location?",
      "options": ["Never — managed locations reach everything", "For public sites that are slow abroad", "To test internal apps not reachable from the internet", "For billing reports on test usage"],
      "correct": 2,
      "explanation": "Internal testing."
    },
    {
      "section": "Concepts",
      "question": "What is a private location?",
      "options": ["A Datadog office that runs the tests", "A VPN service connecting to Datadog", "A Docker container you run inside your network", "A browser installed on each laptop"],
      "correct": 2,
      "explanation": "Self-hosted runner."
    },
    {
      "section": "Concepts",
      "question": "How often should critical paths be tested?",
      "options": [
        "Every 1 to 5 minutes",
        "Once a year",
        "Every second always",
        "Never"
      ],
      "correct": 0,
      "explanation": "Frequency."
    },
    {
      "section": "Concepts",
      "question": "How do you reduce false alerts from one flaky location?",
      "options": ["Use a single, more reliable test location", "Require failures from 2+ locations, with retries", "Disable alerts for that location entirely", "Run the test once an hour instead of often"],
      "correct": 1,
      "explanation": "Quiz answer."
    },
    {
      "section": "Concepts",
      "question": "How do synthetic tests link to APM?",
      "options": ["Synthetic requests produce real traces", "They don't link to APM at all", "Only for SSL certificate tests", "Only through email notifications"],
      "correct": 0,
      "explanation": "Backend traces."
    },
    {
      "section": "Concepts",
      "question": "A failed synthetic test opens into what?",
      "options": [
        "The billing page",
        "The Agent log",
        "The backend trace",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Debugging."
    },
    {
      "section": "Concepts",
      "question": "How are Synthetics billed?",
      "options": [
        "Per host",
        "Per user",
        "Per test run",
        "Free"
      ],
      "correct": 2,
      "explanation": "Usage-based."
    },
    {
      "section": "Concepts",
      "question": "Browser test every minute from 5 locations is about how many runs a month?",
      "options": [
        "2,160",
        "216,000",
        "21,600,000",
        "500"
      ],
      "correct": 1,
      "explanation": "Cost math."
    },
    {
      "section": "Concepts",
      "question": "Why start slow with test frequency?",
      "options": [
        "Runs add up and cost money",
        "Fast tests break apps",
        "Required by Datadog",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Cost control."
    },
    {
      "section": "Hands-on lab: API, multistep, SSL and browser tests",
      "question": "Which endpoint does the lab HTTP test check?",
      "options": [
        "/billing",
        "/admin",
        "/",
        "/order"
      ],
      "correct": 3,
      "explanation": "Lab API."
    },
    {
      "section": "Hands-on lab: API, multistep, SSL and browser tests",
      "question": "Assertions for the lab HTTP test?",
      "options": ["Status 500, to catch errors", "Under 1 hour, to allow cold starts", "Status 200 and response time under 1 s", "None — the test only logs results"],
      "correct": 2,
      "explanation": "Lab test."
    },
    {
      "section": "Hands-on lab: API, multistep, SSL and browser tests",
      "question": "How often and from how many locations is the lab HTTP test run?",
      "options": ["Every second, from 50 locations", "Once a year, from 1 location", "Every 15 minutes from 2 locations", "Never — it's only run by hand"],
      "correct": 2,
      "explanation": "Lab frequency."
    },
    {
      "section": "Hands-on lab: API, multistep, SSL and browser tests",
      "question": "What does step 1 of the multistep test extract?",
      "options": ["The user's password for later steps", "The host name of the order service", "Nothing — each step is independent", "orderId from the JSON response"],
      "correct": 3,
      "explanation": "Variable passing."
    },
    {
      "section": "Hands-on lab: API, multistep, SSL and browser tests",
      "question": "How is the extracted value used in step 2?",
      "options": ["A hard-coded ID typed into the step", "GET /order/{{ orderId }}", "A random number generated for each run", "It's ignored by the second step"],
      "correct": 1,
      "explanation": "Chaining."
    },
    {
      "section": "Hands-on lab: API, multistep, SSL and browser tests",
      "question": "When does the lab SSL test alert?",
      "options": [
        "On expiry day",
        "30 days before expiry",
        "Never",
        "Every day"
      ],
      "correct": 1,
      "explanation": "Early warning."
    },
    {
      "section": "Hands-on lab: API, multistep, SSL and browser tests",
      "question": "How is the browser test created?",
      "options": ["Writing Selenium scripts by hand only", "Generating it automatically from logs", "With the Datadog test recorder Chrome extension", "Importing it from the billing page"],
      "correct": 2,
      "explanation": "Recorder."
    },
    {
      "section": "Hands-on lab: API, multistep, SSL and browser tests",
      "question": "How many pages does the recorded flow cover?",
      "options": [
        "30",
        "1 only",
        "None",
        "3"
      ],
      "correct": 3,
      "explanation": "Short flow."
    },
    {
      "section": "Hands-on lab: API, multistep, SSL and browser tests",
      "question": "What do you do after breaking the API on purpose?",
      "options": ["Watch the test fail and open the linked trace", "Delete the test so it stops alerting", "Ignore it, since the break was planned", "Restart Datadog's synthetic runners"],
      "correct": 0,
      "explanation": "Debug flow."
    },
    {
      "section": "Hands-on lab: API, multistep, SSL and browser tests",
      "question": "What should you do with tests at the end of the lab?",
      "options": [
        "Leave them every minute",
        "Add more locations",
        "Nothing",
        "Pause or delete them"
      ],
      "correct": 3,
      "explanation": "Cost."
    },
    {
      "section": "Why should you know this?",
      "question": "Login API breaks at 3 am. What finds it before customers wake up?",
      "options": [
        "RUM",
        "A weekly report",
        "A synthetic test",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Proactive."
    },
    {
      "section": "Why should you know this?",
      "question": "A certificate would expire on Sunday. What warns early?",
      "options": [
        "A browser test",
        "A log monitor",
        "RUM",
        "An SSL test"
      ],
      "correct": 3,
      "explanation": "Expiry."
    },
    {
      "section": "Why should you know this?",
      "question": "Internal admin app isn't on the internet. How do you test it?",
      "options": [
        "Public locations",
        "It can't be tested",
        "A private location",
        "Email checks"
      ],
      "correct": 2,
      "explanation": "Private network."
    },
    {
      "section": "Concepts",
      "question": "Synthetics vs RUM?",
      "options": ["They're the same thing with two names", "RUM uses robots; Synthetics use people", "Synthetics measure real users' sessions", "Synthetics are scheduled robots; RUM is real users"],
      "correct": 3,
      "explanation": "Difference."
    },
    {
      "section": "Test types",
      "question": "Which test would assert a response header?",
      "options": [
        "SSL test",
        "TCP test",
        "Process test",
        "HTTP API test"
      ],
      "correct": 3,
      "explanation": "Headers."
    },
    {
      "section": "Concepts",
      "question": "Retries help with what?",
      "options": ["Transient network blips", "Real outages that last for hours", "Billing spikes from extra test runs", "Code bugs in the endpoint under test"],
      "correct": 0,
      "explanation": "False positives."
    },
    {
      "section": "Test types",
      "question": "Which test is most expensive per run?",
      "options": [
        "TCP test",
        "Browser test",
        "DNS test",
        "HTTP test"
      ],
      "correct": 1,
      "explanation": "Real browser."
    },
    {
      "section": "Concepts",
      "question": "Where does a private location run?",
      "options": ["On infrastructure you control", "On Datadog's own servers", "On end users' phones", "Nowhere — it's virtual"],
      "correct": 0,
      "explanation": "Self-hosted."
    },
    {
      "section": "Test types",
      "question": "Checking that gRPC service responds is which test?",
      "options": [
        "API test (gRPC)",
        "SSL test",
        "Browser test",
        "Log test"
      ],
      "correct": 0,
      "explanation": "Protocol test."
    },
    {
      "section": "Concepts",
      "question": "Should Synthetics in labs run every minute from many locations?",
      "options": ["Yes, as often as possible", "Every second, to catch everything", "No, every 15–60 minutes from 1–2 locations", "From 50 locations, every minute"],
      "correct": 2,
      "explanation": "Lab cost."
    },
    {
      "section": "Test types",
      "question": "Which test verifies a JSON field in the body?",
      "options": ["SSL test on the certificate", "DNS test on the domain", "HTTP API test with a body assertion", "TCP test on the port"],
      "correct": 2,
      "explanation": "Body assertion."
    },
    {
      "section": "Concepts",
      "question": "What happens when only one of five locations fails with a 2-location rule?",
      "options": [
        "No alert",
        "Immediate page",
        "Test deleted",
        "Billing spike"
      ],
      "correct": 0,
      "explanation": "Threshold."
    },
    {
      "section": "Concepts",
      "question": "Why do synthetic traces help debugging?",
      "options": ["They replace the need to collect logs", "They change the code to fix the bug", "They don't help much with debugging", "They show where the failing request broke"],
      "correct": 3,
      "explanation": "Root cause."
    },
    {
      "section": "Test types",
      "question": "Login, get token, create order, fetch order is which test?",
      "options": [
        "SSL",
        "Browser only",
        "DNS",
        "Multistep API"
      ],
      "correct": 3,
      "explanation": "Chained API."
    },
    {
      "section": "Concepts",
      "question": "Continuous Testing runs synthetics where?",
      "options": ["Only in production, after deploys", "Only when someone runs them manually", "Inside CI to block bad deploys", "Never — Synthetics can't run in CI"],
      "correct": 2,
      "explanation": "CI gate."
    },
    {
      "section": "Concepts",
      "question": "Which location type tests public sites globally?",
      "options": [
        "Private locations only",
        "Localhost",
        "Managed public locations",
        "None"
      ],
      "correct": 2,
      "explanation": "Global."
    },
    {
      "section": "Test types",
      "question": "Does a browser test execute JavaScript?",
      "options": ["No — it only checks the HTML", "Yes, it uses real Chrome", "Only CSS is evaluated", "Only static HTML is loaded"],
      "correct": 1,
      "explanation": "Real browser."
    },
    {
      "section": "Test types",
      "question": "Which test confirms a hostname resolves to the expected IP?",
      "options": [
        "Browser test",
        "SSL test",
        "DNS test",
        "Multistep API test"
      ],
      "correct": 2,
      "explanation": "Name resolution."
    },
    {
      "section": "Concepts",
      "question": "Synthetic tests are best for which journeys?",
      "options": ["Every possible click on the site", "Admin-only pages in every case", "None — RUM already covers user journeys", "Critical journeys like login and checkout"],
      "correct": 3,
      "explanation": "Prioritize."
    }
  ]
};
