import type { MasterPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "jmeter-performance",
  "domain": "performance-testing-foundations",
  "idPrefix": "jm.m.found",
  "questions": [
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
    }
  ]
};
