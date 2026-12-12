import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "test-plan-elements-and-execution-order",
  "idPrefix": "jm.plan",
  "questions": ([
    {
      "section": "How JMeter works",
      "question": "At what level does JMeter send requests?",
      "options": [
        "Browser rendering level",
        "Protocol level",
        "Operating system level",
        "Hardware level"
      ],
      "correct": 1,
      "explanation": "It sends HTTP, JDBC, JMS and more."
    },
    {
      "section": "How JMeter works",
      "question": "Does JMeter run JavaScript or render pages?",
      "options": [
        "Yes, always",
        "Only for HTTPS",
        "No",
        "Only in GUI mode"
      ],
      "correct": 2,
      "explanation": "Browser timing is not measured."
    },
    {
      "section": "How JMeter works",
      "question": "What is each virtual user in JMeter?",
      "options": [
        "A browser tab",
        "A Java thread",
        "A separate server",
        "A Docker container"
      ],
      "correct": 1,
      "explanation": "Threads simulate users."
    },
    {
      "section": "How JMeter works",
      "question": "Which protocols can JMeter send?",
      "options": ["HTTP, JDBC, JMS, FTP and more", "Only HTTP and HTTPS requests", "Only raw TCP socket traffic", "HTTP plus WebSocket, nothing else"],
      "correct": 0,
      "explanation": "Protocol-level tool."
    },
    {
      "section": "Test plan elements",
      "question": "Which element defines users, ramp-up and loops?",
      "options": [
        "Sampler",
        "Listener",
        "Thread Group",
        "Timer"
      ],
      "correct": 2,
      "explanation": "Controls the virtual users."
    },
    {
      "section": "Test plan elements",
      "question": "Which element sends the actual request?",
      "options": [
        "Listener",
        "Sampler",
        "Config Element",
        "Timer"
      ],
      "correct": 1,
      "explanation": "HTTP Request, JDBC Request, JSR223 Sampler."
    },
    {
      "section": "Test plan elements",
      "question": "HTTP Request Defaults is which type of element?",
      "options": [
        "Sampler",
        "Config Element",
        "Assertion",
        "Listener"
      ],
      "correct": 1,
      "explanation": "Shared settings."
    },
    {
      "section": "Test plan elements",
      "question": "Which element reads values from a response?",
      "options": [
        "Post-Processor",
        "Pre-Processor",
        "Timer",
        "Thread Group"
      ],
      "correct": 0,
      "explanation": "Extractors are post-processors."
    },
    {
      "section": "Test plan elements",
      "question": "Which element passes or fails a response?",
      "options": [
        "Timer",
        "Config Element",
        "Listener",
        "Assertion"
      ],
      "correct": 3,
      "explanation": "Response, Duration, JSON assertions."
    },
    {
      "section": "Test plan elements",
      "question": "Which element adds think time?",
      "options": [
        "Assertion",
        "Timer",
        "Sampler",
        "Listener"
      ],
      "correct": 1,
      "explanation": "Constant, Uniform Random, Constant Throughput."
    },
    {
      "section": "Test plan elements",
      "question": "Which element collects and shows results?",
      "options": [
        "Listener",
        "Timer",
        "Sampler",
        "Pre-Processor"
      ],
      "correct": 0,
      "explanation": "View Results Tree, Summary Report."
    },
    {
      "section": "Test plan elements",
      "question": "Transaction, If, Loop and While are which type?",
      "options": [
        "Logic Controllers",
        "Samplers",
        "Listeners",
        "Timers"
      ],
      "correct": 0,
      "explanation": "They control flow."
    },
    {
      "section": "Test plan elements",
      "question": "CSV Data Set Config is which type of element?",
      "options": [
        "Sampler",
        "Assertion",
        "Timer",
        "Config Element"
      ],
      "correct": 3,
      "explanation": "Shared data source."
    },
    {
      "section": "Test plan elements",
      "question": "Which element runs before a sampler to prepare it?",
      "options": [
        "Pre-Processor",
        "Post-Processor",
        "Listener",
        "Assertion"
      ],
      "correct": 0,
      "explanation": "JSR223 PreProcessor, User Parameters."
    },
    {
      "section": "Test plan elements",
      "question": "Which element keeps session cookies per user?",
      "options": [
        "HTTP Header Manager",
        "View Results Tree",
        "Debug Sampler",
        "HTTP Cookie Manager"
      ],
      "correct": 3,
      "explanation": "Cookies per thread."
    },
    {
      "section": "Test plan elements",
      "question": "Constant Throughput Timer belongs to which group?",
      "options": [
        "Timers",
        "Samplers",
        "Config Elements",
        "Listeners"
      ],
      "correct": 0,
      "explanation": "Controls rate."
    },
    {
      "section": "Execution order and scope",
      "question": "What runs first for a sampler?",
      "options": [
        "Config elements",
        "Assertions",
        "Listeners",
        "Post-Processors"
      ],
      "correct": 0,
      "explanation": "Order starts with config."
    },
    {
      "section": "Execution order and scope",
      "question": "Correct order around a sampler?",
      "options": ["Sampler, Timers, Assertions, Pre-Processors, Listeners", "Pre, Timers, Sampler, Post, Assertions, Listeners", "Timers, Pre, Sampler, Assertions, Post, Listeners", "Pre, Sampler, Timers, Post, Listeners, Assertions"],
      "correct": 1,
      "explanation": "Standard execution order."
    },
    {
      "section": "Execution order and scope",
      "question": "Do timers run before or after the sampler?",
      "options": [
        "Before",
        "After",
        "Only at the end",
        "Never"
      ],
      "correct": 0,
      "explanation": "Delay happens before sending."
    },
    {
      "section": "Execution order and scope",
      "question": "Do assertions run before or after post-processors?",
      "options": [
        "Before",
        "After",
        "At the same time",
        "Only on failure"
      ],
      "correct": 1,
      "explanation": "Extract first, then assert."
    },
    {
      "section": "Execution order and scope",
      "question": "What runs last?",
      "options": [
        "Timers",
        "Listeners",
        "Pre-Processors",
        "Config elements"
      ],
      "correct": 1,
      "explanation": "Collect results."
    },
    {
      "section": "Execution order and scope",
      "question": "An element applies to what?",
      "options": ["Only the whole test plan", "Its parent and that parent's children", "Only the next sampler below it", "Nothing until it's enabled"],
      "correct": 1,
      "explanation": "Scope rule."
    },
    {
      "section": "Execution order and scope",
      "question": "A timer placed directly under one sampler affects what?",
      "options": [
        "Every sampler",
        "Only that sampler",
        "No sampler",
        "Only listeners"
      ],
      "correct": 1,
      "explanation": "Child scope."
    },
    {
      "section": "Execution order and scope",
      "question": "A timer under the Thread Group affects what?",
      "options": [
        "Only the first sampler",
        "Every sampler in the group",
        "Only listeners",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Common mistake that halves throughput."
    },
    {
      "section": "Execution order and scope",
      "question": "An assertion under the Thread Group checks what?",
      "options": [
        "Only the last sampler",
        "Every sampler in its scope",
        "No samplers",
        "Only setUp samplers"
      ],
      "correct": 1,
      "explanation": "Scope matters."
    },
    {
      "section": "Thread Group settings",
      "question": "What is the ramp-up period?",
      "options": ["Total test duration", "Time to start all threads", "Think time per step", "Response timeout"],
      "correct": 1,
      "explanation": "Gradual start."
    },
    {
      "section": "Thread Group settings",
      "question": "100 users with a 100 s ramp-up start how many per second?",
      "options": [
        "100",
        "10",
        "0.1",
        "1"
      ],
      "correct": 3,
      "explanation": "100 / 100."
    },
    {
      "section": "Thread Group settings",
      "question": "300 threads with a 150 s ramp-up start how many per second?",
      "options": [
        "3",
        "1",
        "2",
        "150"
      ],
      "correct": 2,
      "explanation": "300 / 150."
    },
    {
      "section": "Thread Group settings",
      "question": "500 threads with a 50 s ramp-up start how many per second?",
      "options": [
        "5",
        "10",
        "50",
        "500"
      ],
      "correct": 1,
      "explanation": "500 / 50."
    },
    {
      "section": "Thread Group settings",
      "question": "What does number of threads represent?",
      "options": [
        "Virtual users",
        "Servers",
        "Requests per second",
        "Loops"
      ],
      "correct": 0,
      "explanation": "Each thread is a user."
    },
    {
      "section": "Thread Group settings",
      "question": "Besides loop count, how else can a Thread Group run?",
      "options": [
        "For a duration",
        "Only once forever",
        "By CPU limit",
        "By memory size"
      ],
      "correct": 0,
      "explanation": "Duration-based runs."
    },
    {
      "section": "Thread Group settings",
      "question": "What is a startup delay?",
      "options": ["Wait before the group starts", "Delay between requests", "The ramp-down time", "A GC pause"],
      "correct": 0,
      "explanation": "Optional delay."
    },
    {
      "section": "Thread Group settings",
      "question": "Which thread groups run before and after the main test?",
      "options": ["setUp and tearDown Thread Groups", "Loop and While Controllers", "Random and Interleave Controllers", "Debug Sampler and Summary Report"],
      "correct": 0,
      "explanation": "Data prep and cleanup."
    },
    {
      "section": "Transaction Controller vs sampler",
      "question": "What does a Transaction Controller report?",
      "options": ["Its children's total time as one step", "Only the first request's time", "CPU usage during the step", "Nothing — it's for grouping only"],
      "correct": 0,
      "explanation": "Business-level timing."
    },
    {
      "section": "Transaction Controller vs sampler",
      "question": "A sampler is…",
      "options": [
        "A group of requests",
        "A listener",
        "A user",
        "One request"
      ],
      "correct": 3,
      "explanation": "Single request."
    },
    {
      "section": "Transaction Controller vs sampler",
      "question": "Why wrap steps in Transaction Controllers?",
      "options": ["To make the tests run slower", "To remove errors from results", "HTTP requires grouping", "Reports read like the journey"],
      "correct": 3,
      "explanation": "Business steps."
    },
    {
      "section": "Groovy: inspect each result",
      "question": "In a JSR223 PostProcessor, what is prev?",
      "options": ["The next sampler to run", "The whole test plan", "The just-finished SampleResult", "The current listener"],
      "correct": 2,
      "explanation": "Previous result object."
    },
    {
      "section": "Groovy: inspect each result",
      "question": "What does prev.setSuccessful(false) do?",
      "options": [
        "Retries the request",
        "Stops JMeter",
        "Deletes the result",
        "Marks the sample as failed"
      ],
      "correct": 3,
      "explanation": "Custom failure."
    },
    {
      "section": "Groovy: inspect each result",
      "question": "What does prev.getTime() return?",
      "options": ["Elapsed time in ms", "The current date", "The thread count", "Bytes received"],
      "correct": 0,
      "explanation": "Response time."
    },
    {
      "section": "Groovy: inspect each result",
      "question": "Where does log.info write?",
      "options": [
        "The response body",
        "jmeter.log",
        "A CSV file",
        "The browser console"
      ],
      "correct": 1,
      "explanation": "JMeter's log."
    },
    {
      "section": "Groovy: inspect each result",
      "question": "What does this script fail on?",
      "options": ["Responses over 500,000 bytes", "Responses slower than 500 ms", "HTTP 404 responses only", "Responses with empty cookies"],
      "correct": 0,
      "explanation": "Size check.",
      "code": "if (prev.getBytesAsLong() > 500_000) {\n    prev.setSuccessful(false)\n}"
    },
    {
      "section": "Interview questions",
      "question": "Which element keeps cookies per user?",
      "options": [
        "HTTP Request Defaults",
        "Summary Report",
        "HTTP Cookie Manager",
        "Loop Controller"
      ],
      "correct": 2,
      "explanation": "Session handling."
    },
    {
      "section": "Test plan elements",
      "question": "View Results Tree is which element type?",
      "options": [
        "Listener",
        "Sampler",
        "Timer",
        "Assertion"
      ],
      "correct": 0,
      "explanation": "Debug listener."
    },
    {
      "section": "Test plan elements",
      "question": "JSON Extractor is which element type?",
      "options": [
        "Pre-Processor",
        "Assertion",
        "Post-Processor",
        "Config Element"
      ],
      "correct": 2,
      "explanation": "Reads responses."
    },
    {
      "section": "Test plan elements",
      "question": "Duration Assertion fails a sample when…",
      "options": ["The body is empty", "Cookies are missing", "It's slower than a set time", "The user count is high"],
      "correct": 2,
      "explanation": "Time limit."
    },
    {
      "section": "Execution order and scope",
      "question": "Why does placement matter so much in JMeter?",
      "options": ["JMeter sorts elements by name", "It doesn't matter at all", "Scope decides what it affects", "It only changes the colours"],
      "correct": 2,
      "explanation": "Tree structure."
    },
    {
      "section": "Thread Group settings",
      "question": "Very short ramp-up with many users creates what?",
      "options": ["A sudden spike at the start", "A long soak at steady load", "Almost no load at all", "A clean baseline run"],
      "correct": 0,
      "explanation": "Gradual ramp avoids accidental spikes."
    },
    {
      "section": "Test plan elements",
      "question": "HTTP Header Manager is used for…",
      "options": ["Sending headers like Authorization", "Recording browser traffic via proxy", "Reading CSV data into variables", "Showing response time graphs"],
      "correct": 0,
      "explanation": "Config element."
    },
    {
      "section": "How JMeter works",
      "question": "Because JMeter doesn't render pages, what isn't measured?",
      "options": ["Server response time", "Throughput", "Browser render and JS time", "Error rate"],
      "correct": 2,
      "explanation": "Client-side time needs other tools."
    },
    {
      "section": "Test plan elements",
      "question": "Once Only Controller runs its children how often per thread?",
      "options": [
        "Every loop",
        "Never",
        "Once",
        "Twice"
      ],
      "correct": 2,
      "explanation": "Good for login."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Execution order and scope","question":"These elements all sit under the Login sampler. Which of them runs first?","options":["Response Assertion","JSON Extractor","JSR223 PreProcessor","Constant Timer"],"correct":2,"explanation":"The order is Config, Pre-Processors, Timers, Sampler, Post-Processors, Assertions, Listeners, whatever order the tree shows them in.","code":"Thread Group\n  HTTP Request: Login\n    Response Assertion (text \"Welcome\")\n    JSON Extractor (token)\n    Constant Timer (1000 ms)\n    JSR223 PreProcessor (builds the body)"},
    {"section":"Execution order and scope","question":"For the same Login sampler, in what order do these elements run?","options":["PreProcessor, Timer, Login, Extractor, Assertion","Timer, PreProcessor, Login, Assertion, Extractor","PreProcessor, Login, Timer, Extractor, Assertion","Assertion, Extractor, Timer, PreProcessor, Login"],"correct":0,"explanation":"Pre-Processors run before Timers, both before the sampler; Post-Processors such as extractors run before Assertions.","code":"Thread Group\n  HTTP Request: Login\n    Response Assertion (text \"Welcome\")\n    JSON Extractor (token)\n    Constant Timer (1000 ms)\n    JSR223 PreProcessor (builds the body)"},
    {"section":"Execution order and scope","question":"Each loop runs three samplers. How much Constant Timer delay does one loop add?","options":["6 seconds","2 seconds","0 seconds","4 seconds"],"correct":0,"explanation":"A timer directly under the Thread Group affects every sampler in the group, so each of the three samplers waits 2 s.","code":"Thread Group (1 thread, 1 loop)\n  Constant Timer (2000 ms)\n  HTTP Request: Home\n  HTTP Request: Search\n  HTTP Request: Product"},
    {"section":"Execution order and scope","question":"The timer was moved. How much timer delay does one loop add now?","options":["6 seconds","4 seconds","0 seconds","2 seconds"],"correct":3,"explanation":"A timer directly under a sampler affects only that sampler, so only Search waits 2 s.","code":"Thread Group (1 thread, 1 loop)\n  HTTP Request: Home\n  HTTP Request: Search\n    Constant Timer (2000 ms)\n  HTTP Request: Product"},
    {"section":"Execution order and scope","question":"Why do Search and Logout fail in this test?","options":["The assertion is under the Thread Group, so it checks every sampler","Response Assertions can only check the first sampler","Search and Logout ran before the assertion loaded","The text check runs before the samplers, so it sees no page"],"correct":0,"explanation":"An element applies to its parent and all of its children; to check only Login, move the assertion under the Login sampler.","code":"Thread Group\n  Response Assertion (contains \"Welcome back\")\n  HTTP Request: Login      -> page says \"Welcome back\"\n  HTTP Request: Search     -> page lists results\n  HTTP Request: Logout     -> page says \"Signed out\"\nResults: Login OK, Search FAILED, Logout FAILED"},
    {"section":"Execution order and scope","question":"Which samplers does the Duration Assertion check?","options":["Only Cart, the first sampler below it","Cart and Pay, but not Logout","Cart, Pay and Logout","None, assertions only work under samplers"],"correct":1,"explanation":"An element applies to its parent and all of its children; its parent is the Transaction Controller, which holds Cart and Pay.","code":"Thread Group\n  Transaction Controller: 03_Checkout\n    Duration Assertion (2000 ms)\n    HTTP Request: Cart\n    HTTP Request: Pay\n  HTTP Request: Logout"},
    {"section":"Execution order and scope","question":"A Regular Expression Extractor and a Response Assertion are both under the same sampler. Which statement is true?","options":["The assertion runs first, so it cannot see extracted values","The extractor runs first, then the assertion checks the response","They run at the same time on separate threads","Whichever is higher in the tree runs first"],"correct":1,"explanation":"Post-Processors (such as extractors) run before Assertions, whatever their position in the tree."},
    {"section":"Execution order and scope","question":"Where in the order do Listeners run for a sampler?","options":["First, so they can record the start time","Just before the sampler, after the timers","Between the post-processors and assertions","Last, after the assertions have run"],"correct":3,"explanation":"The full order is Config, Pre-Processors, Timers, Sampler, Post-Processors, Assertions, Listeners."},
    {"section":"Test plan elements","question":"Login works, but the next request is sent back to the login page every time. Which element should be added?","options":["HTTP Cookie Manager","HTTP Header Manager","User Defined Variables","Constant Timer"],"correct":0,"explanation":"The HTTP Cookie Manager keeps session cookies for each user; without it the session cookie from Login is never sent back.","code":"Thread Group (50 threads)\n  HTTP Request Defaults (shop.local:8080)\n  HTTP Request: Login        -> 200, sets session cookie\n  HTTP Request: My orders    -> 302 to /login\n  Summary Report"},
    {"section":"Test plan elements","question":"Which line of this test plan gives an element the wrong type?","options":["Uniform Random Timer is a Timer","JSON Extractor is a Post-Processor","Aggregate Report is a Listener","User Parameters is an Assertion"],"correct":3,"explanation":"User Parameters is a Pre-Processor; the other three types are right.","code":"Element                     Type\nUniform Random Timer        Timer\nJSON Extractor              Post-Processor\nAggregate Report            Listener\nUser Parameters             Assertion"},
    {"section":"Test plan elements","question":"Each of 40 samplers repeats the same server name and port. Which element removes the repetition?","options":["CSV Data Set Config","HTTP Request Defaults","JSR223 PreProcessor","HTTP Header Manager"],"correct":1,"explanation":"HTTP Request Defaults is the Config Element for shared request settings such as server and port.","code":"HTTP Request: Home     server shop.local  port 8080  path /\nHTTP Request: Search   server shop.local  port 8080  path /search\nHTTP Request: Product  server shop.local  port 8080  path /p/42\nHTTP Request: Cart     server shop.local  port 8080  path /cart\n... 36 more like this"},
    {"section":"Test plan elements","question":"The team writes down what it needs. Which element type covers each need?","options":["Pre-Processor, Listener, Sampler, Loop Controller","Assertion, Timer, Listener, If Controller","Post-Processor, Timer, Assertion, While Controller","Post-Processor, Assertion, Timer, Once Only Controller"],"correct":3,"explanation":"An extractor is a Post-Processor, a Duration Assertion fails slow steps, a Uniform Random Timer adds think time, and Once Only runs its children once.","code":"Need 1: read the order id out of the JSON response\nNeed 2: fail the step if it takes over 2 seconds\nNeed 3: pause 3 to 6 seconds between steps\nNeed 4: run the Login step only on the first loop\nAnswer in the order Need 1 to Need 4."},
    {"section":"Test plan elements","question":"Which element type is the JDBC Request?","options":["Config Element","Logic Controller","Sampler","Post-Processor"],"correct":2,"explanation":"Samplers send the request: HTTP Request, JDBC Request and JSR223 Sampler."},
    {"section":"Test plan elements","question":"Which list contains only Logic Controllers?","options":["Transaction, If, While, Throughput","Transaction, Loop, Aggregate Report, If","Once Only, Loop, Constant Timer, While","If, While, User Parameters, Throughput"],"correct":0,"explanation":"The lesson's Logic Controllers are Transaction, If, Loop, While, Once Only and Throughput; Aggregate Report is a Listener, Constant Timer a Timer and User Parameters a Pre-Processor."},
    {"section":"Test plan elements","question":"Which group does the Concurrency Thread Group belong to?","options":["Logic Controller","Thread Group","Timer","Config Element"],"correct":1,"explanation":"The Thread Group group includes the Thread Group, the Concurrency Thread Group and setUp/tearDown groups."},
    {"section":"Thread Group settings","question":"How many users have started 30 seconds into the ramp-up?","options":["30","600","5","150"],"correct":3,"explanation":"600 users over 120 s starts 5 users per second, so after 30 s, 5 × 30 = 150 users have started.","code":"Thread Group: Shoppers\n  Number of threads (users):  600\n  Ramp-up period (seconds):   120\n  Loop count:                 Infinite\n  Duration (seconds):         3600"},
    {"section":"Thread Group settings","question":"How quickly does this Thread Group start its users?","options":["One user every 4 seconds","Four users every second","All 50 users at once","One user every 50 seconds"],"correct":0,"explanation":"50 users over 200 s is 50 / 200 = 0.25 users per second, which is one user every 4 seconds.","code":"Thread Group: Admins\n  Number of threads (users):  50\n  Ramp-up period (seconds):   200\n  Loop count:                 10\n  Startup delay (seconds):    0"},
    {"section":"Thread Group settings","question":"How many samples does this test produce in total?","options":["200","20","50","40"],"correct":0,"explanation":"Each thread runs the 4 samplers 5 times (20 samples), and 10 threads give 10 × 5 × 4 = 200 samples.","code":"Thread Group\n  Number of threads (users):  10\n  Ramp-up period (seconds):   10\n  Loop count:                 5\n  (4 HTTP Request samplers inside, no controllers)"},
    {"section":"Thread Group settings","question":"These lines are from a saved .jmx file. How many threads start per second?","options":["1 per second","2 per second","150 per second","300 per second"],"correct":1,"explanation":"300 threads ramped over 150 seconds is 300 / 150 = 2 threads per second.","code":"<ThreadGroup testname=\"Shoppers\">\n  <stringProp name=\"ThreadGroup.num_threads\">300</stringProp>\n  <stringProp name=\"ThreadGroup.ramp_time\">150</stringProp>\n  <boolProp name=\"ThreadGroup.same_user_on_next_iteration\">true</boolProp>\n  <stringProp name=\"ThreadGroup.duration\">1800</stringProp>\n</ThreadGroup>"},
    {"section":"Thread Group settings","question":"With this configuration, how are the users started?","options":["One user per second for 1,000 seconds","3 users per second","All 1,000 within the first second, a sudden spike","Slowly, because loop count spreads them out"],"correct":2,"explanation":"Ramp-up is the seconds taken to start them all, so 1,000 users start within one second.","code":"Thread Group: Flash sale\n  Number of threads (users):  1,000\n  Ramp-up period (seconds):   1\n  Loop count:                 3\n  Startup delay (seconds):    0"},
    {"section":"Thread Group settings","question":"A test needs 240 users to reach full load after 4 minutes. Which ramp-up gives that?","options":["4 seconds","60 seconds","240 seconds","960 seconds"],"correct":2,"explanation":"Ramp-up is the seconds taken to start all users: 4 minutes is 240 s, which starts 1 user per second."},
    {"section":"Thread Group settings","question":"How many users have started 110 seconds after the test begins?","options":["100","110","60","50"],"correct":3,"explanation":"Nothing starts for the first 60 s; then 100 users over 100 s is 1 per second, so 50 s later 50 users have started.","code":"Thread Group: Reports\n  Number of threads (users):  100\n  Ramp-up period (seconds):   100\n  Startup delay (seconds):    60\n  Duration (seconds):         1800"},
    {"section":"Transaction Controller vs sampler","question":"What time does the report show for 03_Checkout on this run?","options":["1,000 ms, the combined time","470 ms, the slowest child","333 ms, the average child","220 ms, the first child"],"correct":0,"explanation":"A Transaction Controller reports the combined time of its samplers as one business step: 220 + 310 + 470 = 1,000 ms.","code":"Transaction Controller: 03_Checkout\n  HTTP Request: View cart       220 ms\n  HTTP Request: Enter address   310 ms\n  HTTP Request: Pay             470 ms\n(no timers in this controller)"},
    {"section":"Transaction Controller vs sampler","question":"Which report was built with Transaction Controllers around each business step?","options":["Report A","Report B","Report C","Report D"],"correct":1,"explanation":"Wrapping each business step in a Transaction Controller with names like 03_Checkout makes the report read like the user journey.","code":"Report A labels:  /, /search?q=..., /p/42, /cart, /checkout/pay\nReport B labels:  01_Home, 02_Search, 03_Product, 04_Cart, 05_Checkout\nReport C labels:  HTTP Request, HTTP Request-1, HTTP Request-2\nReport D labels:  Thread Group 1-1, Thread Group 1-2, Thread Group 1-3\nOnly one of these reads like the user journey."},
    {"section":"Transaction Controller vs sampler","question":"The product owner asks how long checkout takes. What should change in this script?","options":["Merge the four samplers into one HTTP Request","Add a Constant Timer above the four samplers","Put the four samplers into four Thread Groups","Wrap the four samplers in a Transaction Controller"],"correct":3,"explanation":"A Transaction Controller groups several samplers and reports their combined time as one step, such as 05_Checkout.","code":"Thread Group\n  HTTP Request: Cart\n  HTTP Request: Address\n  HTTP Request: Pay\n  HTTP Request: Confirmation\nAggregate Report shows four separate rows only"},
    {"section":"Transaction Controller vs sampler","question":"Which statement about a sampler and a Transaction Controller is true?","options":["A sampler is one request; a Transaction Controller groups several","A Transaction Controller sends one request per business step","A sampler groups requests; a Transaction Controller times one","A Transaction Controller replaces the need for samplers"],"correct":0,"explanation":"A sampler is one request, and a Transaction Controller groups several samplers into one reported step."},
    {"section":"Transaction Controller vs sampler","question":"Which element type is the Transaction Controller?","options":["Sampler","Listener","Config Element","Logic Controller"],"correct":3,"explanation":"The Transaction Controller is listed with the Logic Controllers, which control flow."},
    {"section":"Groovy: inspect each result","question":"The 02_Search sample took 640 ms and returned code 200. What does this JSR223 PostProcessor log?","options":["Sampler: prev took 640 ms, code 200","Sampler: 02_Search took 640 ms, code 200","Sampler: 02_Search took 0.64 s, code OK","Sampler: ${prev.getSampleLabel()} took 640 ms"],"correct":1,"explanation":"Inside double quotes Groovy fills in each ${...}; getTime() is in milliseconds and getResponseCode() gives the code, here 200.","code":"// JSR223 PostProcessor (Groovy) under 02_Search\nlog.info(\"Sampler: ${prev.getSampleLabel()} took ${prev.getTime()} ms, code ${prev.getResponseCode()}\")\nif (prev.getBytesAsLong() > 500_000) {\n    prev.setSuccessful(false)\n    prev.setResponseMessage(\"Page too large: ${prev.getBytesAsLong()} bytes\")\n}"},
    {"section":"Groovy: inspect each result","question":"The page returned 750,000 bytes. What happens to the sample?","options":["It passes, because the server still returned code 200","JMeter stops the whole test with an error message","It is marked failed with \"Page too large: 750000 bytes\"","It is retried until the page is under 500,000 bytes"],"correct":2,"explanation":"750,000 is over 500_000, so the script marks the sample failed and sets the response message; nothing is retried or stopped.","code":"// JSR223 PostProcessor (Groovy)\nif (prev.getBytesAsLong() > 500_000) {\n    prev.setSuccessful(false)\n    prev.setResponseMessage(\"Page too large: ${prev.getBytesAsLong()} bytes\")\n}\nlog.info(\"Checked ${prev.getSampleLabel()}\")"},
    {"section":"Groovy: inspect each result","question":"The page returned exactly 500,000 bytes. What happens to the sample?","options":["It stays successful, because 500,000 is not greater than 500_000","It fails, because 500,000 bytes reaches the limit","It fails, because 500_000 is a different number","The script errors, because of the underscore in 500_000"],"correct":0,"explanation":"The check is strictly greater than; 500_000 is the same as 500,000, written with an underscore for readability.","code":"// JSR223 PostProcessor (Groovy)\nif (prev.getBytesAsLong() > 500_000) {\n    prev.setSuccessful(false)\n    prev.setResponseMessage(\"Page too large: ${prev.getBytesAsLong()} bytes\")\n}\nlog.info(\"Checked ${prev.getSampleLabel()}\")"},
    {"section":"Groovy: inspect each result","question":"A tester adapts the lesson's script. Which samples does it mark as failed?","options":["Pay only","Home, Search and Pay","Search and Pay","None, because it sits under the Thread Group"],"correct":0,"explanation":"Only 2,600 ms is greater than 2,000; and under the Thread Group the post-processor runs for every sampler in scope.","code":"// JSR223 PostProcessor (Groovy) under the Thread Group\nif (prev.getTime() > 2000) {\n    prev.setSuccessful(false)\n    prev.setResponseMessage(\"Too slow: ${prev.getTime()} ms\")\n}\n// samples this loop: Home 1800 ms, Search 2000 ms, Pay 2600 ms"},
    {"section":"Groovy: inspect each result","question":"The page-size script should check every sampler in the Thread Group. Where should the JSR223 PostProcessor go?","options":["Leave it under Home; it checks all later samplers too","Move it directly under the Thread Group","Put it inside a Once Only Controller","Copy it into a Listener at the end of the plan"],"correct":1,"explanation":"An element applies to its parent and all of its children, so directly under the Thread Group it runs after every sampler.","code":"Thread Group\n  HTTP Request: Home\n    JSR223 PostProcessor (page-size check)\n  HTTP Request: Search\n  HTTP Request: Product"},
    {"section":"Groovy: inspect each result","question":"In the lesson's JSR223 PostProcessor, what does prev.setResponseMessage(...) do?","options":["It changes the response body the server sent","It stops the sampler before it runs","It sets the message stored with that sample result","It writes the message to a CSV data file"],"correct":2,"explanation":"prev is the SampleResult that just finished; setResponseMessage sets its message, here explaining why it failed."},
    {"section":"How JMeter works","question":"Why do these two numbers differ so much?","options":["JMeter is faster because it skips the network","The browser test must have hit a different server","JMeter does not render pages or run JavaScript","JMeter only times the first byte of each request"],"correct":2,"explanation":"JMeter works at the protocol level; it does not render pages or run JavaScript, so browser timing is not measured.","code":"Same page, same time, one user:\n  JMeter sampler, Product page:         0.9 s\n  Real browser, page fully usable:      4.6 s\nServer CPU was low in both cases.\nProduct page pulls in 2 MB of browser scripts."},
    {"section":"How JMeter works","question":"A Thread Group is set to 400 threads. How does JMeter create those virtual users?","options":["As 400 browser tabs","As 400 separate JMeter servers","As 400 Docker containers","As 400 Java threads"],"correct":3,"explanation":"Each virtual user is a Java thread."},
    {"section":"How JMeter works","question":"Which goal can JMeter NOT meet on its own, according to the lesson?","options":["Measure how long the browser takes to render the page","Send JDBC queries to a database under load","Send messages over JMS to a queue","Load an FTP server with many users"],"correct":0,"explanation":"JMeter sends protocol-level requests such as HTTP, JDBC, JMS and FTP; it does not render pages, so browser timing is not measured."},
    {"section":"Interview questions","question":"A candidate answers the order question like this. What is the mistake?","options":["Listeners run before assertions","Pre-processors run before timers, not after","Config elements run after the sampler","Assertions run before post-processors"],"correct":1,"explanation":"The order is Config, Pre-Processors, Timers, Sampler, Post-Processors, Assertions, Listeners; the candidate swapped pre-processors and timers.","code":"Interviewer: In what order do elements run around a sampler?\nCandidate:   Config elements first, then timers, then\n             pre-processors, then the sampler, then\n             post-processors, assertions and listeners.\nInterviewer: Almost."},
    {"section":"Interview questions","question":"An interviewer asks which element keeps session cookies for each user. What is the right answer?","options":["HTTP Request Defaults","User Defined Variables","HTTP Header Manager","HTTP Cookie Manager"],"correct":3,"explanation":"The HTTP Cookie Manager keeps session cookies for each user."},
    {"section":"Interview questions","question":"An interviewer asks what goes wrong if a Constant Timer sits under the Thread Group instead of one sampler. What is the best answer?","options":["Nothing, a timer always applies to the next sampler only","Every sampler gets the delay, so throughput drops","The timer is ignored unless it is under a sampler","JMeter refuses to save the test plan"],"correct":1,"explanation":"Under the Thread Group the timer affects every sampler, adding think time to every request; the lesson notes throughput can halve."},
    {"section":"Interview questions","question":"Which interview answer about the Transaction Controller is correct?","options":["It sends several requests as one HTTP call","It stores cookies for each business step","It reports its samplers' combined time as one step","It runs its children only once per thread"],"correct":2,"explanation":"A Transaction Controller groups several samplers and reports their combined time as one business step."},
  ] as SeedQuestion[]).map(retireAt([2,6,10,11,16,19,30,35,36,40,42,43,46,48,50])),
};
