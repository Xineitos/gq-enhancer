import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "synthetic-monitoring",
  "idPrefix": "dd.synth",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"Which use case from the lesson does each situation match?","options":["1 scheduled API test, 2 SSL test, 3 private location","1 browser test, 2 HTTP API test, 3 managed public location","1 SSL test, 2 scheduled API test, 3 private location","1 scheduled API test, 2 SSL test, 3 managed public location"],"correct":0,"explanation":"These are the lesson's three use cases: a scheduled test catches the 3 am break, an SSL test warns 30 days early, and a private location reaches internal apps.","code":"1. Login API breaks at 3 am, alert before customers wake up\n2. Certificate would expire on a Sunday, warned 30 days early\n3. Internal admin app, not on the internet, still tested\n(pick the feature that handles each)\n(one feature per line)"},
    {"section":"Why should you know this?","question":"Which statement about synthetic tests is false?","options":["They call endpoints or click through sites on a schedule","They run from locations around the world","They measure the sessions of real customers using the site","They aim to find outages before users do"],"correct":2,"explanation":"Synthetic tests are robots on a schedule, not real users."},
    {"section":"Why should you know this?","question":"What is the lesson's one-line summary of what synthetics prove?","options":["That every page loads under 100 ms worldwide","That the critical user journeys work, all the time","That the servers have enough CPU and memory","That no log line contains a card number"],"correct":1,"explanation":"\"Synthetics prove the critical user journeys work, all the time.\""},
    {"section":"Why should you know this?","question":"What does this timeline show synthetics were for?","options":["Measuring how fast customers' browsers render pages","Load-testing the login API with many requests","Replaying customer sessions recorded the day before","Finding the outage before any user hit it"],"correct":3,"explanation":"Synthetic tests run on a schedule from around the world, so you find outages before users do.","code":"03:02  login API starts returning 500\n03:03  synthetic test \"login\" fails from 2 locations -> alert\n03:20  on-call rolls back the bad config\n03:22  test passes again\n07:30  first customers log in, nothing wrong"},
    {"section":"Why should you know this?","question":"Why would only a private location catch this outage?","options":["Managed locations only run browser tests","Private locations run tests more often than public ones","Public locations cannot reach the internal app at all","Test A would alert, but only 30 days later"],"correct":2,"explanation":"An internal app is not on the internet, so a private location tests it from inside the network.","code":"App: admin.internal:8080 (company network only, no public DNS)\nTest A: HTTP GET, from managed public locations\nTest B: HTTP GET, from a private location in the office network\nMonday 09:00: admin app goes down\n(what each test can reach is the question)"},
    {"section":"Test types","question":"Which test type fits each check?","options":["1 HTTP, 2 TCP, 3 multistep API, 4 browser, 5 SSL","1 HTTP, 2 SSL, 3 multistep API, 4 browser, 5 TCP","1 HTTP, 2 TCP, 3 browser, 4 multistep API, 5 SSL","1 TCP, 2 HTTP, 3 multistep API, 4 browser, 5 SSL"],"correct":0,"explanation":"These are the lesson's own examples for each test type.","code":"1. GET /health returns 200 under 500 ms\n2. Port 5432 on db-01 is open\n3. Login, get token, create order, fetch order\n4. Home > search > add to cart > checkout in Chrome\n5. Certificate valid and not expiring within 30 days"},
    {"section":"Test types","question":"Does this HTTP API test pass?","options":["Yes, because the status code is 200","No, because /health must return 204","Yes, because the time limit only applies to browser tests","No, because the response time is over 500 ms"],"correct":3,"explanation":"An HTTP API test checks status and latency; both assertions must hold and 640 ms breaks the second.","code":"Test: GET /health\nAssertions:\n  status code is 200\n  response time is less than 500 ms\nLast run: status 200, response time 640 ms"},
    {"section":"Test types","question":"Which assertion fails on this response?","options":["status is 200","body contains \"SHIPPED\"","time < 500 ms","header Content-Type contains json"],"correct":1,"explanation":"HTTP API tests can assert status, latency, body and headers; the body says PLACED, not SHIPPED.","code":"GET /order/981  -> 200, 180 ms\nContent-Type: application/json\n{\"orderId\": 981, \"status\": \"PLACED\"}\nAssertions: status is 200 | time < 500 ms | body contains \"SHIPPED\"\n| header Content-Type contains json"},
    {"section":"Test types","question":"Which test type should the team use?","options":["Browser test with real Chrome clicking the pages","HTTP API test on the home page URL and body","SSL test on the shop's domain and certificate","TCP test on port 443 of the web server"],"correct":0,"explanation":"Browser tests use real Chrome to click through pages, such as home > search > add to cart > checkout.","code":"Need: confirm the shop's checkout still works end to end,\nincluding the JavaScript that runs the \"Add to cart\" button,\nfrom home page to the order confirmation page.\nNo API is exposed for the cart; it is all in the page.\n(steps: home, search, add to cart, checkout)"},
    {"section":"Test types","question":"Which check needs a multistep API test rather than single HTTP tests?","options":["A","B","C","D"],"correct":2,"explanation":"Multistep API tests chain requests and pass values (the token, the new id) between steps.","code":"A. GET /health returns 200\nB. GET /products returns a list\nC. POST /login, use the returned token to POST /order,\n   then GET that order by its new id\nD. GET / returns 200 under 1 s"},
    {"section":"Test types","question":"The lesson groups TCP, DNS, gRPC and WebSocket tests together. What do they check?","options":["Certificate validity and expiry","Lower-level availability: DNS resolves, a port is open","A real browser clicking through pages","A chain of API calls passing values between them"],"correct":1,"explanation":"API tests (TCP, DNS, gRPC, WebSocket) check lower-level availability."},
    {"section":"Test types","question":"Which test type in this list is matched to the wrong example?","options":["HTTP API","SSL","DNS","Browser"],"correct":3,"explanation":"Port 5432 open is a lower-level TCP check; a browser test clicks through pages in real Chrome.","code":"HTTP API     - GET /health returns 200 under 500 ms\nSSL          - alert 30 days before the certificate expires\nMultistep    - login, get token, create order, fetch order\nBrowser      - port 5432 is open\nDNS          - the domain resolves"},
    {"section":"Test types","question":"The site's HTTPS certificate expires on 2027-01-05. Is an SSL test set to alert 30 days before expiry alerting on 2026-12-12?","options":["No, the certificate is still valid today","No, it alerts only on the expiry day itself","Yes, it expires in 24 days, under 30","Yes, but only because the year changes"],"correct":2,"explanation":"From 12 December to 5 January is 24 days, inside the 30-day warning window.","code":"SSL test: shop.example.com\n  alert when the certificate expires in fewer than 30 days\nCertificate: valid until 2027-01-05\nToday:       2026-12-12\n(both dates are in UTC)"},
    {"section":"Test types","question":"Which test type checks a gRPC service the way the lesson describes?","options":["An API test (gRPC) for lower-level availability","A browser test opening the service in Chrome","An SSL test on the service's certificate","A multistep test with a token step"],"correct":0,"explanation":"The lesson lists gRPC among the API test types (TCP, DNS, gRPC, WebSocket) for lower-level availability."},
    {"section":"Concepts","question":"How many runs a month does this test produce?","options":["8,640","43,200","216,000","17,280"],"correct":3,"explanation":"12 runs an hour x 24 x 30 = 8,640 per location, times 2 locations = 17,280.","code":"Browser test: checkout flow\nFrequency: every 5 minutes\nLocations: 2\nMonth:     30 days\n(no retries counted)"},
    {"section":"Concepts","question":"Does this test alert?","options":["Yes, any failed location alerts","No, only 1 location failed","Yes, because Frankfurt timed out","No, timeouts never count as failures"],"correct":1,"explanation":"Requiring 2 failing locations avoids false alarms from one location's network blip.","code":"Test: GET /order   rule: alert if at least 2 locations fail\nResults this run:\n  Frankfurt   FAIL (timeout)\n  Virginia    PASS\n  Tokyo       PASS\n  Sydney      PASS"},
    {"section":"Concepts","question":"Does this test alert?","options":["Yes, 2 locations failed","No, most locations passed","No, a 500 is not a failure","Only if all 4 fail"],"correct":0,"explanation":"Two failing locations meet the rule, so it alerts even though two others passed.","code":"Test: GET /order   rule: alert if at least 2 locations fail\nResults this run:\n  Frankfurt   FAIL (500)\n  Virginia    FAIL (500)\n  Tokyo       PASS\n  Sydney      PASS"},
    {"section":"Concepts","question":"What is a private location in the lesson?","options":["A managed Datadog location reserved for one customer","A test that only its creator can see","A Docker container you run to test internal apps","A browser extension that records tests"],"correct":2,"explanation":"A private location is a Docker container you run, used to test internal apps."},
    {"section":"Concepts","question":"Which change follows the lesson's frequency advice for a critical path?","options":["Every 60 minutes is right; alert on 1 location","Every 1-5 minutes, alert on 2 failing locations","Every 60 minutes, alert on all 3 failing","Every second, alert on any 1 failing location"],"correct":1,"explanation":"Test critical paths every 1 to 5 minutes and require 2 failing locations before alerting.","code":"Test: POST /login (critical: every customer uses it)\nFrequency: every 60 minutes\nLocations: 3\nAlert:     any 1 failing location\nRetries:   none"},
    {"section":"Concepts","question":"A synthetic test of /order fails. What does the lesson's APM link let you do next?","options":["Nothing, synthetic requests are not traced","Replay the request from a user's browser","See the request in RUM session replays","Open the real backend trace for that failed request"],"correct":3,"explanation":"Synthetic requests produce real traces, so a failed test opens straight into the backend trace.","code":"Synthetic test: GET /order   FAIL  status 500\n  location: Virginia\n  run time: 10:42:07\nButtons: [View trace] [View results]\nBackend: order-service (APM enabled)"},
    {"section":"Concepts","question":"Using the lesson's numbers, what is the cost driver here?","options":["The number of tests, 20","The number of locations only, since tests are free","The number of runs: each test is about 216,000 a month","Nothing, synthetic tests are billed per host"],"correct":2,"explanation":"Synthetics are billed per test run; a browser test every minute from 5 locations is about 216,000 runs a month.","code":"Plan for a new team:\n  20 browser tests\n  every 1 minute\n  from 5 locations each\n\"It's only 20 tests, so it's cheap.\""},
    {"section":"Concepts","question":"How many runs a month does the lab's HTTP test produce?","options":["5,760","2,880","11,520","86,400"],"correct":0,"explanation":"4 runs an hour x 24 x 30 = 2,880 per location, times 2 locations = 5,760.","code":"HTTP test: GET /order\nFrequency: every 15 minutes\nLocations: 2\nMonth:     30 days\n(no retries counted)"},
    {"section":"Concepts","question":"Which statement about synthetic concepts is false?","options":["Managed public locations are spread around the world","Synthetic requests produce real traces in APM","Synthetics are billed per test run","A private location is a Datadog data centre in your region"],"correct":3,"explanation":"A private location is a Docker container you run, for internal apps."},
    {"section":"Concepts","question":"Why does the lesson say \"start slow\" with synthetic tests?","options":["Frequent tests slow down the application being tested","Billing is per run, and frequent runs add up fast","Datadog limits each account to one test per minute","Slow tests give more accurate response time numbers"],"correct":1,"explanation":"Cost is per test run; a browser test every minute from 5 locations is about 216,000 runs a month."},
    {"section":"Concepts","question":"Why does requiring 2 failing locations reduce false alarms?","options":["A blip at one location alone no longer alerts","It makes each test run finish twice as fast","It halves the number of test runs that are billed","It turns each browser test into a cheaper API test"],"correct":0,"explanation":"Requiring 2 failing locations before alerting avoids false alarms from a single location."},
    {"section":"Concepts","question":"Which is the right home for each test?","options":["1 private, 2 managed, 3 managed","1 managed, 2 managed, 3 private","1 managed, 2 private, 3 managed","1 private, 2 private, 3 managed"],"correct":2,"explanation":"Managed public locations test from around the world; a private location reaches apps that are not on the internet.","code":"1. Public checkout API on api.shop.example\n2. Internal HR app at hr.corp.local, office network only\n3. Public marketing site checked from several continents\n(choose managed public or private location)\n(one location type per line)"},
    {"section":"Hands-on lab: API, multistep, SSL and browser tests","question":"Which setting differs from the lab's HTTP test?","options":["The endpoint, which should be /health","The frequency, which should be every 15 minutes","The assertions, which should be status 500","The locations, which should be 5"],"correct":1,"explanation":"Lab step 1: /order, status 200, under 1 s, every 15 minutes from 2 locations.","code":"HTTP test: GET /order\nAssertions: status 200, response time under 1 s\nFrequency:  every 1 minute\nType:       HTTP API\nLocations:  2"},
    {"section":"Hands-on lab: API, multistep, SSL and browser tests","question":"What does step 2 of this multistep test request?","options":["GET /order/{{ orderId }}","GET /order/mug","GET /order/2","GET /order/981"],"correct":3,"explanation":"Step 1 extracts orderId (981) from the JSON, and step 2 fills it into the URL.","code":"Step 1: POST /order        body {\"item\": \"mug\", \"qty\": 2}\n        response: {\"orderId\": 981, \"status\": \"PLACED\"}\n        extract variable orderId from the JSON\nStep 2: GET /order/{{ orderId }}\n        assert: order exists"},
    {"section":"Hands-on lab: API, multistep, SSL and browser tests","question":"Why does step 2 of this multistep test fail every time?","options":["GET requests cannot follow a POST in a multistep test","Variables must always be called orderId","Step 1 extracts from \"id\", but the JSON field is \"orderId\"","Step 2 should POST instead of GET"],"correct":2,"explanation":"The extraction points at a field that does not exist, so step 2 never gets the new order's id.","code":"Step 1: POST /order\n        response: {\"orderId\": 981, \"status\": \"PLACED\"}\n        extract variable ORDER_ID from the JSON field \"id\"\nStep 2: GET /order/{{ ORDER_ID }}\n        assert: status 200"},
    {"section":"Hands-on lab: API, multistep, SSL and browser tests","question":"What is wrong with this multistep test?","options":["Step 2 hard-codes 981 instead of using {{ orderId }}","Step 1 should be a GET, not a POST","The JSON response must not contain a status field","Multistep tests cannot assert that something exists"],"correct":0,"explanation":"The lab passes the extracted value: step 2 GETs /order/{{ orderId }}, so it checks each run's new order.","code":"Step 1: POST /order\n        response: {\"orderId\": 981, \"status\": \"PLACED\"}\n        extract variable orderId from the JSON\nStep 2: GET /order/981\n        assert: order exists"},
    {"section":"Hands-on lab: API, multistep, SSL and browser tests","question":"Which setting differs from the lab's SSL test?","options":["The port, which should be 80","The domain, which must be an IP address","The frequency, which must be every minute","The alert window, which should be 30 days"],"correct":3,"explanation":"Lab step 3: an SSL test on an HTTPS domain that alerts 30 days before expiry.","code":"SSL test: shop.example.com:443\nAlert:    when the certificate expires in fewer than 7 days\nLocations: 1\nFrequency: daily\nType:      SSL"},
    {"section":"Hands-on lab: API, multistep, SSL and browser tests","question":"How does the lab create the browser test?","options":["By writing a Selenium script by hand in the editor","By recording it with the test recorder Chrome extension","By importing it from a log pipeline's processors","By converting the lab's HTTP test into a browser test"],"correct":1,"explanation":"Lab step 4: install the Datadog test recorder Chrome extension and record a 3-page flow."},
    {"section":"Hands-on lab: API, multistep, SSL and browser tests","question":"Which lab step is this student on, and what should they do next?","options":["Step 5: open the failed result's linked trace","Step 6: delete the tests at once","Step 1: create the HTTP test again","Step 4: record another browser test"],"correct":0,"explanation":"Lab step 5: break the API on purpose, watch the test fail and open the linked trace.","code":"10:40  student stops order-service on purpose\n10:42  HTTP test GET /order: FAIL from 2 locations\n10:42  alert received\nnext:  ?\n(the multistep, SSL and browser tests already exist)"},
    {"section":"Hands-on lab: API, multistep, SSL and browser tests","question":"Why does the lab end by pausing or deleting all tests?","options":["Tests stop working after the lab VM is removed anyway","Datadog deletes paused tests after a day","Tests are billed per run and keep running on schedule","Paused tests still alert, which keeps the lab tidy"],"correct":2,"explanation":"Synthetics cost per test run, so tests left running keep adding runs."},
    {"section":"Hands-on lab: API, multistep, SSL and browser tests","question":"Which setting differs from the lab's HTTP test?","options":["The endpoint, which should be /health","The locations, which should be 2","The response time, which should be under 5 s","The frequency, which should be every minute"],"correct":1,"explanation":"Lab step 1 runs the HTTP test from 2 locations.","code":"HTTP test: GET /order\nAssertions: status 200, response time under 1 s\nFrequency:  every 15 minutes\nType:       HTTP API\nLocations:  1"},
    {"section":"Hands-on lab: API, multistep, SSL and browser tests","question":"Does the lab's HTTP test pass on this run?","options":["Yes, status 200 is all that matters","Yes, 1.4 s rounds down to 1 s","No, /order should return 201","No, the response took longer than 1 s"],"correct":3,"explanation":"Both assertions must hold; 1.4 s breaks the under-1-second assertion.","code":"HTTP test: GET /order\nAssertions: status 200, response time under 1 s\nRun result:\n  status 200\n  response time 1.4 s"},
    {"section":"Hands-on lab: API, multistep, SSL and browser tests","question":"Which lab step needs the Datadog test recorder Chrome extension?","options":["The HTTP test on the /order endpoint","The multistep API test of orders","The browser test of a 3-page flow","The SSL test on the HTTPS domain"],"correct":2,"explanation":"Step 4 installs the test recorder extension to record a browser test."},
    {"section":"Hands-on lab: API, multistep, SSL and browser tests","question":"Which statement about the lab's multistep test is true?","options":["Step 1 POSTs an order; step 2 GETs it using the extracted orderId","Step 2 creates the order and step 1 reads it","Both steps POST a new order","Step 1 extracts a token; step 2 checks the certificate"],"correct":0,"explanation":"Step 1 POSTs an order and extracts orderId; step 2 GETs /order/{{ orderId }} and asserts it exists."},
    {"section":"Hands-on lab: API, multistep, SSL and browser tests","question":"After the lab, which test is still costing money?","options":["The HTTP test","The multistep test","The SSL test","The browser test"],"correct":3,"explanation":"Tests are billed per run; only the active browser test still runs, which is why step 6 pauses or deletes all tests.","code":"End of lab:\n  HTTP test /order        paused\n  Multistep order test    deleted\n  SSL test                paused\n  Browser test 3-page     active, every 15 minutes, 2 locations"},
    {"section":"Hands-on lab: API, multistep, SSL and browser tests","question":"After recording the browser test, what does the lab ask you to do with it?","options":["Schedule it every minute from 5 locations","Run it once manually","Convert it into an SSL test","Share it with the leadership mailing list"],"correct":1,"explanation":"Lab step 4: record a browser test of a 3-page flow and run it once manually."},
  ] as SeedQuestion[]).map(retireAt([15,19,21,29,31,32,33,34,35,38,40,46,47,48,49])),
};
