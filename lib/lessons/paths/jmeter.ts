import type { Lesson } from "../types";

// Custom course (not GQ): JMeter Performance Testing. Written from the course document provided by the team.
// Generated from structured data — edit the lesson text here directly.
export const jmeterLessons: Lesson[] = [
  {
    "slug": "performance-test-types-and-kpis",
    "title": "Performance Test Types & KPIs",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Functional tests ask \"does it work?\". Performance tests ask \"does it still work, fast enough, for this many users, for this long?\" Slow pages cost revenue, and failures under load usually only show up in production unless you test for them. Use case 1: Before a big sale, the business wants to know the shop survives the expected peak, so you run a load test against agreed targets. Use case 2: An app slows down a little more every day until it restarts, and only a soak test exposes the memory leak. Use case 3: A report says \"average response 800 ms\" while customers complain, and percentiles show 5% of requests take over 6 seconds. Picking the right test type and the right KPIs is the first decision in every performance project."
      },
      {
        "heading": "How this course works",
        "content": "This is a 10-week, 3 to 5 hours per week course that follows the Udemy \"JMeter: Complete Performance and Load Testing Bootcamp\" (25 sections, about 37 hours), reordered from first principles to performance engineering and AI. Each week has concepts, a hands-on lab, Groovy snippets, a quiz and interview questions. A good weekly rhythm is about 4 hours: 60 minutes reading the concepts and watching the matching lectures, 90 minutes doing the lab without copying the finished answer, 45 minutes typing the Groovy snippets yourself and changing one thing in each, and 30 minutes on the quiz and saying the interview answers out loud. If you already know a topic, take the topic test first. Score 80% or better and skip to the lab."
      },
      {
        "heading": "Before you start: setup checklist",
        "content": "Do this before the first lab. 1. Install Java 17 or later (JDK); JMeter 5.6.x runs on Java 8+, but the project recommends 17+ and says the next major release will require it. Check with java -version in a terminal. 2. Download Apache JMeter 5.6.3 (the current release as of December 2026) as the binaries zip or tgz from the official download page, verify the SHA-512 checksum, then unzip it. 3. Install the JMeter Plugins Manager (drop the jar into lib/ext) and add Custom Thread Groups, PerfMon, WebDriver Sampler and 3 Basic Graphs. 4. Install Docker Desktop for InfluxDB, Grafana and a sample app later. 5. Pick practice targets you are allowed to load: a local app such as OWASP Juice Shop or Spring PetClinic in Docker, or a public test site such as blazedemo.com for light scripting only. Never load test a site you do not own or have written permission for. 6. Install VisualVM or JDK Mission Control, and Eclipse MAT for the performance engineering weeks. 7. Create a free AWS account with a budget alert at 5 USD for the cloud week. 8. Create a Git repo called jmeter-course and commit every lab.",
        "code": "java -version\n# JMeter release notes: https://jmeter.apache.org/changes.html"
      },
      {
        "heading": "Why performance testing",
        "content": "Functional testing proves a feature works for one user. Performance testing proves it keeps working at the speed users expect, for the number of users you expect, for as long as you expect. Problems like slow queries, exhausted connection pools, memory leaks and lock contention only appear under load, so without performance tests they are found by customers in production."
      },
      {
        "heading": "Test types",
        "content": "Each test type answers a different question. 1. Load — Does it meet targets at expected peak? Ramp to the expected users and hold for 30 to 60 minutes. 2. Stress — Where does it break, and how? Keep increasing load past peak until it fails. 3. Spike — Does it survive a sudden surge? Jump from low to very high load in seconds. 4. Endurance (soak) — Does it degrade over time, for example through leaks? Run normal load for 4 to 24 hours. 5. Volume — Does it cope with large data sets? Use big database or file sizes with normal users. 6. Scalability — Does adding servers add capacity? Run the same test at 1, 2 and 4 nodes. 7. Baseline / benchmark — What is \"normal\" today? A small, repeatable test before changes."
      },
      {
        "heading": "Core KPIs",
        "content": "Response time: the average hides problems, so always report percentiles (90th, 95th, 99th). The 95th percentile means 95% of requests were this fast or faster. Throughput: requests or transactions per second (TPS). Error rate: failed requests divided by total, as a percent. Concurrency: users active at the same moment, which is not the same as total users per day. Resource use: CPU, memory, disk I/O, network, connection pools and GC time on the servers."
      },
      {
        "heading": "Tools in the market",
        "content": "Apache JMeter is open source, written in Java and works at the protocol level. LoadRunner is the main commercial tool. Gatling and k6 are code-first tools, Locust is Python based, NeoLoad is commercial, and BlazeMeter is a cloud runner for JMeter scripts. This course uses JMeter, but the concepts carry over to every tool."
      },
      {
        "heading": "Interview questions",
        "content": "1. Load vs stress testing? Load checks behaviour at expected peak against targets. Stress pushes beyond peak to find the breaking point and how the system fails and recovers. 2. Why is average response time a weak KPI on its own? It hides slow outliers; a few very slow requests disappear in the mean, so report percentiles. 3. Which test finds memory leaks best? A soak (endurance) test, because leaks need time at normal load to show up."
      }
    ]
  },
  {
    "slug": "workload-modelling-little-s-law-and-nfrs",
    "title": "Workload Modelling, Little's Law & NFRs",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "A load test is only as good as the load it simulates. Use case 1: The business says \"make sure the site is fast\" and you turn that into pass/fail numbers everyone agrees on. Use case 2: You need to know how many virtual users to run for 50 TPS, and Little's Law gives the answer instead of a guess. Use case 3: A test passed but production fell over, because the test hammered the home page while real users mostly searched and checked out. Workload models, Little's Law and testable NFRs are what make a performance test mean something."
      },
      {
        "heading": "Little's Law",
        "content": "Little's Law links concurrency, throughput and time: N = X × (R + Z). N is concurrent users, X is throughput per second, R is response time and Z is think time, both in seconds. Use it to size a test. Example: a target of 50 TPS with a 1 second response time and 4 seconds of think time gives N = 50 × (1 + 4) = 250 virtual users. Another: 100 TPS, 0.5 s response and 2.5 s think time gives 100 × 3 = 300 users.",
        "code": "N = X × (R + Z)\n\n50 TPS × (1 s response + 4 s think) = 250 virtual users\n100 TPS × (0.5 s + 2.5 s)          = 300 virtual users"
      },
      {
        "heading": "Workload model",
        "content": "A realistic test mixes business flows in their real proportions. Gather the peak hour volume (from analytics or logs), the top 5 to 10 flows, their percentage mix, think times and data needs. For example: 60% browse, 25% search, 10% add to cart, 5% checkout. To turn sessions into concurrent users: 3,000 sessions in the peak hour with an average session of 5 minutes gives 3,000 × 5 / 60 = 250 concurrent users."
      },
      {
        "heading": "Non-functional requirements (NFRs)",
        "content": "Write NFRs so they can pass or fail. \"The site should be fast\" cannot be tested. \"Login 95th percentile under 2 s at 250 concurrent users, error rate under 1%, CPU under 70%\" can. Every NFR needs a metric, a threshold, a load level and, where it matters, a resource limit."
      },
      {
        "heading": "Performance testing life cycle",
        "content": "1. Requirements and NFRs — agree what good looks like. 2. Workload model — flows, mix, peak rates and think times. 3. Test environment — production-like, with monitoring access. 4. Scripting — record, correlate and parameterize. 5. Test data — enough realistic data for every user. 6. Execution — run the planned test types. 7. Monitoring — watch the servers while the test runs. 8. Analysis — compare against NFRs and find bottlenecks. 9. Report and tuning — share results and fix the biggest problem. 10. Retest — prove the fix worked."
      },
      {
        "heading": "Groovy warm-up",
        "content": "Groovy is Java with less typing, and it is the scripting language you will use inside JMeter. Run this in any Groovy console now, or in a JSR223 Sampler later. It sizes users with Little's Law and checks that a workload mix adds up to 100%.",
        "code": "// Variables and string templates\ndef tps = 50            // target transactions per second\ndef responseTime = 1    // seconds\ndef thinkTime = 4       // seconds\nprintln \"Users needed: ${tps * (responseTime + thinkTime)}\"   // Users needed: 250\n\n// Lists and maps\ndef flows = [browse: 60, search: 25, cart: 10, checkout: 5]\nflows.each { name, pct -> println \"${name} -> ${pct}%\" }\nassert flows.values().sum() == 100"
      },
      {
        "heading": "Hands-on lab: write a test strategy for a sample shop",
        "content": "1. Pick your practice app, for example Juice Shop in Docker with the command below. 2. List 5 user flows: home, search, product view, login and add to basket. 3. Assume 3,000 sessions in the peak hour with an average session of 5 minutes, and work out concurrent users (3,000 × 5 / 60 = 250). 4. Assign a percentage mix and think times to each flow. 5. Write 4 NFRs in the pass/fail format. 6. Choose which test types you will run and why (at least load, stress and soak). 7. Save it as week1-strategy.md in your repo.",
        "code": "docker run -d -p 3000:3000 bkimminich/juice-shop"
      },
      {
        "heading": "Interview questions",
        "content": "1. How do you decide the number of virtual users? From the workload model and Little's Law, using peak-hour volume, response time and think time, not by guessing. 2. What do you need before scripting? Agreed NFRs, the top business flows with their mix, a production-like environment, test data and monitoring access. 3. What is the difference between concurrent users and total users? Concurrent users are active at the same moment; total users is everyone over the whole period."
      }
    ]
  },
  {
    "slug": "test-plan-elements-and-execution-order",
    "title": "Test Plan Elements & Execution Order",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Every JMeter script is a tree of elements, and where you put an element changes what it does. Use case 1: A timer placed at the wrong level adds think time to every request instead of one, and your throughput halves. Use case 2: An assertion under the Thread Group checks every sampler, not just the one you meant. Use case 3: In an interview you are asked in which order timers, pre-processors and assertions run. Knowing the elements, their order and their scope is the base of every script you will write."
      },
      {
        "heading": "How JMeter works",
        "content": "JMeter sends protocol-level requests: HTTP, JDBC, JMS, FTP and more. It does not render pages or run JavaScript, so browser timing is not measured. Each virtual user is a Java thread."
      },
      {
        "heading": "Test plan elements",
        "content": "1. Thread Group — defines users, ramp-up, loops or duration (Thread Group, Concurrency Thread Group, setUp/tearDown). 2. Config Element — shared settings and data (HTTP Request Defaults, Cookie Manager, Header Manager, CSV Data Set Config, User Defined Variables). 3. Pre-Processor — runs before a sampler (JSR223 PreProcessor, User Parameters). 4. Sampler — sends the request (HTTP Request, JDBC Request, JSR223 Sampler). 5. Post-Processor — reads the response (Regular Expression, JSON and Boundary extractors). 6. Assertion — passes or fails the response (Response, Duration and JSON Assertions). 7. Timer — adds delay or think time (Constant, Uniform Random, Constant Throughput Timer). 8. Listener — collects and shows results (View Results Tree, Summary Report, Aggregate Report). 9. Logic Controller — controls flow (Transaction, If, Loop, While, Once Only, Throughput)."
      },
      {
        "heading": "Execution order and scope",
        "content": "For each sampler, elements run in this order: Config, Pre-Processors, Timers, Sampler, Post-Processors, Assertions, Listeners. Scope matters: an element applies to its parent and all of its children. A timer directly under a sampler affects only that sampler; under a Thread Group it affects every sampler in the group."
      },
      {
        "heading": "Thread Group settings",
        "content": "Number of threads is the number of virtual users. Ramp-up period is the seconds taken to start them all. Then set a loop count or a duration, and optionally a startup delay. 100 users with a 100 s ramp-up starts 1 user per second; 300 threads with a 150 s ramp-up starts 2 per second."
      },
      {
        "heading": "Transaction Controller vs sampler",
        "content": "A sampler is one request. A Transaction Controller groups several samplers and reports their combined time as one business step, such as \"03_Checkout\". Wrap each business step in a Transaction Controller so reports read like the user journey."
      },
      {
        "heading": "Groovy: inspect each result",
        "content": "Add a JSR223 PostProcessor (language Groovy) under a sampler. prev is the SampleResult that just finished. This logs every result and fails the sample if the page is too big.",
        "code": "// prev = the SampleResult just finished\nlog.info(\"Sampler: ${prev.getSampleLabel()} took ${prev.getTime()} ms, code ${prev.getResponseCode()}\")\n\n// Fail the sample if the page is too big\nif (prev.getBytesAsLong() > 500_000) {\n    prev.setSuccessful(false)\n    prev.setResponseMessage(\"Page too large: ${prev.getBytesAsLong()} bytes\")\n}"
      },
      {
        "heading": "Interview questions",
        "content": "1. Difference between a Transaction Controller and a sampler? A sampler is one request; a Transaction Controller groups several samplers and reports their combined time as one business step. 2. In what order do timers, pre-processors and assertions run around a sampler? Pre-Processors, then Timers, then the Sampler, then Post-Processors, then Assertions, then Listeners. 3. Which element keeps session cookies for each user? The HTTP Cookie Manager."
      }
    ]
  },
  {
    "slug": "recording-cli-runs-and-html-reports",
    "title": "Recording, CLI Runs & HTML Reports",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Recording gets a working script in minutes, and the command line is how real tests run. Use case 1: You record a search flow through the proxy instead of writing 40 requests by hand. Use case 2: A test run from the GUI with View Results Tree open slows JMeter itself down, and the results blame the server for the load generator's problem. Use case 3: After a nightly run, the team opens the HTML dashboard instead of reading raw result files. Record, clean up, run in CLI mode and report: this is the everyday JMeter workflow."
      },
      {
        "heading": "Recording with the HTTP(S) Test Script Recorder",
        "content": "The recorder acts as a proxy, on port 8888 by default. Point the browser or system proxy at it, install JMeter's root certificate (bin/ApacheJMeterTemporaryRootCA.crt) for HTTPS, and record into a Recording Controller. Exclude static files (images, CSS, JS, fonts) with URL patterns, because they bloat the script and real browsers mostly serve them from cache, so replaying every one overstates the load. Or untick \"Retrieve all embedded resources\" and handle caching with the Cache Manager.",
        "code": ".*\\.(png|jpg|gif|css|js|woff2?|ico)"
      },
      {
        "heading": "GUI vs CLI",
        "content": "Use the GUI only to build and debug. Run real tests in non-GUI (CLI) mode with View Results Tree disabled, because listeners eat memory and CPU and distort the results. -n means non-GUI, -t is the test plan, -l is the results file, and -e -o builds the HTML dashboard into a folder after the run.",
        "code": "jmeter -n -t plan.jmx -l results.jtl -e -o report/\n# -n non-GUI, -t test plan, -l results file, -e -o build HTML dashboard\njmeter -g results.jtl -o report2/   # report from an existing results file"
      },
      {
        "heading": "JMeter heap",
        "content": "For bigger tests, raise JMeter's own memory in bin/jmeter (or jmeter.bat on Windows). A load generator that runs out of heap or spends its time in GC produces misleading results: its own pauses delay requests and get added to the measured response times, so the server looks slower than it is.",
        "code": "HEAP=\"-Xms1g -Xmx4g\""
      },
      {
        "heading": "Which listeners to use during a load test",
        "content": "None heavy. Listeners such as View Results Tree keep every request and response in JMeter's memory, so in a long run they slow the generator or crash it with an out-of-memory error. Write a JTL file in CLI mode and build the HTML dashboard afterwards, or stream results live to InfluxDB with a Backend Listener (covered in the monitoring week)."
      },
      {
        "heading": "Hands-on lab: record, clean up and run your first test",
        "content": "1. Start JMeter (bin/jmeter) and add Test Plan > Thread Group with 1 user and 1 loop. 2. Add HTTP Request Defaults (protocol, server and port of your practice app), an HTTP Cookie Manager and an HTTP Header Manager. 3. Add Non-Test Elements > HTTP(S) Test Script Recorder, set its target to a Recording Controller, and exclude static files with the pattern above. 4. Start the recorder, set your browser proxy to localhost:8888, then open the home page, search and open a product. 5. Stop recording and rename the samplers to meaningful names (01_Home, 02_Search, 03_Product). 6. Wrap each step in a Transaction Controller so the report shows business steps. 7. Add a Response Assertion on each step that checks for text that must appear. 8. Add a Uniform Random Timer (3,000 ms constant plus 2,000 ms random). 9. Add View Results Tree, run with 1 user and fix any red results. 10. Disable View Results Tree and set 20 users, a 20 s ramp-up and a 5 minute duration. 11. Run in CLI with -e -o report/ and open report/index.html; note the 95th percentile and error % per transaction."
      },
      {
        "heading": "Interview questions",
        "content": "1. How do you exclude static resources when recording? Add URL exclude patterns in the recorder, or untick \"Retrieve all embedded resources\" and handle caching with the Cache Manager. 2. Why must real tests run in non-GUI mode? The GUI and listeners use memory and CPU and distort the results. 3. What does the -e -o pair do on the command line? It builds the HTML dashboard into the given output folder after the run."
      }
    ]
  },
  {
    "slug": "correlation-regex-and-extractors",
    "title": "Correlation, Regex & Extractors",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "A recorded script replays old values, so it passes for one user and fails for the rest. Use case 1: Login works for user 1 but users 2 to 50 get \"invalid CSRF token\", because the token was hard-coded from the recording. Use case 2: An order ID created in one step must be sent in the next, so you extract it from the JSON response. Use case 3: A product page lists 30 items and each user should open a random one. Correlation is the skill that turns a recording into a script that runs for many users without errors."
      },
      {
        "heading": "Correlation",
        "content": "Servers send dynamic values (session IDs, CSRF tokens, view state, order IDs) that must be captured from one response and sent back in later requests. 1. Record the flow twice. 2. Compare the requests. 3. Find the values that differ. 4. Find where each value first appears in a response. 5. Extract it there. 6. Replace the hard-coded value with a variable such as ${token}."
      },
      {
        "heading": "Extractors",
        "content": "1. Regular Expression — best for HTML, headers or any text, e.g. name=\"csrf\" value=\"(.+?)\". 2. JSON Extractor (JSONPath) — best for JSON APIs, e.g. $.data.token. 3. Boundary Extractor — fast and needs no regex skills: set a left boundary such as token\":\" and a right boundary such as a quote. 4. CSS Selector — for HTML attributes, e.g. input[name=csrf] with attribute value. 5. XPath2 — for XML and SOAP, e.g. //orderId/text()."
      },
      {
        "heading": "Regex essentials for JMeter",
        "content": "(.+?) is a lazy capture group and the most used pattern: lazy stops at the first match of what follows, while greedy (.+) grabs as much as possible. \\d+ matches digits, \\w+ word characters and [^\"]+ anything except a quote. Escape special characters such as \\. \\? and \\(, because unescaped they have regex meanings: . matches any character and ? makes the previous character optional, so the pattern matches text you didn't intend. In the extractor, the template $1$ means the first group. Match No. 1 is the first match, 0 is a random match and -1 is all matches, which creates var_1, var_2 and var_matchNr. Always set a default value such as TOKEN_NOT_FOUND so failures are obvious: without one, a failed match can leave the variable unset, so the request sends the literal text ${token} (or an old value) and fails with a confusing server error. Test patterns in View Results Tree with the RegExp Tester view."
      },
      {
        "heading": "Groovy: extract in code with clear failures",
        "content": "A JSR223 PostProcessor can extract with a regex and fail the sample loudly when the value is missing, which is easier to debug than an empty variable.",
        "code": "def body = prev.getResponseDataAsString()\ndef m = (body =~ /name=\"csrf\" value=\"(.+?)\"/)\nif (m.find()) {\n    vars.put(\"csrf\", m.group(1))\n} else {\n    prev.setSuccessful(false)\n    prev.setResponseMessage(\"CSRF token not found\")\n    log.error(\"CSRF missing for user ${ctx.getThreadNum()}\")\n}"
      },
      {
        "heading": "Groovy: pick a random match",
        "content": "With Match No. -1 on an extractor named productId, JMeter creates productId_1 to productId_N plus productId_matchNr. This picks one at random so every user opens a different product.",
        "code": "int n = vars.get(\"productId_matchNr\") as int\nif (n > 0) {\n    vars.put(\"pickedProduct\", vars.get(\"productId_\" + (new Random().nextInt(n) + 1)))\n}"
      },
      {
        "heading": "Interview questions",
        "content": "1. How do you find values to correlate? Record the flow twice, compare the requests, then search earlier responses for each changing value and extract it at its first appearance. 2. Regex vs JSON extractor? JSON Extractor for JSON bodies because it is clearer and safer; regex for HTML, headers or mixed text; Boundary when speed matters and the text around the value is stable. 3. Why does a recorded script often pass for 1 user and fail for 10? Dynamic values such as sessions and tokens are hard-coded from the recording."
      }
    ]
  },
  {
    "slug": "parameterization-and-test-design",
    "title": "Parameterization & Test Design",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Real users do not all log in as the same person and search for the same word. Use case 1: Fifty virtual users share one account and the server locks it, so the test measures lockouts, not performance. Use case 2: The same script must run against dev, staging and pre-prod with different loads, without editing the .jmx file. Use case 3: The workload model says 60% browse, 25% search and 15% buy, and the script has to follow it. Parameterization and good test design make scripts realistic and reusable."
      },
      {
        "heading": "Parameterization",
        "content": "Each user should log in with its own account and search different terms. Use a CSV Data Set Config: file users.csv, variable names username,password, recycle on EOF, and sharing mode \"All threads\" so each read takes the next row. Functions also help: __Random, __UUID, __time and __RandomString generate fresh values per request.",
        "code": "${__Random(1,100)}\n${__UUID()}\n${__time(yyyyMMdd)}\n${__RandomString(8,abcdef)}"
      },
      {
        "heading": "Think time and pacing",
        "content": "Think time is the pause between steps, added with timers. Pacing controls how often each iteration starts, so throughput stays steady. To hit an exact rate, use the Constant Throughput Timer or the Throughput Shaping Timer plugin. These timers can only add delay, never speed users up, so you still need enough threads to reach the target rate."
      },
      {
        "heading": "Test design in JMeter",
        "content": "Keep scripts modular: one Test Fragment per flow, called with Module Controllers. Put server names and load numbers in properties so the same script runs anywhere, and pass them with -J on the command line. Use a Throughput Controller (percent executions) or a Weighted Switch Controller to apply the workload mix.",
        "code": "jmeter -n -t shop.jmx -Jusers=100 -Jrampup=60 -Jhost=staging.local -l out.jtl\n# in the plan: ${__P(users,10)}  ${__P(host,localhost)}"
      },
      {
        "heading": "Hands-on lab: end-to-end shop flow, fully correlated",
        "content": "1. Record home, login, search, product, add to basket, checkout and logout. 2. Record a second time with a different user and diff the two recordings in a text compare tool. 3. For each dynamic value (token, session, basket ID), add the right extractor where it first appears and replace hard-coded values with variables. 4. Add a Debug Sampler and check all variables in View Results Tree. 5. Create users.csv with 20 test accounts and search.csv with 30 terms, and add two CSV Data Set Configs. 6. Decide how often each user logs in and explain your choice: either once per user (login in a Once Only Controller; for a matching logout, set the Thread Group to 1 loop and wrap the user journey in a Loop Controller with logout after it, since a Once Only Controller runs on the first iteration and would log users out straight away), or a login and logout on every iteration. 7. Apply the mix with Throughput Controllers: browse 60%, search 25%, buy 15%. 8. Replace hard-coded host and load numbers with __P() properties. 9. Run 20 users for 10 minutes in CLI with a target error rate of 0%, and fix anything red. 10. Commit shop.jmx, the CSV files and the report."
      },
      {
        "heading": "Interview questions",
        "content": "1. How do you make one script run in many environments? Parameterize host, users, ramp-up and duration with __P() and pass -J values from the command line or CI. 2. Think time vs pacing? Think time is the pause between steps; pacing is how often each iteration starts, which controls the rate. 3. Which CSV sharing mode gives each user a different row? \"All threads\", where each read takes the next row."
      }
    ]
  },
  {
    "slug": "groovy-and-jsr223-scripting",
    "title": "Groovy & JSR223 Scripting",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Some logic is impossible or messy with GUI elements alone. Use case 1: Each request needs a JSON body with a random quantity, today's date and a UUID. Use case 2: A response must be checked for a JSON field and a time limit in one assertion. Use case 3: An old script full of BeanShell becomes the bottleneck at 50 users, and switching to cached Groovy fixes it. JSR223 with Groovy is how you add real logic to JMeter without slowing it down."
      },
      {
        "heading": "Groovy vs BeanShell",
        "content": "BeanShell is the old scripting option. It is interpreted on every call and becomes a bottleneck under load. Use JSR223 elements with Groovy and tick \"Cache compiled script\". Never paste JMeter's ${var} syntax inside the script body (Groovy's own ${...} inside a double-quoted Groovy string is fine, but JMeter replaces it first if a JMeter variable has the same name, so read JMeter values with vars.get instead). JMeter swaps the value into the script text before Groovy compiles it, so every new value is a new script to compile (caching stops helping and CPU climbs under load), and a value containing quotes or code becomes part of the script itself. Read values with vars.get(\"var\") instead, or pass them in the Parameters field."
      },
      {
        "heading": "Objects available in JSR223",
        "content": "1. vars — variables for this thread (user): vars.get(\"token\"), vars.put(\"id\",\"42\"), vars.putObject(...). 2. props — properties shared by all threads, used to pass data between thread groups. 3. ctx — the JMeterContext: thread number, current sampler, previous result. 4. prev — the previous SampleResult in post-processors and assertions: response code, time, body. 5. sampler — the current sampler in pre-processors, to change the URL, headers or body at run time. 6. log — the logger that writes to jmeter.log (log.info, log.error). 7. SampleResult — the result in a JSR223 Sampler: label, success, response data. 8. AssertionResult — in a JSR223 Assertion: setFailure(true) and setFailureMessage(...)."
      },
      {
        "heading": "Groovy: build a JSON request body",
        "content": "In a JSR223 PreProcessor, build the body as a map and convert it with JsonOutput. Then use ${orderBody} in the HTTP Request's Body Data.",
        "code": "import groovy.json.JsonOutput\n\ndef body = [\n    orderId : UUID.randomUUID().toString(),\n    qty     : new Random().nextInt(5) + 1,\n    date    : new Date().format(\"yyyy-MM-dd\"),\n    user    : vars.get(\"username\")\n]\nvars.put(\"orderBody\", JsonOutput.toJson(body))\n// In the HTTP Request body data: ${orderBody}"
      },
      {
        "heading": "Groovy: parse and assert JSON",
        "content": "A JSR223 Assertion can parse the response with JsonSlurper and fail on a wrong status or a slow response.",
        "code": "import groovy.json.JsonSlurper\n\ndef json = new JsonSlurper().parseText(prev.getResponseDataAsString())\nif (json.status != \"OK\") {\n    AssertionResult.setFailure(true)\n    AssertionResult.setFailureMessage(\"Status was ${json.status}\")\n}\nif (prev.getTime() > 2000) {\n    AssertionResult.setFailure(true)\n    AssertionResult.setFailureMessage(\"Too slow: ${prev.getTime()} ms\")\n}"
      },
      {
        "heading": "Groovy: change the request at run time",
        "content": "In a JSR223 PreProcessor, sampler is the request about to be sent, so you can add headers or change the path.",
        "code": "import org.apache.jmeter.protocol.http.control.Header\nsampler.getHeaderManager().add(new Header(\"Authorization\", \"Bearer \" + props.get(\"adminToken\")))\nsampler.setPath(\"/api/orders/\" + vars.get(\"pickedProduct\"))"
      },
      {
        "heading": "Groovy: save failed responses for later",
        "content": "A JSR223 Listener can write failed responses to a file per thread, which makes errors easy to investigate after a run.",
        "code": "if (!prev.isSuccessful()) {\n    new File(\"errors_${ctx.getThreadNum()}.log\") << \"${new Date()} ${prev.getSampleLabel()} ${prev.getResponseCode()}\\n${prev.getResponseDataAsString().take(500)}\\n\\n\"\n}"
      },
      {
        "heading": "Interview questions",
        "content": "1. How do you share data between thread groups? Save it as a property with props.put or __setProperty and read it in the other group; variables are per thread and cannot cross. 2. When do you write a script instead of using GUI elements? For logic the GUI cannot do cleanly: dynamic bodies, complex parsing, custom checks and conditional flows, keeping scripts short and cached. 3. Why prefer JSR223 Groovy over BeanShell? It is compiled and cached so it is much faster, and it uses modern, maintained Java-compatible syntax."
      }
    ]
  },
  {
    "slug": "logic-controllers-thread-groups-and-workload-models",
    "title": "Logic Controllers, Thread Groups & Workload Models",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Real user journeys branch, poll and repeat, and real traffic does not politely wait for a slow server. Use case 1: A script must poll an order status until it is COMPLETE, but give up after 10 tries. Use case 2: Test data is created once before the test and cleaned up after it. Use case 3: Under a closed model the load drops when the app slows, hiding the queueing that real users would hit. Logic controllers, thread group types and workload models let a script behave like real traffic."
      },
      {
        "heading": "Logic controllers in depth",
        "content": "1. If Controller — runs children only when a condition is true; use the expression ${__groovy(vars.get(\"status\") == \"OK\")} with \"Interpret condition as variable expression\". 2. While Controller — repeats until a condition fails, good for polling. 3. ForEach Controller — loops over var_1 to var_N. 4. Loop Controller — repeats a fixed number of times. 5. Runtime Controller — time-boxes its children. 6. Switch, Interleave and Random Order Controllers — pick or vary which children run."
      },
      {
        "heading": "Thread group types",
        "content": "1. Standard Thread Group — fixed users with ramp-up and loops or duration. 2. setUp and tearDown Thread Groups — data preparation before the test and cleanup after it. 3. Concurrency Thread Group (plugin) — target concurrency reached in steps. 4. Ultimate Thread Group (plugin) — a fully custom schedule. 5. Arrivals Thread Group (plugin) — an open model where new users arrive at a fixed rate."
      },
      {
        "heading": "Closed vs open workload model",
        "content": "Closed: a fixed number of users who loop, so if the server slows down, the load drops. Open: arrivals per second stay fixed whatever the server does, which is how real traffic behaves and which exposes queueing. Know both, and know which one your test uses."
      },
      {
        "heading": "Useful functions and debugging",
        "content": "Functions worth knowing: __groovy, __P, __property, __setProperty, __V (nested variable names), __counter, __threadNum, __time, __timeShift, __jexl3 and __eval. Debugging toolkit: View Results Tree (Request, Response and the RegExp and JSON testers), Debug Sampler and Debug PostProcessor, log.info output in jmeter.log (open it with the Log Viewer icon), and always running 1 user for 1 loop first."
      },
      {
        "heading": "Hands-on lab: smart scripting with Groovy",
        "content": "1. In a setUp Thread Group, call the login API once, extract an admin token and store it with props.put(\"adminToken\", vars.get(\"token\")). 2. In the main Thread Group, read it back with props.get(\"adminToken\") in a JSR223 PreProcessor and set a header. 3. Generate a dynamic JSON body (random quantity, today's date, UUID) in a JSR223 PreProcessor. 4. Add a JSR223 Assertion that checks a JSON field and a response time under 2,000 ms. 5. Add a While Controller that polls an order status until it is COMPLETE or 10 tries pass. 6. Replace any BeanShell element in your previous script with JSR223 Groovy, run 50 users and compare JMeter's own CPU before and after. 7. Swap the standard Thread Group for an Arrivals Thread Group at 5 arrivals per second and note how results change when the app slows."
      },
      {
        "heading": "Interview questions",
        "content": "1. Closed vs open model? Closed keeps a fixed number of users, so load falls when the system slows; open keeps the arrival rate fixed, which exposes queueing the way real traffic does. 2. Which thread group models an open workload? The Arrivals Thread Group (or Free-Form Arrivals). 3. In which element type is prev not the current response? In a PreProcessor, prev is the previous sampler's result; the current response exists only from PostProcessors onward."
      }
    ]
  },
  {
    "slug": "api-performance-testing",
    "title": "API Performance Testing",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Most modern performance work happens at the API level. Use case 1: The UI changes every sprint and breaks recorded scripts, but the REST API stays stable. Use case 2: The checkout is slow and you need to know whether it is the backend, so you load the API directly. Use case 3: A load test fails after 60 minutes because the OAuth token expired and nobody refreshed it. APIs are faster to script, stable across UI changes and isolate backend bottlenecks."
      },
      {
        "heading": "Building an API request in JMeter",
        "content": "Use an HTTP Request with the method (GET, POST, PUT, PATCH, DELETE), the path and the Body Data tab for raw JSON. Add an HTTP Header Manager with Content-Type: application/json, Accept: application/json and Authorization: Bearer ${token}. You can import requests from a cURL command (Tools > Import from cURL) or from Postman and Swagger via converters, then clean them up."
      },
      {
        "heading": "Authentication patterns",
        "content": "Basic auth uses the Authorization Manager. Bearer tokens come from a login call. OAuth2 client credentials are fetched in a setUp group or once per user. API keys go in headers. Tokens expire, so refresh them in a While or If Controller when the response code is 401, or on a timer. A token all users share is fetched in a setUp group and stored in a property; a per-user token is fetched once per user with a Once Only Controller.",
        "code": "// JSR223 PostProcessor on any API call\nif (prev.getResponseCode() == \"401\") {\n    vars.put(\"needLogin\", \"true\")   // an If Controller with ${needLogin} runs the login call again\n}"
      },
      {
        "heading": "Assertions and chaining",
        "content": "Assertions for APIs: Response Code (200, 201), JSON Assertion (a path exists or equals a value), JSON Schema checks in Groovy, Duration Assertion and Size Assertion. Chain calls so data stays clean: create with a POST that returns an id, read with GET /items/${id}, then update, then delete. Or clean up in a tearDown Thread Group."
      },
      {
        "heading": "Other protocols to know",
        "content": "SOAP uses an HTTP Request with an XML body plus an XPath2 Extractor. JDBC Request applies database load. gRPC and WebSocket are tested via plugins, and JMS for message queues."
      },
      {
        "heading": "Interview questions",
        "content": "1. Why test at API level rather than only through the UI? It is faster to script, stable to UI changes, isolates the backend and can run earlier. 2. How do you handle OAuth tokens in JMeter? Get the token in a setUp group or once per user, extract it with a JSON Extractor, send it in the Authorization header, and refresh it on 401 or before expiry. 3. How do you keep test data clean in API tests? Chain create, read, update and delete in the same flow, or clean up in a tearDown Thread Group."
      }
    ]
  },
  {
    "slug": "performance-testing-in-ci-cd",
    "title": "Performance Testing in CI/CD",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Performance problems are cheapest to fix the day they are introduced. Use case 1: A developer adds an N+1 query and the pipeline fails the build before it reaches staging. Use case 2: Every release has a trend graph showing p95 getting slowly worse over ten builds. Use case 3: The full 1-hour load test runs nightly, while every push gets a 2-minute smoke test. Putting performance tests in CI/CD turns them from a one-off project into a safety net."
      },
      {
        "heading": "How performance fits in a pipeline",
        "content": "Run a short smoke performance test on every build and the full load test nightly or before release, because CI needs fast feedback and low cost while full tests need a production-like environment and time. Store the .jmx, CSV data and properties in Git. Run JMeter in Docker (for example the justb4/jmeter image), with jmeter-maven-plugin, or with Taurus (bzt). Turn NFRs into pass/fail criteria with Taurus passfail rules, the JMeter Maven analysis plugin, or a small script that reads statistics.json from the HTML report. Publish the HTML report as a build artifact and trend results over builds; Jenkins has the Performance Plugin for trend graphs, and GitHub Actions or GitLab CI work the same way with a CLI step."
      },
      {
        "heading": "GitHub Actions example",
        "content": "This workflow installs JMeter, runs a 2-minute test with 10 users, gates on the NFRs and uploads the report. The gate runs gate.groovy with the Groovy jars that ship in JMeter's lib folder, so the runner needs no separate Groovy install. The upload step has if: always() so the report is still saved when the gate fails — that's exactly when you need it.",
        "code": "name: perf-smoke\non: [push]\njobs:\n  jmeter:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-java@v4\n        with: { distribution: temurin, java-version: '17' }\n      - name: Install JMeter\n        run: |\n          wget -q https://archive.apache.org/dist/jmeter/binaries/apache-jmeter-5.6.3.tgz\n          tar xzf apache-jmeter-5.6.3.tgz\n      - name: Run test\n        run: apache-jmeter-5.6.3/bin/jmeter -n -t api.jmx -Jusers=10 -Jduration=120 -l out.jtl -e -o report\n      - name: Gate on NFRs\n        run: java -cp \"apache-jmeter-5.6.3/lib/*\" groovy.ui.GroovyMain gate.groovy report/statistics.json\n      - uses: actions/upload-artifact@v4\n        if: always()   # upload the report even when the gate fails\n        with: { name: jmeter-report, path: report }"
      },
      {
        "heading": "The NFR gate script",
        "content": "gate.groovy reads statistics.json and fails the pipeline when the error rate is over 1% or any transaction's 95th percentile is over 1,500 ms. In statistics.json, pct2ResTime is the 95th percentile by default.",
        "code": "import groovy.json.JsonSlurper\n\ndef stats = new JsonSlurper().parse(new File(args[0]))\ndef failures = []\nstats.each { name, s ->\n    if (name == \"Total\") {\n        if (s.errorPct > 1.0) failures << \"Error rate ${s.errorPct}% > 1%\"\n    } else if (s.pct2ResTime > 1500) {   // pct2 = 95th percentile by default\n        failures << \"${name} p95 ${s.pct2ResTime} ms > 1500 ms\"\n    }\n}\nif (failures) { failures.each { println \"FAIL: $it\" }; System.exit(1) }\nprintln \"All NFRs passed\""
      },
      {
        "heading": "Hands-on lab: API load test plus a pipeline gate",
        "content": "1. Pick a test API you control, for example a local json-server, Juice Shop's REST API or a small Spring Boot app. 2. In a setUp Thread Group, POST a login, extract the token with a JSON Extractor and save it to a property. 3. In the main group, GET the list, POST create with a dynamic body, GET by id, PUT update and DELETE, with JSON and Duration Assertions. 4. Parameterize host, users and duration with __P(). 5. Run 50 users for 5 minutes locally and save the report. 6. Create .github/workflows/perf.yml (above) or a Jenkins pipeline with the same steps. 7. Add a gate that fails if the error rate is over 1% or any transaction's 95th percentile is over 1,500 ms. 8. Break the gate on purpose by lowering the threshold and confirm the build fails."
      },
      {
        "heading": "Interview questions",
        "content": "1. How do you add performance testing to CI/CD? Version the scripts, run a short smoke load on every build in Docker or with Taurus, gate on error rate and percentiles, publish the report, and run full load tests nightly or pre-release. 2. Why keep CI performance tests short and the full load test separate? CI needs fast, cheap feedback; full tests need a production-like environment and time. 3. Name two ways to run JMeter in a pipeline. Plain CLI in a Docker image, jmeter-maven-plugin, or Taurus."
      }
    ]
  },
  {
    "slug": "server-monitoring-and-bottleneck-analysis",
    "title": "Server Monitoring & Bottleneck Analysis",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "A load test tells you that something is slow; server monitoring tells you why. Use case 1: At 120 users the response time jumps, and lining it up with server graphs shows the database connection pool is full. Use case 2: The test looked bad, but the JMeter machine itself was at 100% CPU, so the result was invalid. Use case 3: Old-generation heap climbs after every full GC during a soak test, pointing to a leak. Reading results like an engineer means watching the servers, finding the knee and naming the first bottleneck."
      },
      {
        "heading": "Server-side metrics to watch",
        "content": "1. CPU — % user, % system, load average and run queue; warning signs are above 70 to 80% sustained or high system time. 2. Memory — used, free, swap and page faults; warning signs are swapping or steady growth that never drops. 3. JVM — heap after GC, GC pause time and frequency, thread count; warning signs are old gen climbing after each full GC (a leak) or GC over 5 to 10% of time. 4. Disk — IOPS, await and utilization; warning signs are await rising and utilization near 100%. 5. Network — bandwidth, retransmits, connections and TIME_WAIT; warning signs are a saturated NIC or connection errors. 6. App server — busy threads vs max and queue length; warning signs are a full thread pool and queued requests. 7. Database — active connections, slow queries, locks and cache hit ratio; warning signs are an exhausted pool, lock waits and full table scans."
      },
      {
        "heading": "Monitoring tools",
        "content": "OS tools: top, vmstat 5, iostat -x 5, sar, netstat and ss. JDK tools: jstat -gcutil <pid> 5000 and jcmd. APM tools: Dynatrace, AppDynamics, New Relic, Datadog and Elastic APM. The open stack: Prometheus, node_exporter and Grafana. JMeter's PerfMon plugin with ServerAgent is simple but dated: it is no longer actively developed, so prefer the stacks above for anything long-lived.",
        "code": "vmstat 5\niostat -x 5\njstat -gcutil <pid> 5000"
      },
      {
        "heading": "Live results with InfluxDB and Grafana",
        "content": "Add a Backend Listener (InfluxdbBackendListenerClient), point it at InfluxDB and import a JMeter Grafana dashboard. You then see response times, throughput and errors next to the server graphs on one timeline."
      },
      {
        "heading": "Reading the HTML report",
        "content": "Start with the Statistics table (p90, p95 and p99 per transaction, and errors), then Errors and Top 5 errors, Response Times Over Time, Active Threads Over Time, Transactions per Second, and Response Time vs Threads."
      },
      {
        "heading": "The classic bottleneck pattern",
        "content": "As users rise, throughput rises then flattens, while response time stays flat then climbs sharply. The knee is where a resource saturates, which is Little's Law in action: once throughput X can't grow, R = N ÷ X − Z, so every extra user only adds waiting time. Match the time of the knee to the server graphs to find which resource hit its limit first."
      },
      {
        "heading": "Analysis method",
        "content": "1. Confirm the test was valid: no load generator overload and no script errors. 2. Compare the results against the NFRs. 3. Find the knee. 4. Correlate it with server metrics. 5. Drill into the slowest transaction with APM traces and the database slow log. 6. State one root cause hypothesis. 7. Change one thing and retest."
      },
      {
        "heading": "Hands-on lab: full picture test",
        "content": "1. Start InfluxDB and Grafana with Docker Compose and add the Backend Listener to your shop script. 2. Run node_exporter and Prometheus, or simply vmstat 5 and jstat -gcutil in terminals, on the app host. 3. Run a step load of 10, 25, 50, 100 and 150 users with 3 minutes per step using the Concurrency Thread Group. 4. Find the knee in Grafana and note the user count, TPS and p95 at the knee. 5. Identify which resource saturated at the same time and write a 5-line finding. 6. Write a 1-page test report: summary, NFR pass/fail table, key graphs, bottleneck and recommendations."
      },
      {
        "heading": "Interview questions",
        "content": "1. How do you identify a bottleneck? Step the load, find the knee where response time rises and throughput flattens, line it up with server metrics to see which resource saturated, then drill into traces and database queries. 2. How do you know the load generator is not the bottleneck? Monitor the JMeter machine's CPU, memory and network, keep it under about 70% CPU, and use CLI mode or distributed generators. 3. What should you check before trusting any test result? Generator health, script errors, the actual load applied vs planned, and a stable environment."
      }
    ]
  },
  {
    "slug": "client-side-performance",
    "title": "Client-Side Performance",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Server time is often under 20% of what users wait for; the rest is the browser downloading, parsing, running JavaScript and rendering. Use case 1: JMeter shows 300 ms responses but users say the page takes 4 seconds, because JMeter does not render pages or run JavaScript. Use case 2: A marketing tag adds two seconds to every page and only Lighthouse reveals it. Use case 3: You need real page times under load, so a few browser users run alongside hundreds of protocol users. Client-side performance is the part of the user experience protocol-level tests cannot see."
      },
      {
        "heading": "Lighthouse and Core Web Vitals",
        "content": "Google Lighthouse runs from Chrome DevTools > Lighthouse or from the command line, and gives scores plus the Core Web Vitals. LCP (Largest Contentful Paint) is good under 2.5 s. INP (Interaction to Next Paint) is good under 200 ms. CLS (Cumulative Layout Shift) is good under 0.1. Also watch TTFB, FCP and Total Blocking Time.",
        "code": "npx lighthouse http://localhost:3000 --view"
      },
      {
        "heading": "Common fixes",
        "content": "Compress and resize images, lazy load below-the-fold content, set cache headers, use a CDN, minify and split JavaScript bundles, defer non-critical scripts, and reduce third-party tags."
      },
      {
        "heading": "WebDriver Sampler",
        "content": "The WebDriver Sampler plugin drives a real browser (Selenium) inside JMeter. Run a few browser users alongside hundreds of protocol users to measure real page time under load. Newer plugin versions support Groovy; older ones use JavaScript.",
        "code": "import org.openqa.selenium.By\n\nWDS.sampleResult.sampleStart()\nWDS.browser.get(\"http://localhost:3000\")\nWDS.browser.findElement(By.cssSelector(\"mat-card\")).click()\nWDS.sampleResult.sampleEnd()"
      },
      {
        "heading": "Groovy: record server timing as a metric",
        "content": "If the app sends a Server-Timing header, a JSR223 PostProcessor can pull out the database time for each request.",
        "code": "// If the app sends Server-Timing: db;dur=123\ndef h = prev.getResponseHeaders()\ndef m = (h =~ /db;dur=(\\d+)/)\nif (m.find()) { log.info(\"${prev.getSampleLabel()} db time ${m.group(1)} ms\") }"
      },
      {
        "heading": "Hands-on lab: client side under load",
        "content": "1. Run Lighthouse on your app's home page with no load and note LCP and Total Blocking Time. 2. Start the step load from the monitoring lab and run Lighthouse again during the 100-user step, then compare LCP and TBT. 3. Add a WebDriver Sampler with 2 browser users timing home to product, and compare its time with the protocol-level time."
      },
      {
        "heading": "Interview questions",
        "content": "1. Server-side vs client-side performance? Server-side is the time to produce the response under load; client-side is what the browser does after (download, parse, JavaScript, render), measured with Lighthouse and Core Web Vitals. 2. Why can a JMeter result look fast while users complain the page is slow? JMeter does not render pages or run JavaScript. 3. Name the three Core Web Vitals and their good thresholds. LCP under 2.5 s, INP under 200 ms and CLS under 0.1."
      }
    ]
  },
  {
    "slug": "distributed-load-testing-on-aws",
    "title": "Distributed Load Testing on AWS",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "A single load generator runs out of steam long before a big production system does. Use case 1: The target is 5,000 users and one laptop tops out at 800 threads. Use case 2: The test looked slow, but the JMeter machine's CPU was at 95%, so the generator was the bottleneck. Use case 3: A cloud test left running over the weekend costs hundreds of dollars. Distributed testing on AWS lets you generate realistic load, safely and cheaply."
      },
      {
        "heading": "When one machine is not enough",
        "content": "A tuned load generator handles roughly a few hundred to a couple of thousand threads, depending on script weight, think time and response size. Signs you need more: JMeter CPU over 70 to 80%, its own GC pauses, network saturation, or the target TPS not reached while the server is idle. Then scale out."
      },
      {
        "heading": "Distributed architecture",
        "content": "One controller (formerly \"master\") sends the test plan to many workers (formerly \"slaves\") over Java RMI. Each worker runs the full thread count you set, so 3 workers × 200 threads = 600 users. Results stream back to the controller."
      },
      {
        "heading": "Setup rules",
        "content": "Use the same JMeter version, Java version and plugins on every machine. CSV files must exist on each worker at the same path, because they are not sent; split the data so workers do not reuse the same users. Open the ports: the RMI registry on 1099 plus fixed ports set with server.rmi.localport and client.rmi.localport, allowed in the security groups. For RMI SSL, create rmi_keystore.jks with bin/create-rmi-keystore.sh and copy it to every machine, or set server.rmi.ssl.disable=true inside a private network only. Put all machines in the same VPC and region as (or near) the target and use private IPs. Workers run jmeter-server; the controller runs the test with -R and a list of worker IPs. Use -G to send properties to the workers; -J only sets them locally.",
        "code": "# on each worker\nbin/jmeter-server -Djava.rmi.server.hostname=<private-ip>\n\n# on the controller\njmeter -n -t plan.jmx -R ip1,ip2,ip3 -l out.jtl -e -o report"
      },
      {
        "heading": "AWS essentials",
        "content": "Use compute-optimized EC2 instance types (c6i or c7i) for generators. Build one AMI with JMeter installed, then launch copies. Know security groups, key pairs and Elastic IPs (usually not needed), watch generator health in CloudWatch, and keep scripts and results in S3. Stop or terminate instances right after the test. Alternatives include Docker containers on ECS or Kubernetes, Taurus, BlazeMeter, Azure Load Testing (which runs JMeter scripts) and the open-source \"Distributed Load Testing on AWS\" solution."
      },
      {
        "heading": "Rules of engagement",
        "content": "Only test systems you own or have written approval for, tell the infrastructure and security teams, check the cloud provider's policies, and have a stop plan."
      },
      {
        "heading": "Groovy: per-worker data and labels",
        "content": "In a setUp Thread Group, give each worker its own data file based on its hostname, then set the CSV Data Set Config file name to ${__P(dataFile)}. For a debug run only, you can tag every result with the worker name; it multiplies report rows, so remove it afterwards.",
        "code": "def host = InetAddress.getLocalHost().getHostName()\nprops.put(\"dataFile\", \"users_${host}.csv\".toString())  // a plain String: getProperty/__P ignore Groovy GStrings\nlog.info(\"Worker ${host} uses ${props.get('dataFile')}\")\n// CSV Data Set Config filename: ${__P(dataFile)}\n\n// JSR223 PostProcessor at Test Plan level (debug runs only)\nprev.setSampleLabel(prev.getSampleLabel() + \" [\" + InetAddress.getLocalHost().getHostName() + \"]\")"
      },
      {
        "heading": "Hands-on lab: 1 controller plus 2 workers on EC2",
        "content": "1. Set a billing alarm, then launch one t3.medium (controller) and two c6i.large (workers) running Amazon Linux in one VPC. 2. In the security group, allow SSH from your IP only, and TCP 1099 and 50000 to 50003 between the group's own members (the controller opens up to three ports starting at its client.rmi.localport, so 50001 to 50003). 3. On each machine, install Java 17, download and unzip JMeter 5.6.3 and install the same plugins. 4. In user.properties set server.rmi.localport=50000 on the workers and client.rmi.localport=50001 on the controller. 5. Generate the RMI keystore on the controller and copy it to the workers, or disable SSL for this private lab. 6. Copy shop.jmx and split CSVs (users_w1.csv, users_w2.csv) to the same path on each worker, using a property for the CSV file name. 7. Start bin/jmeter-server with your private IP on each worker. 8. From the controller run the test with -R and both worker IPs, -Gusers=100 and -Gduration=600. 9. Confirm 200 total users in the report and watch worker CPU in CloudWatch. 10. Terminate all instances and write down the cost and the time spent.",
        "code": "jmeter -n -t shop.jmx -R 10.0.1.11,10.0.1.12 -Gusers=100 -Gduration=600 -l dist.jtl -e -o report"
      },
      {
        "heading": "Interview questions",
        "content": "1. How do you run 5,000 users with JMeter? Tune the script and run in CLI, then distribute across several workers (for example 5 × 1,000) in the cloud, near the target, with split data and generator monitoring. 2. What problems happen in distributed mode? RMI hostname and firewall issues, version mismatches, missing CSV files on workers, duplicate test data and an overloaded controller; fix them with fixed ports, identical images, split data and the compact CSV result format, which keeps the stream of results back to the controller small. 3. How do you keep cloud tests cheap? A prebuilt AMI or containers, spot instances where safe, starting only for the test window, terminating right after, and billing alarms."
      }
    ]
  },
  {
    "slug": "jvm-basics-and-thread-dump-analysis",
    "title": "JVM Basics & Thread Dump Analysis",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "This is where testers become performance engineers: going from \"it is slow\" to \"this lock is why\". Use case 1: Throughput caps at 5 TPS no matter how many users you add, and thread dumps show every thread BLOCKED on one synchronized method. Use case 2: The app freezes completely and the thread dump prints \"Found one Java-level deadlock\". Use case 3: CPU is pinned at 100% and you map the busiest OS thread to the exact Java method. Thread dumps are the fastest way to see what a slow Java application is actually doing."
      },
      {
        "heading": "JVM basics",
        "content": "The heap is where objects live: the young generation (Eden and Survivor) for new objects and the old generation for long-lived ones. Metaspace holds class metadata outside the heap. Garbage collection: minor GC cleans the young generation quickly, while major or full GC cleans the old generation more slowly and may pause the app. G1 has been the default collector since Java 9; ZGC and Shenandoah give very short pauses. In a typical web server each request runs on a thread from a pool (for example Tomcat maxThreads=200). When all threads are busy, new requests queue.",
        "code": "-Xms512m -Xmx512m                 # heap size, often set equal\n-XX:+UseG1GC -XX:MaxGCPauseMillis=200\n-Xlog:gc*:file=gc.log             # GC logging (Java 9+)\n-XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/tmp"
      },
      {
        "heading": "Taking thread dumps",
        "content": "A thread dump is a snapshot of what every thread is doing at one moment, with its state and stack trace. Find the process id with jps -l, then use jcmd, jstack, kill -3 (prints to the app's stdout), VisualVM or JMC. Always take 3 to 5 dumps, 5 to 10 seconds apart, during the slowdown. One dump is a photo; several show what is stuck.",
        "code": "jps -l\njcmd <pid> Thread.print > td1.txt\njstack -l <pid>\nkill -3 <pid>"
      },
      {
        "heading": "Thread states",
        "content": "1. RUNNABLE — running or ready, including socket reads; the same stack in every dump means a hot loop or slow I/O. 2. BLOCKED — waiting to enter a synchronized lock; look for many threads \"waiting to lock\" the same address held by one thread. 3. WAITING — waiting indefinitely (wait or park); idle pool threads are normal, threads waiting on a connection pool are a problem. 4. TIMED_WAITING — waiting with a timeout (sleep or timed park); look for retry loops and polling."
      },
      {
        "heading": "Common findings",
        "content": "1. Lock contention — dozens of BLOCKED threads on one monitor, such as a synchronized cache or logger; fix with a smaller lock scope, concurrent collections or removing the lock. 2. Deadlock — the dump prints \"Found one Java-level deadlock\" because two threads each hold a lock the other wants; fix with a consistent lock order and timeouts. 3. Connection pool exhaustion — many threads TIMED_WAITING (Hikari waits with a timeout) in HikariPool.getConnection; fix slow queries first, then the pool size. 4. Slow downstream calls — many RUNNABLE threads in SocketInputStream.read to the same host; fix with timeouts, caching, async calls or fixing the downstream service. 5. High CPU — run top -H -p <pid>, take the busiest thread id, convert it to hex with printf, and find that nid in the dump to see the exact code."
      },
      {
        "heading": "Tools and a quick summarizer",
        "content": "Analysis tools: fastThread.io (upload and get an analysis), IBM TMDA, VisualVM, JDK Mission Control or plain grep. This Groovy script counts threads by state, shows the most contended locks and flags deadlocks. Run it with groovy tdsummary.groovy td1.txt.",
        "code": "def text = new File(args[0]).text\ndef states = (text =~ /java.lang.Thread.State: (\\w+)/).collect { it[1] }\nstates.countBy { it }.each { s, n -> println \"${s.padRight(15)} ${n}\" }\n\ndef locks = (text =~ /waiting to lock <(0x[0-9a-f]+)>/).collect { it[1] }\nlocks.countBy { it }.sort { -it.value }.take(3).each { l, n ->\n    println \"Lock ${l}: ${n} threads waiting\"\n}\nif (text.contains(\"Found one Java-level deadlock\")) println \"DEADLOCK FOUND\""
      },
      {
        "heading": "Hands-on lab: find the lock and the slow pool",
        "content": "Build a tiny Spring Boot (or plain Java) app with the bad endpoints below, or use a buggy demo app from GitHub, and start it with -Xmx512m and GC logging. 1. Run JMeter with 50 users on /lock for 3 minutes and note p95 and throughput (expect about 5 TPS max). 2. Take 3 thread dumps 5 seconds apart, find the BLOCKED threads and the one holding the lock, and explain the TPS cap with Little's Law. 3. Fix it by removing the lock or using a concurrent structure, then retest and compare. 4. Run 30 users on /db, where a thread dump shows threads waiting in getConnection, and explain why raising the pool size alone is not the real fix. 5. Write a short RCA for each: symptom, evidence, root cause, fix and result after the fix.",
        "code": "// /lock: every request waits on one shared lock\nstatic final Object LOCK = new Object();\n@GetMapping(\"/lock\") String lock() throws Exception {\n    synchronized (LOCK) { Thread.sleep(200); }\n    return \"ok\";\n}\n// /db: slow query with a small pool (Hikari maximumPoolSize=5)"
      },
      {
        "heading": "Interview questions",
        "content": "1. How do you analyze a thread dump? Take several dumps a few seconds apart, group threads by state, look for BLOCKED threads on one lock, deadlocks, pool waits and repeated RUNNABLE stacks, then map them to code. 2. Why take several thread dumps instead of one? One snapshot cannot show whether a thread is stuck or just passing through. 3. How do you map a high-CPU OS thread to a Java stack? Use top -H -p <pid>, convert the thread id to hex, and match nid=0x... in the dump."
      }
    ]
  },
  {
    "slug": "heap-dumps-memory-leaks-and-gc-logs",
    "title": "Heap Dumps, Memory Leaks & GC Logs",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Java has a garbage collector, yet memory leaks are one of the most common production failures. Use case 1: Response times grow through a soak test until the app dies with OutOfMemoryError: Java heap space. Use case 2: A static map used as a cache keeps every entry forever, and a heap dump shows it holding 2 GB. Use case 3: GC logs show the app spending 20% of its time in garbage collection under load. Heap dumps and GC logs let you prove a leak and point to the exact object holding the memory."
      },
      {
        "heading": "Taking a heap dump",
        "content": "A heap dump is a full copy of every object in memory. Take one with jcmd or jmap, or automatically on OutOfMemoryError with -XX:+HeapDumpOnOutOfMemoryError. A dump pauses the app while it is written (seconds or more on a big heap, so every request in flight waits), the file is about the size of the heap, and it may contain sensitive data such as passwords or personal data, so handle it securely.",
        "code": "jcmd <pid> GC.heap_dump /tmp/app.hprof\njmap -dump:live,format=b,file=app.hprof <pid>"
      },
      {
        "heading": "The leak signature",
        "content": "In a soak test, the heap after each full GC keeps rising in a staircase, GC runs more and more often, response times grow, and finally the JVM throws java.lang.OutOfMemoryError: Java heap space. A memory leak in Java means objects that are no longer needed but are still referenced, so the GC cannot free them."
      },
      {
        "heading": "Analysis with Eclipse MAT",
        "content": "1. Open the .hprof file and run the \"Leak Suspects\" report. 2. Read the Dominator Tree to see which objects keep the most memory alive (retained heap). 3. Remember the difference: shallow heap is the object's own size; retained heap is the memory freed if that object were collected, and retained is what matters for leaks. 4. Use \"Path to GC Roots\" (excluding weak references) to see who holds the big object. 5. Compare two dumps taken an hour apart in a soak test to see what grew."
      },
      {
        "heading": "Typical causes",
        "content": "Static maps used as caches with no eviction, listeners that are never removed, ThreadLocal values in pooled threads, unbounded queues, session objects that are too large, and loading whole result sets into memory."
      },
      {
        "heading": "GC log analysis",
        "content": "Upload gc.log to GCeasy.io or open it in GCViewer. Check throughput (time not spent in GC; aim for over 95%), the maximum pause, and the heap-after-GC trend."
      },
      {
        "heading": "Hands-on lab: find the leak",
        "content": "1. Add the /leak endpoint below to your lab app and start it with -Xmx512m, GC logging and HeapDumpOnOutOfMemoryError. 2. Run JMeter with 20 users on /leak until OutOfMemoryError, watching the heap in VisualVM. 3. Open the heap dump in MAT, find CACHE in Leak Suspects and follow its path to GC roots. 4. Load the GC log into GCeasy and describe the staircase pattern. 5. Write a short RCA: symptom, evidence, root cause, fix and result after the fix.",
        "code": "// /leak: memory that is never released\nstatic final List<byte[]> CACHE = new ArrayList<>();\n@GetMapping(\"/leak\") String leak() { CACHE.add(new byte[100_000]); return \"ok\"; }"
      },
      {
        "heading": "Interview questions",
        "content": "1. Response time grows over a soak test. How do you investigate? Check heap after GC and the GC logs for a leak staircase, take heap dumps at two points and compare them in MAT, and check thread dumps for growing pools or contention. 2. What is a memory leak in Java if there is a garbage collector? Objects that are no longer needed but are still referenced (static collections, listeners, ThreadLocals), so the GC cannot free them. 3. Shallow vs retained heap: which matters for leaks? Retained, because it shows how much memory an object keeps alive."
      }
    ]
  },
  {
    "slug": "ai-in-performance-testing-and-engineering",
    "title": "AI in Performance Testing & Engineering",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "AI can speed up the slowest parts of performance work, as long as a human checks every number. Use case 1: An assistant summarizes a week of access logs into flows, mix and peak rates in minutes. Use case 2: You paste statistics.json from a step load and get a draft table of NFR failures and a knee estimate. Use case 3: An agent watches a test, takes a thread dump when p95 jumps, and drafts an RCA for you to verify. Used well, AI is a fast junior teammate; used badly, it states wrong numbers with confidence."
      },
      {
        "heading": "Where AI helps, and what you must verify",
        "content": "1. Requirements — AI turns vague asks into draft NFRs and asks the missing questions; verify the targets match business data. 2. Workload model — AI summarizes access logs or analytics into flows, mix and peak rates; verify the numbers against the raw logs. 3. Scripting — AI converts HAR, cURL, Postman or OpenAPI into JMeter steps and writes Groovy and regex; verify correlation is complete and the script runs 1 user clean. 4. Test data — AI generates realistic, varied CSV data; verify there is no real personal data and the formats are valid. 5. Execution — AI watches metrics, flags anomalies and stops runaway tests; verify the thresholds are sensible. 6. Analysis — AI summarizes JTL or statistics.json, compares runs and spots the knee; verify every figure quoted matches the data. 7. RCA — AI reads thread dumps, GC logs and APM traces and suggests causes; verify the cause with evidence and a retest. 8. Reporting — AI drafts the executive summary and recommendations; verify tone, accuracy and that no facts are invented."
      },
      {
        "heading": "The ML ideas behind it",
        "content": "Anomaly detection on time series (a baseline plus deviation), forecasting capacity from trends, and clustering logs to find new error patterns. APM tools already use these, for example Dynatrace Davis and Datadog Watchdog."
      },
      {
        "heading": "Prompting well for performance work",
        "content": "Give context: app type, stack, NFRs, test type and load profile. Give data, not screenshots: paste statistics.json, a CSV extract or a thread dump section. Ask for structure, such as a table of transactions failing NFRs with p95 and error %. Ask it to show its working and say what it is unsure about. Never paste secrets, tokens, customer data or full heap dumps into public AI tools. Mask first, and follow your company's AI policy.",
        "code": "You are a senior performance engineer.\nContext: Java Spring Boot shop, Tomcat maxThreads=200, Postgres, Hikari pool 20.\nNFRs: p95 < 1500 ms per transaction, errors < 1%, CPU < 70%.\nTest: step load 25/50/100/150 users, 3 min per step.\nData: (paste statistics.json per step and CPU/heap/GC per step)\nTasks:\n1. Table of transactions breaking NFRs at each step.\n2. Where is the knee (users, TPS)? Explain with Little's Law.\n3. Top 3 bottleneck hypotheses, each with the evidence for it and the next check.\n4. Say clearly what the data cannot tell us."
      },
      {
        "heading": "AI agents and guardrails",
        "content": "An agent is an LLM that calls tools in a loop: run a command, read the output, decide the next step. A performance agent might start a JMeter run, poll results, query Prometheus, take a thread dump when p95 jumps and draft an RCA. The building blocks are an LLM API, tool definitions (run JMeter, read a file, query metrics), a loop with limits and logs of every action. Protocols such as MCP (Model Context Protocol) let assistants plug into tools like Grafana, GitHub or cloud consoles. Guardrails: human approval before any change to systems or any test against shared environments, read-only credentials where possible, hard limits on users and duration, and full audit logs. Treat AI output as a junior teammate's draft."
      },
      {
        "heading": "Groovy: call an LLM from a pipeline step",
        "content": "This reads statistics.json and asks an LLM for a summary against the NFRs. The key comes from an environment variable and is never hard-coded; adjust the header names and body shape to your provider's API docs.",
        "code": "import groovy.json.JsonOutput\nimport groovy.json.JsonSlurper\n\ndef stats = new File(\"report/statistics.json\").text\ndef payload = JsonOutput.toJson([\n    model: System.getenv(\"LLM_MODEL\"),\n    max_tokens: 800,\n    messages: [[role: \"user\", content: \"Summarize this JMeter result against p95<1500ms, errors<1%:\\n\" + stats]]\n])\ndef conn = new URL(System.getenv(\"LLM_API_URL\")).openConnection()\nconn.setRequestMethod(\"POST\")\nconn.setDoOutput(true)\nconn.setRequestProperty(\"Content-Type\", \"application/json\")\nconn.setRequestProperty(\"Authorization\", \"Bearer \" + System.getenv(\"LLM_API_KEY\"))\nconn.outputStream.withWriter { it << payload }\nprintln new JsonSlurper().parse(conn.inputStream)"
      },
      {
        "heading": "Groovy: a simple anomaly flag without AI",
        "content": "A useful baseline to compare AI against: a JSR223 Listener keeps a rolling mean and standard deviation of response time per label and warns when a sample is more than 3 standard deviations above the mean.",
        "code": "// Rolling mean and std dev of response time per label; flag > 3 sigma\ndef key = \"stats_\" + prev.getSampleLabel()\ndef s = props.get(key) ?: [n: 0, mean: 0d, m2: 0d]\ndouble x = prev.getTime()\ns.n++; double d = x - s.mean; s.mean += d / s.n; s.m2 += d * (x - s.mean)\nprops.put(key, s)\nif (s.n > 30) {\n    double sd = Math.sqrt(s.m2 / (s.n - 1))\n    if (x > s.mean + 3 * sd) log.warn(\"Anomaly: ${prev.getSampleLabel()} ${x} ms (mean ${s.mean.round()} ms)\")\n}"
      },
      {
        "heading": "Hands-on lab: AI-driven end-to-end mini project",
        "content": "1. Model — export an access log, ask an AI assistant for the peak-hour rate, top flows and mix, and check two of the numbers yourself with awk or a spreadsheet. 2. Script — export a HAR file from Chrome DevTools for the checkout flow, ask AI which dynamic values need correlation and which extractors to use, build it in JMeter and compare it with your earlier script. 3. Groovy — ask AI for a JSR223 script that validates a JSON schema, review it line by line, run it and fix what is wrong. 4. Analyze — run the step-load test, paste statistics.json and the Grafana numbers at each step, ask for the knee and likely bottleneck, and verify against the graphs. 5. RCA — paste three trimmed thread dumps from the /lock test, ask for a diagnosis and compare it with your own RCA. 6. Report — ask AI to draft the executive summary from your verified numbers, then edit it. 7. Agent (stretch) — write a small Python or Groovy script that runs JMeter, reads statistics.json, sends a summary to an LLM API and prints the reply, with a rule that it never runs above 50 users. 8. Reflect — write one page on where AI saved time, where it was wrong and which checks caught it."
      },
      {
        "heading": "Interview questions",
        "content": "1. How do you use AI in performance testing? For drafts and speed: workload models from logs, script conversion and Groovy, result summaries, RCA hypotheses and report drafts, verifying every number against raw data and proving causes with a retest. 2. Risks of AI in this field? Wrong numbers stated confidently, data leakage and over-trusting suggestions; mask data, use approved tools and keep humans approving any action. 3. Describe an AI agent for performance engineering. An LLM with tools to run tests and read metrics and dumps, in a loop with hard limits and approvals, producing a draft RCA and logging every step."
      }
    ]
  },
  {
    "slug": "capstone-project-interviews-and-career",
    "title": "Capstone Project, Interviews & Career",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Skills only count if you can show them. Use case 1: In an interview you are asked about the hardest performance issue you solved, and your capstone gives you a real story with numbers. Use case 2: A hiring manager opens your GitHub repo and sees a correlated JMeter suite, a CI gate and two RCAs with before-and-after results. Use case 3: A resume bullet with a number (\"cut checkout p95 by 78%\") gets the call where a list of tools does not. The capstone ties every week together and turns it into a portfolio, interview stories and a strong resume."
      },
      {
        "heading": "Capstone: performance engineering of a shop",
        "content": "Use your practice app with the bad endpoints from the performance engineering week, and deliver these in your Git repo. 1. Test strategy — NFRs, a workload model with Little's Law sizing and test types. 2. JMeter suite — modular, correlated and parameterized, with a UI-flow script and an API script, using Groovy where needed. 3. CI pipeline — a smoke test with an NFR gate. 4. Test runs — load, stress (step) and a 1-hour soak with InfluxDB/Grafana and server monitoring. 5. Distributed run — on 2 AWS workers, or Docker containers if you skip the cloud. 6. Two RCAs with evidence — one from thread dumps and one from a heap dump or GC log, each with before and after numbers. 7. Client side — Lighthouse before and after one client-side fix. 8. AI — an AI-assisted analysis with a short note on what you verified. 9. Final report and README — 2 to 4 pages plus a README with screenshots."
      },
      {
        "heading": "Final report outline",
        "content": "An executive summary of 3 to 5 lines with pass/fail, scope and environment, the workload model, results vs NFRs as a table, bottlenecks and root causes, fixes and the improvement achieved, risks and recommendations, and an appendix with graphs."
      },
      {
        "heading": "Interview preparation",
        "content": "Prepare one short story per topic using STAR: Situation, Task, Action and a Result with a number. Your capstone gives you real ones, for example: \"p95 checkout went from 4.2 s to 900 ms after removing a synchronized cache found in thread dumps.\" Practise these out loud: your end-to-end process, building a workload model, correlation, think time vs pacing and the Constant Throughput Timer, closed vs open models, Groovy vs BeanShell, JMeter in CI/CD, distributed tests, server metrics and bottlenecks, thread dumps vs heap dumps, proving a memory leak, averages vs percentiles, checking the load generator, AI in performance work, and the hardest issue you solved."
      },
      {
        "heading": "Scenario questions",
        "content": "1. Production is slow but your tests passed. Why? Data volume, workload mix, caching, environment differences, third parties or the client side. 2. The error rate jumps to 30% at 200 users. What next? Check the error types and codes, test validity, server logs, pools and timeouts."
      },
      {
        "heading": "Resume and job search",
        "content": "Title it for the job you want, such as \"Performance Test Engineer\" or \"Performance Engineer (JMeter, JVM, AWS)\". Lead every bullet with an action and a number: \"Identified lock contention via thread dump analysis, cutting checkout p95 by 78%.\" List your skills: JMeter, Groovy/JSR223, correlation, workload modelling, InfluxDB/Grafana, Prometheus, the APM tools you used, JVM tuning, thread and heap dump analysis (MAT, VisualVM), Lighthouse, Jenkins or GitHub Actions, AWS EC2, Docker and AI-assisted analysis. Link your capstone repo and a short write-up. Search for performance tester, performance engineer, load testing, SRE (performance) and JMeter roles. A quick credential can help: BlazeMeter University courses or the ISTQB Performance Testing certificate. Apply in small, targeted batches and tailor the top 3 bullets to each job ad."
      },
      {
        "heading": "Command cheat sheet",
        "content": "The commands from the whole course in one place.",
        "code": "# JMeter\njmeter -n -t plan.jmx -l out.jtl -e -o report/          # CLI run + HTML report\njmeter -n -t plan.jmx -Jusers=100 -Jduration=600 -l out.jtl\njmeter -g out.jtl -o report2/                            # report from existing results\njmeter -n -t plan.jmx -R 10.0.1.11,10.0.1.12 -Gusers=200 -l out.jtl   # distributed\n\n# JVM investigation\njps -l                                  # find Java process ids\njcmd <pid> Thread.print > td.txt        # thread dump\njcmd <pid> GC.heap_dump /tmp/app.hprof  # heap dump\njstat -gcutil <pid> 5000                # GC stats every 5 s\ntop -H -p <pid>; printf '%x\\n' <tid>   # busiest thread -> hex nid\n\n# OS\nvmstat 5; iostat -x 5; ss -s; free -m\n\n# Client side\nnpx lighthouse http://localhost:3000 --view"
      },
      {
        "heading": "Glossary",
        "content": "p95 (95th percentile): 95% of requests were at or below this time. TPS: transactions per second (throughput). Think time: the pause between user actions. Pacing: the interval between the starts of iterations. Correlation: capturing dynamic server values and sending them back. Parameterization: feeding different data per user or iteration. Knee: the load point where response time climbs and throughput flattens. Soak test: a long test at normal load to find degradation and leaks. Thread dump: a snapshot of all JVM threads and their stacks. Heap dump: a snapshot of all objects in JVM memory. Retained heap: memory freed if an object were garbage collected. Core Web Vitals: LCP, INP and CLS, Google's user experience metrics. Controller and worker: the distributed JMeter roles, formerly master and slave. Open and closed model: a fixed arrival rate vs a fixed number of looping users."
      },
      {
        "heading": "Recommended resources",
        "content": "The Apache JMeter User Manual and Best Practices pages, JMeter Plugins (jmeter-plugins.org), Eclipse Memory Analyzer (MAT), fastThread and GCeasy for dump and GC log analysis, web.dev for Core Web Vitals, Grafana's JMeter dashboards, the JMeter release notes at jmeter.apache.org/changes.html, and the original Udemy course \"JMeter: Complete Performance and Load Testing Bootcamp\"."
      }
    ]
  }
];
