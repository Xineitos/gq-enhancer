import type { MasterPool, MasterSeedQuestion } from "../types";

// 2026-12-12: all 120 original questions retired (kept so ids keep their positions) and replaced by
// harder, lesson-only questions — two thirds code snippets, verified by running them.
const retireFirst = (n: number) => (q: MasterSeedQuestion, i: number): MasterSeedQuestion =>
  i < n ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "jmeter-performance",
  "domain": "performance-testing-foundations",
  "idPrefix": "jm.m.found",
  "questions": ([
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Test types",
      "question": "Your team wants to know whether the shop handles the expected Black Friday peak for one hour. Which test fits?",
      "options": ["Load test at the expected peak", "Soak test for three days", "Stress test at 3x the peak", "Spike test at 10x"],
      "correct": 0,
      "explanation": "Load tests confirm behaviour at the expected peak."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Test types",
      "question": "You need to find the point where the system starts failing. Which test do you run?",
      "options": ["Smoke test at a few users", "Load test at average traffic", "A baseline test, and nothing more", "Stress test, pushing past normal load"],
      "correct": 3,
      "explanation": "Stress finds the breaking point."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Test types",
      "question": "Memory climbs slowly over 12 hours of steady traffic. Which test reveals this?",
      "options": ["Spike test at 10x", "Smoke test at 1 user", "Soak (endurance) test", "Stress test to failure"],
      "correct": 2,
      "explanation": "Long runs expose leaks."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Test types",
      "question": "A TV advert will send 5x traffic within a minute. Which test simulates this?",
      "options": [
        "Soak test",
        "Volume test",
        "Baseline test",
        "Spike test"
      ],
      "correct": 3,
      "explanation": "Sudden jumps."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Test types",
      "question": "Before a long run, you send 1-2 users to confirm the script works. What is this called?",
      "options": [
        "Stress test",
        "Soak test",
        "Smoke test",
        "Capacity test"
      ],
      "correct": 2,
      "explanation": "Sanity check."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Test types",
      "question": "You want to know how many users the current hardware supports while staying within NFRs. Which test?",
      "options": [
        "Smoke test",
        "Unit test",
        "Capacity test",
        "Accessibility test"
      ],
      "correct": 2,
      "explanation": "Max users within limits."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Test types",
      "question": "The database grows to 50 million rows and you want to see the effect. Which test?",
      "options": [
        "Spike test",
        "Smoke test",
        "Volume test",
        "Regression unit test"
      ],
      "correct": 2,
      "explanation": "Large data sets."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Test types",
      "question": "You run a known load before code changes to compare later. What is this run?",
      "options": [
        "Baseline",
        "Spike",
        "Chaos",
        "Smoke"
      ],
      "correct": 0,
      "explanation": "Reference point."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Test types",
      "question": "Adding servers and checking throughput grows proportionally tests what?",
      "options": [
        "Usability",
        "Security",
        "Scalability",
        "Accessibility"
      ],
      "correct": 2,
      "explanation": "Scale out."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Core KPIs",
      "question": "Average response time looks fine but users complain. Which KPI should you check?",
      "options": ["Minimum response time", "Number of samplers run", "p90/p95 response time", "Average throughput"],
      "correct": 2,
      "explanation": "Averages hide slow tails."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Core KPIs",
      "question": "What does a p95 of 1.2 s mean?",
      "options": ["The average was 1.2 s", "95% took 1.2 s or less", "5% took 1.2 s or less", "The maximum was 1.2 s"],
      "correct": 1,
      "explanation": "Percentile."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Core KPIs",
      "question": "Throughput is measured as what?",
      "options": ["Milliseconds per virtual user", "Requests/transactions per second", "Bytes sent per thread per run", "Errors per hour of the test"],
      "correct": 1,
      "explanation": "Rate."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Core KPIs",
      "question": "Throughput stops rising while response time climbs. What does this usually mean?",
      "options": ["Everything is healthy and scaling", "The system has saturated", "The script is too short to tell", "The users have gone idle"],
      "correct": 1,
      "explanation": "Bottleneck."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Core KPIs",
      "question": "Error rate of 4% against an NFR of under 1%. What's the verdict?",
      "options": ["It passes — 4% is close", "It's irrelevant at peak", "It's only a warning", "It fails the NFR"],
      "correct": 3,
      "explanation": "Exceeds the limit."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Core KPIs",
      "question": "Which KPI shows how busy server CPUs were during a test?",
      "options": [
        "Think time",
        "CPU utilisation",
        "Ramp-up",
        "Loop count"
      ],
      "correct": 1,
      "explanation": "Resource KPI."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Core KPIs",
      "question": "Latency in JMeter is measured how?",
      "options": ["The full download time", "The user's think time", "Time to the first byte", "The connect time only"],
      "correct": 2,
      "explanation": "Time to first byte."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Core KPIs",
      "question": "Response time in JMeter ('elapsed') covers what?",
      "options": ["Only server processing time", "Only the connect time", "Request sent to last byte received", "Including the think time"],
      "correct": 2,
      "explanation": "Full time."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Core KPIs",
      "question": "Why report percentiles instead of only averages?",
      "options": ["A few slow requests hide behind a good average", "Averages aren't allowed in reports", "Percentiles are faster to calculate", "There's no real difference between them"],
      "correct": 0,
      "explanation": "Tail latency."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Core KPIs",
      "question": "Concurrent users vs throughput: which is correct?",
      "options": ["They're always exactly equal to each other", "Throughput doesn't depend on the user count", "User count alone sets throughput, not timing", "It depends on users, response and think time"],
      "correct": 3,
      "explanation": "Relationship."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Tools in the market",
      "question": "Your company wants an open-source, Java-based load tool with a GUI. Which fits?",
      "options": [
        "LoadRunner",
        "Apache JMeter",
        "NeoLoad only",
        "Excel"
      ],
      "correct": 1,
      "explanation": "Open source."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Tools in the market",
      "question": "Which is a commercial enterprise load testing tool?",
      "options": [
        "JMeter",
        "k6 OSS",
        "LoadRunner",
        "Gatling OSS"
      ],
      "correct": 2,
      "explanation": "Commercial."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Tools in the market",
      "question": "Which tool writes tests in JavaScript?",
      "options": [
        "k6",
        "JMeter",
        "LoadRunner VuGen C",
        "Gatling Scala only"
      ],
      "correct": 0,
      "explanation": "JS scripting."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Tools in the market",
      "question": "Which tool uses Scala/Java code DSL for tests?",
      "options": [
        "k6",
        "Lighthouse",
        "Excel",
        "Gatling"
      ],
      "correct": 3,
      "explanation": "Code DSL."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Why performance testing",
      "question": "Why test performance before release instead of after?",
      "options": ["Fixing it after release is cheaper", "It isn't needed if tests pass", "Production fixes cost more and hurt users", "Users test it for free after launch"],
      "correct": 2,
      "explanation": "Shift left."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Why performance testing",
      "question": "A slow checkout page mainly risks what?",
      "options": ["Faster order delivery", "Lost sales, abandoned carts", "Better search rankings", "Nothing noticeable"],
      "correct": 1,
      "explanation": "Business impact."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Before you start: setup checklist",
      "question": "Which Java version category should JMeter 5.6 use?",
      "options": ["Java 1.4, for older plugin compatibility", "No Java — JMeter is native from 5.6", "A supported JDK (8+; 17 recommended)", "Only the .NET runtime on Windows"],
      "correct": 2,
      "explanation": "Java required."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Interview questions",
      "question": "Interviewer: difference between load and stress testing?",
      "options": ["They're the same thing", "Load: expected traffic; stress: past it", "Stress is just a shorter load test", "Load tests use no users"],
      "correct": 1,
      "explanation": "Classic question."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Interview questions",
      "question": "Interviewer: why is p99 important for an API?",
      "options": ["The slowest 1% of requests' experience", "The average of all request times", "The single fastest request", "It isn't important for APIs"],
      "correct": 0,
      "explanation": "Tail."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Interview questions",
      "question": "Interviewer: what three KPIs do you report first?",
      "options": ["Script size, colours and users", "CPU usage and nothing else", "Percentiles, throughput, error rate", "Only the log output"],
      "correct": 2,
      "explanation": "Core KPIs."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "How this course works",
      "question": "What should you do after every lab?",
      "options": ["Delete everything from the run", "Nothing — move straight on", "Save the script and notes to GitHub", "Email it to yourself"],
      "correct": 2,
      "explanation": "Portfolio."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Little's Law",
      "question": "Little's Law formula?",
      "options": [
        "N = X × (R + Z)",
        "N = X / R",
        "X = N × R × Z",
        "R = N + X"
      ],
      "correct": 0,
      "explanation": "Users = throughput × (response + think)."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Little's Law",
      "question": "Target 50 req/s, response 2 s, think 3 s. How many users?",
      "options": [
        "100",
        "250",
        "25",
        "500"
      ],
      "correct": 1,
      "explanation": "50 × 5."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Little's Law",
      "question": "200 users, response 1 s, think 4 s. Expected throughput?",
      "options": [
        "200 req/s",
        "50 req/s",
        "800 req/s",
        "40 req/s"
      ],
      "correct": 3,
      "explanation": "200 / 5."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Little's Law",
      "question": "100 users giving 20 req/s with think time 4 s. Response time?",
      "options": [
        "5 s",
        "0.2 s",
        "1 s",
        "4 s"
      ],
      "correct": 2,
      "explanation": "100/20 = 5 → R = 1."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Little's Law",
      "question": "Response time doubles while users stay the same. What happens to throughput?",
      "options": [
        "It doubles",
        "No change",
        "It becomes zero immediately",
        "It drops"
      ],
      "correct": 3,
      "explanation": "Inverse relation."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Little's Law",
      "question": "Removing think time from a script does what to load?",
      "options": ["Reduces load per user", "Has no effect at all", "Stops the test early", "Raises load per user sharply"],
      "correct": 3,
      "explanation": "Unrealistic hammering."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Workload model",
      "question": "Analytics shows 60% browse, 30% search, 10% checkout. How should the test reflect this?",
      "options": ["Run only the checkout flow", "Split users equally", "Split users in the same ratio", "Ignore the analytics"],
      "correct": 2,
      "explanation": "Realistic mix."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Workload model",
      "question": "Where do you get real traffic numbers for a workload model?",
      "options": ["Educated guesses from the team", "Random numbers within a range", "Prod logs, analytics, APM data", "Competitor sites' public stats"],
      "correct": 2,
      "explanation": "Evidence."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Workload model",
      "question": "Peak hour has 18,000 orders. What's the order rate per second?",
      "options": [
        "18 per second",
        "300 per second",
        "5 per second",
        "1 per second"
      ],
      "correct": 2,
      "explanation": "18000 / 3600."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Workload model",
      "question": "A workload model defines which items?",
      "options": ["Only the server size and its hardware specs", "Only the scripts' naming scheme per flow", "Only the tool licence and number of seats", "Journeys, mix, rates, think time, ramp-up"],
      "correct": 3,
      "explanation": "Components."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Workload model",
      "question": "Why include ramp-up in the model?",
      "options": ["To slow JMeter down at the start", "It has no effect on the results", "Java requires a ramp-up period", "Real traffic doesn't arrive at once"],
      "correct": 3,
      "explanation": "Gradual."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Non-functional requirements (NFRs)",
      "question": "Which is a good NFR?",
      "options": ["Checkout p95 < 2 s at 300 users, errors < 1%", "Checkout should be fast for every user", "Make checkout quick, especially at peak", "Checkout needs good performance under load"],
      "correct": 0,
      "explanation": "Measurable."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Non-functional requirements (NFRs)",
      "question": "What makes an NFR testable?",
      "options": ["A number, a percentile, a load, a condition", "Clear, positive adjectives that everyone likes", "Opinions the whole team has agreed on", "A target colour for the dashboard chart"],
      "correct": 0,
      "explanation": "SMART."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Non-functional requirements (NFRs)",
      "question": "Product says 'fast enough'. What do you do?",
      "options": ["Agree a measurable target with them", "Accept \"fast enough\" as written", "Skip testing until it's defined", "Pick a number without telling them"],
      "correct": 0,
      "explanation": "Clarify."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Non-functional requirements (NFRs)",
      "question": "Which NFR covers stability over time?",
      "options": ["Logo loads within 1 second", "No memory growth over an 8 h soak", "Page title shows within 2 s", "Fonts render at 1x density"],
      "correct": 1,
      "explanation": "Endurance."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Performance testing life cycle",
      "question": "First phase of the performance testing life cycle?",
      "options": ["Execute the test", "Write the report", "Tune the servers", "Requirements and NFRs"],
      "correct": 3,
      "explanation": "Start."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Performance testing life cycle",
      "question": "What comes after scripting in the life cycle?",
      "options": ["Requirement gathering", "Contract signing", "Nothing after scripting", "Environment setup and execution"],
      "correct": 3,
      "explanation": "Order."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Performance testing life cycle",
      "question": "Why should the test environment resemble production?",
      "options": ["So results predict production", "It's cheaper to run there", "It isn't really needed", "To confuse developers"],
      "correct": 0,
      "explanation": "Validity."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Performance testing life cycle",
      "question": "Final phase of the life cycle?",
      "options": ["Recording the test scripts", "Analysis, reporting, recommendations", "Installing and configuring tools", "Gathering the requirements"],
      "correct": 1,
      "explanation": "Close."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Performance testing life cycle",
      "question": "You found a bottleneck, devs fixed it. What next?",
      "options": ["Rerun the same test; compare to baseline", "Close the project — the fix is done", "Change the test so it now passes", "Skip retesting to save some time"],
      "correct": 0,
      "explanation": "Verify."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Groovy warm-up",
      "question": "Groovy: how do you define a list of three numbers?",
      "options": [
        "def nums = [1, 2, 3]",
        "list nums = (1,2,3)",
        "nums := {1,2,3}",
        "int[] nums = 1..3;;"
      ],
      "correct": 0,
      "explanation": "List literal.",
      "code": "def nums = [1, 2, 3]"
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Groovy warm-up",
      "question": "Groovy: what prints 'Hello Ana'?",
      "options": ["println 'Hello ${name}' with single quotes", "def name = 'Ana'; println \"Hello ${name}\"", "def name = 'Ana'; println 'Hello' + ${name}", "System.print(\"Hello \" + name) in Groovy"],
      "correct": 1,
      "explanation": "GString interpolation in double quotes."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Groovy warm-up",
      "question": "Groovy: how to loop over a list?",
      "options": ["list.each { item -> println item }", "for (item of list) { println item }", "list.loop { println it }", "foreach (item in list) println item"],
      "correct": 0,
      "explanation": "Closure."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Groovy warm-up",
      "question": "Groovy: a map literal?",
      "options": ["def m = {user='a', pass='b'}", "def m = map(user: 'a', pass: 'b')", "def m = [user: 'a', pass: 'b']", "def m = <user: 'a', pass: 'b'>"],
      "correct": 2,
      "explanation": "Map literal."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Hands-on lab: write a test strategy for a sample shop",
      "question": "Your strategy document should start with what?",
      "options": [
        "Scope, goals and NFRs",
        "Final results",
        "Server invoices",
        "A random script"
      ],
      "correct": 0,
      "explanation": "Strategy structure."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Hands-on lab: write a test strategy for a sample shop",
      "question": "Which journeys belong in a shop test strategy?",
      "options": ["Only the login page and logout", "Only image and asset downloads", "Browse, search, cart, checkout", "Only the admin back-office pages"],
      "correct": 2,
      "explanation": "Key flows."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Hands-on lab: write a test strategy for a sample shop",
      "question": "Why list risks and assumptions in the strategy?",
      "options": ["JMeter requires the section", "So stakeholders know the limits", "To make the document longer", "There's no real reason"],
      "correct": 1,
      "explanation": "Transparency."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Interview questions",
      "question": "Interviewer: explain Little's Law with an example.",
      "options": ["Users = CPU × RAM, e.g. 4 × 8 = 32 users", "Users = throughput × (response + think): 10/s × 5 s = 50", "Throughput = users × CPU, e.g. 50 × 4 = 200/s", "It describes how memory grows with users"],
      "correct": 1,
      "explanation": "Common question."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Interview questions",
      "question": "Interviewer: how do you build a workload model?",
      "options": ["Guess from experience with similar apps", "Mine prod data for journeys, mix, peaks, think time", "Copy another app's model and scale it up", "Let JMeter generate one from the recording"],
      "correct": 1,
      "explanation": "Data-driven."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Interview questions",
      "question": "Interviewer: what if there are no NFRs?",
      "options": ["Test anyway, with no targets set at all", "Derive targets from data, SLAs and people; get sign-off", "Refuse to test until someone writes them", "Use JMeter's default thresholds without telling anyone"],
      "correct": 1,
      "explanation": "Proactive."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "How JMeter works",
      "question": "JMeter simulates users by what means?",
      "options": [
        "Opening real browsers per user by default",
        "Using real people",
        "Screen recording",
        "Threads sending requests at the protocol level"
      ],
      "correct": 3,
      "explanation": "Protocol-level threads."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "How JMeter works",
      "question": "Does JMeter execute page JavaScript during an HTTP request?",
      "options": [
        "Yes, always",
        "Only CSS",
        "Only images",
        "No"
      ],
      "correct": 3,
      "explanation": "Not a browser."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Test plan elements",
      "question": "Which element defines number of users?",
      "options": [
        "Listener",
        "Thread Group",
        "Timer",
        "Config element"
      ],
      "correct": 1,
      "explanation": "Users = threads."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Test plan elements",
      "question": "You need the same host and port on every request. Which element?",
      "options": [
        "Constant Timer",
        "Debug Sampler",
        "Summary Report",
        "HTTP Request Defaults"
      ],
      "correct": 3,
      "explanation": "Shared defaults."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Test plan elements",
      "question": "Requests fail because the session isn't kept between steps. Which element is missing?",
      "options": [
        "Uniform Random Timer",
        "HTTP Cookie Manager",
        "Regex Extractor",
        "View Results Tree"
      ],
      "correct": 1,
      "explanation": "Cookies."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Test plan elements",
      "question": "Which element checks that a response contains 'Order confirmed'?",
      "options": [
        "HTTP Header Manager",
        "Constant Timer",
        "Loop Controller",
        "Response Assertion"
      ],
      "correct": 3,
      "explanation": "Validation."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Test plan elements",
      "question": "Which element adds pauses between requests?",
      "options": [
        "Assertion",
        "Listener",
        "Timer",
        "Sampler"
      ],
      "correct": 2,
      "explanation": "Think time."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Test plan elements",
      "question": "Which element sends an Authorization header on every request?",
      "options": [
        "CSV Data Set Config",
        "Response Assertion",
        "HTTP Header Manager",
        "Throughput Timer"
      ],
      "correct": 2,
      "explanation": "Headers."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Test plan elements",
      "question": "Which element extracts a token from a response?",
      "options": ["A Constant Timer placed directly after it", "A post-processor, e.g. JSON or Regex Extractor", "A Summary Report listener in the same scope", "A setUp Thread Group run before the sampler"],
      "correct": 1,
      "explanation": "Extraction."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Execution order and scope",
      "question": "Correct JMeter execution order?",
      "options": ["Listeners, then samplers, then timers", "Assertions, sampler, then pre-processors", "Config, pre, timers, sampler, post, assertions, listeners", "Sampler, timers, listeners, then post-processors"],
      "correct": 2,
      "explanation": "Order."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Execution order and scope",
      "question": "A timer placed at Thread Group level applies to what?",
      "options": [
        "Only the first sampler",
        "Nothing",
        "Every sampler in its scope",
        "Only listeners"
      ],
      "correct": 2,
      "explanation": "Scope."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Execution order and scope",
      "question": "An assertion placed under one sampler applies to what?",
      "options": [
        "All samplers",
        "No sampler",
        "Only that sampler",
        "Only listeners"
      ],
      "correct": 2,
      "explanation": "Child scope."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Execution order and scope",
      "question": "Two timers in the same scope do what to a sampler's delay?",
      "options": [
        "Only the first applies",
        "They cancel",
        "Their delays add up",
        "Random one chosen"
      ],
      "correct": 2,
      "explanation": "Cumulative."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Execution order and scope",
      "question": "When do timers run relative to the sampler?",
      "options": [
        "After the sampler",
        "At test end",
        "Never",
        "Before the sampler"
      ],
      "correct": 3,
      "explanation": "Pre-delay."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Execution order and scope",
      "question": "When do post-processors run?",
      "options": ["Before the sampler runs", "At the start of the test", "After the sampler, before assertions", "After the listeners record it"],
      "correct": 2,
      "explanation": "Order."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Thread Group settings",
      "question": "100 threads with 50 s ramp-up starts users how?",
      "options": ["All of them at once", "1 new user per minute", "About 2 new users per second", "50 new users per second"],
      "correct": 2,
      "explanation": "100/50."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Thread Group settings",
      "question": "What does loop count 'Infinite' with duration 600 s do?",
      "options": ["Runs a single time", "Never stops at all", "Throws an error", "Loops until 600 s pass"],
      "correct": 3,
      "explanation": "Duration limit."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Thread Group settings",
      "question": "What does 'Action to be taken after a Sampler error: Start Next Thread Loop' do?",
      "options": ["Skips the rest of the iteration; next loop", "Stops the whole test plan immediately", "Ignores the error and carries on as normal", "Restarts that thread's JVM from scratch"],
      "correct": 0,
      "explanation": "Error handling."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Thread Group settings",
      "question": "Why use 'Same user on each iteration' off?",
      "options": ["To reuse the same session", "To speed the test up", "It has no effect", "Each loop is a fresh user"],
      "correct": 3,
      "explanation": "New user behaviour."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Thread Group settings",
      "question": "What does setUp Thread Group do?",
      "options": ["Runs after the test", "Always runs in parallel", "Never runs at all", "Runs first, e.g. to create data"],
      "correct": 3,
      "explanation": "Setup."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Thread Group settings",
      "question": "What does tearDown Thread Group do?",
      "options": ["Runs after the main groups, e.g. cleanup", "Runs before everything else in the plan", "Generates the main load for the test", "Starts the listeners for the run"],
      "correct": 0,
      "explanation": "Cleanup."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Transaction Controller vs sampler",
      "question": "You want one timing for the whole checkout flow of 4 requests. What do you use?",
      "options": [
        "Constant Timer",
        "Debug Sampler",
        "Header Manager",
        "Transaction Controller"
      ],
      "correct": 3,
      "explanation": "Groups samplers."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Transaction Controller vs sampler",
      "question": "'Generate parent sample' on a Transaction Controller does what?",
      "options": ["Shows it as one parent with child samples", "Deletes the child samples from results", "Adds think time to the transaction", "Stops errors from being counted"],
      "correct": 0,
      "explanation": "Reporting."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Transaction Controller vs sampler",
      "question": "Should timers be included in transaction times?",
      "options": ["Always — they're part of it", "It isn't configurable", "Only when there are errors", "Usually not; untick the option"],
      "correct": 3,
      "explanation": "Accurate timing."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Groovy: inspect each result",
      "question": "In a JSR223 Listener, which object gives the sample result?",
      "options": [
        "sampleResult (prev)",
        "vars.result",
        "log.result",
        "ctx.sample"
      ],
      "correct": 0,
      "explanation": "Result object."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Groovy: inspect each result",
      "question": "Groovy: log a slow sample over 2 s?",
      "options": ["if (prev.isSlow(2000)) log.warn(prev.getSampleLabel())", "if (prev.getTime() > 2000) log.warn('Slow: ' + prev.getSampleLabel())", "if (vars.get('time') > 2000) log.warn('Slow sample')", "if (prev.getLatency() > 2) log.info('Slow: ' + prev.label)"],
      "correct": 1,
      "explanation": "Inspect time.",
      "code": "if (prev.getTime() > 2000) {\n  log.warn(\"Slow: \" + prev.getSampleLabel())\n}"
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Groovy: inspect each result",
      "question": "Groovy: how to read the response code?",
      "options": ["prev.getStatusCode()", "vars.get(\"responseCode\")", "ctx.getResponseCode()", "prev.getResponseCode()"],
      "correct": 3,
      "explanation": "Response code."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Interview questions",
      "question": "Interviewer: what's the difference between a sampler and a controller?",
      "options": ["Samplers send requests; controllers order the logic", "They're the same element type in JMeter", "Controllers send requests; samplers order logic", "Samplers draw graphs; controllers send requests"],
      "correct": 0,
      "explanation": "Roles."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Interview questions",
      "question": "Interviewer: how does scoping affect a Response Assertion?",
      "options": ["It's always global to the plan", "It applies only to listeners", "Samplers at its level and below", "It has no scope at all"],
      "correct": 2,
      "explanation": "Scope."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Interview questions",
      "question": "Interviewer: name config elements you use often.",
      "options": ["Summary Report, Aggregate Report, Graphs", "Defaults, Cookie, Header, CSV Data Set Config", "Constant, Gaussian and Uniform Timers", "View Results Tree and Debug Sampler"],
      "correct": 1,
      "explanation": "Common config."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "Before recording HTTPS, what must the browser trust?",
      "options": [
        "JMeter's root CA certificate",
        "No certificate",
        "Any random cert",
        "The server's private key"
      ],
      "correct": 0,
      "explanation": "MITM proxy."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "Which browser setting points traffic at JMeter's recorder?",
      "options": ["Change the DNS to resolve to JMeter", "Proxy to localhost on the recorder port", "Clear cookies before you start recording", "Use incognito mode, and nothing else"],
      "correct": 1,
      "explanation": "Proxy."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "Recorded script has many .png, .css and analytics calls. What do you do?",
      "options": ["Keep them all in the script", "Exclude static and third-party URLs", "Delete the Thread Group", "Record again unchanged"],
      "correct": 1,
      "explanation": "Clean up."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "Where should recorded samplers be stored?",
      "options": ["A Recording Controller", "A listener element", "A timer element", "Nowhere in the plan"],
      "correct": 0,
      "explanation": "Target."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "Why add transaction names while recording?",
      "options": ["It's required syntax", "To group by business step", "To slow recording down", "There's no real reason"],
      "correct": 1,
      "explanation": "Readability."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "Recorded values like session IDs are hard-coded. What next?",
      "options": ["Correlate them with extractors", "Leave them hard-coded as is", "Delete the requests using them", "Give JMeter more heap space"],
      "correct": 0,
      "explanation": "Dynamic values."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "GUI vs CLI",
      "question": "Why run load tests in CLI mode?",
      "options": ["The CLI output looks better", "The GUI eats CPU and memory, skewing results", "The GUI can't save results to files", "There's no real difference"],
      "correct": 1,
      "explanation": "Best practice."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "GUI vs CLI",
      "question": "Which command runs plan.jmx in CLI and writes results.jtl?",
      "options": ["jmeter -gui -t plan.jmx -l results.jtl", "jmeter -t plan.jmx -n results.jtl", "jmeter -n -t plan.jmx -l results.jtl", "jmeter -n plan.jmx > results.jtl"],
      "correct": 2,
      "explanation": "CLI flags."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "GUI vs CLI",
      "question": "What does -e -o report/ add to the CLI run?",
      "options": ["Enables error logging only", "Exits early on errors", "Opens the GUI at the end", "Builds the dashboard into report/"],
      "correct": 3,
      "explanation": "Report."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "GUI vs CLI",
      "question": "Generate an HTML report from an existing results.jtl?",
      "options": ["jmeter -r results.jtl -o report/", "jmeter -g results.jtl -o report/", "jmeter -n -t results.jtl -o report/", "jmeter -l results.jtl -e report/"],
      "correct": 1,
      "explanation": "From JTL."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "GUI vs CLI",
      "question": "How do you pass a property like users=50 on the command line?",
      "options": [
        "-Jusers=50",
        "-users 50",
        "--set users",
        "-P users"
      ],
      "correct": 0,
      "explanation": "Property."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "GUI vs CLI",
      "question": "Inside the plan, how do you read the users property with default 10?",
      "options": [
        "${users}",
        "${__P(users,10)}",
        "${__V(users)}",
        "$users"
      ],
      "correct": 1,
      "explanation": "Property function."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "GUI vs CLI",
      "question": "The report output folder already contains files. What happens?",
      "options": ["It overwrites the old files", "It appends to the old report", "It ignores the old files", "It refuses unless empty or new"],
      "correct": 3,
      "explanation": "Empty folder rule."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "JMeter heap",
      "question": "JMeter crashes with OutOfMemoryError in a big test. First fix?",
      "options": ["Add more listeners to watch memory use", "Switch to GUI mode to monitor the heap", "Raise HEAP (e.g. -Xmx4g); drop heavy listeners", "Reduce the timers between the requests"],
      "correct": 2,
      "explanation": "Memory."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "JMeter heap",
      "question": "Where do you set JMeter's heap on Windows?",
      "options": ["In user.properties as heap=4g", "HEAP in jmeter.bat (or setenv.bat)", "Inside the JMX test plan file", "In the Windows registry"],
      "correct": 1,
      "explanation": "Startup script."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "JMeter heap",
      "question": "Rule of thumb for Xms and Xmx?",
      "options": ["Keep Xmx very small", "Set Xms above physical RAM", "Equal, with room left for the OS", "It isn't needed at all"],
      "correct": 2,
      "explanation": "Stable heap."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Which listeners to use during a load test",
      "question": "Which listener must be disabled during a real load test?",
      "options": [
        "View Results Tree",
        "Simple Data Writer",
        "Backend Listener",
        "None"
      ],
      "correct": 0,
      "explanation": "Heavy memory."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Which listeners to use during a load test",
      "question": "Best way to capture results during a load test?",
      "options": ["View Results Tree in GUI mode", "Screenshots of the dashboard", "CLI -l results.jtl, heavy listeners off", "Copying results out of the GUI"],
      "correct": 2,
      "explanation": "Lightweight."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Which listeners to use during a load test",
      "question": "Which listener streams live metrics to InfluxDB?",
      "options": [
        "Aggregate Graph",
        "View Results Tree",
        "Debug Sampler",
        "Backend Listener"
      ],
      "correct": 3,
      "explanation": "Live metrics."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Which listeners to use during a load test",
      "question": "Which listener is fine while debugging a script with 1 user?",
      "options": [
        "None at all",
        "Only Backend Listener",
        "Only HTML report",
        "View Results Tree"
      ],
      "correct": 3,
      "explanation": "Debugging."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Which listeners to use during a load test",
      "question": "JTL format recommended for large tests?",
      "options": [
        "XML with full responses",
        "CSV",
        "PDF",
        "HTML"
      ],
      "correct": 1,
      "explanation": "Smaller files."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Hands-on lab: record, clean up and run your first test",
      "question": "After recording, what's the first cleanup step?",
      "options": ["Add 1,000 users straight away", "Delete and re-record the plan", "Strip static/third-party calls", "Disable the Cookie Manager"],
      "correct": 2,
      "explanation": "Clean."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Hands-on lab: record, clean up and run your first test",
      "question": "Why replay with 1 user before scaling?",
      "options": ["To save electricity", "To prove it works end to end", "The licence requires it", "There's no real reason"],
      "correct": 1,
      "explanation": "Validate."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Hands-on lab: record, clean up and run your first test",
      "question": "In the HTML report, which section shows p90/p95/p99 per label?",
      "options": [
        "Top 5 errors only",
        "Test start time",
        "Statistics table",
        "APDEX colours only"
      ],
      "correct": 2,
      "explanation": "Percentiles."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Hands-on lab: record, clean up and run your first test",
      "question": "What does the APDEX score in the HTML report represent?",
      "options": ["CPU load on the server under test", "Satisfaction from time thresholds", "The error count, and nothing else", "Average response time across samples"],
      "correct": 1,
      "explanation": "Satisfaction index."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Hands-on lab: record, clean up and run your first test",
      "question": "Report shows 'Response Times Over Time' rising steadily. What does this suggest?",
      "options": ["Degradation under sustained load", "Perfect stability over time", "An error in the script", "Nothing in particular"],
      "correct": 0,
      "explanation": "Trend."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Interview questions",
      "question": "Interviewer: why not run load in GUI mode?",
      "options": ["The GUI skews the measurements", "The GUI isn't installed on servers", "The GUI generates load faster", "There's no real reason"],
      "correct": 0,
      "explanation": "Best practice."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Interview questions",
      "question": "Interviewer: what's in a JTL file?",
      "options": ["Only screenshots taken during the run", "Only the error lines from the run", "A copy of the test plan saved as XML", "One row per sample with timings and status"],
      "correct": 3,
      "explanation": "Results."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Interview questions",
      "question": "Interviewer: how do you handle HTTPS recording errors?",
      "options": ["Disable HTTPS on the production site", "Record over plain HTTP only", "Install and trust JMeter's certificate", "Ignore the browser warnings and continue"],
      "correct": 2,
      "explanation": "Certificate."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Interview questions",
      "question": "Interviewer: name two report sections you check first.",
      "options": ["The theme colours", "The report's file size", "The JMeter version", "Statistics and Top 5 Errors"],
      "correct": 3,
      "explanation": "Focus."
    },

    // 2026-12-12: replacement set.
    {"topic":"performance-test-types-and-kpis","section":"Core KPIs","question":"The search NFR is met at the 95th percentile. What does this report tell you about the slowest searches?","options":["About 1 in 100 searches took 6.4 seconds or longer","About 5 in 100 searches took 6.4 seconds or longer","No search took longer than 1.9 seconds at this load","The 780 ms average shows slow searches can be ignored"],"correct":0,"explanation":"The 99th percentile means 99% of searches were 6,400 ms or faster, so the slowest 1% took at least 6.4 s; the average and the 95th percentile both hide them.","code":"Transaction 02_Search, load test, 60 minutes at peak\nSamples            36,000\nAverage            780 ms\nMedian             610 ms\n90th percentile    1,150 ms\n95th percentile    1,900 ms\n99th percentile    6,400 ms\nError rate         0.4 %\nThroughput         10.0 per second"},
    {"topic":"performance-test-types-and-kpis","section":"Core KPIs","question":"What are the error rate and the throughput of this run?","options":["2.0% errors and 40 requests per second","2.5% errors and 2,400 requests per second","2.5% errors and 40 requests per second","0.5% errors and 240 requests per second"],"correct":2,"explanation":"Error rate = failed / total = (960 + 240) / 48,000 = 2.5% (failed assertions are failures too); throughput = 48,000 / 1,200 s = 40 per second.","code":"Run summary: checkout flow\nDuration                20 minutes\nVirtual users           200\nTotal requests          48,000\nFailed with HTTP 5xx    960\nFailed assertions       240\nPassed                  46,800\n95th percentile         1.4 s"},
    {"topic":"performance-test-types-and-kpis","section":"Test types","question":"Which test type does this planned load profile describe?","options":["A stress test","A spike test","A load test","A scalability test"],"correct":1,"explanation":"Jumping from low to very high load in seconds is a spike test: it asks whether the system survives a sudden surge, not where it slowly breaks.","code":"Planned load profile, concert ticket sale opening\n09:00  50 users, normal background traffic\n09:10  still 50 users\n09:10  jump to 2,000 users within 15 seconds\n09:10  hold 2,000 users for 5 minutes\n09:15  drop back to 50 users\n09:25  hold 50 users and watch recovery\nPass if the app stays up and errors fall under 1% within 2 minutes"},
    {"topic":"performance-test-types-and-kpis","section":"Test types","question":"Which question is this test designed to answer?","options":["Does it meet its targets at the expected peak of 300?","Does it survive a jump from 100 to 500 users in seconds?","Does it slowly degrade over many hours at normal load?","Where does it break past peak, and how does it fail?"],"correct":3,"explanation":"Keeping on adding load past the expected peak until it fails, and watching how it fails and recovers, is a stress test.","code":"Expected peak: 300 users\nStep 1   100 users for 10 min\nStep 2   200 users for 10 min\nStep 3   300 users for 10 min\nStep 4   400 users for 10 min\nStep 5   500 users for 10 min\n...      add 100 users every 10 min after that\nStop when errors pass 5% or the app stops responding\nRecord how it fails and whether it recovers afterwards"},
    {"topic":"performance-test-types-and-kpis","section":"Test types","question":"What does this scalability test show?","options":["Scaling is linear, so 8 nodes should give about 500 TPS","The app servers are the limit and need more CPU","Capacity stops growing past 2 nodes; the database is the limit","The 4-node result proves the test plan itself is broken"],"correct":2,"explanation":"Doubling from 1 to 2 nodes almost doubled throughput, but 4 nodes added only 15 TPS while the database CPU sat at 98% and the app servers idled, so the database is the bottleneck.","code":"Goal: does adding app servers add capacity?\nSame test plan and data, 30 minutes per run\nNodes   Max throughput   p95 at max\n1       120 TPS          1.8 s\n2       235 TPS          1.9 s\n4       250 TPS          4.7 s\nDuring the 4-node run: database server CPU 98%\nDuring the 4-node run: app server CPU 35%"},
    {"topic":"performance-test-types-and-kpis","section":"Test types","question":"Why would a one-hour load test at the same 150 users most likely have missed this problem?","options":["The leak needs hours at normal load before it hurts","One hour is too short to reach 150 concurrent users","A load test uses more users, which hides memory growth","Heap only grows when the load is above expected peak"],"correct":0,"explanation":"Memory left after GC grows steadily at normal load, a leak; in the first hour p95 and errors look fine, which is why leaks are found by soak (endurance) tests.","code":"Endurance test: 150 users (normal load) for 12 hours\nHour   p95       Heap used after GC     Errors\n1      0.9 s     1.1 GB                 0.0%\n3      0.9 s     1.6 GB                 0.0%\n6      1.2 s     2.3 GB                 0.1%\n9      2.0 s     3.0 GB                 0.4%\n11     4.8 s     3.6 GB (limit 4 GB)    2.7%\n12     app restarted by the platform"},
    {"topic":"performance-test-types-and-kpis","section":"Test types","question":"A reviewer checks this test strategy draft. Which mapping is wrong?","options":["1 should be a stress test","4 should be a soak test","6 should be a load test","3 should be a spike test"],"correct":3,"explanation":"A sudden 10x surge within seconds is a spike test; stress keeps increasing load past peak to find the breaking point. The other rows match the course's table.","code":"Business question                                        Test type\n1. Meets targets at the expected Black Friday peak?       Load\n2. Slows down after running all weekend at normal load?   Endurance (soak)\n3. Survives a TV advert sending 10x users in 30 seconds?  Stress\n4. Copes when the orders table holds 5 years of data?     Volume\n5. Does a third app server add capacity?                  Scalability\n6. What is normal before we upgrade the framework?        Baseline\nReviewer: please confirm each row before sign-off"},
    {"topic":"performance-test-types-and-kpis","section":"Core KPIs","question":"What is wrong with the draft plan?","options":["It should use 150,000 threads, one per session of the day","It uses total daily users instead of concurrent users","It should use 12,000 threads, one per peak-hour session","Nothing; total users per day is the right thread count"],"correct":1,"explanation":"Threads are virtual users active at the same moment. Concurrency (1,000 at peak, 12,000 × 5 / 60) is not the same as total users per day.","code":"Analytics, busiest day last year\nUnique visitors over the day      120,000\nSessions over the day             150,000\nPeak-hour sessions                12,000\nAverage session length            5 minutes\nPeak concurrent users             1,000\n\nDraft plan: one Thread Group with 120,000 threads"},
    {"topic":"performance-test-types-and-kpis","section":"Core KPIs","question":"The product owner wants to ship 4.2 because it is faster on average. What is the right reading of these results?","options":["4.2 fails the NFR; its lower average hides a slow tail","4.2 passes because its average is 200 ms lower","Both pass because both averages are under 2 s","4.1 fails because its average is above 800 ms"],"correct":0,"explanation":"The NFR is on the 95th percentile: 4.2 has p95 = 4.8 s, so it fails, even though a few fast requests pulled its average down.","code":"Load test: 250 users, 45 minutes, same data for both runs\nRelease   Average   p90     p95     p99     Errors\n4.1       900 ms    1.1 s   1.2 s   1.5 s   0.2%\n4.2       700 ms    1.0 s   4.8 s   9.6 s   0.3%\nSamples per run: about 50,000\nNFR: 95th percentile under 2 s at 250 users\nProduct owner: \"4.2 is 22% faster on average, ship it\"\nTester: \"please read the percentiles first\""},
    {"topic":"performance-test-types-and-kpis","section":"Core KPIs","question":"What is the highest load level in this step test that meets the NFR?","options":["500 users, because it has the highest throughput","400 users","300 users","200 users"],"correct":2,"explanation":"300 users is the last step with p95 under 2 s (1.7 s) and errors under 1% (0.8%); at 400 users both p95 (2.6 s) and errors (1.5%) break the NFR.","code":"NFR: 95th percentile under 2 s and error rate under 1%\nUsers   Throughput   p95       Errors\n100     25 TPS       850 ms    0.0%\n200     50 TPS       1,100 ms  0.2%\n300     74 TPS       1,700 ms  0.8%\n400     88 TPS       2,600 ms  1.5%\n500     91 TPS       5,900 ms  9.0%\nEach step held for 15 minutes"},
    {"topic":"performance-test-types-and-kpis","section":"Core KPIs","question":"Which statement about these 10 login samples is true?","options":["A typical login takes about 570 ms","The average is slower than 9 of the 10 logins","The median is 570 ms, the same as the average","Half of the logins took longer than the average"],"correct":1,"explanation":"The average is (2,160 + 3,540) / 10 = 570 ms, but 9 of the 10 logins took 280 ms or less: one slow outlier drags the mean, which is why the course reports percentiles.","code":"Login response times, 10 samples (ms)\n#1    200\n#2    210\n#3    220\n#4    230\n#5    240\n#6    250\n#7    260\n#8    270\n#9    280\n#10   3,540"},
    {"topic":"performance-test-types-and-kpis","section":"Core KPIs","question":"p95 climbed from 0.8 s to 5 s during this run. Which resource is the most likely bottleneck?","options":["The app server CPU","Garbage collection on the app server","The network link","The database connection pool"],"correct":3,"explanation":"Every pool connection is busy and 180 requests are queued for one, while CPU, GC and network are low. Connection pools are one of the resource-use KPIs the course lists.","code":"Server metrics at 250 users, during the slowdown\nApp server CPU                          42%\nApp server memory                       61%\nGC time                                 2% of wall-clock time\nDatabase server CPU                     30%\nDatabase connection pool                20 of 20 in use\nRequests waiting for a DB connection    180\nNetwork                                 15% of link capacity"},
    {"topic":"performance-test-types-and-kpis","section":"Why performance testing","question":"The functional regression (one user, all green) passed, yet checkout failed at 1,800 users because the database connection pool ran out. Why did the functional suite miss it?","options":["Functional tests run too quickly to notice slow queries","The functional suite reported averages, not percentiles","Pool exhaustion only appears when many users run at once","Connection pools only exist in production environments"],"correct":2,"explanation":"Functional testing proves a feature works for one user; problems such as exhausted connection pools, leaks and lock contention only show up under load."},
    {"topic":"performance-test-types-and-kpis","section":"Tools in the market","question":"Which statement about the tools named in the course is false?","options":["LoadRunner is the main open-source load testing tool","Gatling and k6 are code-first load testing tools","Locust is a load testing tool based on Python","BlazeMeter is a cloud runner for JMeter scripts"],"correct":0,"explanation":"LoadRunner is the main commercial tool; JMeter is the open-source, Java-based, protocol-level tool used in this course."},
    {"topic":"performance-test-types-and-kpis","section":"Before you start: setup checklist","question":"Checked against the course's setup checklist, what should you change on this machine?","options":["Nothing; JMeter 5.6.x needs exactly Java 8 to run","Move the Plugins Manager jar from lib/ext into bin/","Download JMeter 4 instead, as 5.6.3 needs Java 21","Install Java 17 or later; 8 works, but 17+ is advised"],"correct":3,"explanation":"JMeter 5.6.x runs on Java 8+, but the project recommends 17+ and the next major release will require it. The Plugins Manager jar belongs in lib/ext, as here.","code":"$ java -version\njava version \"1.8.0_401\"\nJava(TM) SE Runtime Environment (build 1.8.0_401-b10)\n$ ls ~/tools\napache-jmeter-5.6.3\napache-jmeter-5.6.3.tgz\napache-jmeter-5.6.3.tgz.sha512\n$ ls ~/tools/apache-jmeter-5.6.3/lib/ext | grep plugins\njmeter-plugins-manager-1.10.jar"},
    {"topic":"performance-test-types-and-kpis","section":"Before you start: setup checklist","question":"Following the course's setup rules, which targets may you use for this lab?","options":["A, B and E","A and E only","A, B, C and E","B only, as it is meant for practice"],"correct":1,"explanation":"You may only load targets you own or have written permission for. Local Docker apps are fine; blazedemo.com is for light scripting only, not a 500-user stress test.","code":"Lab: 500-user stress test for 30 minutes\nCandidate targets\nA  Juice Shop in Docker on your own laptop\nB  blazedemo.com, a public practice site\nC  The company's production shop (approval \"probably fine\")\nD  A competitor's shop, to compare speeds\nE  Spring PetClinic in Docker on your own laptop\nOnly targets you own or have written permission for"},
    {"topic":"performance-test-types-and-kpis","section":"Test types","question":"The reviewer asks how the team will know the index helped. What is missing from this plan?","options":["A baseline run of the same test before the index","A spike test to 10x users after the index is added","A soak test of 24 hours before deploying the index","A scalability test at 1, 2 and 4 nodes afterwards"],"correct":0,"explanation":"A baseline is a small, repeatable test of what normal is today, run before the change; without it there is nothing to compare the new numbers with.","code":"Ticket PERF-212: add an index on orders.customer_id\nPlan\n1. Deploy the index to the test environment\n2. Run the 250-user load test for 60 minutes\n3. Report p95 and throughput to the team\n4. Close the ticket\nReviewer: \"How will we know the index helped?\"\nOwner: \"The numbers will look good.\""},
    {"topic":"performance-test-types-and-kpis","section":"Test types","question":"Which test type does this plan describe?","options":["A soak test","A stress test","A volume test","A scalability test"],"correct":2,"explanation":"Large data sets with a normal number of users is a volume test; the user count does not change, the data size does.","code":"Next year the orders table grows from 2 million to 60 million rows\nExpected users stay the same, 250 at peak\nConcern: the order history page and the nightly export\nSteps\n1. Fill the test database with 60 million generated orders\n2. Run 250 users for 60 minutes\n3. Compare p95 of 05_OrderHistory with today's baseline\n4. Time the nightly export on the large data set"},
    {"topic":"performance-test-types-and-kpis","section":"Core KPIs","question":"Which statement about the course's core KPIs is false?","options":["Concurrency is the number of users active at the same moment","The 95th percentile is the average time of the slowest 5%","Error rate is failed requests divided by total, as a percent","Throughput is requests or transactions handled per second"],"correct":1,"explanation":"The 95th percentile is the time that 95% of requests met or beat; it is not an average of anything."},
    {"topic":"performance-test-types-and-kpis","section":"Interview questions","question":"In an interview you are asked how a load test differs from a stress test. Which answer is best?","options":["Load uses fewer users; stress keeps the same users running for longer","Load runs in the GUI to watch results; stress runs from the command line","Load reports averages only; stress is the test that reports percentiles","Load checks targets at expected peak; stress goes past it to find the break"],"correct":3,"explanation":"Load checks behaviour at the expected peak against targets; stress pushes beyond peak to find the breaking point and see how the system fails and recovers."},
    {"topic":"performance-test-types-and-kpis","section":"Core KPIs","question":"Why did throughput jump and the average time fall at 600 users?","options":["The server warmed up at step 4 and became faster under load","JMeter ran out of heap and stopped measuring response times","Fast 503 errors still count as requests and drag the average down","More users always means more throughput and lower average times"],"correct":2,"explanation":"Throughput counts every request, including failures; rejected requests return in milliseconds, so throughput rises and the average falls while 38% of requests fail. Always read throughput next to the error rate.","code":"Step   Users   Throughput   Average   Error rate\n1      100     50 /s        0.9 s     0.1%\n2      200     95 /s        1.1 s     0.3%\n3      400     160 /s       1.6 s     0.9%\n4      600     310 /s       0.4 s     38%\nMost errors at step 4: HTTP 503 returned in under 50 ms\nApp server log at step 4: \"request queue full, rejecting\"\nThink time unchanged across all steps"},
    {"topic":"performance-test-types-and-kpis","section":"Test types","question":"A push notification at 12:00 will take traffic from 300 to 6,000 users within 20 seconds, for about 3 minutes. Which test fits, and why?","options":["Spike, because it checks survival of a sudden surge","Stress, because it slowly adds load until the system breaks","Soak, because it holds the surge for 4 to 24 hours","Volume, because it uses a much larger number of users"],"correct":0,"explanation":"A jump from low to very high load in seconds is exactly what a spike test models."},
    {"topic":"performance-test-types-and-kpis","section":"Core KPIs","question":"Which change makes this report fit the course's KPI advice?","options":["Replace the max column with the median time per flow","Report total users per day instead of concurrent users","Drop the request counts, because only averages matter","Report 90th, 95th and 99th percentiles and the error rate"],"correct":3,"explanation":"Averages hide slow outliers (the max values show there are some), so report percentiles; error rate is a core KPI the report does not collect at all.","code":"Weekly performance report, release 7.3\nLoad: 250 concurrent users for 60 minutes\nFlow        Avg time   Max time   Requests\nLogin       0.6 s      14.2 s     21,000\nSearch      0.9 s      11.8 s     64,000\nCheckout    1.3 s      19.5 s     6,500\nErrors: not collected in this run\nSummary: every flow averages under 1.5 s, PASS"},
    {"topic":"performance-test-types-and-kpis","section":"Test types","question":"A soak test plan says \"run 2x the expected peak for 30 minutes and watch memory\". What is wrong with it?","options":["Soak tests should use a sudden jump, not a steady load","A soak runs normal load for 4 to 24 hours, not 2x for 30 minutes","Soak tests only measure data size, not memory","Nothing; 30 minutes at 2x is the course's soak definition"],"correct":1,"explanation":"Endurance (soak) tests run normal load for 4 to 24 hours, because degradation such as leaks needs time to show."},
    {"topic":"performance-test-types-and-kpis","section":"How this course works","question":"You already work with test types and KPIs every day. Following the course's advice, what do you do this week?","options":["Take the topic test first; with 80% or more, skip to the lab","Skip the week entirely, including the hands-on lab","Read the concepts twice before trying any of the quiz","Take the test; with 50% or more, move to the next week"],"correct":0,"explanation":"If you already know a topic, take the topic test first; score 80% or better and skip to the lab."},
    {"topic":"performance-test-types-and-kpis","section":"Tools in the market","question":"Which tool from the course fits every constraint in this list?","options":["Locust","LoadRunner","Apache JMeter","NeoLoad"],"correct":2,"explanation":"JMeter is open source, written in Java and protocol level, and BlazeMeter runs JMeter scripts in the cloud. Locust is Python based; LoadRunner and NeoLoad are commercial.","code":"Team requirements for choosing a load tool\n- Free and open source, no licence budget\n- Works at the protocol level, no real browser\n- Scripts built in a GUI, then run from the command line\n- Team knows Java well and has no Python skills\n- Existing scripts must be reusable in a cloud runner later\n- Concepts must carry over if the tool changes\n- Results must be readable by the whole team"},
    {"topic":"performance-test-types-and-kpis","section":"Test types","question":"Which statement about the course's test types is false?","options":["A load test holds the expected users for 30 to 60 minutes","A volume test adds many more users while data stays small","A soak test runs normal load for 4 to 24 hours","A spike test jumps from low to very high load in seconds"],"correct":1,"explanation":"A volume test uses big database or file sizes with normal users; the data grows, not the user count."},
    {"topic":"performance-test-types-and-kpis","section":"Core KPIs","question":"Roughly how many of these requests took longer than 7.5 seconds?","options":["About 10,000, the slowest 5%","About 20,000, the slowest 10%","Only 1, the request at the max","Up to about 2,000, the slowest 1%"],"correct":3,"explanation":"99% of requests were 7.5 s or faster, so at most the slowest 1% of 200,000, about 2,000 requests, were slower; the average and median would never show them.","code":"Search API, 60-minute load test\nRequests          200,000\nMedian            0.4 s\n90th percentile   0.8 s\n95th percentile   0.9 s\n99th percentile   7.5 s\nMax               21.0 s\nError rate        0.1%"},
    {"topic":"performance-test-types-and-kpis","section":"Core KPIs","question":"Why does the course ask you to watch CPU, memory, connection pools and GC time on the servers during a test?","options":["They replace response times when reporting against NFRs","JMeter cannot measure response times without them","Response times show a problem; resource use points to its cause","They are only needed for soak tests, not for load tests"],"correct":2,"explanation":"Resource use is a core KPI: slow percentiles tell you something is wrong, while CPU, memory, pools and GC show where the bottleneck is."},
    {"topic":"performance-test-types-and-kpis","section":"Why performance testing","question":"Which point from the course does this incident report illustrate best?","options":["Load-only problems reach production when nobody tests under load","A larger functional regression would have caught the pool limit","Percentile reporting would have hidden this error spike","Only soak tests can find connection pool problems"],"correct":0,"explanation":"Exhausted connection pools only appear under load, so without performance tests customers find them in production; a functional pass with one user proves nothing about 1,800 users.","code":"Incident INC-4471, Black Friday\n10:02  checkout errors climb to 30% at 1,800 concurrent users\n10:05  database connection pool exhausted (50 of 50 in use)\n10:40  pool raised to 150, errors fall to 0.5%\nImpact: about 3,800 lost orders\nTesting before release: regression suite with 1 user, all green\nNo performance test planned \"because nothing changed in checkout\"\nAction: add a peak load test to every release"},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Little's Law","question":"Using Little's Law, how many virtual users does this test need?","options":["320 users","280 users","40 users","20 users"],"correct":0,"explanation":"N = X × (R + Z) = 80 × (0.5 + 3.5) = 80 × 4 = 320 virtual users.","code":"Peak-hour target for the search API\nThroughput target (X)      80 TPS\nExpected response (R)      0.5 s\nThink time (Z)             3.5 s\nFlows in this test         search only\nRamp-up                    400 s\nHold at target             60 minutes\nGenerators                 2 machines"},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Little's Law","question":"According to Little's Law, what is the highest throughput this test can produce?","options":["About 62.5 TPS, so the target is met","160 TPS, well above the target","50 TPS, so the target is missed","250 TPS, well above the target"],"correct":2,"explanation":"X = N / (R + Z) = 200 / (0.8 + 3.2) = 200 / 4 = 50 TPS, below the 60 TPS target; you would need 60 × 4 = 240 users.","code":"Thread Group\n  Users (N)                  200\n  Ramp-up                    100 s\n  Duration                   45 min\nMeasured during the hold\n  Average response (R)       0.8 s\n  Think time per request (Z) 3.2 s\nQuestion from the team lead\n  \"Will this reach the 60 TPS target?\""},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Groovy warm-up","question":"What happens when this Groovy script runs?","options":["It prints 600 users and a 100% mix, and the assert passes","It prints 600.0 users and a 98% mix, then the assert fails","It fails at once because 0.8 is not a whole number","It prints 504.0 users (120 × 4.2), then the assert fails"],"correct":1,"explanation":"120 × (0.8 + 4.2) = 120 × 5.0 = 600.0 users; the flows add up to 55 + 25 + 12 + 6 = 98, so the final assert (sum == 100) fails after both lines print.","code":"// Size the test and check the workload mix\ndef tps = 120\ndef responseTime = 0.8   // seconds\ndef thinkTime = 4.2      // seconds\ndef users = tps * (responseTime + thinkTime)\nprintln \"Users needed: ${users}\"\ndef flows = [browse: 55, search: 25, cart: 12, checkout: 6]\nprintln \"Mix total: ${flows.values().sum()}%\"\nassert flows.values().sum() == 100"},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Workload model","question":"How many concurrent users should run the checkout flow?","options":["240 users","48 users","480 users","24 users"],"correct":3,"explanation":"Concurrent users = 4,800 × 6 / 60 = 480; checkout is 5% of them, 0.05 × 480 = 24. (240 is 5% of the sessions, not of the concurrent users.)","code":"Peak hour, from the web server access logs\nSessions                    4,800\nAverage session length      6 minutes\nFlow mix\n  Browse        60%\n  Search        25%\n  Add to cart   10%\n  Checkout       5%"},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Non-functional requirements (NFRs)","question":"What is the verdict for this run?","options":["Pass: every response time NFR is met at this load","Pass: throughput beats its target, which outranks CPU","Fail: CPU breaks its 70% limit even though all times pass","Fail: search at 1.4 s is too close to its 1.5 s limit"],"correct":2,"explanation":"A resource limit is part of the NFR set; CPU at 84% breaks the 70% limit, so the run fails even though all the response time targets pass.","code":"Load test at 250 concurrent users, 60 minutes\nNFR                                     Result\nLogin p95 under 2 s                     1.7 s\nSearch p95 under 1.5 s                  1.4 s\nError rate under 1%                     0.6%\nApp server CPU under 70%                84%\nThroughput at least 40 TPS              46 TPS\nTester's note: \"all response times pass\""},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Non-functional requirements (NFRs)","question":"Which candidates are complete NFRs by the course's rule?","options":["C and G","C only","C and D","C, D and G"],"correct":0,"explanation":"Every NFR needs a metric, a threshold and a load level (plus a resource limit where it matters). D has no load level; A, B, E and F have no measurable threshold.","code":"Candidate NFRs for the login service\nA  The site should be fast and stable under load.\nB  Login must respond quickly for most users.\nC  Login p95 under 2 s at 250 concurrent users, errors under 1%.\nD  Login p95 under 2 s.\nE  Login must handle Black Friday traffic.\nF  CPU must stay low during tests.\nG  Search p95 under 1.5 s at 400 concurrent users, CPU under 70%."},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Performance testing life cycle","question":"Which step in this project plan is out of place?","options":["Monitoring should start only after the analysis step","Retest should come before the report and tuning step","Test data must be created before the NFRs are agreed","Scripting should come after the workload model and environment"],"correct":3,"explanation":"The course's order is NFRs, workload model, environment, scripting, test data, execution, monitoring, analysis, report and tuning, retest; scripting belongs after the model and environment.","code":"1. Agree NFRs with the business\n2. Script the flows: record, correlate, parameterize\n3. Build the workload model: flows, mix, peak rates\n4. Prepare a production-like environment with monitoring\n5. Create enough realistic test data\n6. Execute the planned tests\n7. Monitor the servers during each run\n8. Analyse against the NFRs\n9. Report and tune\n10. Retest to prove the fix"},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Workload model","question":"The test passed, but production fell over at peak. What is the most likely reason?","options":["500 users is too few; the test should use total daily users","It never ran search, cart and checkout in their real mix","The home page needs a longer think time in the script","p95 is the wrong KPI; the test should report the average"],"correct":1,"explanation":"A realistic test mixes business flows in their real proportions; hammering only the home page never exercised the heavier search and checkout paths that real users mostly used.","code":"Load test script                Production peak hour (analytics)\nFlow          Share             Flow          Share\nHome page     100%              Home page     15%\n                                Search        40%\n                                Product view  30%\n                                Add to cart   10%\n                                Checkout       5%\nTest result: p95 0.3 s, 0% errors at 500 users, PASS"},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Little's Law","question":"The team removes the think time to \"speed up the test\". Roughly what throughput will the same 250 users now try to drive?","options":["250 TPS, five times the old load","50 TPS, because the user count did not change","About 62 TPS (250 / 4)","1,250 TPS (250 × 5)"],"correct":0,"explanation":"X = N / (R + Z) = 250 / (1 + 0) = 250 TPS, five times the 50 TPS before. Removing think time with fixed users multiplies the load.","code":"Before the change\n  Users (N)          250\n  Response (R)       1 s\n  Think time (Z)     4 s\n  Throughput (X)     50 TPS\nAfter the change\n  Users (N)          250\n  Think time (Z)     0 s\n  Assume R stays 1 s"},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Little's Law","question":"Two flows run in separate Thread Groups. How many virtual users are needed in total?","options":["350 users","420 users","360 users","300 users"],"correct":2,"explanation":"Search needs 30 × (1 + 9) = 300 users and checkout 5 × (2 + 10) = 60 users, 360 in total. Applying one flow's times to the combined 35 TPS gives the wrong 350 or 420.","code":"Flow       Target X   Response R   Think time Z\nSearch     30 TPS     1 s          9 s\nCheckout   5 TPS      2 s          10 s\n\nSizing rule: N = X × (R + Z), per flow\nRamp-up: 300 s for each Thread Group\nHold: 60 minutes\nData: one CSV row per user"},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Workload model","question":"How many concurrent users should the search flow get?","options":["700 users","105 users","120 users","300 users"],"correct":1,"explanation":"Concurrent users = 2,000 × 9 / 60 = 300; search is 35% of them, 0.35 × 300 = 105. (700 is 35% of the sessions.)","code":"Peak hour, from analytics\nSessions                    2,000\nAverage session length      9 minutes\nFlow mix\n  Browse        40%\n  Search        35%\n  Add to cart   20%\n  Checkout       5%"},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Little's Law","question":"A test keeps 300 users with 4 s think time. Response time rises from 1 s to 3 s under load. Roughly what throughput do they now produce?","options":["60 TPS, because the user count is unchanged","75 TPS","100 TPS","About 43 TPS"],"correct":3,"explanation":"With Z = 4 s: before, X = 300 / (1 + 4) = 60 TPS; after, X = 300 / (3 + 4) ≈ 42.9 TPS. With fixed users, slower responses mean fewer requests per second."},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Non-functional requirements (NFRs)","question":"Which NFRs fall short of the course's rule?","options":["NFR-5 and NFR-6","Only NFR-6","NFR-3 and NFR-6","NFR-4 and NFR-6"],"correct":2,"explanation":"Every NFR needs a metric, a threshold and a load level. NFR-3 has no load level and NFR-6 has neither a metric nor a threshold; NFR-5 is a valid resource limit.","code":"NFR list, release 9\nNFR-1  Login p95 under 2 s at 250 concurrent users\nNFR-2  Search p95 under 1.5 s at 400 concurrent users\nNFR-3  Checkout p95 under 3 s\nNFR-4  Error rate under 1% at 250 concurrent users\nNFR-5  Database CPU under 70% at 250 concurrent users\nNFR-6  Search must feel fast on mobile phones\nOwner: product team; signed off by operations"},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Workload model","question":"According to the course, what does this workload model still need before scripting starts?","options":["Think times and the test data each flow needs","A spike profile for every flow in the mix","The total number of users per day for each flow","The averages of last year's load test results"],"correct":0,"explanation":"A workload model gathers peak-hour volume, the top flows, their mix, think times and data needs; this draft has no think times or data needs.","code":"Workload model draft, shop\nPeak-hour volume       3,000 sessions (from analytics)\nAverage session        5 minutes, so 250 concurrent users\nTop flows and mix\n  Browse      60%\n  Search      25%\n  Cart        10%\n  Checkout     5%\nOpen items: none"},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Workload model","question":"The monitoring tool reports 400 concurrent users at peak with an average session of 8 minutes. How many sessions does the peak hour hold?","options":["3,200 sessions","50 sessions","53 sessions","3,000 sessions"],"correct":3,"explanation":"Concurrent = sessions × session minutes / 60, so sessions = 400 × 60 / 8 = 3,000. (3,200 multiplies by 8 instead of dividing.)"},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Little's Law","question":"A tester sets 1,000 users \"to be safe\" for this target. What load would they try to drive?","options":["50 TPS, the target, because the NFR caps it","200 TPS, four times the target","250 TPS, five times the target","1,000 TPS, one per user per second"],"correct":1,"explanation":"X = N / (R + Z) = 1,000 / 5 = 200 TPS, four times the 50 TPS target. The target only needs 50 × 5 = 250 users.","code":"NFR: search p95 under 2 s at 50 TPS\nMeasured response (R)     1 s\nPlanned think time (Z)    4 s\nThread Group settings\n  Number of threads       1,000\n  Ramp-up                 500 s\n  Duration                60 min\nNobody ran the Little's Law numbers"},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Performance testing life cycle","question":"In this status report, which life cycle step comes next?","options":["Retest to prove the fix worked","Repeat the workload model from scratch","Write the NFRs again with the new index","Close the project; the report is enough"],"correct":0,"explanation":"After report and tuning, the life cycle ends with a retest to prove the fix worked.","code":"Status, checkout performance project\n[done] NFRs agreed with the business\n[done] Workload model and environment ready\n[done] Scripts recorded, correlated, parameterized\n[done] Test data loaded for 250 users\n[done] Load test executed and monitored\n[done] Analysis: slow query on order history found\n[done] Report shared; index added to fix the query\n[next] ?"},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Hands-on lab: write a test strategy for a sample shop","question":"Which lab requirement does this week1-strategy.md fail?","options":["It must list at least 10 user flows, not 5","It must use total daily users, not 250 users","It must plan at least load, stress and soak tests","It must target blazedemo.com, not Juice Shop"],"correct":2,"explanation":"The lab asks for at least load, stress and soak tests; this strategy has load and spike only. The other parts match the lab (5 flows, 250 users, 4 NFRs).","code":"week1-strategy.md\nTarget: Juice Shop in Docker on localhost:3000\nFlows: home, search, product view, login, add to basket\nPeak: 3,000 sessions/hour, 5-minute sessions = 250 users\nMix and think time set for each of the 5 flows\nNFR 1-4 written as metric + threshold + load level\nTest types: load (60 min) and spike (10x in 20 s)\nReason: spike covers the busiest moments"},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Groovy warm-up","question":"What is the last line this Groovy script prints?","options":["checkout -> 5 users","checkout -> 16 users","checkout -> 2 users","checkout -> 12 users"],"correct":1,"explanation":"users = 40 × (2 + 6) = 320; the map keeps insertion order, so checkout prints last with 320 × 5 / 100 = 16 users, and the assert passes (50 + 30 + 15 + 5 = 100).","code":"def tps = 40            // target transactions per second\ndef responseTime = 2    // seconds\ndef thinkTime = 6       // seconds\ndef users = tps * (responseTime + thinkTime)\nprintln \"Users needed: ${users}\"\n\ndef flows = [browse: 50, search: 30, cart: 15, checkout: 5]\nflows.each { name, pct -> println \"${name} -> ${users * pct / 100} users\" }\nassert flows.values().sum() == 100"},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Little's Law","question":"The business halves the think time in the model from 4 s to 2 s. Target 50 TPS, response 1 s. How many users does the test now need?","options":["250 users","125 users","100 users","150 users"],"correct":3,"explanation":"N = 50 × (1 + 2) = 150 users, down from 50 × (1 + 4) = 250. Shorter think time means fewer users for the same throughput."},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Little's Law","question":"Which statement about Little's Law is false?","options":["N counts users active at the same moment, not users per day","At the same R and Z, doubling the target X doubles N","Cutting think time lowers the load a fixed user count drives","R and Z must be in seconds when X is per second"],"correct":2,"explanation":"With fixed users, X = N / (R + Z): less think time means each user loops faster, so the load goes up, not down."},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Non-functional requirements (NFRs)","question":"A stakeholder emails \"The new search must be fast, even on busy days.\" Which rewrite turns it into a testable NFR?","options":["Search p95 under 1.5 s at 400 concurrent users, errors under 1%","Search must be faster than the current release on busy days","Search average must stay low during the Black Friday peak","Search must be tested with as many users as possible"],"correct":0,"explanation":"A testable NFR has a metric (p95), a threshold (1.5 s), a load level (400 concurrent users) and can pass or fail; the others are vague."},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Little's Law","question":"How many virtual users does the checkout test need?","options":["50 users","216,000 users","10 users","60 users"],"correct":3,"explanation":"X = 18,000 / 3,600 s = 5 TPS, so N = 5 × (2 + 10) = 60. Using 18,000 directly as X gives the absurd 216,000.","code":"Peak hour from the order database\n  Checkouts completed        18,000\nMeasured from production\n  Checkout response (R)      2 s\n  Think time per step (Z)    10 s\nSizing rule from the course\n  N = X × (R + Z)\nAssume one checkout request per iteration"},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Performance testing life cycle","question":"Which two problems does this environment sheet show?","options":["Too much data and too many monitoring dashboards","Not production-like, and testers have no monitoring access","Production is too big and should be scaled down","Only the load generator matters, so nothing needs fixing"],"correct":1,"explanation":"Step 3 of the life cycle asks for a production-like test environment with monitoring access; this one is a fraction of production and testers cannot see the servers.","code":"Environment sheet, load test week 3\n                    Production       Test environment\nApp servers         6 x 8 CPU        2 x 2 CPU\nDatabase            32 GB RAM        4 GB RAM\nData volume         40 M orders      20 k orders\nMonitoring          full dashboards  no access for testers\nLoad generators     n/a              1 laptop on Wi-Fi\nPlanned load        250 users (production peak)"},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Little's Law","question":"How many virtual users does Little's Law give for these numbers?","options":["100 users","10,090 users, as the colleague worked out","90 users","110 users"],"correct":0,"explanation":"Convert to seconds first: R = 0.5 s, so N = 20 × (0.5 + 4.5) = 20 × 5 = 100. The colleague mixed milliseconds and seconds.","code":"Target throughput (X)     20 TPS\nResponse time (R)         500 ms\nThink time (Z)            4.5 s\n\nSizing note from a colleague\n\"N = 20 x (500 + 4.5) = 10,090 users\"\nRamp-up planned           200 s\nDuration planned          45 min"},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Performance testing life cycle","question":"What will go wrong with this setup, and which life cycle step covers it?","options":["Nothing; 20 accounts can be shared by any number of users","It fails the workload model step, because the mix is wrong","Many users share each account; the test data step needs more data","It fails monitoring, because 250 users need more dashboards"],"correct":2,"explanation":"The test data step asks for enough realistic data for every user; 20 accounts for 250 users means about 12 users share each basket, which real users never do.","code":"Load test: 250 concurrent users, 60 minutes\nFlow: login, search, add to basket, checkout\nCSV Data Set Config: users.csv\nusers.csv contains 20 login accounts\nEvery user logs in with a row from the CSV\nProduction: each customer has their own basket\nPlan sign-off: tomorrow\nOwner: performance team"},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Interview questions","question":"A client says \"just use 1,000 virtual users, it's a nice round number.\" What is the best reply?","options":["Agree; more users always makes the test safer","Derive users from the workload model and Little's Law","Use the total daily visitors, which is even safer","Start at 1,000 and remove users until it passes"],"correct":1,"explanation":"Decide virtual users from the workload model and Little's Law (peak-hour volume, response time and think time), not by guessing."},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Workload model","question":"What throughput should the load test target?","options":["About 32 TPS, the average of these hours","180,000 TPS, the 12:00 count","12 TPS, the 08:00 start of the day","50 TPS, from the 12:00 peak hour"],"correct":3,"explanation":"The workload model uses the peak-hour volume: 180,000 / 3,600 s = 50 TPS. The average (about 31.7 TPS) would under-test the busiest hour.","code":"Requests per hour, all flows, busiest day\n08:00    43,200\n09:00    90,000\n10:00   108,000\n11:00   144,000\n12:00   180,000\n13:00   162,000\n14:00    72,000"},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Little's Law","question":"The test only reached 25 TPS instead of the 50 TPS target. What explains it?","options":["JMeter can only reach half of the planned throughput","The think time is applied twice by the Thread Group","Responses slowed to 6 s, so each user loops less often","250 users is more than Little's Law allows for 50 TPS"],"correct":2,"explanation":"X = N / (R + Z) = 250 / (6 + 4) = 25 TPS. In a fixed-user test, slower responses lower the throughput the users can drive.","code":"Sized with Little's Law\n  Target 50 TPS, R = 1 s, Z = 4 s, so N = 250\nMeasured during the hold\n  Users running        250\n  Think time (Z)       4 s\n  Response time (R)    6 s\n  Throughput           25 TPS\n  Errors               0.2%"},
    {"topic":"workload-modelling-little-s-law-and-nfrs","section":"Non-functional requirements (NFRs)","question":"A colleague's strategy has the NFR \"The shop should not crash on Black Friday.\" Why does the course reject it?","options":["It has no metric, threshold or load level to judge","It names a business event instead of a date","It should mention the average response time","NFRs must not mention production events"],"correct":0,"explanation":"NFRs must be able to pass or fail: each needs a metric, a threshold and a load level, and where it matters a resource limit."},
    {"topic":"test-plan-elements-and-execution-order","section":"Execution order and scope","question":"Which statement about the timers in this plan is true?","options":["All three wait 3 s; only 02_Search also gets the random delay","Only 01_Home waits 3 s; the Constant Timer sits above it","The Uniform Random Timer delays 02_Search and 03_Product","No sampler waits, because timers must sit under a sampler"],"correct":0,"explanation":"An element applies to its parent and all of its children: the Constant Timer under the Thread Group delays every sampler, while the timer directly under 02_Search affects only that sampler.","code":"Test Plan\n  Thread Group (50 users)\n    HTTP Cookie Manager\n    Constant Timer (3000 ms)\n    01_Home        (HTTP Request)\n    02_Search      (HTTP Request)\n      Uniform Random Timer (1000 ms + up to 2000 ms)\n    03_Product     (HTTP Request)\n    Summary Report"},
    {"topic":"test-plan-elements-and-execution-order","section":"Execution order and scope","question":"Each JSR223 element below writes one log line. In what order are the lines written for one run of 02_Search?","options":["post, pre, assert (the order in the tree)","pre, assert, post","pre, post, assert","assert, post, pre"],"correct":2,"explanation":"For each sampler JMeter runs Pre-Processors, Timers, the Sampler, Post-Processors, Assertions and Listeners, whatever their order in the tree.","code":"Thread Group (1 user, 1 loop)\n  02_Search (HTTP Request)\n    JSR223 PostProcessor     logs \"post\"\n    Response Assertion       logs nothing\n    JSR223 PreProcessor      logs \"pre\"\n    Constant Timer (500 ms)\n    JSR223 Assertion         logs \"assert\"\n  Summary Report\nChildren are listed in the order they appear in the tree."},
    {"topic":"test-plan-elements-and-execution-order","section":"Execution order and scope","question":"01_Login passes, but 02_Search and 03_Product fail on every run. Why?","options":["Response Assertions only work on POST requests such as 01_Login","The assertion sits under the Thread Group, so it checks every sampler","The Cookie Manager runs after the assertion and clears the text","HTTP Request Defaults override the assertion for later requests"],"correct":1,"explanation":"Scope: an assertion under the Thread Group applies to every sampler in the group. Move it under 01_Login so it checks only the login response.","code":"Thread Group (10 users)\n  HTTP Request Defaults (shop.local, port 8080)\n  HTTP Cookie Manager\n  Response Assertion: response contains \"Welcome back\"\n  01_Login       POST /login\n  02_Search      GET  /search?q=shoes\n  03_Product     GET  /product/42\nRun result: 01_Login passes; 02_Search and 03_Product fail\nFailure message: Test failed: text expected to contain \"Welcome back\""},
    {"topic":"test-plan-elements-and-execution-order","section":"Thread Group settings","question":"How fast do users start, and when are all of them running?","options":["2 per second; all running at t = 120 s","0.5 per second; all running at t = 540 s","4 per second; all running at t = 60 s","2 per second; all running at about t = 180 s"],"correct":3,"explanation":"240 threads over a 120 s ramp-up start 2 per second; with a 60 s startup delay first, the ramp runs from 60 s to about 180 s.","code":"Thread Group\n  Number of threads (users)     240\n  Ramp-up period (seconds)      120\n  Loop count                    Infinite\n  Specify thread lifetime       yes\n  Duration (seconds)            1800\n  Startup delay (seconds)       60\nStart is pressed at t = 0 s."},
    {"topic":"test-plan-elements-and-execution-order","section":"Groovy: inspect each result","question":"This sample took 2,400 ms, returned 620,000 bytes and code 200. What does the report show for it?","options":["Failed, with the message \"Page too large: 620000 bytes\"","Passed, because the response code is 200","Failed, with the message \"Too slow: 2400 ms\"","Failed twice, so it counts as two errors"],"correct":2,"explanation":"Both checks fire; the second setResponseMessage overwrites the first, so the one failed sample shows \"Too slow: 2400 ms\". A 200 code does not stop a post-processor failing the sample.","code":"// JSR223 PostProcessor (Groovy) under 03_Product\nlog.info(\"Sampler: ${prev.getSampleLabel()} took ${prev.getTime()} ms, code ${prev.getResponseCode()}\")\n\nif (prev.getBytesAsLong() > 500_000) {\n    prev.setSuccessful(false)\n    prev.setResponseMessage(\"Page too large: ${prev.getBytesAsLong()} bytes\")\n}\nif (prev.getTime() > 2000) {\n    prev.setSuccessful(false)\n    prev.setResponseMessage(\"Too slow: ${prev.getTime()} ms\")\n}"},
    {"topic":"test-plan-elements-and-execution-order","section":"Test plan elements","question":"A junior labelled each element's type. Which label is wrong?","options":["Constant Throughput Timer, which is a Timer","User Parameters, which is a Config Element","JSON Extractor, which is an Assertion","Once Only Controller, which is a Sampler"],"correct":0,"explanation":"The Constant Throughput Timer is a Timer (with Constant and Uniform Random). User Parameters is a Pre-Processor, the JSON Extractor a Post-Processor, Once Only a Logic Controller.","code":"Element                       Type given\nHTTP Request Defaults         Config Element\nJSON Extractor                Post-Processor\nDuration Assertion            Assertion\nConstant Throughput Timer     Logic Controller\nUser Parameters               Pre-Processor\nOnce Only Controller          Logic Controller\nAggregate Report              Listener\nJDBC Request                  Sampler"},
    {"topic":"test-plan-elements-and-execution-order","section":"How JMeter works","question":"What best explains the gap between these two numbers?","options":["JMeter's clock is wrong because the run used CLI mode","50 users is too few for JMeter to measure correctly","The server is overloaded, which only real users can see","JMeter does not render pages or run JavaScript"],"correct":3,"explanation":"JMeter sends protocol-level requests; it does not render pages or run JavaScript, so it measures the HTML response (310 ms) but not the browser work that real users wait for.","code":"JMeter, CLI run with 50 users\n  03_ProductPage     p95 310 ms     errors 0%\nReal-user monitoring, same hour\n  Product page fully loaded   p95 4.2 s\nPage details\n  HTML document              28 KB\n  JavaScript bundles         2.1 MB, executed in the browser\n  Product list               drawn by JavaScript after load\nServer CPU during the test   25%"},
    {"topic":"test-plan-elements-and-execution-order","section":"Transaction Controller vs sampler","question":"What time does 03_Checkout report for this iteration?","options":["1,270 ms, the slowest of its samplers","2,000 ms, the combined time of its samplers","About 667 ms, the average of its samplers","2,150 ms, including the confirm step"],"correct":1,"explanation":"A Transaction Controller reports the combined time of the samplers it groups: 420 + 310 + 1,270 = 2,000 ms. 04a_Confirm belongs to 04_Confirm.","code":"Thread Group (1 user, 1 loop)\n  Transaction Controller \"03_Checkout\"\n    03a_Basket      GET  /basket       420 ms\n    03b_Address     POST /address      310 ms\n    03c_Pay         POST /pay        1,270 ms\n  Transaction Controller \"04_Confirm\"\n    04a_Confirm     GET  /confirm      150 ms\nNo timers in the plan\nTimes shown are this iteration's response times"},
    {"topic":"test-plan-elements-and-execution-order","section":"Thread Group settings","question":"About how many users are running 90 seconds after the test starts?","options":["180 users","90 users","360 users","500 users"],"correct":0,"explanation":"500 users over 250 s start 2 per second, so after 90 s about 2 × 90 = 180 users are running; all 500 run from about t = 250 s.","code":"Thread Group\n  Number of threads (users)     500\n  Ramp-up period (seconds)      250\n  Loop count                    Infinite\n  Duration (seconds)            3600\n  Startup delay (seconds)       0\nEach user loops until the duration ends\nStart is pressed at t = 0 s"},
    {"topic":"test-plan-elements-and-execution-order","section":"Execution order and scope","question":"After login, every request is redirected back to the login page. What fixes it?","options":["Add a second Cookie Manager under 03_Orders as well","Move HTTP Request Defaults under 01_Login","Move the Cookie Manager up to the Thread Group","Add a Constant Timer so the cookie has time to arrive"],"correct":2,"explanation":"Scope: under 01_Login, the Cookie Manager applies only to that sampler, so later samplers never send the session cookie. Under the Thread Group it keeps cookies for every sampler of each user.","code":"Thread Group (20 users)\n  HTTP Request Defaults (shop.local, port 8080)\n  01_Login       POST /login\n    HTTP Cookie Manager\n  02_Account     GET  /account\n  03_Orders      GET  /orders\nResults\n  01_Login     200 OK, Set-Cookie: SESSION=...\n  02_Account   302 to /login"},
    {"topic":"test-plan-elements-and-execution-order","section":"Execution order and scope","question":"Each request takes 100 ms and the run starts at t = 0. When does 02_Search start?","options":["t = 100 ms","t = 2,100 ms","t = 2,000 ms","t = 2,200 ms"],"correct":1,"explanation":"01_Home runs from 0 to 100 ms. The timer is scoped to 02_Search and timers run before their sampler, so 02_Search waits 2,000 ms and starts at 2,100 ms.","code":"Thread Group (1 user, 1 loop)\n  01_Home        (HTTP Request)\n  02_Search      (HTTP Request)\n    Constant Timer (2000 ms)\n  03_Product     (HTTP Request)\nNo other timers in the plan\nNo pre-processors in the plan\nEach request takes exactly 100 ms"},
    {"topic":"test-plan-elements-and-execution-order","section":"Execution order and scope","question":"The Summary Report only shows rows for 02_Search. Why?","options":["Listeners only record the first sampler that has errors","Summary Report needs a Transaction Controller to show rows","The other samplers failed and were left out of the report","The listener is a child of 02_Search, so it sees only that sampler"],"correct":3,"explanation":"Scope applies to listeners too: an element applies to its parent and that parent's children, so a listener under 02_Search collects only 02_Search.","code":"Thread Group (100 users)\n  HTTP Cookie Manager\n  01_Home        (HTTP Request)\n  02_Search      (HTTP Request)\n    Summary Report\n  03_Product     (HTTP Request)\n  04_AddToCart   (HTTP Request)\nSummary Report rows after 10 minutes\n  02_Search    12,000 samples"},
    {"topic":"test-plan-elements-and-execution-order","section":"Execution order and scope","question":"Throughput halved after this change. What should you do?","options":["Remove the timer; think time is never realistic","Replace it with a Constant Timer under the Thread Group","Move the timer directly under 04_Checkout","Add a second timer under 04_Checkout as well"],"correct":2,"explanation":"Under the Thread Group, the timer delays every sampler. Directly under 04_Checkout it adds think time to that one request, as intended.","code":"Change log: \"added think time before checkout\"\nThread Group (100 users)\n  Uniform Random Timer (3000 ms + up to 2000 ms)\n  01_Home\n  02_Search\n  03_Product\n  04_Checkout\nThroughput before 40 TPS, after 19 TPS"},
    {"topic":"test-plan-elements-and-execution-order","section":"Groovy: inspect each result","question":"The 02_Search page is exactly 500,000 bytes and took 900 ms. What happens to the sample?","options":["It stays successful; the log line is written","It fails with \"Page too large: 500000 bytes\"","It fails because 500_000 is not a valid number","It stays successful, but nothing is logged"],"correct":0,"explanation":"The check is strictly greater than 500,000, so a page of exactly 500,000 bytes is not failed; log.info runs for every result.","code":"// JSR223 PostProcessor (Groovy) under 02_Search\n// prev = the SampleResult just finished\nlog.info(\"Sampler: ${prev.getSampleLabel()} took ${prev.getTime()} ms\")\n\n// Fail the sample if the page is too big\nif (prev.getBytesAsLong() > 500_000) {\n    prev.setSuccessful(false)\n    prev.setResponseMessage(\"Page too large: ${prev.getBytesAsLong()} bytes\")\n}"},
    {"topic":"test-plan-elements-and-execution-order","section":"Thread Group settings","question":"How many samples does this run record?","options":["500 samples","150 samples","30 samples","1,500 samples"],"correct":3,"explanation":"Each of the 50 users loops 10 times, and each loop sends 3 requests: 50 × 10 × 3 = 1,500 samples.","code":"Thread Group\n  Number of threads (users)     50\n  Ramp-up period (seconds)      50\n  Loop count                    10\n  Duration                      not set\n  01_Home        (HTTP Request)\n  02_Search      (HTTP Request)\n  03_Product     (HTTP Request)\nNo logic controllers; no errors stop the threads"},
    {"topic":"test-plan-elements-and-execution-order","section":"Execution order and scope","question":"Can this Response Assertion check the value the JSON Extractor just pulled out of the same response?","options":["No: assertions run before post-processors for every sampler","Yes: post-processors run before assertions for the same sampler","No: extracted values are only visible to the next sampler","Yes, but only if the assertion is moved above the extractor"],"correct":1,"explanation":"The order for each sampler is Pre-Processors, Timers, Sampler, Post-Processors, Assertions, Listeners, so the extracted orderId is already set when the assertion runs.","code":"Thread Group\n  02_CreateOrder   POST /api/orders\n    JSON Extractor\n      Variable name     orderId\n      JSON path         $.id\n    Response Assertion\n      Pattern to test   ${orderId}\n      Field to test     Response body\n  03_GetOrder      GET /api/orders/${orderId}"},
    {"topic":"test-plan-elements-and-execution-order","section":"How JMeter works","question":"A 5,000-user test runs on one load generator. Why does the course's model of a virtual user matter here?","options":["Each user is a Java thread inside JMeter's own process","Each user is a browser window, so the machine needs a GPU","Each user is a separate JMeter install with its own heap","Each user is a JavaScript worker that renders pages"],"correct":0,"explanation":"In JMeter each virtual user is a Java thread, so thousands of users share one Java process and its memory."},
    {"topic":"test-plan-elements-and-execution-order","section":"Groovy: inspect each result","question":"The author wanted to log only 03_Product. What should change?","options":["Use prev.getTime() only for 03_Product in the code","Change log.info to log.warn so fewer lines are written","Move the PostProcessor to be a child of 03_Product","Move the PostProcessor below 03_Product in the same level"],"correct":2,"explanation":"Under the Thread Group the PostProcessor applies to every sampler; as a child of 03_Product it runs only after that sampler. Its position among siblings does not limit its scope.","code":"Thread Group\n  JSR223 PostProcessor (Groovy)\n    log.info(\"${prev.getSampleLabel()} took ${prev.getTime()} ms\")\n  01_Home\n  02_Search\n  03_Product\njmeter.log after one iteration\nINFO 01_Home took 210 ms\nINFO 02_Search took 480 ms\nINFO 03_Product took 330 ms"},
    {"topic":"test-plan-elements-and-execution-order","section":"Execution order and scope","question":"Each request takes 200 ms. How long is one iteration for one user?","options":["1,600 ms","3,600 ms","600 ms","3,000 ms"],"correct":1,"explanation":"A timer under the Thread Group delays every sampler: 3 × (1,000 ms timer + 200 ms request) = 3,600 ms per iteration.","code":"Thread Group (40 users, infinite loops)\n  Constant Timer (1000 ms)\n  01_Home        (HTTP Request)\n  02_Search      (HTTP Request)\n  03_Checkout    (HTTP Request)\nNo other timers\nNo logic controllers\nEach request takes 200 ms"},
    {"topic":"test-plan-elements-and-execution-order","section":"Execution order and scope","question":"The Constant Timer is moved under 03_Checkout only. About how many samples per second do the 40 users now produce?","options":["About 33 per second, the same as before","About 25 per second (40 / 1.6)","About 200 per second (40 × 3 / 0.6)","About 75 per second (40 × 3 / 1.6)"],"correct":3,"explanation":"One iteration is now 600 ms of requests plus 1,000 ms of timer = 1.6 s, with 3 samples per iteration: 40 × 3 / 1.6 = 75 samples per second (before: 40 × 3 / 3.6 ≈ 33).","code":"Thread Group (40 users, infinite loops)\n  01_Home        (HTTP Request)\n  02_Search      (HTTP Request)\n  03_Checkout    (HTTP Request)\n    Constant Timer (1000 ms)\nEach request takes 200 ms\nBefore the move: timer under the Thread Group\nBefore the move: about 33 samples per second"},
    {"topic":"test-plan-elements-and-execution-order","section":"Execution order and scope","question":"Which statement about scope in a JMeter plan is false?","options":["A timer directly under a sampler affects only that sampler","A Config Element under the Thread Group applies to all its samplers","An assertion under the Thread Group checks only the first sampler","An element applies to its parent and all of the parent's children"],"correct":2,"explanation":"An assertion under the Thread Group checks every sampler in the group, which is a classic cause of unexpected failures."},
    {"topic":"test-plan-elements-and-execution-order","section":"Thread Group settings","question":"Errors spike in the first minute and then settle. What does the Thread Group setting most likely cause?","options":["All 1,000 users start in about a second, a spike at start-up","1,000 users are started one per second for 1,000 seconds","A 1-second ramp-up means each user waits 1 s between requests","The ramp-up only applies to the first loop of each user"],"correct":0,"explanation":"Ramp-up is the time taken to start all threads; 1,000 threads in 1 s is a sudden surge, not the steady build-up a load test needs (for example 1,000 over 500 s is 2 per second).","code":"Thread Group\n  Number of threads (users)     1000\n  Ramp-up period (seconds)      1\n  Loop count                    Infinite\n  Duration (seconds)            1800\nFirst minute     errors 22%, p95 9.8 s\nMinutes 2 to 30  errors 0.3%, p95 1.2 s\nNFR load level   1,000 concurrent users"},
    {"topic":"test-plan-elements-and-execution-order","section":"Transaction Controller vs sampler","question":"The Aggregate Report lists 40 rows with names such as \"/api/v2/cart-17\". The business wants to read it as a user journey. What is the best change?","options":["Add a Summary Report under every sampler","Rename the samplers to their full URL","Replace all the samplers with one JSR223 Sampler","Group each step's samplers in a named Transaction Controller"],"correct":3,"explanation":"A Transaction Controller groups several samplers and reports their combined time as one business step (for example 03_Checkout), so reports read like the user journey."},
    {"topic":"test-plan-elements-and-execution-order","section":"Execution order and scope","question":"View Results Tree already shows 02_Search in red with the assertion message. Why can the listener show that?","options":["Listeners run first and the assertion edits their output later","Listeners run last, after the sampler's assertions have run","Listeners run assertions themselves before showing results","The sampler marks itself red before the assertion runs"],"correct":1,"explanation":"The order is Config, Pre-Processors, Timers, Sampler, Post-Processors, Assertions, Listeners; listeners see the final result, including assertion failures."},
    {"topic":"test-plan-elements-and-execution-order","section":"Execution order and scope","question":"How many times does the JSR223 PreProcessor run in this test?","options":["30 times, before every sampler","10 times, once per loop","1 time, at the start of the test","3 times, once per sampler in the tree"],"correct":0,"explanation":"A Pre-Processor runs before each sampler in its scope; under the Thread Group that is 3 samplers × 10 loops = 30 runs.","code":"Thread Group\n  Number of threads (users)     1\n  Loop count                    10\n  JSR223 PreProcessor (Groovy)\n  01_Home        (HTTP Request)\n  02_Search      (HTTP Request)\n  03_Product     (HTTP Request)\nNo logic controllers in the plan"},
    {"topic":"test-plan-elements-and-execution-order","section":"Test plan elements","question":"Which statement about the element types is false?","options":["A Pre-Processor runs before a sampler","A Post-Processor reads the response of a sampler","A Timer passes or fails a response that is too slow","A Logic Controller controls the flow, as If and Loop do"],"correct":2,"explanation":"Passing or failing a response is an Assertion's job (a Duration Assertion fails slow responses); a Timer only adds delay or think time."},
    {"topic":"test-plan-elements-and-execution-order","section":"Execution order and scope","question":"A Constant Timer is a child of the Transaction Controller \"03_Checkout\", which holds three samplers. Which samplers does it delay?","options":["Only the first sampler inside 03_Checkout","All three samplers inside 03_Checkout","Every sampler in the whole Thread Group","None; timers only work directly under a sampler"],"correct":1,"explanation":"An element applies to its parent and all of its children, so a timer under the controller delays each of the three samplers it groups, and nothing outside it."},
    {"topic":"test-plan-elements-and-execution-order","section":"Test plan elements","question":"Which element type fits each need in this design note?","options":["A Header Manager, B JSON Assertion, C Constant Timer, D Duration Assertion, E If, F Summary Report","A User Parameters, B Regular Expression Extractor, C Constant Throughput Timer, D Loop, E While, F Aggregate Report","A HTTP Request Defaults, B JSON Assertion, C Duration Assertion, D Uniform Random Timer, E Once Only, F View Results Tree","A HTTP Request Defaults, B JSON Extractor, C Duration Assertion, D Uniform Random Timer, E Loop, F View Results Tree"],"correct":3,"explanation":"Defaults is a Config Element, extracting is a Post-Processor (JSON Extractor), a Duration Assertion fails slow replies, a Uniform Random Timer adds 3-5 s, a Loop Controller repeats a step, and View Results Tree shows results while debugging.","code":"Design note, checkout script\nA  Every request needs the same host, port and protocol\nB  Read the order id from the JSON response\nC  Fail the step if the reply takes more than 2 s\nD  Wait 3 to 5 seconds between steps like a real user\nE  Repeat the search step 5 times per iteration\nF  Show results while debugging with 1 user\nPick one element for each line"},
    {"topic":"test-plan-elements-and-execution-order","section":"Interview questions","question":"An interviewer asks in which order timers, pre-processors and assertions run around a sampler. Which answer is correct?","options":["Timers, then pre-processors, then the sampler, then assertions","Pre-processors, then the sampler, then timers, then assertions","Pre-processors, then timers, then the sampler, then assertions","Assertions, then pre-processors, then timers, then the sampler"],"correct":2,"explanation":"Pre-Processors, then Timers, then the Sampler, then Post-Processors, then Assertions, then Listeners."},
    {"topic":"test-plan-elements-and-execution-order","section":"Thread Group settings","question":"A plan needs 300 users fully started within 2.5 minutes, adding users evenly. Which setting does that?","options":["300 threads with a 150 s ramp-up","300 threads with a 300 s ramp-up","150 threads with a 150 s ramp-up","300 threads with a 2.5 s ramp-up"],"correct":0,"explanation":"2.5 minutes is 150 s; 300 threads over a 150 s ramp-up start 2 users per second and are all running at 150 s."},
    {"topic":"recording-cli-runs-and-html-reports","section":"Recording with the HTTP(S) Test Script Recorder","question":"The recorder excludes URLs matching this pattern. Which captured requests end up in the script?","options":["1, 3 and 6","1 and 6 only","1, 3, 4 and 6","6 only"],"correct":0,"explanation":"The pattern covers png, jpg, gif, css, js, woff or woff2 (the ? makes the 2 optional) and ico; .svg is not in the list, so logo.svg is kept along with the page and the API call.","code":"URL pattern to exclude\n.*\\.(png|jpg|gif|css|js|woff2?|ico)\n\nRequests seen while recording\n1  GET /\n2  GET /static/app.css\n3  GET /img/logo.svg\n4  GET /fonts/inter.woff2\n5  GET /favicon.ico\n6  GET /api/products?q=shoes"},
    {"topic":"recording-cli-runs-and-html-reports","section":"GUI vs CLI","question":"This nightly job opens a JMeter window on the build server and never finishes. Which flag is missing?","options":["-g, so the results file is read back in","-o, so the HTML dashboard is built","-n, so JMeter runs in non-GUI mode","-e, so the run ends after the test"],"correct":2,"explanation":"-n means non-GUI; without it JMeter starts the GUI with the plan loaded. Real tests run in CLI mode: jmeter -n -t plan.jmx -l results.jtl -e -o report/.","code":"#!/bin/bash\n# nightly.sh: run the checkout load test every night\necho \"Starting the nightly run\"\ncd /opt/perf\nrm -rf reports/nightly\njmeter -t checkout.jmx -l results/nightly.jtl -e -o reports/nightly/\necho \"Report: reports/nightly/index.html\"\n# open the report in the morning"},
    {"topic":"recording-cli-runs-and-html-reports","section":"GUI vs CLI","question":"Yesterday's run wrote results.jtl but nobody added -e -o. Which command builds the HTML dashboard without running the test again?","options":["jmeter -n -t plan.jmx -e -o report/","jmeter -g results.jtl -o report/","jmeter -n -l results.jtl -o report/","jmeter -t results.jtl -e -o report/"],"correct":1,"explanation":"jmeter -g <results file> -o <folder> builds the dashboard from an existing results file. The other commands try to run a plan again or pass the JTL as a test plan.","code":"$ ls\nplan.jmx  results.jtl  jmeter.log\n$ head -3 results.jtl\ntimeStamp,elapsed,label,responseCode,success\n1765500000000,412,01_Home,200,true\n1765500000213,980,02_Search,200,true\n$ du -h results.jtl\n1.2G    results.jtl\n$ # which command next?"},
    {"topic":"recording-cli-runs-and-html-reports","section":"JMeter heap","question":"What is the best first action, judging by this load generator?","options":["Add View Results Tree to see which requests are slow","Report the 4.5 s p95 to the developers as a server problem","Switch the run to GUI mode so the heap can grow by itself","Raise JMeter's heap in bin/jmeter, for example -Xms1g -Xmx4g"],"correct":3,"explanation":"The generator is out of heap and spending its time in GC; its own pauses delay requests and are added to the measured times, so the server looks slower than it is. Raise the heap first and re-run.","code":"Load generator (JMeter, CLI mode, 1,500 users)\nHeap in bin/jmeter  HEAP=\"-Xms512m -Xmx512m\"\nJVM heap used     98% of max\nGC                pauses of 1 to 3 s, every few seconds\nJMeter CPU        100%, mostly in GC\nTarget servers    CPU 35%, no errors in their logs\nReport            p95 jumps from 0.9 s to 4.5 s\nListeners         none, results go to a JTL file"},
    {"topic":"recording-cli-runs-and-html-reports","section":"GUI vs CLI","question":"Same plan, same 300 users, same servers. Why do the two runs disagree?","options":["The CLI run skips the slow requests to save time","CLI mode measures only the first response byte","The GUI and its listeners loaded the generator and distorted A","Run B is wrong because no listener was watching it"],"correct":2,"explanation":"Use the GUI only to build and debug. Listeners eat memory and CPU, so in GUI mode the generator itself slows down and its delay is added to the response times.","code":"Run A   GUI mode, View Results Tree and Aggregate Report open\n        02_Search p95   3.1 s\n        JMeter memory   climbing, CPU 95%\nRun B   CLI: jmeter -n -t plan.jmx -l b.jtl -e -o reportB/\n        02_Search p95   1.2 s\n        JMeter memory   steady, CPU 40%\nServer metrics      identical in both runs\nNetwork             identical in both runs"},
    {"topic":"recording-cli-runs-and-html-reports","section":"Recording with the HTTP(S) Test Script Recorder","question":"HTTP pages record fine, but HTTPS pages show a certificate warning and nothing is captured. What fixes it?","options":["Install bin/ApacheJMeterTemporaryRootCA.crt in the browser","Change the recorder port from 8888 to 443 for HTTPS","Untick \"Retrieve all embedded resources\" in the sampler","Move the recorder under the Thread Group and restart it"],"correct":0,"explanation":"For HTTPS you must install JMeter's root certificate (bin/ApacheJMeterTemporaryRootCA.crt) so the browser trusts the recorder acting as a proxy.","code":"Recording checklist, try 2\n[x] HTTP(S) Test Script Recorder started, port 8888\n[x] Target controller: Recording Controller\n[x] Browser proxy: localhost, port 8888\n[x] Exclude pattern for static files added\n[ ] JMeter root certificate trusted by the browser\nResult on http://shop.local     requests recorded\nResult on https://shop.local    \"Your connection is not private\"\nRecording Controller            only the HTTP requests"},
    {"topic":"recording-cli-runs-and-html-reports","section":"Recording with the HTTP(S) Test Script Recorder","question":"The browser works normally but the Recording Controller stays empty. What is wrong?","options":["The exclude pattern drops every request, pages included","The target must be the Test Plan, not a controller","The recorder must be stopped before pages are visited","The browser points to 8080, but the recorder listens on 8888"],"correct":3,"explanation":"The recorder is a proxy on port 8888 by default; the browser proxy must point to localhost:8888 or its traffic bypasses JMeter.","code":"HTTP(S) Test Script Recorder\n  Port                       (left at the default)\n  Target controller          Recording Controller\n  URL patterns to exclude    .*\\.(png|jpg|gif|css|js|woff2?|ico)\nBrowser proxy settings\n  HTTP proxy                 localhost\n  Port                       8080\nRecorder status: started\nPages visited: home, search, product"},
    {"topic":"recording-cli-runs-and-html-reports","section":"Which listeners to use during a load test","question":"This 8-hour soak crashed after about 3 hours. What change follows the course's advice?","options":["Keep View Results Tree but only for failed requests","Remove heavy listeners; write a JTL and build the dashboard after","Run the soak in GUI mode so the listeners can be watched","Split the soak into 8 one-hour runs with the same listeners"],"correct":1,"explanation":"Listeners such as View Results Tree keep every request and response in memory, so long runs crash with out-of-memory. Write a JTL in CLI mode and build the HTML dashboard afterwards.","code":"Soak plan: 200 users for 8 hours, CLI mode\nTest Plan\n  Thread Group (200 users)\n    01_Login ... 06_Logout\n  View Results Tree      (enabled, all requests)\n  Aggregate Report       (enabled)\njmeter.log after 3 h 05 min\nERROR java.lang.OutOfMemoryError: Java heap space\nTest stopped; no HTML report was built"},
    {"topic":"recording-cli-runs-and-html-reports","section":"Recording with the HTTP(S) Test Script Recorder","question":"The team wants the recorder to drop .svg files too. Which exclude pattern does it?","options":["A","B","C","D"],"correct":1,"explanation":"Adding svg as another choice inside the group matches \"/img/logo.svg\". A needs \"icosvg\", C needs two dots before svg, and D needs a slash instead of the dot.","code":"Current pattern\n.*\\.(png|jpg|gif|css|js|woff2?|ico)\n\nCandidates\nA  .*\\.(png|jpg|gif|css|js|woff2?|ico)svg\nB  .*\\.(png|jpg|gif|css|js|woff2?|ico|svg)\nC  .*\\.(png|jpg|gif|css|js|woff2?|ico|\\.svg)\nD  .*/(png|jpg|gif|css|js|woff2?|ico|svg)\nTest URL: /img/logo.svg"},
    {"topic":"recording-cli-runs-and-html-reports","section":"Which listeners to use during a load test","question":"The team wants to watch response times live during a 4-hour run without slowing the generator. What does the course suggest?","options":["Keep View Results Tree open in a second GUI window","Run in GUI mode with only the Aggregate Report enabled","Stream results to InfluxDB with a Backend Listener","Build the HTML dashboard every minute with -e -o"],"correct":2,"explanation":"Avoid heavy listeners during a load test: write a JTL for the dashboard afterwards, or stream results live to InfluxDB with a Backend Listener."},
    {"topic":"recording-cli-runs-and-html-reports","section":"GUI vs CLI","question":"After this command, where are the raw results and where is the dashboard?","options":["Raw results in out/run7-report/, dashboard in out/run7.jtl","Raw results in out/run7.jtl, dashboard in out/run7-report/","Raw results in shop.jmx, dashboard in out/run7.jtl","Both are inside out/run7-report/, nothing else is written"],"correct":1,"explanation":"-l names the results file (out/run7.jtl) and -e -o builds the HTML dashboard into the given folder (out/run7-report/, opened via index.html); -t is the test plan.","code":"$ jmeter -n -t shop.jmx -l out/run7.jtl -e -o out/run7-report/\nCreating summariser <summary>\nCreated the tree successfully using shop.jmx\nStarting standalone test\nsummary =  18000 in 00:15:00 =   20.0/s Err:     9 (0.05%)\nTidying up ...\n... end of run\n$ ls out\nrun7-report  run7.jtl"},
    {"topic":"recording-cli-runs-and-html-reports","section":"Hands-on lab: record, clean up and run your first test","question":"With this timer under the Thread Group and three samplers, how much think time does one iteration add?","options":["3 to 5 seconds in total","2 to 3 seconds per sampler, 6 to 9 seconds in total","Exactly 15 seconds in total","3 to 5 seconds per sampler, 9 to 15 seconds in total"],"correct":3,"explanation":"The timer adds 3,000 ms plus 0 to 2,000 ms random, so 3 to 5 s; under the Thread Group it applies before each of the three samplers, giving 9 to 15 s per iteration.","code":"Thread Group (20 users)\n  Uniform Random Timer\n    Random Delay Maximum (ms)    2000\n    Constant Delay Offset (ms)   3000\n  Transaction Controller 01_Home\n    01_Home\n  Transaction Controller 02_Search\n    02_Search\n  Transaction Controller 03_Product\n    03_Product"},
    {"topic":"recording-cli-runs-and-html-reports","section":"Hands-on lab: record, clean up and run your first test","question":"The NFR for each step is p95 under 2 s and errors under 1%. Which transactions in this dashboard break it?","options":["02_Search and 04_AddToCart","04_AddToCart only","03_Product and 04_AddToCart","02_Search only"],"correct":2,"explanation":"03_Product breaks the error limit (1.20%) and 04_AddToCart the p95 limit (2,300 ms). 02_Search's 99th percentile is high, but its p95 (1,950 ms) and errors (0.40%) pass.","code":"Statistics (report/index.html)\nLabel         Samples  Error %  Average  90th pct  95th pct  99th pct\n01_Home       6,000    0.00%    310      520       640       1,100\n02_Search     6,000    0.40%    880      1,600     1,950     3,800\n03_Product    6,000    1.20%    420      700       820       1,300\n04_AddToCart  3,000    0.10%    1,150    1,900     2,300     2,900\nTimes in ms\nRun: 20 users, 20 s ramp-up, 5 minutes\nBuilt with: jmeter -n -t lab.jmx -l lab.jtl -e -o report/"},
    {"topic":"recording-cli-runs-and-html-reports","section":"GUI vs CLI","question":"Which statement about running JMeter is false?","options":["A 500-user run is fine in the GUI if View Results Tree is open","The GUI is meant for building and debugging the plan","-n -t plan.jmx -l results.jtl is a non-GUI run with a results file","jmeter -g results.jtl -o report/ builds a report from old results"],"correct":0,"explanation":"Real tests run in CLI mode with View Results Tree disabled; listeners eat memory and CPU and distort the results."},
    {"topic":"recording-cli-runs-and-html-reports","section":"JMeter heap","question":"On Windows, a tester raised the heap but JMeter still runs out of memory. Why?","options":["The heap can only be set in jmeter.properties","-Xmx4g is too big; JMeter ignores values above 2 GB","The test must use -e -o for the heap to take effect","jmeter.bat is what runs on Windows, and it still has -Xmx1g"],"correct":3,"explanation":"The heap is set in bin/jmeter on Linux/macOS or jmeter.bat on Windows; the tester edited the shell script, while the jmeter.bat that actually ran still gives a 1 GB maximum.","code":"C:\\tools\\apache-jmeter-5.6.3\\bin> type jmeter | findstr HEAP\nHEAP=\"-Xms1g -Xmx4g\"\nC:\\tools\\apache-jmeter-5.6.3\\bin> type jmeter.bat | findstr HEAP\nset HEAP=-Xms1g -Xmx1g -XX:MaxMetaspaceSize=256m\nC:\\tools\\apache-jmeter-5.6.3\\bin> jmeter.bat -n -t soak.jmx -l soak.jtl\n...\njava.lang.OutOfMemoryError: Java heap space\nEdited file: bin/jmeter (yesterday)"},
    {"topic":"recording-cli-runs-and-html-reports","section":"Recording with the HTTP(S) Test Script Recorder","question":"Why does replaying every recorded image, stylesheet and font overstate the load?","options":["JMeter downloads each static file twice when replaying","Real browsers mostly serve those files from their cache","Static files are always larger than the HTML pages","Static files bypass the server, so JMeter cannot time them"],"correct":1,"explanation":"Static files bloat the script, and real browsers mostly serve them from cache, so replaying every one sends far more requests than real users do."},
    {"topic":"recording-cli-runs-and-html-reports","section":"JMeter heap","question":"Is the load generator to blame for the slow results here?","options":["No: the generator is healthy and the app server is saturated","Yes: the generator is in GC, so raise its heap","Yes: CLI mode hides the generator's own delays","No: but the test is invalid because listeners are missing"],"correct":0,"explanation":"A generator short of heap or busy in GC distorts the times; this one has spare heap, little GC and low CPU, while the app server is at 99% CPU, so the slowdown is real.","code":"Load generator during the run\n  JMeter heap used     35% of -Xmx4g\n  GC pauses            rare, under 50 ms\n  JMeter CPU           25%\n  Listeners            none; CLI with a JTL file\nTarget servers during the run\n  App server CPU       99%\n  Request queue        growing\nReport: p95 rose from 0.8 s to 6.0 s"},
    {"topic":"recording-cli-runs-and-html-reports","section":"Recording with the HTTP(S) Test Script Recorder","question":"Three page views produced 140 recorded requests, mostly .png, .css and .js files. Which of these is NOT one of the course's remedies?","options":["Add URL patterns in the recorder to exclude static files","Untick \"Retrieve all embedded resources\" and use the Cache Manager","Raise JMeter's heap so the extra requests fit in memory","Delete the static file samplers and re-record with exclusions"],"correct":2,"explanation":"The course's remedies are exclude patterns, or unticking \"Retrieve all embedded resources\" and handling caching with the Cache Manager; more heap does not make the script realistic."},
    {"topic":"recording-cli-runs-and-html-reports","section":"GUI vs CLI","question":"What is wrong with this command?","options":["-n must come last on the line","-t and -l are swapped","-e and -o must be swapped","-o must point to a file, not a folder"],"correct":1,"explanation":"-t is the test plan and -l the results file, so the command must be jmeter -n -t plan.jmx -l results.jtl -e -o reports/run1/.","code":"$ cd /opt/perf\n$ ls\nplan.jmx  data  reports\n$ jmeter -n -l plan.jmx -t results.jtl -e -o reports/run1/\n...\nAn error occurred: plan file results.jtl not found\n$ # the plan is plan.jmx\n$ # the results should go to results.jtl"},
    {"topic":"recording-cli-runs-and-html-reports","section":"Hands-on lab: record, clean up and run your first test","question":"A trainee skips to step 10 at once and the first 20-user run is 100% red. Which lab step would have caught the problem cheaply?","options":["Step 11: open report/index.html and note the p95 per step","Step 3: exclude the static files with the recorder pattern","Step 5: rename the samplers to 01_Home, 02_Search and so on","Step 9: run with 1 user in View Results Tree and fix red results"],"correct":3,"explanation":"The lab debugs with 1 user and View Results Tree first, fixing every red result, before disabling it and scaling to 20 users in CLI mode."},
    {"topic":"recording-cli-runs-and-html-reports","section":"Hands-on lab: record, clean up and run your first test","question":"Which recorded script is ready for lab step 10?","options":["Script A","Script C","Script B","Script D"],"correct":2,"explanation":"By step 10 the lab expects renamed samplers wrapped in Transaction Controllers, a Response Assertion per step, the Uniform Random Timer, a green 1-user debug run and View Results Tree disabled; only B has them all.","code":"Script A  samplers /-3, /search-7, /product/42-9; no assertions\nScript B  01_Home, 02_Search, 03_Product in Transaction Controllers,\n          Response Assertion on each step, Uniform Random Timer,\n          View Results Tree disabled, 1-user debug run all green\nScript C  01_Home, 02_Search, 03_Product; View Results Tree enabled;\n          not yet run with 1 user\nScript D  01_Home, 02_Search, 03_Product in Transaction Controllers,\n          no timer, no assertions, all green with 1 user\nStep 10: 20 users, 20 s ramp-up, 5 minutes, then CLI with -e -o"},
    {"topic":"recording-cli-runs-and-html-reports","section":"Hands-on lab: record, clean up and run your first test","question":"In lab step 10, 20 users start over a 20 s ramp-up. How many users start per second, and which listener must be off?","options":["1 per second; View Results Tree must be off","20 per second; Summary Report must be off","1 per second; no listener needs to be off in CLI","0.5 per second; View Results Tree must be off"],"correct":0,"explanation":"20 threads over 20 s start 1 per second; the lab disables View Results Tree before the 5-minute CLI run."},
    {"topic":"recording-cli-runs-and-html-reports","section":"Hands-on lab: record, clean up and run your first test","question":"Why does the lab add a Response Assertion that checks for text on each step?","options":["So JMeter can render the page and time it like a browser","So the dashboard can group samplers into business steps","So the recorder knows which requests to exclude next time","So a reply with the wrong page, even with HTTP 200, is counted as an error"],"correct":3,"explanation":"A status code alone can hide an error page; checking for text that must appear makes the step fail when the content is wrong. Grouping is the Transaction Controller's job."},
    {"topic":"recording-cli-runs-and-html-reports","section":"GUI vs CLI","question":"Which pair of commands runs a test in CLI mode and later rebuilds the same dashboard into a second folder?","options":["Option 2 only","Option 1 only","Options 1 and 3","Options 2 and 3"],"correct":1,"explanation":"Option 1 runs non-GUI with a results file and dashboard, then uses -g on the JTL. Option 2 has no -n and passes the plan to -g; Option 3 swaps -t and -l and passes a folder to -g.","code":"Option 1\n  jmeter -n -t plan.jmx -l results.jtl -e -o report/\n  jmeter -g results.jtl -o report2/\nOption 2\n  jmeter -t plan.jmx -l results.jtl\n  jmeter -g plan.jmx -o report2/\nOption 3\n  jmeter -n -t results.jtl -l plan.jmx -e -o report/\n  jmeter -g report/ -o report2/"},
    {"topic":"recording-cli-runs-and-html-reports","section":"Hands-on lab: record, clean up and run your first test","question":"The first dashboard looks like this. Which two lab steps were skipped?","options":["Renaming the samplers and wrapping steps in Transaction Controllers","Excluding static files and adding the Cookie Manager","Running with 1 user and disabling View Results Tree","Adding the Uniform Random Timer and the Response Assertion"],"correct":0,"explanation":"Step 5 renames the samplers (01_Home, 02_Search, ...) and step 6 wraps each step in a Transaction Controller so the report shows business steps; the recorded names are still there.","code":"Statistics (report/index.html)\nLabel                   Samples  Error %  95th pct\n/-3                     1,200    0.00%    640\n/search-7               1,200    0.40%    1,950\n/product/42-9           1,200    0.10%    820\n/basket/add-12          600      0.10%    2,300\nNo business-step rows in the table\nBuilt with: jmeter -n -t lab.jmx -l lab.jtl -e -o report/\nRun: 20 users, 20 s ramp-up, 5 minutes"},
    {"topic":"recording-cli-runs-and-html-reports","section":"GUI vs CLI","question":"For which of these tasks is the JMeter GUI the right tool?","options":["A 30-minute baseline run at 200 users before a release","The nightly CI load test that builds an HTML dashboard","Checking a new extractor with 1 user in View Results Tree","An 8-hour soak test at normal load with live charts"],"correct":2,"explanation":"Use the GUI only to build and debug a plan; real test runs belong in non-GUI (CLI) mode with heavy listeners disabled."},
    {"topic":"recording-cli-runs-and-html-reports","section":"JMeter heap","question":"Why does a load generator that is short of heap make the server look slower than it is?","options":["It sends fewer requests, so the server caches less and slows down","Its own GC pauses delay requests and are added to the measured times","It drops slow samples from the results file to save memory","It switches to GUI mode, which measures time differently"],"correct":1,"explanation":"A generator that runs out of heap or spends its time in GC pauses itself; those pauses delay requests and are counted in the response times."},
    {"topic":"recording-cli-runs-and-html-reports","section":"Recording with the HTTP(S) Test Script Recorder","question":"With the course's exclude pattern, which font requests are still recorded?","options":["2, 3, 4 and 5","1, 3, 4 and 5","None of them","3, 4 and 5"],"correct":3,"explanation":"woff2? matches \"woff\" followed by an optional \"2\", so both .woff and .woff2 are excluded; .ttf, .otf and .eot are not in the list and stay in the script.","code":"URL pattern to exclude\n.*\\.(png|jpg|gif|css|js|woff2?|ico)\n\nFont requests seen while recording\n1  GET /fonts/inter.woff\n2  GET /fonts/inter.woff2\n3  GET /fonts/inter.ttf\n4  GET /fonts/inter.otf\n5  GET /fonts/icons.eot"},
    {"topic":"recording-cli-runs-and-html-reports","section":"Which listeners to use during a load test","question":"Which listener setup follows the course for this 1-hour CLI load test?","options":["Keep A and B; they are needed to build the dashboard","Keep A only, with \"errors only\" ticked","Disable A, B and C; keep D for live charts","Disable D; keep A, B and C for live charts"],"correct":2,"explanation":"Use no heavy listeners during a load test: the JTL feeds the HTML dashboard afterwards, and a Backend Listener to InfluxDB gives live charts.","code":"Plan: 250 users, 60 minutes, CLI mode\nListeners in the plan\n  A  View Results Tree      (every request and response)\n  B  Aggregate Report\n  C  Summary Report\n  D  Backend Listener       (streams to InfluxDB)\nResults file: -l run.jtl\nDashboard: -e -o report/ after the run\nTeam wants live charts during the hour"},
    {"topic":"recording-cli-runs-and-html-reports","section":"JMeter heap","question":"Which statement about JMeter's heap is false?","options":["A bigger generator heap makes the target server respond faster","It is set with HEAP in bin/jmeter, or in jmeter.bat on Windows","A generator that is busy in GC adds its pauses to response times","Bigger tests may need more than the default, for example -Xmx4g"],"correct":0,"explanation":"The generator's heap only keeps JMeter itself healthy so its measurements are honest; it does not change how fast the server responds."},
  ] as MasterSeedQuestion[]).map(retireFirst(120)),
};
