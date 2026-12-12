import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "performance-test-types-and-kpis",
  "idPrefix": "jm.types",
  "questions": ([
    {
      "section": "Why performance testing",
      "question": "Which question does a performance test answer that a functional test does not?",
      "options": ["Does it work, fast enough, at this load, for this long?", "Does every button show the correct label text?", "Does the code compile and pass the unit tests?", "Does the UI meet accessibility guidelines?"],
      "correct": 0,
      "explanation": "Functional tests check behaviour; performance tests check speed and stability under load."
    },
    {
      "section": "Why performance testing",
      "question": "Why do failures under load usually appear first in production?",
      "options": ["Pools, leaks and the like only appear under real load", "Production servers are slower by design", "Functional tests break the servers before release", "Load testing isn't allowed before release"],
      "correct": 0,
      "explanation": "Without load testing, real users are the first load."
    },
    {
      "section": "Test types",
      "question": "Which test checks behaviour at the expected peak against targets?",
      "options": [
        "Stress test",
        "Spike test",
        "Volume test",
        "Load test"
      ],
      "correct": 3,
      "explanation": "Ramp to expected users and hold 30 to 60 minutes."
    },
    {
      "section": "Test types",
      "question": "Which test keeps increasing load past peak until the system fails?",
      "options": [
        "Stress test",
        "Load test",
        "Baseline test",
        "Soak test"
      ],
      "correct": 0,
      "explanation": "It finds the breaking point and how the system fails."
    },
    {
      "section": "Test types",
      "question": "Which test jumps from low to very high load in seconds?",
      "options": [
        "Soak test",
        "Spike test",
        "Volume test",
        "Scalability test"
      ],
      "correct": 1,
      "explanation": "It checks survival under a sudden surge."
    },
    {
      "section": "Test types",
      "question": "Which test runs normal load for 4 to 24 hours?",
      "options": [
        "Spike test",
        "Stress test",
        "Baseline test",
        "Endurance (soak) test"
      ],
      "correct": 3,
      "explanation": "It reveals degradation over time such as leaks."
    },
    {
      "section": "Test types",
      "question": "Which test is best at finding memory leaks?",
      "options": [
        "Spike test",
        "Smoke test",
        "Soak test",
        "Volume test"
      ],
      "correct": 2,
      "explanation": "Leaks need time at normal load to show."
    },
    {
      "section": "Test types",
      "question": "Which test uses big database or file sizes with normal users?",
      "options": [
        "Volume test",
        "Spike test",
        "Load test",
        "Scalability test"
      ],
      "correct": 0,
      "explanation": "It checks coping with large data sets."
    },
    {
      "section": "Test types",
      "question": "Running the same test at 1, 2 and 4 nodes checks what?",
      "options": [
        "Endurance",
        "Spike tolerance",
        "Scalability",
        "Accessibility"
      ],
      "correct": 2,
      "explanation": "Does adding servers add capacity?"
    },
    {
      "section": "Test types",
      "question": "What is a baseline test for?",
      "options": ["Setting what normal looks like", "Breaking the system on purpose", "Testing security controls", "Checking the UI layout"],
      "correct": 0,
      "explanation": "A small, repeatable reference test."
    },
    {
      "section": "Test types",
      "question": "A Black Friday flash sale suddenly sends 10x traffic. Which test fits?",
      "options": [
        "Soak test",
        "Spike test",
        "Volume test",
        "Baseline test"
      ],
      "correct": 1,
      "explanation": "Sudden surge from low to very high."
    },
    {
      "section": "Test types",
      "question": "Which question does a stress test answer?",
      "options": ["Where it breaks, how it fails and recovers", "Whether it meets targets at expected peak", "Whether it stays stable over many hours", "Whether a sudden burst is handled cleanly"],
      "correct": 0,
      "explanation": "Stress goes beyond peak."
    },
    {
      "section": "Test types",
      "question": "How long is a load test typically held at the target?",
      "options": [
        "5 seconds",
        "4 to 24 hours",
        "30 to 60 minutes",
        "One request"
      ],
      "correct": 2,
      "explanation": "Long enough to see steady behaviour."
    },
    {
      "section": "Core KPIs",
      "question": "Why is average response time weak on its own?",
      "options": [
        "It is always too high",
        "It cannot be calculated",
        "It ignores errors only",
        "It hides slow outliers"
      ],
      "correct": 3,
      "explanation": "A few very slow requests vanish in the mean."
    },
    {
      "section": "Core KPIs",
      "question": "What does the 95th percentile mean?",
      "options": ["95% were this fast or faster", "95% of requests failed", "The average of the top 5%", "95 requests per second"],
      "correct": 0,
      "explanation": "Percentiles describe the distribution."
    },
    {
      "section": "Core KPIs",
      "question": "Which percentiles should you report?",
      "options": [
        "Only the minimum",
        "90th, 95th and 99th",
        "Only the average",
        "Only the 50th"
      ],
      "correct": 1,
      "explanation": "Percentiles show what most users experience at worst."
    },
    {
      "section": "Core KPIs",
      "question": "What is throughput?",
      "options": ["Average response time per request", "Number of servers in the pool", "Requests/transactions per second", "CPU usage on the app server"],
      "correct": 2,
      "explanation": "Usually reported as TPS."
    },
    {
      "section": "Core KPIs",
      "question": "How is error rate calculated?",
      "options": ["Errors per hour of the test", "Failed users ÷ total users", "Failed ÷ total, as a percent", "Total requests minus errors"],
      "correct": 2,
      "explanation": "A percentage of all requests."
    },
    {
      "section": "Core KPIs",
      "question": "What does concurrency mean?",
      "options": ["Total users per day", "Requests per minute", "Users active at once", "Servers in the cluster"],
      "correct": 2,
      "explanation": "Not the same as total users."
    },
    {
      "section": "Core KPIs",
      "question": "Which is a resource-use KPI?",
      "options": [
        "GC time on the servers",
        "Number of test cases",
        "Lines of code",
        "Sprint velocity"
      ],
      "correct": 0,
      "explanation": "Also CPU, memory, disk, network and pools."
    },
    {
      "section": "Core KPIs",
      "question": "Concurrent users vs total users per day?",
      "options": ["They're the same number", "Concurrent: at once; total: over the period", "Total is always the smaller one", "Concurrent counts only logged-in admins"],
      "correct": 1,
      "explanation": "Sizing uses concurrency."
    },
    {
      "section": "Core KPIs",
      "question": "A report shows average 800 ms but users complain. What should you check?",
      "options": [
        "Only the minimum",
        "The 95th and 99th percentiles",
        "The number of test scripts",
        "Disk space on the laptop"
      ],
      "correct": 1,
      "explanation": "Percentiles reveal the slow tail."
    },
    {
      "section": "Core KPIs",
      "question": "Which KPI measures transactions per second?",
      "options": [
        "Throughput (TPS)",
        "Latency",
        "Concurrency",
        "Error rate"
      ],
      "correct": 0,
      "explanation": "TPS is throughput."
    },
    {
      "section": "Core KPIs",
      "question": "Which server resources should be watched during a test?",
      "options": ["CPU, memory, disk, network, pools, GC", "Only the screen resolution of users", "Only the browser versions in use", "Only the size of the test plan"],
      "correct": 0,
      "explanation": "Resource use explains why things slow down."
    },
    {
      "section": "Tools in the market",
      "question": "Which tool is open source, written in Java and works at the protocol level?",
      "options": [
        "LoadRunner",
        "Lighthouse",
        "Apache JMeter",
        "Excel"
      ],
      "correct": 2,
      "explanation": "JMeter is the course tool."
    },
    {
      "section": "Tools in the market",
      "question": "Which is the main commercial load testing tool named in the course?",
      "options": [
        "JMeter",
        "LoadRunner",
        "Locust",
        "k6"
      ],
      "correct": 1,
      "explanation": "Commercial tool from OpenText."
    },
    {
      "section": "Tools in the market",
      "question": "Which tools are code-first?",
      "options": [
        "LoadRunner and NeoLoad",
        "Lighthouse and MAT",
        "Gatling and k6",
        "Grafana and InfluxDB"
      ],
      "correct": 2,
      "explanation": "Tests written as code."
    },
    {
      "section": "Tools in the market",
      "question": "Which load tool is Python based?",
      "options": [
        "Locust",
        "Gatling",
        "JMeter",
        "NeoLoad"
      ],
      "correct": 0,
      "explanation": "Locust uses Python."
    },
    {
      "section": "Tools in the market",
      "question": "What is BlazeMeter?",
      "options": ["A cloud runner for JMeter", "A Java profiling tool", "A Groovy scripting IDE", "A results database"],
      "correct": 0,
      "explanation": "Runs JMeter at scale in the cloud."
    },
    {
      "section": "Tools in the market",
      "question": "Do performance concepts depend on the tool you use?",
      "options": [
        "Yes, only JMeter has percentiles",
        "Yes, only LoadRunner has load tests",
        "No, they carry over to every tool",
        "Only for Python tools"
      ],
      "correct": 2,
      "explanation": "Concepts are tool-independent."
    },
    {
      "section": "How this course works",
      "question": "If you already know a topic well, what does the course suggest?",
      "options": ["Skip the whole course entirely", "Only read the glossary for it", "Start from week 10 instead", "Test first; skip to the lab at 80%+"],
      "correct": 3,
      "explanation": "Mixed levels can move faster."
    },
    {
      "section": "How this course works",
      "question": "Roughly how many hours per week does the course plan?",
      "options": [
        "30 hours",
        "Under 30 minutes",
        "3 to 5 hours",
        "15 to 20 hours"
      ],
      "correct": 2,
      "explanation": "About 4 hours in the weekly rhythm."
    },
    {
      "section": "How this course works",
      "question": "In the weekly rhythm, what is session 2 for?",
      "options": ["Watching the videos only", "Taking the weekly quiz", "Doing the lab without copying", "Reviewing a past capstone"],
      "correct": 2,
      "explanation": "90 minutes of hands-on lab."
    },
    {
      "section": "Before you start: setup checklist",
      "question": "Which Java version does the course recommend for JMeter 5.6.x?",
      "options": [
        "Java 6",
        "Java 8 only",
        "No Java needed",
        "Java 17 or later"
      ],
      "correct": 3,
      "explanation": "The project recommends 17+ and the next major release will require it."
    },
    {
      "section": "Before you start: setup checklist",
      "question": "Which JMeter version is current as of December 2026 in the course?",
      "options": [
        "3.0",
        "5.6.3",
        "4.2.1",
        "6.9"
      ],
      "correct": 1,
      "explanation": "Download the binaries and verify the checksum."
    },
    {
      "section": "Before you start: setup checklist",
      "question": "How should you verify the JMeter download?",
      "options": [
        "Open it in a browser",
        "Check the SHA-512 checksum",
        "Rename the file",
        "Run it as admin"
      ],
      "correct": 1,
      "explanation": "Integrity check."
    },
    {
      "section": "Before you start: setup checklist",
      "question": "Where does the JMeter Plugins Manager jar go?",
      "options": [
        "bin/",
        "The desktop",
        "src/main",
        "lib/ext"
      ],
      "correct": 3,
      "explanation": "Drop the jar into lib/ext."
    },
    {
      "section": "Before you start: setup checklist",
      "question": "Which site may you load test?",
      "options": ["Any public website", "Competitors' sites", "One you own or may test", "Government sites"],
      "correct": 2,
      "explanation": "Never load test without permission."
    },
    {
      "section": "Before you start: setup checklist",
      "question": "What is blazedemo.com suitable for?",
      "options": [
        "Light scripting practice only",
        "Heavy load tests",
        "Production benchmarks",
        "Stress tests"
      ],
      "correct": 0,
      "explanation": "Public demo sites are not for load."
    },
    {
      "section": "Before you start: setup checklist",
      "question": "Why set an AWS budget alert at 5 USD?",
      "options": ["JMeter requires it", "To speed up EC2", "To get free credits", "To avoid surprise bills"],
      "correct": 3,
      "explanation": "Cost safety."
    },
    {
      "section": "Before you start: setup checklist",
      "question": "Which tool is installed for heap dump analysis later?",
      "options": [
        "Lighthouse",
        "Taurus",
        "Eclipse MAT",
        "Postman"
      ],
      "correct": 2,
      "explanation": "Memory Analyzer Tool."
    },
    {
      "section": "Why performance testing",
      "question": "Which problem typically only appears under load?",
      "options": ["A typo in a field label", "Missing image alt text", "A wrong button colour", "An exhausted DB pool"],
      "correct": 3,
      "explanation": "Pools fill only with many users."
    },
    {
      "section": "Test types",
      "question": "Which test type would you run before and after a change to compare?",
      "options": ["Spike test at 10x", "Stress test to failure", "Soak test overnight", "Baseline / benchmark"],
      "correct": 3,
      "explanation": "Small repeatable reference."
    },
    {
      "section": "Core KPIs",
      "question": "p99 = 3 s means what?",
      "options": ["99% took 3 s or less", "99 requests took 3 s", "The average was 3 s", "1% took under 3 s"],
      "correct": 0,
      "explanation": "Percentile definition."
    },
    {
      "section": "Core KPIs",
      "question": "Throughput rises while error rate climbs to 20%. Is the test healthy?",
      "options": ["Yes — throughput is all that counts", "Yes — errors are expected at load", "Only if CPU stays low throughout", "No — errors make throughput misleading"],
      "correct": 3,
      "explanation": "Errors count as failed work."
    },
    {
      "section": "Test types",
      "question": "Which test type answers 'what is normal today'?",
      "options": [
        "Stress",
        "Baseline",
        "Spike",
        "Volume"
      ],
      "correct": 1,
      "explanation": "Reference measurement."
    },
    {
      "section": "Interview questions",
      "question": "Load vs stress testing in one line?",
      "options": ["They're identical, just named differently", "Stress is a shorter version of load testing", "Load uses more users than stress testing", "Load checks peak targets; stress finds the break"],
      "correct": 3,
      "explanation": "Classic interview question."
    },
    {
      "section": "Core KPIs",
      "question": "Which metric best reflects what most users feel at worst?",
      "options": ["p95 or p99 response time", "Minimum response time", "Number of threads", "Script length"],
      "correct": 0,
      "explanation": "Tail latency."
    },
    {
      "section": "Test types",
      "question": "Which test type checks a large data set with normal users?",
      "options": [
        "Spike",
        "Stress",
        "Volume",
        "Soak"
      ],
      "correct": 2,
      "explanation": "Data size, not user count."
    },
    {
      "section": "Why performance testing",
      "question": "How do slow pages affect a business?",
      "options": [
        "They improve SEO",
        "They cost revenue",
        "They reduce server costs",
        "They have no effect"
      ],
      "correct": 1,
      "explanation": "Speed affects conversion."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Core KPIs","question":"These are 20 response times from one sampler, sorted. What is the 95th percentile?","options":["4,800 ms","450 ms","900 ms","479 ms"],"correct":2,"explanation":"95% of 20 is 19 requests, and the 19th value (900 ms) is the time that 19 of the 20 requests met or beat; 479 ms is the average and 450 ms is the 90th percentile.","code":"Response times (ms), sorted fastest to slowest:\n120  130  140  150  160\n170  180  190  200  210\n220  230  240  250  260\n280  300  450  900  4800"},
    {"section":"Core KPIs","question":"Using the same 20 sorted response times, which statement is true?","options":["The average shows most users waited about 479 ms","The 90th percentile is 900 ms","The 99th percentile is lower than the average","The single 4,800 ms request pulls the average up"],"correct":3,"explanation":"One very slow outlier inflates the mean; 15 of the 20 requests were 260 ms or faster, and the 90th percentile is the 18th value, 450 ms.","code":"Response times (ms), sorted fastest to slowest:\n120  130  140  150  160\n170  180  190  200  210\n220  230  240  250  260\n280  300  450  900  4800\nAverage: 479 ms"},
    {"section":"Core KPIs","question":"What is the error rate for this run?","options":["2.0%","0.02%","2.04%","96%"],"correct":0,"explanation":"Error rate is failed divided by total, as a percent: 96 / 4,800 = 0.02 = 2.0%; dividing by the passed count (4,704) gives the wrong 2.04%.","code":"Summary for the 30-minute load test\n  Samples:   4,800\n  Passed:    4,704\n  Failed:       96\n  Avg:        610 ms"},
    {"section":"Core KPIs","question":"What was the throughput during the steady hold?","options":["300 requests per second","1,800 requests per second","30 requests per second","3 requests per second"],"correct":2,"explanation":"Throughput is requests per second: 10 minutes is 600 seconds, and 18,000 / 600 = 30 per second.","code":"Load test, steady-state window only\n  Hold start:   10:00:00\n  Hold end:     10:10:00\n  Requests completed in the window: 18,000\n  Errors in the window: 0"},
    {"section":"Core KPIs","question":"Five user sessions are logged. How many users are concurrent at 10:12, and how many users in total?","options":["5 concurrent, 5 in total","2 concurrent, 5 in total","3 concurrent, 3 in total","3 concurrent, 5 in total"],"correct":3,"explanation":"At 10:12 only A, B and C are active at the same moment, while five users visit over the period; concurrency is not the same as total users.","code":"User   Logged in   Logged out\nA      10:00       10:20\nB      10:05       10:15\nC      10:10       10:40\nD      10:25       10:35\nE      10:30       10:50"},
    {"section":"Core KPIs","question":"A tester writes this summary. What is wrong with it?","options":["The 18% error rate makes the throughput figure misleading","210 TPS is too low for 500 users to count as a pass","Throughput cannot be compared with a target at all","The average is over its target, so the test failed"],"correct":0,"explanation":"Failed requests still count as throughput, so with 18% errors a high TPS is no sign of health, and the report should give percentiles rather than only the average.","code":"Checkout load test, 500 users, 60 minutes\n  Throughput:        210 TPS (target 150)\n  Error rate:        18%\n  Avg response:      700 ms (target 1,000)\nConclusion: PASS, throughput beat the target"},
    {"section":"Core KPIs","question":"Which line of this report gives the KPI the lesson calls resource use?","options":["95th percentile: 1.4 s","Throughput: 88 TPS","Peak concurrency: 200 users","App server CPU: 82%, GC time 9%"],"correct":3,"explanation":"Resource use covers CPU, memory, disk I/O, network, connection pools and GC time on the servers.","code":"Run 14, 200 users, 45 minutes\n  95th percentile:   1.4 s\n  Throughput:        88 TPS\n  Error rate:        0.3%\n  App server CPU:    82%, GC time 9%\n  Peak concurrency:  200 users"},
    {"section":"Core KPIs","question":"How should this line from a report be read?","options":["99% of checkouts took at least 6,200 ms","99% of checkouts took 6,200 ms or less","1% of checkouts took 6,200 ms or less","The slowest checkout took exactly 6,200 ms"],"correct":1,"explanation":"The 99th percentile means 99% of requests were this fast or faster, so 1% of checkouts were slower than 6.2 s.","code":"Label        Samples   Avg     90%     95%     99%\nLogin        12,000    240     310     520     2,900\nSearch       12,000    410     600     780     1,100\nCheckout      3,000    650     900   1,300     6,200\n(all times in ms)"},
    {"section":"Core KPIs","question":"Using the same table, which request type has the worst slow tail at the 95th percentile?","options":["Login, because its 99% is ten times its average","Search, because it has the most samples","Checkout, with 1,300 ms at the 95th percentile","All three are equal, since the averages are close"],"correct":2,"explanation":"At the 95th percentile Checkout is slowest (1,300 ms vs 520 and 780); the question asks about p95, not the ratio to the average.","code":"Label        Samples   Avg     90%     95%     99%\nLogin        12,000    240     310     520     2,900\nSearch       12,000    410     600     780     1,100\nCheckout      3,000    650     900   1,300     6,200\n(all times in ms)"},
    {"section":"Test types","question":"Which test type does this plan describe?","options":["Spike test","Stress test","Load test","Volume test"],"correct":0,"explanation":"Jumping from low to very high load in seconds tests survival of a sudden surge, which is a spike test.","code":"Plan: checkout service\n  Start:    50 users\n  At 0:05:  jump to 2,000 users within 10 seconds\n  Hold:     5 minutes\n  Watch:    errors, recovery time after the jump"},
    {"section":"Test types","question":"Which test type does this plan describe?","options":["Load test","Stress test","Scalability test","Endurance (soak) test"],"correct":3,"explanation":"Normal load held for 4 to 24 hours is a soak test, which looks for degradation over time such as memory leaks.","code":"Plan: order API\n  Users:    300 (normal weekday level)\n  Ramp:     10 minutes\n  Hold:     14 hours\n  Watch:    memory, response time trend, restarts"},
    {"section":"Test types","question":"These are the results of three runs of the same test. What do they show?","options":["Every node added doubles capacity","The system cannot scale beyond one node","Going from 2 to 4 nodes adds very little capacity","The 4-node run must have used a different script"],"correct":2,"explanation":"A scalability test runs the same test at 1, 2 and 4 nodes; here 1 to 2 nodes nearly doubles throughput but 2 to 4 adds only 40 TPS.","code":"Same script, same 400 users, same data\n  1 node:   310 TPS   95th pct 1.9 s\n  2 nodes:  600 TPS   95th pct 1.0 s\n  4 nodes:  640 TPS   95th pct 0.9 s\nTest type: scalability"},
    {"section":"Test types","question":"A stress test steps the load up. At which step does the system start to break?","options":["200 users, when TPS stops rising","400 users, when TPS falls and errors jump","500 users, when errors pass a third","100 users, the first step of the test"],"correct":1,"explanation":"At 400 users throughput drops below the previous step while errors jump to 14%, so the breaking point lies between 300 and 400 users.","code":"Users   TPS    95th pct   Errors\n100     95     0.6 s      0%\n200     190    0.8 s      0%\n300     270    1.4 s      0.2%\n400     240    7.9 s      14%\n500     180    12.0 s     37%"},
    {"section":"Test types","question":"The business sends this request. Which test type answers it?","options":["Stress test, increasing load until it fails","Spike test, jumping to peak in seconds","Load test, ramping to the peak and holding it","Volume test, loading a very large data set"],"correct":2,"explanation":"Checking behaviour at the expected peak against agreed targets is a load test: ramp to the expected users and hold for 30 to 60 minutes.","code":"From: Head of e-commerce\nSubject: Summer sale\nWe expect about 1,500 shoppers at once at the sale peak.\nOur agreed target is 95% of pages under 2 seconds.\nCan you confirm the shop meets that at peak?"},
    {"section":"Test types","question":"Which test type does this plan describe?","options":["Volume test","Soak test","Spike test","Baseline test"],"correct":0,"explanation":"Big database or file sizes with normal users is a volume test.","code":"Plan: reporting service\n  Users:      40 (normal level)\n  Database:   orders table grown from 2 million to 400 million rows\n  File store: 3 TB of archived invoices\n  Question:   do the reports still run in time?"},
    {"section":"Test types","question":"A team wants to measure 'normal' before a framework upgrade. Which plan fits best?","options":["Option A, the long run","Option B, the small repeatable run","Option C, the sudden jump","Option D, the run to failure"],"correct":1,"explanation":"A baseline or benchmark is a small, repeatable test run before changes so the results can be compared.","code":"Option A: 2,000 users for 12 hours\nOption B: 25 users for 10 minutes, same script and data each time\nOption C: jump from 10 to 3,000 users in 5 seconds\nOption D: keep adding 100 users every minute until failure\nPick one plan to run before and after the upgrade."},
    {"section":"Why performance testing","question":"Read this incident ticket. Why did the problem escape testing?","options":["Pool exhaustion only shows up under load","The feature tests must have been written wrongly","The database server was simply too old","600 shoppers is too few to matter"],"correct":0,"explanation":"Exhausted connection pools only appear under load, so without a performance test real customers find them in production.","code":"INC-2291  Checkout slow after release 4.2\n- All 1,140 single-user feature tests passed.\n- At 9:00 about 600 shoppers arrived.\n- DB connection pool: 50 of 50 in use, requests queuing.\n- No performance test was run for 4.2."},
    {"section":"Why performance testing","question":"Which item on this list is NOT the kind of problem that only appears under load?","options":["Item 1, the slow query","Item 2, the lock contention","Item 3, the memory leak","Item 4, the label typo"],"correct":3,"explanation":"Slow queries, lock contention, memory leaks and exhausted pools are load problems; a label typo is found by a single-user functional test.","code":"Defects found this quarter:\n1. A slow query that takes 9 s once the table is busy\n2. Lock contention on the stock table during checkout\n3. A memory leak that grows until the app restarts\n4. The Save button has the label \"Svae\""},
    {"section":"Why performance testing","question":"A functional test proves a feature works for one user. What three extra things does a performance test prove?","options":["Speed, number of users and duration","Security, accessibility and browser support","Code coverage, style and unit test count","Price, licence cost and team size"],"correct":0,"explanation":"Performance testing proves the feature keeps working at the speed users expect, for the number of users expected, for as long as expected."},
    {"section":"Why performance testing","question":"Why does the lesson say a report of 'average response 800 ms' can hide a real problem?","options":["Averages are always calculated wrongly by tools","800 ms is too fast to be believable","5% of requests can still take over 6 seconds","Averages only include failed requests"],"correct":2,"explanation":"In the lesson's use case the average looked fine while percentiles showed 5% of requests took over 6 seconds."},
    {"section":"Tools in the market","question":"A team lists its needs. Which tool from the lesson fits best?","options":["Locust","LoadRunner","NeoLoad","BlazeMeter"],"correct":0,"explanation":"Locust is the Python-based tool; Gatling and k6 are also code-first, but Locust is the one written in Python.","code":"Team needs:\n- Tests written as code, not in a GUI\n- Our engineers only write Python\n- Open source preferred\n- Run from a laptop at first"},
    {"section":"Tools in the market","question":"Which tool from the lesson fits this request?","options":["Locust","Gatling","BlazeMeter","LoadRunner"],"correct":2,"explanation":"BlazeMeter is a cloud runner for JMeter scripts.","code":"Request from the QA lead:\nWe already have 30 working JMeter .jmx scripts.\nWe want to run them from the cloud at higher load\nwithout building our own load generator machines.\nWhich service should we look at?"},
    {"section":"Tools in the market","question":"Which statement about the tools in the lesson is false?","options":["JMeter is open source and written in Java","Gatling and k6 are code-first tools","NeoLoad is a commercial tool","JMeter tests at the browser rendering level"],"correct":3,"explanation":"JMeter works at the protocol level, not by rendering pages in a browser."},
    {"section":"Tools in the market","question":"Which pair from the lesson are both commercial tools?","options":["LoadRunner and NeoLoad","JMeter and Locust","Gatling and k6","k6 and JMeter"],"correct":0,"explanation":"LoadRunner is the main commercial tool and NeoLoad is also commercial; the others are open source or code-first tools."},
    {"section":"Tools in the market","question":"A learner on this course later moves to a k6 team. What does the lesson say about what they learned?","options":["Only the JMeter menus carry over","Nothing carries over, k6 uses other KPIs","The concepts carry over to every tool","Only the percentile maths needs relearning"],"correct":2,"explanation":"The course uses JMeter, but the concepts carry over to every tool."},
    {"section":"How this course works","question":"A learner plans their week like this. Which part goes against the course's advice?","options":["Monday, reading before the lab","Tuesday, pasting the finished lab answer","Wednesday, changing one thing in each snippet","Thursday, saying answers out loud"],"correct":1,"explanation":"The 90 minutes of lab time is meant for doing the lab without copying the finished answer.","code":"Mon  60 min  read concepts, watch the matching lectures\nTue  90 min  lab: paste the finished answer, then run it\nWed  45 min  type the Groovy snippets, change one thing each\nThu  30 min  quiz, say interview answers out loud\nTotal: 225 minutes"},
    {"section":"How this course works","question":"A learner already knows the topic. What should they do next, according to the course?","options":["B, because 80% or better means skip to the lab","A, because 80% is below the pass mark","A, because the test only counts above 90%","B, but only after redoing the whole topic test"],"correct":0,"explanation":"The course says take the topic test first and, with 80% or better, skip to the lab; 12 out of 15 is exactly 80%.","code":"Topic: Performance Test Types & KPIs\nTopic test result: 12 / 15 correct (80%)\nPlan options:\n  A) read every concept again first\n  B) skip straight to the lab"},
    {"section":"How this course works","question":"How long is the whole course, and which course does it follow?","options":["6 weeks, following the official JMeter manual","12 weeks, following a LoadRunner course","10 weeks, following the k6 documentation","10 weeks, following a Udemy JMeter bootcamp"],"correct":3,"explanation":"It is a 10-week course that follows the Udemy 'JMeter: Complete Performance and Load Testing Bootcamp', reordered."},
    {"section":"Before you start: setup checklist","question":"A learner runs this check. What does the setup checklist say?","options":["It will run, but Java 17 or later is recommended","JMeter 5.6.x cannot start on Java 11 at all","Java 11 is the required version, so all is fine","JMeter needs no Java, so the version is irrelevant"],"correct":0,"explanation":"JMeter 5.6.x runs on Java 8+, but the project recommends 17+ and the next major release will require it.","code":"$ java -version\nopenjdk version \"11.0.21\" 2023-10-17\nOpenJDK Runtime Environment (build 11.0.21+9)\nOpenJDK 64-Bit Server VM (build 11.0.21+9, mixed mode)\n$ # JMeter 5.6.3 unzipped next"},
    {"section":"Before you start: setup checklist","question":"The Plugins Manager does not show up in JMeter. What is wrong with this setup?","options":["The jar must be renamed to plugins.jar first","The jar is in bin/ but belongs in lib/ext","Plugins only work on JMeter 4.x","The jar must go into the lib folder root"],"correct":1,"explanation":"The checklist says to drop the Plugins Manager jar into lib/ext.","code":"apache-jmeter-5.6.3/\n  bin/\n    jmeter.bat\n    jmeter-plugins-manager.jar\n  lib/\n    ext/"},
    {"section":"Before you start: setup checklist","question":"A learner writes this lab plan. Which line breaks the setup rules?","options":["Line 1","Line 2","Line 3","Line 4"],"correct":3,"explanation":"Never load test a site you do not own or have written permission for; local Docker apps are fine and blazedemo.com is for light scripting.","code":"Lab 1 targets:\n1. OWASP Juice Shop in Docker on my laptop\n2. Spring PetClinic in Docker on my laptop\n3. blazedemo.com, record a short flight booking\n4. a rival online shop, 500 users for 10 minutes"},
    {"section":"Before you start: setup checklist","question":"Which plugins does the checklist ask you to add through the Plugins Manager?","options":["InfluxDB, Grafana, Docker Desktop, VisualVM and JDK Mission Control","Custom Thread Groups, PerfMon, WebDriver Sampler, 3 Basic Graphs","Eclipse MAT, Groovy Console, Thread Dump Analyzer and Lighthouse","Concurrency Thread Group, InfluxDB Listener, Selenium Grid"],"correct":1,"explanation":"The checklist installs those four plugins; Docker, InfluxDB, Grafana, VisualVM and MAT are separate tools."},
    {"section":"Before you start: setup checklist","question":"What is Docker Desktop installed for in the setup checklist?","options":["Running JMeter itself, which needs a container","Verifying the SHA-512 checksum of the download","Running InfluxDB, Grafana and a sample app later","Hosting the Git repo for the labs"],"correct":2,"explanation":"Docker Desktop is used later for InfluxDB, Grafana and a sample app."},
    {"section":"Before you start: setup checklist","question":"Where should your lab work be kept, according to the checklist?","options":["In a shared drive folder, one zip file per week","In a Git repo called jmeter-course, one commit per lab","Inside the JMeter bin folder, next to jmeter.bat","In BlazeMeter, uploaded at the end of each week"],"correct":1,"explanation":"The checklist says to create a Git repo called jmeter-course and commit every lab."},
    {"section":"Interview questions","question":"A candidate gives these answers. Which one is wrong?","options":["Q1","Q2","Q3","Q5"],"correct":2,"explanation":"A soak (endurance) test finds memory leaks best, because leaks need time at normal load to show up.","code":"Q1 Load vs stress?   Load checks peak targets; stress finds the break.\nQ2 Why not average?  It hides slow outliers, so report percentiles.\nQ3 Best for leaks?   A spike test, because it surges memory fast.\nQ4 What is p95?      95% of requests were this fast or faster.\nQ5 Which KPI?        Report p90, p95 and p99, not just the mean."},
    {"section":"Interview questions","question":"Why is a soak test, not a stress test, the best way to find memory leaks?","options":["Leaks need time at normal load to show up","A stress test never measures memory","A soak test always uses more users than stress","Leaks only appear when the system has crashed"],"correct":0,"explanation":"Leaks build slowly, so a long run at normal load reveals them; a stress test is about the breaking point."},
    {"section":"Interview questions","question":"In an interview you are asked what a stress test tells you beyond the breaking point. What is the best answer?","options":["How fast the system is at the expected peak","How the system behaves with a huge data set","How the system fails and how it recovers","How many nodes give the best scalability"],"correct":2,"explanation":"Stress testing pushes beyond peak to find the breaking point and how the system fails and recovers."},
    {"section":"Interview questions","question":"Which interview answer about load testing is correct?","options":["It jumps to very high load in seconds","It runs normal load for 4 to 24 hours","It keeps adding users until the system fails","It checks behaviour at expected peak against targets"],"correct":3,"explanation":"A load test ramps to the expected peak and checks the results against agreed targets."},
    {"section":"Test types","question":"Which pairing of test type and question is wrong?","options":["Volume: does it cope with large data sets?","Scalability: does adding servers add capacity?","Spike: does it degrade over many hours?","Baseline: what is normal today?"],"correct":2,"explanation":"Degradation over hours is the endurance (soak) question; a spike test asks whether the system survives a sudden surge."},
    {"section":"Core KPIs","question":"Why does the lesson say concurrency is not the same as total users per day?","options":["Concurrency counts only users who made errors","Concurrency counts users active at the same moment","Total users per day is always smaller","Concurrency is measured in requests per second"],"correct":1,"explanation":"Concurrency is users active at the same moment, while total users counts everyone over the whole period."},
  ] as SeedQuestion[]).map(retireAt([1,7,9,17,19,20,24,30,33,35,38,40,46,49,50])),
};
