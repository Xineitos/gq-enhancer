import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "performance-test-types-and-kpis",
  "idPrefix": "jm.types",
  "questions": [
    {
      "section": "Why performance testing",
      "question": "Which question does a performance test answer that a functional test does not?",
      "options": [
        "Does it still work, fast enough, for this many users, for this long?",
        "Does the button have the right label?",
        "Does the code compile?",
        "Is the UI accessible?"
      ],
      "correct": 0,
      "explanation": "Functional tests check behaviour; performance tests check speed and stability under load."
    },
    {
      "section": "Why performance testing",
      "question": "Why do failures under load usually appear first in production?",
      "options": [
        "Problems like exhausted pools and leaks only show up under realistic load",
        "Production servers are slower by design",
        "Functional tests break the servers",
        "Load tests are illegal before release"
      ],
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
      "options": [
        "Establishing what normal looks like before changes",
        "Breaking the system",
        "Testing security",
        "Testing UI layout"
      ],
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
      "options": [
        "Where does it break, and how does it fail and recover?",
        "Does it meet targets at peak?",
        "Is it accessible?",
        "Is data valid?"
      ],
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
      "options": [
        "95% of requests were this fast or faster",
        "95% of requests failed",
        "The average of the top 5%",
        "95 requests per second"
      ],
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
      "options": [
        "Average response time",
        "Number of servers",
        "Requests or transactions per second",
        "CPU usage"
      ],
      "correct": 2,
      "explanation": "Usually reported as TPS."
    },
    {
      "section": "Core KPIs",
      "question": "How is error rate calculated?",
      "options": [
        "Errors per hour",
        "Failed users only",
        "Failed requests divided by total, as a percent",
        "Total requests minus errors"
      ],
      "correct": 2,
      "explanation": "A percentage of all requests."
    },
    {
      "section": "Core KPIs",
      "question": "What does concurrency mean?",
      "options": [
        "Total users per day",
        "Requests per minute",
        "Users active at the same moment",
        "Servers in a cluster"
      ],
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
      "options": [
        "They are the same",
        "Concurrent are active at the same moment; total is everyone over the period",
        "Total is always smaller",
        "Concurrent counts only logged-in admins"
      ],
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
      "options": [
        "CPU, memory, disk I/O, network, connection pools and GC",
        "Only the screen resolution",
        "Only the browser version",
        "Only the test plan size"
      ],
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
      "options": [
        "A cloud runner for JMeter scripts",
        "A Java profiler",
        "A Groovy IDE",
        "A database"
      ],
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
      "options": [
        "Skip the course",
        "Only read the glossary",
        "Start from week 10",
        "Take the topic test first and skip to the lab if you score 80% or better"
      ],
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
      "options": [
        "Watching only",
        "Taking the quiz",
        "Doing the lab step by step without copying the answer",
        "Writing a resume"
      ],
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
      "options": [
        "Any public website",
        "Competitors' sites",
        "One you own or have written permission for",
        "Government sites"
      ],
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
      "options": [
        "It is required by JMeter",
        "To speed up EC2",
        "To get free credits",
        "To avoid surprise cloud bills during labs"
      ],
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
      "options": [
        "A typo in a label",
        "A missing image alt text",
        "A wrong button colour",
        "Exhausted database connection pool"
      ],
      "correct": 3,
      "explanation": "Pools fill only with many users."
    },
    {
      "section": "Test types",
      "question": "Which test type would you run before and after a change to compare?",
      "options": [
        "Spike",
        "Stress",
        "Chaos",
        "Baseline / benchmark"
      ],
      "correct": 3,
      "explanation": "Small repeatable reference."
    },
    {
      "section": "Core KPIs",
      "question": "p99 = 3 s means what?",
      "options": [
        "99% of requests took 3 s or less",
        "99 requests took 3 s",
        "Average was 3 s",
        "1% took under 3 s"
      ],
      "correct": 0,
      "explanation": "Percentile definition."
    },
    {
      "section": "Core KPIs",
      "question": "Throughput rises while error rate climbs to 20%. Is the test healthy?",
      "options": [
        "Yes, throughput is all that matters",
        "Yes, errors are expected",
        "Only if CPU is low",
        "No, a high error rate makes throughput misleading"
      ],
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
      "options": [
        "They are identical",
        "Stress is shorter load",
        "Load uses more users than stress",
        "Load checks expected peak against targets; stress goes beyond peak to find the breaking point"
      ],
      "correct": 3,
      "explanation": "Classic interview question."
    },
    {
      "section": "Core KPIs",
      "question": "Which metric best reflects what most users feel at worst?",
      "options": [
        "95th or 99th percentile response time",
        "Minimum response time",
        "Number of threads",
        "Script length"
      ],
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
    }
  ]
};
