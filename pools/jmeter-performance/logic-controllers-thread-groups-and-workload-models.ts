import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "logic-controllers-thread-groups-and-workload-models",
  "idPrefix": "jm.logic",
  "questions": [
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
    }
  ]
};
