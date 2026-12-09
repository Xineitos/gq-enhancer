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
      "options": [
        "Load test at the expected peak",
        "Soak test for 3 days",
        "Unit test",
        "Spike test at 10x"
      ],
      "correct": 0,
      "explanation": "Load tests confirm behaviour at the expected peak."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Test types",
      "question": "You need to find the point where the system starts failing. Which test do you run?",
      "options": [
        "Smoke test",
        "Load test at average traffic",
        "Baseline test only",
        "Stress test, increasing load past normal levels"
      ],
      "correct": 3,
      "explanation": "Stress finds the breaking point."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Test types",
      "question": "Memory climbs slowly over 12 hours of steady traffic. Which test reveals this?",
      "options": [
        "Spike test",
        "Smoke test",
        "Soak (endurance) test",
        "Unit test"
      ],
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
      "options": [
        "Minimum response time",
        "Number of samplers",
        "90th/95th percentile response time",
        "Script length"
      ],
      "correct": 2,
      "explanation": "Averages hide slow tails."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Core KPIs",
      "question": "What does a p95 of 1.2 s mean?",
      "options": [
        "Average was 1.2 s",
        "95% of requests finished in 1.2 s or less",
        "5% finished in 1.2 s",
        "Max was 1.2 s"
      ],
      "correct": 1,
      "explanation": "Percentile."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Core KPIs",
      "question": "Throughput is measured as what?",
      "options": [
        "Milliseconds per user",
        "Requests (or transactions) per second",
        "Bytes per thread",
        "Errors per hour only"
      ],
      "correct": 1,
      "explanation": "Rate."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Core KPIs",
      "question": "Throughput stops rising while response time climbs. What does this usually mean?",
      "options": [
        "Everything is healthy",
        "The system has reached saturation",
        "The script is too short",
        "Users are idle"
      ],
      "correct": 1,
      "explanation": "Bottleneck."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Core KPIs",
      "question": "Error rate of 4% against an NFR of under 1%. What's the verdict?",
      "options": [
        "Pass",
        "Irrelevant",
        "Only warnings",
        "The test fails the NFR"
      ],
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
      "options": [
        "Full download time",
        "Think time",
        "Time until the first byte of the response arrives",
        "Connect time only"
      ],
      "correct": 2,
      "explanation": "Time to first byte."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Core KPIs",
      "question": "Response time in JMeter ('elapsed') covers what?",
      "options": [
        "Only server processing",
        "Only connect time",
        "From sending the request to receiving the last byte",
        "Think time"
      ],
      "correct": 2,
      "explanation": "Full time."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Core KPIs",
      "question": "Why report percentiles instead of only averages?",
      "options": [
        "A few very slow requests can hide behind a good average",
        "Averages are illegal",
        "Percentiles are faster to compute",
        "No difference"
      ],
      "correct": 0,
      "explanation": "Tail latency."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Core KPIs",
      "question": "Concurrent users vs throughput: which is correct?",
      "options": [
        "They are always equal",
        "Throughput ignores users",
        "Users ignore response time",
        "Throughput depends on users, response time and think time"
      ],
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
      "options": [
        "It is cheaper after",
        "It isn't needed",
        "Fixing slowness in production costs more and hurts users",
        "Users test it for free"
      ],
      "correct": 2,
      "explanation": "Shift left."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Why performance testing",
      "question": "A slow checkout page mainly risks what?",
      "options": [
        "Faster delivery",
        "Lost sales and abandoned carts",
        "Better SEO",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Business impact."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Before you start: setup checklist",
      "question": "Which Java version category should JMeter 5.6 use?",
      "options": [
        "Java 1.4",
        "No Java",
        "A supported modern JDK (Java 8+; 17 recommended)",
        "Only .NET"
      ],
      "correct": 2,
      "explanation": "Java required."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Interview questions",
      "question": "Interviewer: difference between load and stress testing?",
      "options": [
        "Same thing",
        "Load checks expected traffic; stress pushes beyond it to find the limit",
        "Stress is shorter only",
        "Load uses no users"
      ],
      "correct": 1,
      "explanation": "Classic question."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Interview questions",
      "question": "Interviewer: why is p99 important for an API?",
      "options": [
        "It shows the experience of the slowest 1% of requests",
        "It's the average",
        "It's the fastest request",
        "Not important"
      ],
      "correct": 0,
      "explanation": "Tail."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "Interview questions",
      "question": "Interviewer: what three KPIs do you report first?",
      "options": [
        "Script size, colours, users",
        "CPU only",
        "Response time percentiles, throughput and error rate",
        "Logs only"
      ],
      "correct": 2,
      "explanation": "Core KPIs."
    },
    {
      "topic": "performance-test-types-and-kpis",
      "section": "How this course works",
      "question": "What should you do after every lab?",
      "options": [
        "Delete everything",
        "Nothing",
        "Save your script and notes to GitHub",
        "Email it"
      ],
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
      "options": [
        "Reduces load",
        "No effect",
        "Stops the test",
        "Increases load per user dramatically"
      ],
      "correct": 3,
      "explanation": "Unrealistic hammering."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Workload model",
      "question": "Analytics shows 60% browse, 30% search, 10% checkout. How should the test reflect this?",
      "options": [
        "Run only checkout",
        "Equal split",
        "Distribute virtual users across flows in the same ratio",
        "Ignore analytics"
      ],
      "correct": 2,
      "explanation": "Realistic mix."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Workload model",
      "question": "Where do you get real traffic numbers for a workload model?",
      "options": [
        "Guesses",
        "Random numbers",
        "Production logs, analytics and APM data",
        "Competitor websites"
      ],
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
      "options": [
        "Only the server size",
        "Only colours",
        "Only the tool licence",
        "User journeys, mix, rates, think time and ramp-up"
      ],
      "correct": 3,
      "explanation": "Components."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Workload model",
      "question": "Why include ramp-up in the model?",
      "options": [
        "To slow JMeter",
        "No reason",
        "Required by Java",
        "Real traffic rarely arrives all at once"
      ],
      "correct": 3,
      "explanation": "Gradual."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Non-functional requirements (NFRs)",
      "question": "Which is a good NFR?",
      "options": [
        "Checkout p95 under 2 s at 300 users with error rate below 1%",
        "Should be fast",
        "Make it quick",
        "Nice performance"
      ],
      "correct": 0,
      "explanation": "Measurable."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Non-functional requirements (NFRs)",
      "question": "What makes an NFR testable?",
      "options": [
        "A number, a percentile, a load and a condition",
        "Adjectives",
        "Opinions",
        "Colours"
      ],
      "correct": 0,
      "explanation": "SMART."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Non-functional requirements (NFRs)",
      "question": "Product says 'fast enough'. What do you do?",
      "options": [
        "Agree a measurable target with them",
        "Accept as is",
        "Skip testing",
        "Pick any number silently"
      ],
      "correct": 0,
      "explanation": "Clarify."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Non-functional requirements (NFRs)",
      "question": "Which NFR covers stability over time?",
      "options": [
        "Logo colour",
        "No memory growth over an 8-hour soak",
        "Page title",
        "Font size"
      ],
      "correct": 1,
      "explanation": "Endurance."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Performance testing life cycle",
      "question": "First phase of the performance testing life cycle?",
      "options": [
        "Execute the test",
        "Write the report",
        "Tune servers",
        "Requirements gathering and NFRs"
      ],
      "correct": 3,
      "explanation": "Start."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Performance testing life cycle",
      "question": "What comes after scripting in the life cycle?",
      "options": [
        "Requirement gathering",
        "Contract signing",
        "Nothing",
        "Test environment setup and execution"
      ],
      "correct": 3,
      "explanation": "Order."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Performance testing life cycle",
      "question": "Why should the test environment resemble production?",
      "options": [
        "So results predict production behaviour",
        "It's cheaper",
        "Not needed",
        "To confuse devs"
      ],
      "correct": 0,
      "explanation": "Validity."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Performance testing life cycle",
      "question": "Final phase of the life cycle?",
      "options": [
        "Recording",
        "Analysis, reporting and recommendations",
        "Installation",
        "Requirements"
      ],
      "correct": 1,
      "explanation": "Close."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Performance testing life cycle",
      "question": "You found a bottleneck, devs fixed it. What next?",
      "options": [
        "Rerun the same test and compare with the baseline",
        "Close the project",
        "Change the test",
        "Skip retesting"
      ],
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
      "options": [
        "println 'Hello ${name}'",
        "def name = 'Ana'; println \"Hello ${name}\"",
        "echo Hello",
        "System.print(name)"
      ],
      "correct": 1,
      "explanation": "GString interpolation in double quotes."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Groovy warm-up",
      "question": "Groovy: how to loop over a list?",
      "options": [
        "list.each { item -> println item }",
        "for item of list",
        "list.loop()",
        "foreach list"
      ],
      "correct": 0,
      "explanation": "Closure."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Groovy warm-up",
      "question": "Groovy: a map literal?",
      "options": [
        "def m = {user='a'}",
        "map(m)",
        "def m = [user: 'a', pass: 'b']",
        "m = <user,a>"
      ],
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
      "options": [
        "Only the login page",
        "Only images",
        "Browse, search, add to cart and checkout",
        "Only admin"
      ],
      "correct": 2,
      "explanation": "Key flows."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Hands-on lab: write a test strategy for a sample shop",
      "question": "Why list risks and assumptions in the strategy?",
      "options": [
        "Required by JMeter",
        "So stakeholders know limits of the results",
        "To lengthen it",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Transparency."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Interview questions",
      "question": "Interviewer: explain Little's Law with an example.",
      "options": [
        "Users = CPU × RAM",
        "Users = throughput × (response + think): 10 req/s × 5 s = 50 users",
        "Throughput = users × CPU",
        "It's about memory"
      ],
      "correct": 1,
      "explanation": "Common question."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Interview questions",
      "question": "Interviewer: how do you build a workload model?",
      "options": [
        "Guess",
        "Analyse production data for journeys, mix, peaks and think time",
        "Copy another app",
        "Ask JMeter"
      ],
      "correct": 1,
      "explanation": "Data-driven."
    },
    {
      "topic": "workload-modelling-little-s-law-and-nfrs",
      "section": "Interview questions",
      "question": "Interviewer: what if there are no NFRs?",
      "options": [
        "Test without targets",
        "Derive targets from production data, SLAs and stakeholders, then get sign-off",
        "Refuse to test",
        "Use defaults silently"
      ],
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
      "options": [
        "A timer",
        "A post-processor such as JSON or Regex Extractor",
        "A listener",
        "A thread group"
      ],
      "correct": 1,
      "explanation": "Extraction."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Execution order and scope",
      "question": "Correct JMeter execution order?",
      "options": [
        "Listeners first",
        "Assertions before sampler",
        "Config elements, pre-processors, timers, sampler, post-processors, assertions, listeners",
        "Timers after listeners"
      ],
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
      "options": [
        "Before the sampler",
        "At start of test",
        "After the sampler, before assertions",
        "After listeners"
      ],
      "correct": 2,
      "explanation": "Order."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Thread Group settings",
      "question": "100 threads with 50 s ramp-up starts users how?",
      "options": [
        "All at once",
        "1 per minute",
        "About 2 new users per second",
        "50 per second"
      ],
      "correct": 2,
      "explanation": "100/50."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Thread Group settings",
      "question": "What does loop count 'Infinite' with duration 600 s do?",
      "options": [
        "Runs once",
        "Never stops",
        "Errors",
        "Runs repeatedly until 600 s pass"
      ],
      "correct": 3,
      "explanation": "Duration limit."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Thread Group settings",
      "question": "What does 'Action to be taken after a Sampler error: Start Next Thread Loop' do?",
      "options": [
        "Skips the rest of the iteration and starts the next loop",
        "Stops the test",
        "Ignores the error and continues",
        "Restarts JMeter"
      ],
      "correct": 0,
      "explanation": "Error handling."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Thread Group settings",
      "question": "Why use 'Same user on each iteration' off?",
      "options": [
        "To reuse sessions",
        "To speed up",
        "No effect",
        "So each loop behaves like a new user with fresh cookies"
      ],
      "correct": 3,
      "explanation": "New user behaviour."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Thread Group settings",
      "question": "What does setUp Thread Group do?",
      "options": [
        "Runs after test",
        "Runs in parallel always",
        "Never runs",
        "Runs before normal thread groups, e.g. to create test data"
      ],
      "correct": 3,
      "explanation": "Setup."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Thread Group settings",
      "question": "What does tearDown Thread Group do?",
      "options": [
        "Runs after the main thread groups finish, e.g. cleanup",
        "Runs first",
        "Generates load",
        "Starts listeners"
      ],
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
      "options": [
        "Shows the transaction as one parent sample with children",
        "Deletes child samples",
        "Adds think time",
        "Stops errors"
      ],
      "correct": 0,
      "explanation": "Reporting."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Transaction Controller vs sampler",
      "question": "Should timers be included in transaction times?",
      "options": [
        "Always yes",
        "Not configurable",
        "Only for errors",
        "Usually no; untick 'Include duration of timer'"
      ],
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
      "options": [
        "prev.slow()",
        "if (prev.getTime() > 2000) log.warn('Slow: ' + prev.getSampleLabel())",
        "log.slow(2)",
        "vars.time > 2"
      ],
      "correct": 1,
      "explanation": "Inspect time.",
      "code": "if (prev.getTime() > 2000) {\n  log.warn(\"Slow: \" + prev.getSampleLabel())\n}"
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Groovy: inspect each result",
      "question": "Groovy: how to read the response code?",
      "options": [
        "prev.code()",
        "vars.code",
        "ctx.status",
        "prev.getResponseCode()"
      ],
      "correct": 3,
      "explanation": "Response code."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Interview questions",
      "question": "Interviewer: what's the difference between a sampler and a controller?",
      "options": [
        "Samplers send requests; controllers decide the order and logic",
        "Same thing",
        "Controllers send requests",
        "Samplers draw graphs"
      ],
      "correct": 0,
      "explanation": "Roles."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Interview questions",
      "question": "Interviewer: how does scoping affect a Response Assertion?",
      "options": [
        "It's global always",
        "Only to listeners",
        "It applies to samplers at its level and below",
        "It has no scope"
      ],
      "correct": 2,
      "explanation": "Scope."
    },
    {
      "topic": "test-plan-elements-and-execution-order",
      "section": "Interview questions",
      "question": "Interviewer: name config elements you use often.",
      "options": [
        "Summary Report only",
        "HTTP Request Defaults, Cookie Manager, Header Manager, CSV Data Set Config",
        "Constant Timer only",
        "View Results Tree only"
      ],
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
      "options": [
        "DNS change",
        "Proxy set to localhost and the recorder port (e.g. 8888)",
        "Cookie clearing",
        "Incognito only"
      ],
      "correct": 1,
      "explanation": "Proxy."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "Recorded script has many .png, .css and analytics calls. What do you do?",
      "options": [
        "Keep them all",
        "Exclude static and third-party URLs with patterns",
        "Delete the Thread Group",
        "Record again without changes"
      ],
      "correct": 1,
      "explanation": "Clean up."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "Where should recorded samplers be stored?",
      "options": [
        "A Recording Controller in the test plan",
        "A listener",
        "A timer",
        "Nowhere"
      ],
      "correct": 0,
      "explanation": "Target."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "Why add transaction names while recording?",
      "options": [
        "Required syntax",
        "To group requests by business step",
        "To slow recording",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Readability."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "Recorded values like session IDs are hard-coded. What next?",
      "options": [
        "Correlate them with extractors",
        "Leave them",
        "Delete the requests",
        "Use bigger heap"
      ],
      "correct": 0,
      "explanation": "Dynamic values."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "GUI vs CLI",
      "question": "Why run load tests in CLI mode?",
      "options": [
        "CLI is prettier",
        "GUI uses too much memory and CPU and skews results",
        "GUI can't save files",
        "No difference"
      ],
      "correct": 1,
      "explanation": "Best practice."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "GUI vs CLI",
      "question": "Which command runs plan.jmx in CLI and writes results.jtl?",
      "options": [
        "jmeter -gui plan.jmx",
        "jmeter run plan",
        "jmeter -n -t plan.jmx -l results.jtl",
        "java plan.jmx"
      ],
      "correct": 2,
      "explanation": "CLI flags."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "GUI vs CLI",
      "question": "What does -e -o report/ add to the CLI run?",
      "options": [
        "Enables errors",
        "Exits early",
        "Opens GUI",
        "Generates the HTML dashboard into report/"
      ],
      "correct": 3,
      "explanation": "Report."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "GUI vs CLI",
      "question": "Generate an HTML report from an existing results.jtl?",
      "options": [
        "jmeter -r results.jtl",
        "jmeter -g results.jtl -o report/",
        "jmeter -n report",
        "jmeter -x"
      ],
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
      "options": [
        "It overwrites",
        "It appends",
        "It ignores",
        "JMeter refuses until the folder is empty or new"
      ],
      "correct": 3,
      "explanation": "Empty folder rule."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "JMeter heap",
      "question": "JMeter crashes with OutOfMemoryError in a big test. First fix?",
      "options": [
        "Add more listeners",
        "Use GUI mode",
        "Increase heap (HEAP in jmeter.bat/sh, e.g. -Xms1g -Xmx4g) and remove heavy listeners",
        "Reduce timers"
      ],
      "correct": 2,
      "explanation": "Memory."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "JMeter heap",
      "question": "Where do you set JMeter's heap on Windows?",
      "options": [
        "user.properties",
        "HEAP variable in jmeter.bat (or setenv.bat)",
        "The JMX file",
        "Registry"
      ],
      "correct": 1,
      "explanation": "Startup script."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "JMeter heap",
      "question": "Rule of thumb for Xms and Xmx?",
      "options": [
        "Xmx tiny",
        "Xms larger than RAM",
        "Set them equal and leave memory for the OS",
        "Not needed"
      ],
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
      "options": [
        "View Results Tree",
        "Screenshots",
        "CLI -l results.jtl with heavy listeners disabled",
        "Copy-paste"
      ],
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
      "options": [
        "Add 1000 users",
        "Delete the plan",
        "Remove static and third-party requests",
        "Disable cookies"
      ],
      "correct": 2,
      "explanation": "Clean."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Hands-on lab: record, clean up and run your first test",
      "question": "Why replay with 1 user before scaling?",
      "options": [
        "To save electricity",
        "To prove the script works end to end",
        "Required by license",
        "No reason"
      ],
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
      "options": [
        "CPU load",
        "User satisfaction based on response time thresholds",
        "Error count only",
        "Number of threads"
      ],
      "correct": 1,
      "explanation": "Satisfaction index."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Hands-on lab: record, clean up and run your first test",
      "question": "Report shows 'Response Times Over Time' rising steadily. What does this suggest?",
      "options": [
        "Degradation under sustained load",
        "Perfect stability",
        "Script error",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Trend."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Interview questions",
      "question": "Interviewer: why not run load in GUI mode?",
      "options": [
        "The GUI consumes resources and distorts measurements",
        "GUI is not installed",
        "GUI is faster",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Best practice."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Interview questions",
      "question": "Interviewer: what's in a JTL file?",
      "options": [
        "Only screenshots",
        "Only errors",
        "The test plan",
        "One row per sample: timestamp, elapsed, label, code, success, bytes, latency"
      ],
      "correct": 3,
      "explanation": "Results."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Interview questions",
      "question": "Interviewer: how do you handle HTTPS recording errors?",
      "options": [
        "Disable HTTPS on prod",
        "Use HTTP only",
        "Install and trust JMeter's certificate in the browser",
        "Ignore"
      ],
      "correct": 2,
      "explanation": "Certificate."
    },
    {
      "topic": "recording-cli-runs-and-html-reports",
      "section": "Interview questions",
      "question": "Interviewer: name two report sections you check first.",
      "options": [
        "Theme colours",
        "File size",
        "JMeter version",
        "Statistics (percentiles, errors) and Errors/Top 5 errors"
      ],
      "correct": 3,
      "explanation": "Focus."
    }
  ]
};
