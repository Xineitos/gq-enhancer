import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "logic-controllers-thread-groups-and-workload-models",
  "idPrefix": "jm.logic",
  "questions": ([
    {
      "section": "Logic controllers in depth",
      "question": "Which controller runs children only when a condition is true?",
      "options": [
        "Loop Controller",
        "Runtime Controller",
        "Once Only Controller",
        "If Controller"
      ],
      "correct": 3,
      "explanation": "Conditional."
    },
    {
      "section": "Logic controllers in depth",
      "question": "Recommended If Controller expression style?",
      "options": ["${__javaScript(\"${status}\" == \"OK\")} evaluated each time", "${__jexl3(\"${status}\" == \"OK\")} without the checkbox", "${__BeanShell(vars.get(\"status\") == \"OK\")} per call", "${__groovy(vars.get(\"status\") == \"OK\")} as a variable expression"],
      "correct": 3,
      "explanation": "Fast Groovy condition."
    },
    {
      "section": "Logic controllers in depth",
      "question": "Which controller is good for polling until a status changes?",
      "options": [
        "ForEach Controller",
        "Once Only Controller",
        "Interleave Controller",
        "While Controller"
      ],
      "correct": 3,
      "explanation": "Repeat until condition fails."
    },
    {
      "section": "Logic controllers in depth",
      "question": "Which controller loops over var_1 to var_N?",
      "options": [
        "ForEach Controller",
        "While Controller",
        "If Controller",
        "Switch Controller"
      ],
      "correct": 0,
      "explanation": "Iterates numbered variables."
    },
    {
      "section": "Logic controllers in depth",
      "question": "Which controller time-boxes its children?",
      "options": [
        "Runtime Controller",
        "Loop Controller",
        "If Controller",
        "Random Order Controller"
      ],
      "correct": 0,
      "explanation": "Runs for a set time."
    },
    {
      "section": "Logic controllers in depth",
      "question": "Which controller repeats a fixed number of times?",
      "options": [
        "While Controller",
        "Loop Controller",
        "Once Only Controller",
        "Switch Controller"
      ],
      "correct": 1,
      "explanation": "Fixed loops."
    },
    {
      "section": "Logic controllers in depth",
      "question": "Which controllers pick or vary which children run?",
      "options": ["Loop and While Controllers only", "If Controller and nothing else", "Transaction Controller only", "Switch, Interleave, Random Order"],
      "correct": 3,
      "explanation": "Selection controllers."
    },
    {
      "section": "Logic controllers in depth",
      "question": "Poll an order status until COMPLETE or 10 tries. Best approach?",
      "options": ["Loop Controller with 1000 loops", "While Controller with a counter", "Once Only Controller per user", "No controller — just retry"],
      "correct": 1,
      "explanation": "Bounded polling."
    },
    {
      "section": "Logic controllers in depth",
      "question": "Why bound a While Controller with a maximum number of tries?",
      "options": ["To speed up the JMeter engine", "To avoid infinite loops", "HTTP requires a limit", "To add think time"],
      "correct": 1,
      "explanation": "Safety limit."
    },
    {
      "section": "Thread group types",
      "question": "Which thread group runs data preparation before the test?",
      "options": [
        "tearDown Thread Group",
        "Arrivals Thread Group",
        "Ultimate Thread Group",
        "setUp Thread Group"
      ],
      "correct": 3,
      "explanation": "Runs first."
    },
    {
      "section": "Thread group types",
      "question": "Which thread group cleans up after the test?",
      "options": [
        "setUp Thread Group",
        "tearDown Thread Group",
        "Concurrency Thread Group",
        "Standard"
      ],
      "correct": 1,
      "explanation": "Runs last."
    },
    {
      "section": "Thread group types",
      "question": "Which plugin thread group reaches a target concurrency in steps?",
      "options": [
        "Arrivals Thread Group",
        "Concurrency Thread Group",
        "setUp Thread Group",
        "Standard Thread Group"
      ],
      "correct": 1,
      "explanation": "Stepped load."
    },
    {
      "section": "Thread group types",
      "question": "Which plugin thread group allows a fully custom schedule?",
      "options": [
        "setUp Thread Group",
        "Ultimate Thread Group",
        "Standard Thread Group",
        "tearDown Thread Group"
      ],
      "correct": 1,
      "explanation": "Custom schedule."
    },
    {
      "section": "Thread group types",
      "question": "Which thread group models an open workload?",
      "options": [
        "Standard Thread Group",
        "Arrivals Thread Group",
        "setUp Thread Group",
        "Loop Controller"
      ],
      "correct": 1,
      "explanation": "Fixed arrival rate."
    },
    {
      "section": "Thread group types",
      "question": "Standard Thread Group uses what?",
      "options": ["Fixed users with ramp-up and loops", "Fixed arrival rates per second", "Only one request per user", "A random number of users"],
      "correct": 0,
      "explanation": "Closed model."
    },
    {
      "section": "Closed vs open workload model",
      "question": "In a closed model, what happens to load when the server slows?",
      "options": [
        "It rises",
        "It stays fixed",
        "The test stops",
        "It drops"
      ],
      "correct": 3,
      "explanation": "Fixed users wait longer."
    },
    {
      "section": "Closed vs open workload model",
      "question": "In an open model, what stays fixed?",
      "options": [
        "Arrivals per second",
        "Number of users",
        "Response time",
        "Think time only"
      ],
      "correct": 0,
      "explanation": "Like real traffic."
    },
    {
      "section": "Closed vs open workload model",
      "question": "Which model better exposes queueing like real traffic?",
      "options": [
        "Closed",
        "Open",
        "Neither",
        "Both equally"
      ],
      "correct": 1,
      "explanation": "Arrivals keep coming."
    },
    {
      "section": "Closed vs open workload model",
      "question": "Why can a closed model hide problems?",
      "options": ["It uses fewer threads than open models", "Slow responses cut the rate, masking queueing", "It disables assertions on slow requests", "It adds artificial errors under load"],
      "correct": 1,
      "explanation": "Self-throttling."
    },
    {
      "section": "Closed vs open workload model",
      "question": "Closed vs open in one line?",
      "options": ["They are the same model", "Closed fixes users; open fixes arrivals", "Open models have no users", "Closed models have no think time"],
      "correct": 1,
      "explanation": "Interview answer."
    },
    {
      "section": "Closed vs open workload model",
      "question": "Real website traffic behaves more like which model?",
      "options": [
        "Open",
        "Closed",
        "Neither",
        "Baseline"
      ],
      "correct": 0,
      "explanation": "Users arrive regardless of speed."
    },
    {
      "section": "Useful functions and debugging",
      "question": "What does __setProperty do?",
      "options": ["Sets a thread variable", "Logs a message", "Sets a global property", "Creates a timer"],
      "correct": 2,
      "explanation": "Shared value."
    },
    {
      "section": "Useful functions and debugging",
      "question": "What does __V do?",
      "options": ["Prints the version", "Validates JSON", "Evaluates nested names", "Creates a UUID"],
      "correct": 2,
      "explanation": "Dynamic names."
    },
    {
      "section": "Useful functions and debugging",
      "question": "Which function returns the current thread number?",
      "options": [
        "__threadNum",
        "__counter",
        "__time",
        "__P"
      ],
      "correct": 0,
      "explanation": "Thread id."
    },
    {
      "section": "Useful functions and debugging",
      "question": "What does __timeShift do?",
      "options": ["Returns a shifted date", "Delays the requests", "Changes JMeter's timezone", "Measures response time"],
      "correct": 0,
      "explanation": "Date arithmetic."
    },
    {
      "section": "Useful functions and debugging",
      "question": "Which functions evaluate expressions?",
      "options": [
        "__UUID and __Random",
        "__counter and __time",
        "__groovy, __jexl3 and __eval",
        "None"
      ],
      "correct": 2,
      "explanation": "Expression functions."
    },
    {
      "section": "Useful functions and debugging",
      "question": "First step when debugging a new script?",
      "options": [
        "Run 1,000 users",
        "Run 1 user for 1 loop",
        "Disable all assertions",
        "Build the dashboard"
      ],
      "correct": 1,
      "explanation": "Debug small."
    },
    {
      "section": "Useful functions and debugging",
      "question": "Where can you view jmeter.log in the GUI?",
      "options": [
        "The Log Viewer icon",
        "Summary Report",
        "HTTP Defaults",
        "Thread Group"
      ],
      "correct": 0,
      "explanation": "Built-in log viewer."
    },
    {
      "section": "Useful functions and debugging",
      "question": "Which tools show request and response details?",
      "options": [
        "Constant Timer",
        "View Results Tree",
        "CSV Data Set Config",
        "Once Only Controller"
      ],
      "correct": 1,
      "explanation": "Debug listener."
    },
    {
      "section": "Useful functions and debugging",
      "question": "Debug PostProcessor shows what?",
      "options": ["CPU usage of the JMeter process", "Vars and props after a sampler", "Network traffic for the request", "GC logs from the JMeter JVM"],
      "correct": 1,
      "explanation": "Debug data."
    },
    {
      "section": "Hands-on lab: smart scripting with Groovy",
      "question": "Where is the admin token fetched in the lab?",
      "options": [
        "The tearDown group",
        "A listener",
        "A setUp Thread Group",
        "Every request"
      ],
      "correct": 2,
      "explanation": "Once before the test."
    },
    {
      "section": "Hands-on lab: smart scripting with Groovy",
      "question": "How is the admin token shared with the main Thread Group?",
      "options": ["vars.put only, in setUp", "A shared CSV file", "A Timer passing it on", "props.put, then props.get"],
      "correct": 3,
      "explanation": "Properties cross threads."
    },
    {
      "section": "Hands-on lab: smart scripting with Groovy",
      "question": "What does the lab compare after replacing BeanShell with Groovy?",
      "options": ["JMeter's own CPU at 50 users", "Server disk space used", "The report colours", "Number of samplers"],
      "correct": 0,
      "explanation": "Generator overhead."
    },
    {
      "section": "Hands-on lab: smart scripting with Groovy",
      "question": "What arrival rate does the lab use with the Arrivals Thread Group?",
      "options": [
        "500 per second",
        "1 per hour",
        "0",
        "5 arrivals per second"
      ],
      "correct": 3,
      "explanation": "Open model."
    },
    {
      "section": "Hands-on lab: smart scripting with Groovy",
      "question": "What should you note when switching to arrivals?",
      "options": ["Nothing changes at all between models", "How results shift as the app slows", "Errors always vanish with arrivals", "The user count drops as it slows"],
      "correct": 1,
      "explanation": "Open model effect."
    },
    {
      "section": "Thread group types",
      "question": "Which thread group would you use for one-time test data creation?",
      "options": [
        "Ultimate Thread Group",
        "setUp Thread Group",
        "Arrivals Thread Group",
        "Loop Controller"
      ],
      "correct": 1,
      "explanation": "Data prep."
    },
    {
      "section": "Logic controllers in depth",
      "question": "Interleave Controller does what?",
      "options": [
        "Runs all children every time",
        "Runs children randomly forever",
        "Stops the test",
        "Runs one child per iteration in turn"
      ],
      "correct": 3,
      "explanation": "Alternates."
    },
    {
      "section": "Logic controllers in depth",
      "question": "Random Order Controller does what?",
      "options": ["Runs one random child", "Never runs its children", "All children, in random order", "Runs children in reverse"],
      "correct": 2,
      "explanation": "Shuffled order."
    },
    {
      "section": "Logic controllers in depth",
      "question": "Switch Controller selects a child by…",
      "options": [
        "CPU usage",
        "Response time",
        "Name or index",
        "Random only"
      ],
      "correct": 2,
      "explanation": "Switch value."
    },
    {
      "section": "Closed vs open workload model",
      "question": "Free-Form Arrivals Thread Group is an example of which model?",
      "options": [
        "Closed",
        "Baseline",
        "Open",
        "Soak"
      ],
      "correct": 2,
      "explanation": "Arrival based."
    },
    {
      "section": "Thread group types",
      "question": "Concurrency Thread Group is useful for which test?",
      "options": [
        "Step load to find the knee",
        "Single request debug",
        "Data cleanup",
        "Report generation"
      ],
      "correct": 0,
      "explanation": "Stepped concurrency."
    },
    {
      "section": "Logic controllers in depth",
      "question": "Which controller would loop over all products extracted with Match No. -1?",
      "options": [
        "ForEach Controller",
        "If Controller",
        "Runtime Controller",
        "Once Only Controller"
      ],
      "correct": 0,
      "explanation": "Numbered variables."
    },
    {
      "section": "Useful functions and debugging",
      "question": "What does __P read?",
      "options": ["A -J or file property", "A row from a CSV file", "A cookie on the request", "A header on the response"],
      "correct": 0,
      "explanation": "Property."
    },
    {
      "section": "Closed vs open workload model",
      "question": "Which model's throughput is self-limiting under slowdown?",
      "options": [
        "Open",
        "Closed",
        "Neither",
        "Arrivals"
      ],
      "correct": 1,
      "explanation": "Fixed users."
    },
    {
      "section": "Interview questions",
      "question": "An interviewer asks how to keep a fixed arrival rate even when the app slows. What do you use?",
      "options": ["A standard Thread Group", "An Arrivals Thread Group (open)", "A setUp Thread Group", "A 0 ms Constant Timer"],
      "correct": 1,
      "explanation": "Open model."
    },
    {
      "section": "Logic controllers in depth",
      "question": "Once Only Controller vs Loop Controller?",
      "options": ["They're the same thing", "Loop runs children only once", "Once Only repeats forever", "Once per thread vs a set count"],
      "correct": 3,
      "explanation": "Different behaviour."
    },
    {
      "section": "Thread group types",
      "question": "Why use tearDown for cleanup instead of the main group?",
      "options": ["It runs faster", "It records traffic", "It builds reports", "Runs once after the load"],
      "correct": 3,
      "explanation": "Separation."
    },
    {
      "section": "Useful functions and debugging",
      "question": "Why use log.info during debugging?",
      "options": ["Print values to jmeter.log", "Speed up the test", "Fail samples on purpose", "Set global properties"],
      "correct": 0,
      "explanation": "Lightweight debugging."
    },
    {
      "section": "Logic controllers in depth",
      "question": "Transaction Controller is also a logic controller that…",
      "options": ["Repeats its children forever", "Sets properties for the group", "Times a group as one step", "Polls until a condition is met"],
      "correct": 2,
      "explanation": "Business timing."
    },
    {
      "section": "Closed vs open workload model",
      "question": "Under an open model, slow responses lead to what?",
      "options": ["Less load on the server", "Growing concurrency, queueing", "Fewer active users", "No change at all"],
      "correct": 1,
      "explanation": "Arrivals keep coming."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Logic controllers in depth","question":"How many GET /search samples does this plan produce?","options":["6","3","5","8"],"correct":0,"explanation":"The Loop Controller repeats its child 3 times on every pass of the thread, and the thread makes 2 passes, so 2 x 3 = 6.","code":"Thread Group (1 thread, loop count 2)\n  GET /home\n  Loop Controller (loop count 3)\n    GET /search\n  GET /logout"},
    {"section":"Logic controllers in depth","question":"A PostProcessor on POST /order stored status = FAILED. Which requests run next?","options":["GET /receipt, then GET /home","GET /receipt only","GET /home only","Neither; the false condition stops the thread"],"correct":2,"explanation":"The If Controller runs its children only when the condition is true; FAILED is not OK, so GET /receipt is skipped and the thread carries on with GET /home.","code":"POST /order      (JSR223 PostProcessor: vars.put(\"status\", \"FAILED\"))\nIf Controller\n  Condition: ${__groovy(vars.get(\"status\") == \"OK\")}\n  Interpret condition as variable expression: ticked\n    GET /receipt\nGET /home"},
    {"section":"Logic controllers in depth","question":"The status responses come back PENDING, PENDING, COMPLETE. How many status requests are sent?","options":["2","3","4","10"],"correct":1,"explanation":"The loop repeats until the condition fails; after the third response orderStatus is COMPLETE, so the next check is false and no fourth request is sent.","code":"Before the loop: tries = 0, orderStatus = NEW\nWhile Controller\n  Condition: ${__groovy(vars.get(\"orderStatus\") != \"COMPLETE\" && (vars.get(\"tries\") as int) < 10)}\n    GET /orders/${orderId}/status     -> JSON Extractor: orderStatus\n    JSR223 PostProcessor: tries + 1"},
    {"section":"Logic controllers in depth","question":"The order never reaches COMPLETE. How many status requests are sent?","options":["9","11","Unlimited, until the test ends","10"],"correct":3,"explanation":"The checks pass for tries = 0 to 9, so 10 requests are sent; after the tenth, tries is 10 and 10 < 10 is false.","code":"Before the loop: tries = 0, orderStatus = NEW\nWhile Controller\n  Condition: ${__groovy(vars.get(\"orderStatus\") != \"COMPLETE\" && (vars.get(\"tries\") as int) < 10)}\n    GET /orders/${orderId}/status     -> JSON Extractor: orderStatus\n    JSR223 PostProcessor: tries + 1"},
    {"section":"Logic controllers in depth","question":"Which requests does this ForEach Controller send?","options":["Only GET /product/p10","One of p10, p11 or p12, picked at random","GET /product/p10, then p11, then p12","GET /product/p10, p11, p12 and then /product/3"],"correct":2,"explanation":"The ForEach Controller loops over productId_1 to productId_N, giving each value to pid in turn; the matchNr count is not one of the items.","code":"Extractor with Match No. -1 created:\n  productId_1 = p10, productId_2 = p11, productId_3 = p12, productId_matchNr = 3\nForEach Controller\n  Input variable prefix: productId\n  Output variable name: pid\n    GET /product/${pid}"},
    {"section":"Logic controllers in depth","question":"A browse section must keep repeating for 5 minutes, however many passes that takes. Which controller fits?","options":["Runtime Controller","Loop Controller","ForEach Controller","If Controller"],"correct":0,"explanation":"The Runtime Controller time-boxes its children; a Loop Controller repeats a fixed number of times and ForEach loops over a set of variables."},
    {"section":"Logic controllers in depth","question":"Which controllers fit these needs, in order: poll until COMPLETE; run a block exactly 3 times; visit every extracted ID?","options":["Loop, While, ForEach","While, ForEach, Loop","If, Loop, ForEach","While, Loop, ForEach"],"correct":3,"explanation":"While repeats until a condition fails (polling), Loop repeats a fixed number of times, and ForEach loops over var_1 to var_N."},
    {"section":"Logic controllers in depth","question":"One of the 4 users has role admin. How many samples does this plan produce in total?","options":["25","29","40","9"],"correct":1,"explanation":"4 logins + 4 x 5 GET /items (20) + 5 GET /admin for the one admin user = 29.","code":"Thread Group (4 threads, loop count 1)\n  POST /login\n  Loop Controller (loop count 5)\n    GET /items\n    If Controller: ${__groovy(vars.get(\"role\") == \"admin\")}\n      GET /admin"},
    {"section":"Logic controllers in depth","question":"The extractor found no products this time. How many times does GET /product run?","options":["0","1, with the literal text ${pid}","1, with the default value","It throws an error and stops the thread"],"correct":0,"explanation":"The ForEach Controller loops over productId_1 to productId_N; with no matches there is nothing to loop over, so it goes straight on to GET /basket.","code":"Extractor result: productId_matchNr = 0 (no productId_1 or later)\nForEach Controller\n  Input variable prefix: productId\n  Output variable name: pid\n    GET /product/${pid}\nGET /basket"},
    {"section":"Logic controllers in depth","question":"No extractor ever set status for this user. What happens at the If Controller?","options":["GET /receipt runs, as the check is skipped","The thread stops with an error on null","GET /receipt is skipped; GET /home runs","Both run, then the condition is logged"],"correct":2,"explanation":"vars.get returns null for a missing variable, and null == \"OK\" is false, so the children are skipped.","code":"If Controller\n  Condition: ${__groovy(vars.get(\"status\") == \"OK\")}\n  Interpret condition as variable expression: ticked\n    GET /receipt\nGET /home"},
    {"section":"Thread group types","question":"What is wrong with this plan?","options":["Nothing; setUp and tearDown can do either job","Creation and cleanup are swapped between setUp and tearDown","The main group should create the accounts","Test data should be made by an Arrivals Thread Group"],"correct":1,"explanation":"setUp groups prepare data before the test and tearDown groups clean up after it; here the accounts only appear after the load has finished.","code":"setUp Thread Group (1 thread):     DELETE /api/test-data\nThread Group (50 users, 30 min):   shop flow using the test accounts\ntearDown Thread Group (1 thread):  POST /api/test-data (create 100 accounts)\nFirst run result: every login in the shop flow fails with 401\nLast step of the run: the tearDown group creates 100 accounts"},
    {"section":"Thread group types","question":"How many users run at each step of this thread group?","options":["100 from the start, held for 20 minutes","10, 20, 30 and so on up to 100","4 at first, then 100 once the ramp ends","25, 50, 75, then 100"],"correct":3,"explanation":"The Concurrency Thread Group reaches its target in steps; 100 users in 4 equal steps means 25 more users per step.","code":"Concurrency Thread Group (plugin)\n  Target Concurrency: 100\n  Ramp Up Time (min): 10\n  Ramp-Up Steps Count: 4\n  Hold Target Rate Time (min): 20"},
    {"section":"Thread group types","question":"One thread group must produce this schedule. Which type fits?","options":["Standard Thread Group","Concurrency Thread Group","Ultimate Thread Group","setUp Thread Group"],"correct":2,"explanation":"The Ultimate Thread Group (plugin) allows a fully custom schedule; the Concurrency Thread Group only climbs to its target in steps.","code":"Required load:\n  0 to 10 min    100 users\n  10 to 12 min   300 users (burst)\n  12 to 20 min   100 users\n  20 to 21 min   ramp down to 0"},
    {"section":"Thread group types","question":"Which thread group type from the lesson is NOT a plugin?","options":["setUp Thread Group","Concurrency Thread Group","Ultimate Thread Group","Arrivals Thread Group"],"correct":0,"explanation":"Standard, setUp and tearDown thread groups are built in; Concurrency, Ultimate and Arrivals come from plugins."},
    {"section":"Thread group types","question":"How many samples does this Standard Thread Group produce?","options":["6","30","20","60"],"correct":3,"explanation":"Each of the 10 users runs the 2 samplers on each of 3 loops: 10 x 3 x 2 = 60; ramp-up only spreads out the start times.","code":"Thread Group\n  Number of Threads (users): 10\n  Ramp-up period (seconds): 10\n  Loop Count: 3\n  Samplers: GET /home, GET /search"},
    {"section":"Thread group types","question":"Which statement about thread group types is false?","options":["The Ultimate Thread Group allows a fully custom schedule","The Concurrency Thread Group fixes the arrivals per second","The setUp Thread Group prepares data before the test","The Standard Thread Group uses fixed users with ramp-up"],"correct":1,"explanation":"The Concurrency Thread Group reaches a target number of users in steps; fixed arrivals per second is the Arrivals Thread Group's open model."},
    {"section":"Closed vs open workload model","question":"The app slows, and one flow now takes about 12 s instead of 4 s. What happens?","options":["Still 5 per second, so about 3x as many users are active","Arrivals drop, so about 20 users stay active","Arrivals rise to 15 per second to keep up","The plugin stops new arrivals until flows end"],"correct":0,"explanation":"In an open model the arrival rate stays fixed whatever the server does, so slower flows overlap more and work queues up, which is what this model exposes.","code":"Arrivals Thread Group (plugin)\n  Target Rate (arrivals/sec): 5\n  Ramp Up Time (min): 1\n  Hold Target Rate Time (min): 10\nEach arrival runs: login, search, logout (about 4 s when healthy)"},
    {"section":"Closed vs open workload model","question":"Why did throughput fall in this test?","options":["Users left the test after the first minute","JMeter throttled the rate to protect the server","Each user waits for its slow reply, so fewer requests start","Failed requests were removed from the count"],"correct":2,"explanation":"In a closed model a fixed number of users loop, so when each response takes longer they send less often and the load drops.","code":"Closed model: 100 users looping, no think time\nMinute  Avg response  Throughput\n1       0.5 s         200 req/s\n10      2.0 s         50 req/s\nErrors: 0%"},
    {"section":"Closed vs open workload model","question":"Under an open model at a fixed arrival rate, response time rises from 0.5 s to 2 s. What happens to the requests in progress?","options":["They fall, as the arrival rate drops with the slowdown","They grow, as arrivals keep coming while each takes longer","They stay the same, as the number of users is fixed","They drop to zero until the server recovers"],"correct":1,"explanation":"Open arrivals stay fixed whatever the server does, so slower responses pile up as queueing, just as real traffic would."},
    {"section":"Closed vs open workload model","question":"Which statement about workload models is false?","options":["An open model keeps the arrival rate fixed","A closed model has a fixed number of looping users","An open model exposes queueing the way real traffic does","A closed model keeps arrivals per second fixed when slow"],"correct":3,"explanation":"In a closed model the load drops when the server slows, because the fixed users wait for their responses; fixed arrivals are the open model."},
    {"section":"Closed vs open workload model","question":"Visitors reach a public site from ads at about 30 per second, whether pages are fast or slow. Which setup mirrors this?","options":["A Standard Thread Group with 30 users looping","A Concurrency Thread Group with a target of 30","An Arrivals Thread Group at 30 arrivals per second","A setUp Thread Group with 30 threads"],"correct":2,"explanation":"Arrivals that don't depend on the server's speed are an open model, which the Arrivals Thread Group provides; 30 looping users would slow down with the app."},
    {"section":"Closed vs open workload model","question":"The same slowdown is injected at minute 5 in two tests. Which test used an open model?","options":["Test B","Test A","Both","Neither"],"correct":0,"explanation":"Test B kept its rate while active users grew, which is a fixed arrival rate; Test A kept 50 users and its rate dropped, the closed pattern.","code":"Test A   minute 4: 100 req/s   minute 6: 40 req/s\n         active users: 50 -> 50\nTest B   minute 4: 100 req/s   minute 6: 100 req/s\n         active users: 20 -> 75\nSame app build, same slowdown in both tests"},
    {"section":"Closed vs open workload model","question":"Which workload model does this thread group run?","options":["Open: 50 new arrivals every second","Open: 50 new users every 120 seconds","Closed: 50 users who each run once","Closed: 50 fixed users looping for 30 minutes"],"correct":3,"explanation":"A Standard Thread Group has a fixed number of users who loop until the duration ends, which is the closed model.","code":"Thread Group\n  Number of Threads (users): 50\n  Ramp-up period (seconds): 120\n  Loop Count: Infinite\n  Duration (seconds): 1800"},
    {"section":"Closed vs open workload model","question":"20 users loop with no think time. A flow took 4 s; now it takes 10 s. How many flows per second start now?","options":["5","2","10","0.5"],"correct":1,"explanation":"Each user starts one flow every 10 s, so 20 users start 2 per second, down from 5; in a closed model the load drops as the app slows."},
    {"section":"Useful functions and debugging","question":"Which path is requested?","options":["/product/p11","/product/productId_2","/product/${productId_2}","/product/p10"],"correct":0,"explanation":"__V builds the name productId_2 from the nested ${i} and then reads that variable, giving p11.","code":"productId_1 = p10\nproductId_2 = p11\ni = 2\nRequest path: /product/${__V(productId_${i})}\nFunction used: __V (nested variable names)"},
    {"section":"Useful functions and debugging","question":"Where do lines like these come from, and where can you read them in the GUI?","options":["The Response tab of View Results Tree","A Debug Sampler, shown in the Summary Report","log.info calls, in jmeter.log via the Log Viewer icon","The RegExp Tester, shown in View Results Tree"],"correct":2,"explanation":"log.info output goes to jmeter.log, which the GUI opens with the Log Viewer icon; here it also shows status turning null from the third try.","code":"2026-12-12 10:01:02 INFO JSR223 PostProcessor: status=PENDING tries=1\n2026-12-12 10:01:04 INFO JSR223 PostProcessor: status=PENDING tries=2\n2026-12-12 10:01:06 INFO JSR223 PostProcessor: status=null tries=3\n2026-12-12 10:01:08 INFO JSR223 PostProcessor: status=null tries=4\n2026-12-12 10:01:10 INFO JSR223 PostProcessor: status=null tries=5"},
    {"section":"Useful functions and debugging","question":"With status = OK and tries = 3, which of these expressions are true?","options":["A only","A and B","A, B and C","A, B and D"],"correct":1,"explanation":"A matches exactly and 3 < 5 is true; C fails because the comparison is case-sensitive, and 3 > 3 is false.","code":"A: ${__groovy(vars.get(\"status\") == \"OK\")}\nB: ${__groovy((vars.get(\"tries\") as int) < 5)}\nC: ${__groovy(vars.get(\"status\") == \"ok\")}\nD: ${__groovy((vars.get(\"tries\") as int) > 3)}\nVariables: status = OK, tries = 3"},
    {"section":"Useful functions and debugging","question":"You want to try a JSONPath against a real response before adding the extractor. Where?","options":["The Debug Sampler's output tab","The Log Viewer panel in the GUI","The Debug PostProcessor","View Results Tree, in its JSON tester"],"correct":3,"explanation":"View Results Tree has the RegExp and JSON testers for trying patterns and paths on real responses."},
    {"section":"Useful functions and debugging","question":"Which pair of functions from the lesson writes a property and reads it back?","options":["__V and __counter","__time and __timeShift","__setProperty and __property","__threadNum and __eval"],"correct":2,"explanation":"__setProperty writes a property and __property reads one; properties are shared across threads, unlike variables."},
    {"section":"Useful functions and debugging","question":"Which element puts the current variables into View Results Tree as a sample of its own?","options":["The Debug Sampler","The Log Viewer","The RegExp tester","The Runtime Controller"],"correct":0,"explanation":"The Debug Sampler (and the Debug PostProcessor) show variables in View Results Tree; the Log Viewer shows jmeter.log."},
    {"section":"Useful functions and debugging","question":"Which list is the lesson's debugging toolkit?","options":["Summary Report, Aggregate Report and the HTML dashboard","Constant Timer, Runtime Controller and the Loop Controller","__counter, __threadNum and __timeShift used together","View Results Tree, Debug Sampler or PostProcessor, log.info"],"correct":3,"explanation":"The toolkit is View Results Tree with its testers, the Debug Sampler and PostProcessor, and log.info output in jmeter.log, used on a 1-user, 1-loop run first."},
    {"section":"Hands-on lab: smart scripting with Groovy","question":"The order gets stuck in status FAILED. What does this poller do?","options":["Stops at once, as FAILED is a final status","Polls forever, since there is no try limit","Stops after 10 tries, the lab's default","Sends one request, then skips the loop"],"correct":1,"explanation":"FAILED is not COMPLETE, so the condition stays true; the lab adds \"or 10 tries pass\" so the poll is bounded.","code":"While Controller\n  Condition: ${__groovy(vars.get(\"orderStatus\") != \"COMPLETE\")}\n    GET /orders/${orderId}/status    -> JSON Extractor: orderStatus\n    Constant Timer: 2000 ms\nOrder status from now on: FAILED"},
    {"section":"Hands-on lab: smart scripting with Groovy","question":"Which While condition matches the lab's \"until COMPLETE or 10 tries pass\"?","options":["status != \"COMPLETE\" && tries < 10","status != \"COMPLETE\" || tries < 10","status == \"COMPLETE\" && tries < 10","status != \"COMPLETE\" && tries > 10"],"correct":0,"explanation":"The loop keeps going only while the status is not COMPLETE and fewer than 10 tries are done; with || it would ignore the try limit until COMPLETE."},
    {"section":"Hands-on lab: smart scripting with Groovy","question":"In the lab's JSR223 Assertion, what response time limit is checked?","options":["200 ms","1,000 ms","2,000 ms","5,000 ms"],"correct":2,"explanation":"Step 4 checks a JSON field and a response time under 2,000 ms."},
    {"section":"Hands-on lab: smart scripting with Groovy","question":"In the lab, which element generates the body with a random quantity, today's date and a UUID?","options":["A JSR223 PostProcessor","A JSR223 PreProcessor","A JSR223 Assertion","A Debug Sampler"],"correct":1,"explanation":"The body must exist before the request is sent, so it is built in a JSR223 PreProcessor (step 3)."},
    {"section":"Hands-on lab: smart scripting with Groovy","question":"Every request in the main group sends \"Bearer null\". What fixes it?","options":["Add a timer so setUp finishes before the main group","Use vars.putObject in setUp instead of vars.put","Move the JSON Extractor into the main group's PreProcessor","Use props.put in setUp and props.get in the main group"],"correct":3,"explanation":"Variables belong to one thread and the main group runs in other threads, so the lab stores the token with props.put and reads it back with props.get.","code":"setUp Thread Group (1 thread)\n  POST /login   -> JSON Extractor: token\n  JSR223 PostProcessor: vars.put(\"adminToken\", vars.get(\"token\"))\nThread Group (20 threads)\n  GET /api/orders\n    JSR223 PreProcessor: header \"Bearer \" + vars.get(\"adminToken\")"},
    {"section":"Interview questions","question":"Why did this test miss the problem that production hit?","options":["The test had too few users to find anything","Error rate 0% proves the timeouts were caused elsewhere","Load fell as the app slowed, which hid the queueing","Throughput fell because JMeter ran out of threads"],"correct":2,"explanation":"A closed model's fixed users slow down with the app, so the rate drops; real traffic keeps arriving, which an open model would have shown.","code":"Load test, closed model, 200 users:\n  p95 rose from 0.8 s to 4 s at minute 20\n  throughput fell from 250 to 50 req/s\n  error rate 0%\nProduction next day, same traffic: queue timeouts"},
    {"section":"Interview questions","question":"In which element type is prev still the previous sampler's result, not the current response?","options":["PreProcessor","PostProcessor","Assertion","Listener"],"correct":0,"explanation":"A PreProcessor runs before its sampler, so prev is the previous sampler's result; the current response exists from PostProcessors onward."},
    {"section":"Interview questions","question":"What do these two scripts log?","options":["pre 200, post 200","pre 302, post 302","pre null, post 200","pre 302, post 200"],"correct":3,"explanation":"The PreProcessor runs before GET /orders, so prev is still the login result; the PostProcessor sees GET /orders' own response.","code":"Previous request in this thread: POST /login (returned 302)\nHTTP Request: GET /orders (returns 200)\n  JSR223 PreProcessor:  log.info(\"pre \" + prev.getResponseCode())\n  JSR223 PostProcessor: log.info(\"post \" + prev.getResponseCode())\nBoth scripts run in the same thread, for the same GET /orders"},
    {"section":"Interview questions","question":"Which answer best explains why an open model exposes queueing?","options":["It adds more threads to every sampler","New arrivals keep coming while requests take longer","It turns off think time between steps","It retries failed requests until they pass"],"correct":1,"explanation":"Arrivals per second stay fixed whatever the server does, so when responses slow, work piles up, as with real traffic."},
  ] as SeedQuestion[]).map(retireAt([11,20,21,28,29,31,34,36,37,38,39,41,46,47,49])),
};
