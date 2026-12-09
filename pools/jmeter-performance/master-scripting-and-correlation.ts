import type { MasterPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "jmeter-performance",
  "domain": "scripting-and-correlation",
  "idPrefix": "jm.m.script",
  "questions": [
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Correlation",
      "question": "Login works when replayed once, then fails with 'invalid token'. Likely cause?",
      "options": [
        "Too few listeners",
        "A dynamic token was hard-coded and not correlated",
        "Timers too long",
        "Heap too large"
      ],
      "correct": 1,
      "explanation": "Correlation."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Correlation",
      "question": "What does correlation mean in JMeter?",
      "options": [
        "Comparing two scripts",
        "Capturing a dynamic value from one response and reusing it in later requests",
        "Graphing results",
        "Running workers"
      ],
      "correct": 1,
      "explanation": "Definition."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Correlation",
      "question": "How do you find values that need correlation?",
      "options": [
        "Guess",
        "Increase users",
        "Read the JMX only",
        "Record twice and compare which values change"
      ],
      "correct": 3,
      "explanation": "Diff recordings."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Correlation",
      "question": "Which values commonly need correlation?",
      "options": [
        "Static image names",
        "Session IDs, CSRF tokens, view states, order IDs",
        "Hostnames",
        "Font sizes"
      ],
      "correct": 1,
      "explanation": "Dynamic."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Correlation",
      "question": "Where is a captured value stored?",
      "options": [
        "In a JMeter variable such as ${token}",
        "In the HTML report",
        "In a timer",
        "In JVM flags"
      ],
      "correct": 0,
      "explanation": "Variables."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Extractors",
      "question": "Which extractor fits a JSON API response?",
      "options": [
        "Boundary Extractor only",
        "XPath for HTML",
        "CSS for JSON",
        "JSON Extractor"
      ],
      "correct": 3,
      "explanation": "JSON."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Extractors",
      "question": "JSON path to get id from {\"order\":{\"id\":42}}?",
      "options": [
        "order->id",
        "//order/id",
        "$.order.id",
        "#order.id"
      ],
      "correct": 2,
      "explanation": "JSONPath."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Extractors",
      "question": "Which extractor uses left and right text boundaries without regex?",
      "options": [
        "JSON Extractor",
        "XPath Extractor",
        "Boundary Extractor",
        "Regex only"
      ],
      "correct": 2,
      "explanation": "Simple boundaries."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Extractors",
      "question": "Which extractor selects HTML elements with selectors like input[name=csrf]?",
      "options": [
        "JSON Extractor",
        "Boundary only",
        "CSS Selector Extractor",
        "XPath2 for JSON"
      ],
      "correct": 2,
      "explanation": "HTML."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Extractors",
      "question": "Match No. 0 in an extractor means what?",
      "options": [
        "Pick a random match",
        "First match",
        "Last match",
        "No match"
      ],
      "correct": 0,
      "explanation": "Random."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Extractors",
      "question": "Match No. -1 means what?",
      "options": [
        "First only",
        "Random",
        "Error",
        "Extract all matches into var_1, var_2… and var_matchNr"
      ],
      "correct": 3,
      "explanation": "All matches."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Extractors",
      "question": "Why set a default value like NOT_FOUND?",
      "options": [
        "Required",
        "To speed up",
        "To hide errors",
        "To spot failed extractions easily"
      ],
      "correct": 3,
      "explanation": "Debugging."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Extractors",
      "question": "Extractor placed at Thread Group level runs after which samplers?",
      "options": [
        "Only the first",
        "Every sampler in scope, which can overwrite the variable",
        "None",
        "Only listeners"
      ],
      "correct": 1,
      "explanation": "Scope pitfall."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Regex essentials for JMeter",
      "question": "Regex to capture the token in name=\"csrf\" value=\"abc123\"?",
      "options": [
        "name=csrf value=*",
        "(csrf)",
        "name=\"csrf\" value=\"(.+?)\"",
        "value=.*"
      ],
      "correct": 2,
      "explanation": "Lazy group."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Regex essentials for JMeter",
      "question": "Why use .+? instead of .+?",
      "options": [
        "Greedy is safer",
        "No difference",
        ".+? is invalid",
        "Lazy matching stops at the first closing quote"
      ],
      "correct": 3,
      "explanation": "Lazy vs greedy."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Regex essentials for JMeter",
      "question": "Template $1$ in Regex Extractor refers to what?",
      "options": [
        "The whole page",
        "Match number 1",
        "The first capture group",
        "Variable 1"
      ],
      "correct": 2,
      "explanation": "Groups."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Regex essentials for JMeter",
      "question": "How do you match a literal dot in regex?",
      "options": [
        ".",
        "*.",
        "dot",
        "\\."
      ],
      "correct": 3,
      "explanation": "Escape."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Regex essentials for JMeter",
      "question": "Which regex matches digits only?",
      "options": [
        "\\w+",
        "\\d+",
        ".*",
        "\\s+"
      ],
      "correct": 1,
      "explanation": "Digits."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Regex essentials for JMeter",
      "question": "Field to apply regex to response headers?",
      "options": [
        "Body only",
        "URL only",
        "Field to check: Response Headers",
        "Cannot"
      ],
      "correct": 2,
      "explanation": "Headers."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Groovy: extract in code with clear failures",
      "question": "Groovy: get the response body in a JSR223 PostProcessor?",
      "options": [
        "vars.body",
        "ctx.response",
        "prev.getResponseDataAsString()",
        "log.body"
      ],
      "correct": 2,
      "explanation": "Body."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Groovy: extract in code with clear failures",
      "question": "Groovy: parse JSON?",
      "options": [
        "JSON.parse(body)",
        "json.load(body)",
        "new groovy.json.JsonSlurper().parseText(body)",
        "body.toJson()"
      ],
      "correct": 2,
      "explanation": "JsonSlurper."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Groovy: extract in code with clear failures",
      "question": "Groovy: mark the sample failed if token is missing?",
      "options": [
        "vars.fail()",
        "log.fail()",
        "ctx.stop",
        "prev.setSuccessful(false); prev.setResponseMessage('token missing')"
      ],
      "correct": 3,
      "explanation": "Clear failure.",
      "code": "if (!token) {\n  prev.setSuccessful(false)\n  prev.setResponseMessage(\"token missing\")\n}"
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Groovy: extract in code with clear failures",
      "question": "Groovy: store the token for later requests?",
      "options": [
        "props.token = token",
        "vars.put('token', token)",
        "log.put(token)",
        "ctx.token"
      ],
      "correct": 1,
      "explanation": "Thread variable."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Groovy: pick a random match",
      "question": "Groovy: pick a random product id from a list ids?",
      "options": [
        "ids[new Random().nextInt(ids.size())]",
        "ids.random",
        "ids[ids.size()]",
        "random(ids)"
      ],
      "correct": 0,
      "explanation": "Random index."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Groovy: pick a random match",
      "question": "Why pick a random product instead of the first?",
      "options": [
        "First is invalid",
        "Required",
        "Faster",
        "Spreads load realistically and avoids cache bias"
      ],
      "correct": 3,
      "explanation": "Realism."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Interview questions",
      "question": "Interviewer: how do you debug a failed correlation?",
      "options": [
        "Run 1000 users",
        "Use Debug Sampler and View Results Tree with 1 user to check the extracted value",
        "Disable assertions",
        "Rewrite in another tool"
      ],
      "correct": 1,
      "explanation": "Debug."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Interview questions",
      "question": "Interviewer: JSON Extractor vs Regex — when do you pick each?",
      "options": [
        "Regex always",
        "JSON for HTML",
        "Same",
        "JSON Extractor for JSON; regex for text or HTML when no structured option fits"
      ],
      "correct": 3,
      "explanation": "Right tool."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Interview questions",
      "question": "Interviewer: what is a CSRF token and why correlate it?",
      "options": [
        "A per-session anti-forgery value the server checks; hard-coding it fails",
        "A static header",
        "A cookie name only",
        "A password"
      ],
      "correct": 0,
      "explanation": "Security token."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Interview questions",
      "question": "Interviewer: how do you correlate a value from a redirect Location header?",
      "options": [
        "Regex Extractor on Response Headers",
        "JSON Extractor on body",
        "Timer",
        "Listener"
      ],
      "correct": 0,
      "explanation": "Headers."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Correlation",
      "question": "A view state value changes every page. What do you do?",
      "options": [
        "Hard-code it",
        "Extract it from each response and send it in the next request",
        "Delete it",
        "Ignore it"
      ],
      "correct": 1,
      "explanation": "Correlate each step."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Parameterization",
      "question": "All 200 threads log in as the same user and the server locks the account. Fix?",
      "options": [
        "Feed unique users from a CSV Data Set Config",
        "Add more timers",
        "Use GUI mode",
        "Remove the login"
      ],
      "correct": 0,
      "explanation": "Unique data."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Parameterization",
      "question": "CSV Data Set Config 'Variable Names' 'user,pass' gives which variables?",
      "options": [
        "${user} and ${pass}",
        "${csv1} and ${csv2}",
        "${line}",
        "${col}"
      ],
      "correct": 0,
      "explanation": "Columns."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Parameterization",
      "question": "Sharing mode 'All threads' means what?",
      "options": [
        "Each thread reads the whole file",
        "Only thread 1 reads",
        "Each row is handed out once across all threads in order",
        "Rows are random"
      ],
      "correct": 2,
      "explanation": "Shared reading."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Parameterization",
      "question": "'Recycle on EOF = False' and 'Stop thread on EOF = True' do what?",
      "options": [
        "Loop forever",
        "Repeat rows",
        "Each row is used once, then threads stop",
        "Error at start"
      ],
      "correct": 2,
      "explanation": "Unique use."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Parameterization",
      "question": "Which function generates a random number between 1 and 100?",
      "options": [
        "${__Rand(100)}",
        "${random}",
        "${__Num(1-100)}",
        "${__Random(1,100)}"
      ],
      "correct": 3,
      "explanation": "Random function."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Parameterization",
      "question": "Which function gives a unique-looking value for each request?",
      "options": [
        "${__time}",
        "${__P}",
        "${__V}",
        "${__UUID()}"
      ],
      "correct": 3,
      "explanation": "UUID."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Parameterization",
      "question": "Which function gives a formatted date?",
      "options": [
        "${__date}",
        "${now}",
        "${__time(yyyy-MM-dd)}",
        "${__Today}"
      ],
      "correct": 2,
      "explanation": "Time function."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Parameterization",
      "question": "Where should CSV files sit for distributed runs?",
      "options": [
        "Only on the controller",
        "In the JTL",
        "In the HTML report",
        "On every worker at the same path"
      ],
      "correct": 3,
      "explanation": "Workers read locally."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Parameterization",
      "question": "Why avoid production personal data in CSVs?",
      "options": [
        "It's slower",
        "CSV can't hold it",
        "Privacy and compliance risks",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Data safety."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Think time and pacing",
      "question": "Users wait about 3-7 s between pages. Which timer models this?",
      "options": [
        "Uniform Random Timer (constant 3000 + random 4000)",
        "No timer",
        "Synchronizing Timer",
        "Constant 0"
      ],
      "correct": 0,
      "explanation": "Random think time."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Think time and pacing",
      "question": "Which timer releases many threads at the same instant?",
      "options": [
        "Constant Timer",
        "Gaussian Timer",
        "Uniform Random",
        "Synchronizing Timer"
      ],
      "correct": 3,
      "explanation": "Spike at once."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Think time and pacing",
      "question": "Which timer targets a fixed throughput (samples per minute)?",
      "options": [
        "Constant Timer",
        "Synchronizing Timer",
        "Constant Throughput Timer",
        "Gaussian Timer"
      ],
      "correct": 2,
      "explanation": "Throughput target."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Think time and pacing",
      "question": "What is pacing?",
      "options": [
        "The ramp-up",
        "The test duration",
        "Controlling time between iterations so each user runs at a set rate",
        "Heap size"
      ],
      "correct": 2,
      "explanation": "Iteration rate."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Think time and pacing",
      "question": "Constant Throughput Timer value is in which unit?",
      "options": [
        "Per second",
        "Per hour",
        "Samples per minute",
        "Per day"
      ],
      "correct": 2,
      "explanation": "Per minute."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Think time and pacing",
      "question": "Why is zero think time unrealistic?",
      "options": [
        "It crashes JMeter",
        "Timers are mandatory",
        "Real users read and type between requests",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Realism."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Test design in JMeter",
      "question": "Good naming for samplers?",
      "options": [
        "Random names",
        "Raw URLs only",
        "Numbered business steps like 01_Home, 02_Search",
        "Blank"
      ],
      "correct": 2,
      "explanation": "Readable reports."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Test design in JMeter",
      "question": "Why use variables for host and port?",
      "options": [
        "Required",
        "To switch environments without editing every sampler",
        "To slow tests",
        "Hide errors"
      ],
      "correct": 1,
      "explanation": "Reuse."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Test design in JMeter",
      "question": "Why modularise with Test Fragments and Module Controllers?",
      "options": [
        "Reuse common flows like login across tests",
        "Faster CPU",
        "Required by Java",
        "Fewer results"
      ],
      "correct": 0,
      "explanation": "Reuse."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Test design in JMeter",
      "question": "Every key step should have what?",
      "options": [
        "A listener",
        "A timer only",
        "An assertion that proves the right page came back",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Validation."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Test design in JMeter",
      "question": "Where should environment settings like base URL live?",
      "options": [
        "Hard-coded in each sampler",
        "In the HTML report",
        "User Defined Variables or properties",
        "In the CSV of users"
      ],
      "correct": 2,
      "explanation": "Config."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Hands-on lab: end-to-end shop flow, fully correlated",
      "question": "Lab flow order?",
      "options": [
        "Checkout, home, login",
        "Home, login, search, add to cart, checkout",
        "Random order",
        "Only login"
      ],
      "correct": 1,
      "explanation": "Journey."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Hands-on lab: end-to-end shop flow, fully correlated",
      "question": "Which value is passed from add-to-cart to checkout?",
      "options": [
        "The page title",
        "The font",
        "Nothing",
        "The cart or order ID"
      ],
      "correct": 3,
      "explanation": "Correlation."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Hands-on lab: end-to-end shop flow, fully correlated",
      "question": "How do you prove the lab is correct with many users?",
      "options": [
        "The run is fast",
        "Each user's checkout shows its own order and no errors",
        "No assertions",
        "Only one user tested"
      ],
      "correct": 1,
      "explanation": "Validation."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Hands-on lab: end-to-end shop flow, fully correlated",
      "question": "Search term should come from where?",
      "options": [
        "Hard-coded 'test'",
        "Random bytes",
        "The report",
        "A CSV of realistic search terms"
      ],
      "correct": 3,
      "explanation": "Data."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Interview questions",
      "question": "Interviewer: how do you parameterise login for 500 users?",
      "options": [
        "One user",
        "Random strings",
        "CSV Data Set Config with 500 unique users, shared across threads",
        "Hard-coded headers"
      ],
      "correct": 2,
      "explanation": "Unique users."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Interview questions",
      "question": "Interviewer: difference between think time and pacing?",
      "options": [
        "Same",
        "Think time is the pause between steps; pacing controls time between iterations",
        "Pacing is ramp-up",
        "Think time is heap"
      ],
      "correct": 1,
      "explanation": "Classic."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Interview questions",
      "question": "Interviewer: how do you keep CSV rows unique across distributed workers?",
      "options": [
        "Split the file so each worker gets different rows",
        "Same file everywhere",
        "Random only",
        "Not possible"
      ],
      "correct": 0,
      "explanation": "Split data."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Interview questions",
      "question": "Interviewer: when do you use Synchronizing Timer?",
      "options": [
        "Always",
        "For soak tests",
        "When you need many users hitting a step at the same moment",
        "Never"
      ],
      "correct": 2,
      "explanation": "Spike."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Parameterization",
      "question": "CSV row has commas inside a field. What setting helps?",
      "options": [
        "Allow quoted data",
        "Recycle on EOF",
        "Ignore first line",
        "Sharing mode"
      ],
      "correct": 0,
      "explanation": "Quoted fields."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Parameterization",
      "question": "CSV has a header row. What do you do?",
      "options": [
        "Delete all rows",
        "Nothing works",
        "Set 'Ignore first line' to true (or leave Variable Names empty to use it)",
        "Use XML"
      ],
      "correct": 2,
      "explanation": "Header."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy vs BeanShell",
      "question": "Why prefer Groovy over BeanShell in JMeter?",
      "options": [
        "Groovy compiles and caches scripts, so it's much faster",
        "BeanShell is newer",
        "Groovy is slower but nicer",
        "No difference"
      ],
      "correct": 0,
      "explanation": "Performance."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy vs BeanShell",
      "question": "Which setting lets JSR223 cache compiled scripts?",
      "options": [
        "Use BeanShell",
        "Disable JSR223",
        "Increase timers",
        "'Cache compiled script if available' ticked"
      ],
      "correct": 3,
      "explanation": "Caching."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy vs BeanShell",
      "question": "Why avoid ${var} inside Groovy script text?",
      "options": [
        "It's invalid Groovy",
        "It breaks compiled script caching; use vars.get('var')",
        "Faster",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Caching pitfall."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Objects available in JSR223",
      "question": "What does vars hold?",
      "options": [
        "Thread-local JMeter variables",
        "Global properties",
        "The log",
        "The response"
      ],
      "correct": 0,
      "explanation": "Per thread."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Objects available in JSR223",
      "question": "What does props hold?",
      "options": [
        "Per-thread variables",
        "Response body",
        "Log file",
        "JMeter properties shared across all threads"
      ],
      "correct": 3,
      "explanation": "Global."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Objects available in JSR223",
      "question": "What does ctx give you?",
      "options": [
        "CSV data",
        "The JMeterContext: thread number, current sampler, previous result",
        "Heap size",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Context."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Objects available in JSR223",
      "question": "What does log do?",
      "options": [
        "Writes to the response",
        "Sends HTTP",
        "Stops threads",
        "Writes messages to jmeter.log"
      ],
      "correct": 3,
      "explanation": "Logging."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Objects available in JSR223",
      "question": "In a PreProcessor, which object is the request about to run?",
      "options": [
        "prev",
        "props",
        "sampler",
        "log"
      ],
      "correct": 2,
      "explanation": "Current sampler."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Objects available in JSR223",
      "question": "Groovy: get the current thread number?",
      "options": [
        "ctx.getThreadNum()",
        "vars.thread",
        "props.num",
        "log.thread"
      ],
      "correct": 0,
      "explanation": "Thread number."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy: build a JSON request body",
      "question": "Groovy: build JSON from a map?",
      "options": [
        "groovy.json.JsonOutput.toJson([user: 'a', qty: 2])",
        "map.json()",
        "JSON.stringify(map)",
        "toJson map"
      ],
      "correct": 0,
      "explanation": "JsonOutput."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy: build a JSON request body",
      "question": "Where do you store the built body for the sampler?",
      "options": [
        "vars.put('body', json) and use ${body} in the sampler",
        "props.body only",
        "In a timer",
        "In a listener"
      ],
      "correct": 0,
      "explanation": "Variable."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy: build a JSON request body",
      "question": "Why build bodies in Groovy instead of hand-written text?",
      "options": [
        "Required",
        "Dynamic fields and correct escaping",
        "Slower is better",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Flexibility."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy: parse and assert JSON",
      "question": "Groovy assertion: fail when status isn't 'OK'?",
      "options": [
        "assert.fail()",
        "if (json.status != 'OK') { AssertionResult.setFailure(true); AssertionResult.setFailureMessage('bad status') }",
        "vars.fail",
        "log.fail('x')"
      ],
      "correct": 1,
      "explanation": "JSR223 Assertion.",
      "code": "def json = new groovy.json.JsonSlurper().parse(prev.getResponseData())\nif (json.status != \"OK\") {\n  AssertionResult.setFailure(true)\n  AssertionResult.setFailureMessage(\"bad status\")\n}"
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy: parse and assert JSON",
      "question": "Groovy: count items in json.items?",
      "options": [
        "json.items.count",
        "len(json.items)",
        "json.items.length()",
        "json.items.size()"
      ],
      "correct": 3,
      "explanation": "Size."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy: parse and assert JSON",
      "question": "Which element type should hold Groovy checks of a response?",
      "options": [
        "JSR223 Timer",
        "Constant Timer",
        "HTTP Defaults",
        "JSR223 Assertion"
      ],
      "correct": 3,
      "explanation": "Assertion."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy: change the request at run time",
      "question": "Groovy PreProcessor: add a header at run time?",
      "options": [
        "vars.header",
        "props.addHeader",
        "log.header",
        "sampler.getHeaderManager().add(new Header('X-Trace', id))"
      ],
      "correct": 3,
      "explanation": "Header manager."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy: change the request at run time",
      "question": "Groovy: change the request path?",
      "options": [
        "sampler.setPath('/api/v2/orders')",
        "vars.path = ...",
        "ctx.path",
        "props.path"
      ],
      "correct": 0,
      "explanation": "Sampler API."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy: change the request at run time",
      "question": "Why add a unique trace ID header per request?",
      "options": [
        "To slow requests",
        "To find the request in server logs and traces",
        "Required by HTTP",
        "To hide errors"
      ],
      "correct": 1,
      "explanation": "Traceability."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy: save failed responses for later",
      "question": "Groovy: save failed response bodies?",
      "options": [
        "log.save()",
        "vars.file",
        "if (!prev.isSuccessful()) new File(path).text = prev.getResponseDataAsString()",
        "Always save all"
      ],
      "correct": 2,
      "explanation": "Failure capture."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy: save failed responses for later",
      "question": "Why save only failed responses?",
      "options": [
        "Saving all responses wastes disk and memory under load",
        "Required",
        "Success bodies are empty",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Efficiency."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy: save failed responses for later",
      "question": "Name failed-response files with what?",
      "options": [
        "Random emojis",
        "Always the same name",
        "Nothing",
        "Thread number, label and timestamp"
      ],
      "correct": 3,
      "explanation": "Unique names."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Interview questions",
      "question": "Interviewer: vars vs props?",
      "options": [
        "Same",
        "vars is per thread; props is shared across threads",
        "props per thread",
        "vars global"
      ],
      "correct": 1,
      "explanation": "Scope."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Interview questions",
      "question": "Interviewer: why is Groovy the recommended JSR223 language?",
      "options": [
        "BeanShell removed",
        "It's compiled, cached and fast, with Java compatibility",
        "It's JavaScript",
        "It's required"
      ],
      "correct": 1,
      "explanation": "Performance."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Interview questions",
      "question": "Interviewer: how would you share a token across thread groups?",
      "options": [
        "vars.put",
        "Not possible",
        "CSV only",
        "Store it in props (props.put) and read with __P or props.get"
      ],
      "correct": 3,
      "explanation": "Properties."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Interview questions",
      "question": "Interviewer: give an example of a JSR223 PreProcessor use.",
      "options": [
        "Generating a signed request or dynamic body before the sampler runs",
        "Drawing graphs",
        "Writing reports",
        "Stopping JMeter"
      ],
      "correct": 0,
      "explanation": "Use case."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Objects available in JSR223",
      "question": "Groovy: read a variable 'orderId'?",
      "options": [
        "vars.orderId()",
        "get orderId",
        "vars.get('orderId')",
        "${orderId} always"
      ],
      "correct": 2,
      "explanation": "Read var."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Objects available in JSR223",
      "question": "Groovy: stop the current thread?",
      "options": [
        "ctx.getThread().stop() (or prev.setStopThread(true))",
        "vars.stop",
        "log.stop",
        "props.stop"
      ],
      "correct": 0,
      "explanation": "Stop thread."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy vs BeanShell",
      "question": "Groovy script heavy logic runs on every sample under load. Concern?",
      "options": [
        "None",
        "It speeds the server",
        "It reduces heap",
        "Script cost adds client-side CPU and can skew results"
      ],
      "correct": 3,
      "explanation": "Overhead."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy: parse and assert JSON",
      "question": "Groovy: check a response time limit in an assertion?",
      "options": [
        "if (prev.getTime() > 1500) AssertionResult.setFailure(true)",
        "prev.limit(1500)",
        "vars.time",
        "log.time"
      ],
      "correct": 0,
      "explanation": "Duration check."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy: build a JSON request body",
      "question": "Groovy: pretty-print JSON for debugging?",
      "options": [
        "map.pretty()",
        "JsonOutput.prettyPrint(JsonOutput.toJson(map))",
        "print map",
        "JSON.pretty"
      ],
      "correct": 1,
      "explanation": "Pretty print."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Logic controllers in depth",
      "question": "Only 30% of users should add a review. Which controller?",
      "options": [
        "Once Only Controller",
        "Loop Controller",
        "Simple Controller",
        "Throughput Controller (percent executions 30)"
      ],
      "correct": 3,
      "explanation": "Percentage."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Logic controllers in depth",
      "question": "Login should happen once per user, not every loop. Which controller?",
      "options": [
        "Loop Controller",
        "Random Controller",
        "Once Only Controller",
        "While Controller"
      ],
      "correct": 2,
      "explanation": "Once per thread."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Logic controllers in depth",
      "question": "Run a step only if ${stock} > 0. Which controller?",
      "options": [
        "If Controller with ${__groovy(vars.get('stock').toInteger() > 0)}",
        "Loop Controller",
        "Throughput Controller",
        "Random Order"
      ],
      "correct": 0,
      "explanation": "Condition."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Logic controllers in depth",
      "question": "Why tick 'Interpret condition as variable expression' in If Controller?",
      "options": [
        "Required",
        "Slower",
        "Faster evaluation using a function result instead of JavaScript",
        "No effect"
      ],
      "correct": 2,
      "explanation": "Performance."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Logic controllers in depth",
      "question": "Keep polling until status is DONE. Which controller?",
      "options": [
        "Once Only",
        "Throughput",
        "While Controller",
        "Simple"
      ],
      "correct": 2,
      "explanation": "Loop until."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Logic controllers in depth",
      "question": "Iterate over extracted product_1..product_N. Which controller?",
      "options": [
        "ForEach Controller",
        "Once Only",
        "Interleave",
        "Runtime"
      ],
      "correct": 0,
      "explanation": "Iterate variables."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Logic controllers in depth",
      "question": "Pick exactly one of several flows per iteration at random. Which controller?",
      "options": [
        "Simple Controller",
        "Loop Controller",
        "Once Only",
        "Random Controller"
      ],
      "correct": 3,
      "explanation": "Random pick."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Logic controllers in depth",
      "question": "Run children in random order each time. Which controller?",
      "options": [
        "Random Controller",
        "Interleave",
        "If",
        "Random Order Controller"
      ],
      "correct": 3,
      "explanation": "Shuffle."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Logic controllers in depth",
      "question": "Run a block for a fixed number of seconds. Which controller?",
      "options": [
        "Loop Controller",
        "Once Only",
        "Switch",
        "Runtime Controller"
      ],
      "correct": 3,
      "explanation": "Time-boxed."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Logic controllers in depth",
      "question": "Choose a branch by name or index from a variable. Which controller?",
      "options": [
        "If Controller",
        "Random",
        "Switch Controller",
        "While"
      ],
      "correct": 2,
      "explanation": "Switch."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Thread group types",
      "question": "Which thread group type gives a stepped ramp-up with plugins?",
      "options": [
        "setUp Thread Group",
        "Concurrency Thread Group (Custom Thread Groups plugin)",
        "tearDown Thread Group",
        "Simple Controller"
      ],
      "correct": 1,
      "explanation": "Plugins."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Thread group types",
      "question": "Which thread group targets a request rate rather than user count?",
      "options": [
        "Standard Thread Group",
        "setUp",
        "Arrivals or Free-Form Arrivals Thread Group",
        "tearDown"
      ],
      "correct": 2,
      "explanation": "Open model."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Thread group types",
      "question": "Which plugin pairs with Concurrency Thread Group to hit a throughput goal?",
      "options": [
        "Constant Timer",
        "Debug Sampler",
        "Throughput Shaping Timer",
        "Gaussian"
      ],
      "correct": 2,
      "explanation": "Feedback."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Thread group types",
      "question": "Open Model Thread Group (JMeter 5.5+) is configured how?",
      "options": [
        "Thread count only",
        "CSV only",
        "With a schedule like rate(10/sec) random_arrivals(5 min)",
        "No settings"
      ],
      "correct": 2,
      "explanation": "Schedule expression."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Closed vs open workload model",
      "question": "In a closed model, what happens when the server slows down?",
      "options": [
        "Arrival rate stays fixed",
        "Users multiply",
        "Users wait, so arrival rate drops",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Closed loop."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Closed vs open workload model",
      "question": "In an open model, what happens when the server slows down?",
      "options": [
        "Arrivals drop",
        "New users keep arriving at the same rate and queue up",
        "Test stops",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Open loop."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Closed vs open workload model",
      "question": "Which model fits a public website?",
      "options": [
        "Closed model",
        "Neither",
        "Only soak",
        "Open model"
      ],
      "correct": 3,
      "explanation": "Independent arrivals."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Closed vs open workload model",
      "question": "Which model fits a call centre with a fixed number of agents?",
      "options": [
        "Open model",
        "Spike model",
        "Closed model",
        "None"
      ],
      "correct": 2,
      "explanation": "Fixed population."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Closed vs open workload model",
      "question": "Why can closed models hide problems?",
      "options": [
        "Slow responses reduce load, masking the overload",
        "They create too much load",
        "They need no users",
        "They don't"
      ],
      "correct": 0,
      "explanation": "Coordinated omission."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Useful functions and debugging",
      "question": "Which element prints all variables during debugging?",
      "options": [
        "Debug Sampler",
        "Constant Timer",
        "Summary Report",
        "HTTP Defaults"
      ],
      "correct": 0,
      "explanation": "Debug."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Useful functions and debugging",
      "question": "Function to run inline Groovy?",
      "options": [
        "${__js}",
        "${__bash}",
        "${__groovy(expression)}",
        "${__eval}"
      ],
      "correct": 2,
      "explanation": "Groovy function."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Useful functions and debugging",
      "question": "Function to read a variable whose name is built dynamically?",
      "options": [
        "${__P}",
        "${__V(product_${i})}",
        "${__Random}",
        "${__time}"
      ],
      "correct": 1,
      "explanation": "Nested names."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Useful functions and debugging",
      "question": "Function to increment a counter per thread or globally?",
      "options": [
        "${__count}",
        "${__UUID}",
        "${__P(c)}",
        "${__counter(TRUE,c)}"
      ],
      "correct": 3,
      "explanation": "Counter."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Useful functions and debugging",
      "question": "Where do errors from Groovy scripts appear?",
      "options": [
        "HTML report only",
        "Nowhere",
        "jmeter.log (Log Viewer)",
        "In the CSV"
      ],
      "correct": 2,
      "explanation": "Logs."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Hands-on lab: smart scripting with Groovy",
      "question": "Lab: keep checking an order status until shipped, max 10 tries. Which combination?",
      "options": [
        "Once Only Controller",
        "Random Controller",
        "While Controller with a counter condition",
        "Constant Timer only"
      ],
      "correct": 2,
      "explanation": "Bounded polling."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Hands-on lab: smart scripting with Groovy",
      "question": "Why cap while loops with a max count?",
      "options": [
        "Required",
        "Faster",
        "No reason",
        "To avoid infinite loops when the condition never changes"
      ],
      "correct": 3,
      "explanation": "Safety."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Interview questions",
      "question": "Interviewer: Throughput Controller vs Constant Throughput Timer?",
      "options": [
        "Same",
        "Timer picks branches",
        "Controller controls how often a branch runs; timer controls request rate",
        "Controller sets heap"
      ],
      "correct": 2,
      "explanation": "Different purpose."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Interview questions",
      "question": "Interviewer: open vs closed workload — which do you use for an e-commerce site and why?",
      "options": [
        "Open, because visitors arrive independently of response time",
        "Closed always",
        "Neither",
        "Doesn't matter"
      ],
      "correct": 0,
      "explanation": "Reasoning."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Interview questions",
      "question": "Interviewer: how do you simulate 20% of users checking out?",
      "options": [
        "Hard-code 20 threads",
        "Throughput Controller at 20% or a Random/Switch based on a ratio",
        "Use a timer",
        "Impossible"
      ],
      "correct": 1,
      "explanation": "Mix."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Interview questions",
      "question": "Interviewer: how do you debug a script that works for 1 user but fails for 50?",
      "options": [
        "Check data uniqueness, correlation scope and shared variables",
        "Add more listeners",
        "Use GUI",
        "Increase ramp-up only"
      ],
      "correct": 0,
      "explanation": "Concurrency issues."
    }
  ]
};
