import type { MasterPool, MasterSeedQuestion } from "../types";

// 2026-12-12: all 120 original questions retired (kept so ids keep their positions) and replaced by
// harder, lesson-only questions — two thirds code snippets, verified by running them.
const retireFirst = (n: number) => (q: MasterSeedQuestion, i: number): MasterSeedQuestion =>
  i < n ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "jmeter-performance",
  "domain": "scripting-and-correlation",
  "idPrefix": "jm.m.script",
  "questions": ([
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Correlation",
      "question": "Login works when replayed once, then fails with 'invalid token'. Likely cause?",
      "options": ["Too few listeners recording it", "A dynamic token was hard-coded", "Timers set too long between steps", "The JMeter heap is set too large"],
      "correct": 1,
      "explanation": "Correlation."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Correlation",
      "question": "What does correlation mean in JMeter?",
      "options": ["Comparing two scripts line by line", "Capturing a response value to reuse later", "Graphing two metrics against each other", "Spreading the run across workers"],
      "correct": 1,
      "explanation": "Definition."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Correlation",
      "question": "How do you find values that need correlation?",
      "options": ["Guess from the parameter names", "Increase users and watch failures", "Read through the JMX file only", "Record twice; compare what changes"],
      "correct": 3,
      "explanation": "Diff recordings."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Correlation",
      "question": "Which values commonly need correlation?",
      "options": ["Static image, CSS and script file names", "Session IDs, CSRF tokens, view state, order IDs", "Hostnames and ports used in each request URL", "Accept and User-Agent headers on every call"],
      "correct": 1,
      "explanation": "Dynamic."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Correlation",
      "question": "Where is a captured value stored?",
      "options": ["A JMeter variable like ${token}", "A row in the HTML report", "A timer attached to the sampler", "A JVM flag set at startup"],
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
      "options": ["Only the first match is stored", "One match is picked at random", "An error is raised at runtime", "All matches: var_1… + var_matchNr"],
      "correct": 3,
      "explanation": "All matches."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Extractors",
      "question": "Why set a default value like NOT_FOUND?",
      "options": ["It's required syntax", "It speeds up extraction", "It hides failed extractions", "Failed extractions stand out"],
      "correct": 3,
      "explanation": "Debugging."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Extractors",
      "question": "Extractor placed at Thread Group level runs after which samplers?",
      "options": ["Only the first sampler in the group", "Every sampler in scope, overwriting it", "None — extractors are ignored there", "Only the listeners attached to it"],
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
      "options": ["Greedy matching is safer", "There's no difference", ".+? isn't valid regex", "Lazy stops at the first quote"],
      "correct": 3,
      "explanation": "Lazy vs greedy."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Regex essentials for JMeter",
      "question": "Template $1$ in Regex Extractor refers to what?",
      "options": ["The whole page", "Match number 1", "The first capture group", "Variable number 1"],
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
      "options": ["Body (unescaped) only", "URL of the sampler only", "Field to check: Response Headers", "Request Headers, as sent"],
      "correct": 2,
      "explanation": "Headers."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Groovy: extract in code with clear failures",
      "question": "Groovy: get the response body in a JSR223 PostProcessor?",
      "options": ["vars.get(\"responseBody\")", "ctx.getPreviousResult().body", "prev.getResponseDataAsString()", "sampler.getResponseData()"],
      "correct": 2,
      "explanation": "Body."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Groovy: extract in code with clear failures",
      "question": "Groovy: parse JSON?",
      "options": ["JSON.parse(body) from Groovy", "new groovy.json.JsonOutput().parse(body)", "new groovy.json.JsonSlurper().parseText(body)", "body.toJson() on the string"],
      "correct": 2,
      "explanation": "JsonSlurper."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Groovy: extract in code with clear failures",
      "question": "Groovy: mark the sample failed if token is missing?",
      "options": ["vars.put(\"fail\", \"true\") on missing token", "log.error('token missing') and continue", "ctx.getThread().stop() for that user", "prev.setSuccessful(false) + a message"],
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
      "options": ["ids[new Random().nextInt(ids.size())]", "ids[new Random().nextInt(ids.size() + 1)]", "ids[ids.size()]", "ids[new Random().nextInt(ids.size() - 1)]"],
      "correct": 0,
      "explanation": "Random index."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Groovy: pick a random match",
      "question": "Why pick a random product instead of the first?",
      "options": ["The first item is invalid", "JMeter requires random picks", "It makes the test faster", "Realistic spread; avoids cache bias"],
      "correct": 3,
      "explanation": "Realism."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Interview questions",
      "question": "Interviewer: how do you debug a failed correlation?",
      "options": ["Run 1,000 users and read the errors", "1 user, Debug Sampler + View Results Tree", "Disable the assertions and rerun", "Rewrite it in another tool"],
      "correct": 1,
      "explanation": "Debug."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Interview questions",
      "question": "Interviewer: JSON Extractor vs Regex — when do you pick each?",
      "options": ["Regex always — it handles everything", "JSON Extractor for HTML pages", "They're the same in practice", "JSON for JSON; regex for text/HTML"],
      "correct": 3,
      "explanation": "Right tool."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Interview questions",
      "question": "Interviewer: what is a CSRF token and why correlate it?",
      "options": ["A per-session anti-forgery value; hard-coding fails", "A static header the browser always sends", "Just the name of the session cookie", "The user's password, hashed for safety"],
      "correct": 0,
      "explanation": "Security token."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Interview questions",
      "question": "Interviewer: how do you correlate a value from a redirect Location header?",
      "options": ["Regex Extractor on Response Headers", "JSON Extractor on the response body", "Boundary Extractor on the request URL", "CSS Selector Extractor on the body"],
      "correct": 0,
      "explanation": "Headers."
    },
    {
      "topic": "correlation-regex-and-extractors",
      "section": "Correlation",
      "question": "A view state value changes every page. What do you do?",
      "options": ["Hard-code it from the recording", "Extract it each time and send it on", "Delete it from the requests", "Ignore it — it's optional"],
      "correct": 1,
      "explanation": "Correlate each step."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Parameterization",
      "question": "All 200 threads log in as the same user and the server locks the account. Fix?",
      "options": ["Unique users from a CSV Data Set Config", "Add timers so logins are spread out", "Run the test in GUI mode", "Remove the login step entirely"],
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
      "options": ["Each thread reads the whole file", "Only thread 1 reads the file", "Each row goes to one thread, in order", "Rows are handed out at random"],
      "correct": 2,
      "explanation": "Shared reading."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Parameterization",
      "question": "'Recycle on EOF = False' and 'Stop thread on EOF = True' do what?",
      "options": ["Threads loop over the file forever", "Rows repeat once the file ends", "Each row is used once; then threads stop", "The test errors out at start"],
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
      "options": ["${__date(yyyy-MM-dd)}", "${__now(yyyy-MM-dd)}", "${__time(yyyy-MM-dd)}", "${__Today(yyyy-MM-dd)}"],
      "correct": 2,
      "explanation": "Time function."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Parameterization",
      "question": "Where should CSV files sit for distributed runs?",
      "options": ["Only on the controller", "Inside the JTL file", "Inside the HTML report", "On every worker, same path"],
      "correct": 3,
      "explanation": "Workers read locally."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Parameterization",
      "question": "Why avoid production personal data in CSVs?",
      "options": ["It slows the test down", "CSV can't hold that data", "Privacy and compliance risks", "There's no real reason"],
      "correct": 2,
      "explanation": "Data safety."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Think time and pacing",
      "question": "Users wait about 3-7 s between pages. Which timer models this?",
      "options": ["Uniform Random Timer (3000 + random 4000)", "Gaussian Random Timer (deviation 7000)", "Synchronizing Timer with group size 3", "Constant Timer of 0 ms, then a pause"],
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
      "options": ["The ramp-up period of the test", "The total test duration", "Fixed time between iterations", "The pause between each step"],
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
      "options": ["It crashes JMeter", "Timers are mandatory", "Real users read and type", "There's no real reason"],
      "correct": 2,
      "explanation": "Realism."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Test design in JMeter",
      "question": "Good naming for samplers?",
      "options": ["Random but unique names", "The raw URL of each request", "Numbered steps, e.g. 01_Home", "The HTTP method plus a number"],
      "correct": 2,
      "explanation": "Readable reports."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Test design in JMeter",
      "question": "Why use variables for host and port?",
      "options": ["JMeter requires host variables", "Switch environments without edits", "It slows each request down a bit", "It hides the server name in reports"],
      "correct": 1,
      "explanation": "Reuse."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Test design in JMeter",
      "question": "Why modularise with Test Fragments and Module Controllers?",
      "options": ["Reuse common flows like login across tests", "Run each flow on a faster CPU thread", "Java requires modular test plans", "Produce fewer result rows per run"],
      "correct": 0,
      "explanation": "Reuse."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Test design in JMeter",
      "question": "Every key step should have what?",
      "options": ["A listener of its own to record it", "A timer, and nothing else after it", "An assertion proving the right page", "A Debug Sampler placed right after it"],
      "correct": 2,
      "explanation": "Validation."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Test design in JMeter",
      "question": "Where should environment settings like base URL live?",
      "options": ["Hard-coded in each HTTP sampler", "Inside the generated HTML report", "User Defined Variables or properties", "As a column in the users CSV file"],
      "correct": 2,
      "explanation": "Config."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Hands-on lab: end-to-end shop flow, fully correlated",
      "question": "Lab flow order?",
      "options": ["Checkout, home, search, then login", "Home, login, search, cart, checkout", "A random order chosen for each user", "Login, checkout, then home and search"],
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
      "options": ["The run finishes quickly", "Each checkout shows its own order, no errors", "No assertions fail because none exist", "Only one user is tested"],
      "correct": 1,
      "explanation": "Validation."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Hands-on lab: end-to-end shop flow, fully correlated",
      "question": "Search term should come from where?",
      "options": ["A hard-coded 'test' term", "Random bytes per request", "Values from the report", "A CSV of realistic terms"],
      "correct": 3,
      "explanation": "Data."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Interview questions",
      "question": "Interviewer: how do you parameterise login for 500 users?",
      "options": ["One shared user account", "Random strings for each user", "CSV of 500 unique users, shared", "Hard-coded auth headers"],
      "correct": 2,
      "explanation": "Unique users."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Interview questions",
      "question": "Interviewer: difference between think time and pacing?",
      "options": ["They're the same setting with two names", "Think time pauses steps; pacing spaces iterations", "Pacing is just another name for ramp-up", "Think time is set per test, pacing per user"],
      "correct": 1,
      "explanation": "Classic."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Interview questions",
      "question": "Interviewer: how do you keep CSV rows unique across distributed workers?",
      "options": ["Split the file so each worker gets its own rows", "Use the same full file on every worker, as is", "Pick random rows on each worker instead", "It isn't possible in distributed mode"],
      "correct": 0,
      "explanation": "Split data."
    },
    {
      "topic": "parameterization-and-test-design",
      "section": "Interview questions",
      "question": "Interviewer: when do you use Synchronizing Timer?",
      "options": ["Always, on every step in the flow", "For long soak tests at steady load", "Many users hitting a step at once", "Never — it's deprecated in JMeter 5"],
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
      "options": ["Delete the header and every data row", "Nothing — headers break CSV config", "Tick 'Ignore first line' (or use it as names)", "Convert the data to XML first"],
      "correct": 2,
      "explanation": "Header."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy vs BeanShell",
      "question": "Why prefer Groovy over BeanShell in JMeter?",
      "options": ["Groovy compiles and caches, so it's far faster", "BeanShell is newer and better supported", "Groovy is slower but nicer to write", "There's no difference in practice"],
      "correct": 0,
      "explanation": "Performance."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy vs BeanShell",
      "question": "Which setting lets JSR223 cache compiled scripts?",
      "options": ["Switch the script to BeanShell", "Disable JSR223 elements", "Increase the timer delays", "Tick 'Cache compiled script'"],
      "correct": 3,
      "explanation": "Caching."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy vs BeanShell",
      "question": "Why avoid ${var} inside Groovy script text?",
      "options": ["It's invalid Groovy syntax", "It breaks caching — use vars.get('var')", "It makes the script run faster", "There's no real reason"],
      "correct": 1,
      "explanation": "Caching pitfall."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Objects available in JSR223",
      "question": "What does vars hold?",
      "options": ["Thread-local JMeter variables", "Properties shared by all threads", "The script's log object", "The previous response"],
      "correct": 0,
      "explanation": "Per thread."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Objects available in JSR223",
      "question": "What does props hold?",
      "options": ["Per-thread JMeter variables", "The response body text", "The JMeter log file", "Properties shared by all threads"],
      "correct": 3,
      "explanation": "Global."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Objects available in JSR223",
      "question": "What does ctx give you?",
      "options": ["The CSV data rows for this thread", "JMeterContext: thread, sampler, prev result", "The JVM heap size and GC settings", "The test plan's user variables only"],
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
      "options": ["groovy.json.JsonOutput.toJson([user: 'a', qty: 2])", "new groovy.json.JsonSlurper().toJson([user: 'a'])", "JSON.stringify([user: 'a', qty: 2])", "[user: 'a', qty: 2].toJsonString()"],
      "correct": 0,
      "explanation": "JsonOutput."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy: build a JSON request body",
      "question": "Where do you store the built body for the sampler?",
      "options": ["vars.put('body', json); use ${body}", "props.put('body', json) only", "Store it in a timer element", "Store it in a listener"],
      "correct": 0,
      "explanation": "Variable."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy: build a JSON request body",
      "question": "Why build bodies in Groovy instead of hand-written text?",
      "options": ["JMeter requires it", "Dynamic fields and correct escaping", "Slower bodies are more realistic", "There's no real reason"],
      "correct": 1,
      "explanation": "Flexibility."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy: parse and assert JSON",
      "question": "Groovy assertion: fail when status isn't 'OK'?",
      "options": ["assert.fail('bad status') when it doesn't match", "if status != 'OK', AssertionResult.setFailure(true) + a message", "vars.put('failed', 'true') whenever the status differs", "log.error('bad status') and let the sample pass as is"],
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
      "options": ["vars.put('X-Trace', id) before the sampler runs", "props.put('header.X-Trace', id) for all threads", "HeaderManager.add('X-Trace', id) as a static call", "sampler.getHeaderManager().add(new Header('X-Trace', id))"],
      "correct": 3,
      "explanation": "Header manager."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy: change the request at run time",
      "question": "Groovy: change the request path?",
      "options": ["sampler.setPath('/api/v2/orders')", "vars.put('path', '/api/v2/orders')", "ctx.setPath('/api/v2/orders')", "props.put('path', '/api/v2/orders')"],
      "correct": 0,
      "explanation": "Sampler API."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy: change the request at run time",
      "question": "Why add a unique trace ID header per request?",
      "options": ["To slow the requests realistically", "To find it in server logs and traces", "HTTP requires a trace header", "To hide errors from reports"],
      "correct": 1,
      "explanation": "Traceability."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy: save failed responses for later",
      "question": "Groovy: save failed response bodies?",
      "options": ["log.save(prev) when it fails", "vars.putObject('file', prev) on failure", "if (!prev.isSuccessful()) write it to a file", "Save every response body to disk"],
      "correct": 2,
      "explanation": "Failure capture."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy: save failed responses for later",
      "question": "Why save only failed responses?",
      "options": ["Saving every response wastes disk and memory", "JMeter requires failures to be saved", "Successful bodies are always empty", "There's no real reason"],
      "correct": 0,
      "explanation": "Efficiency."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy: save failed responses for later",
      "question": "Name failed-response files with what?",
      "options": ["Random emoji names", "Always the same name", "No name at all", "Thread, label, timestamp"],
      "correct": 3,
      "explanation": "Unique names."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Interview questions",
      "question": "Interviewer: vars vs props?",
      "options": ["They're the same thing", "vars per thread; props shared", "props per thread; vars shared", "vars are global constants"],
      "correct": 1,
      "explanation": "Scope."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Interview questions",
      "question": "Interviewer: why is Groovy the recommended JSR223 language?",
      "options": ["BeanShell has been removed from JMeter", "Compiled, cached, fast, Java-compatible", "It's actually JavaScript under the hood", "JMeter only supports Groovy in JSR223"],
      "correct": 1,
      "explanation": "Performance."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Interview questions",
      "question": "Interviewer: how would you share a token across thread groups?",
      "options": ["vars.put in the first group", "It isn't possible to share", "Write it to a CSV only", "props.put, then __P or props.get"],
      "correct": 3,
      "explanation": "Properties."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Interview questions",
      "question": "Interviewer: give an example of a JSR223 PreProcessor use.",
      "options": ["Building a signed request or dynamic body first", "Drawing graphs of the results as they arrive", "Writing the HTML report after each sample", "Stopping JMeter when a threshold is crossed"],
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
      "options": ["ctx.getThread().stop() (or prev.setStopThread(true))", "vars.put(\"stop\", \"true\") and wait for it", "log.error(\"stop\") to end the thread", "props.put(\"stopThread\", true) on the thread"],
      "correct": 0,
      "explanation": "Stop thread."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy vs BeanShell",
      "question": "Groovy script heavy logic runs on every sample under load. Concern?",
      "options": ["None — client CPU doesn't matter", "It speeds the server up", "It reduces heap use", "Client CPU cost can skew results"],
      "correct": 3,
      "explanation": "Overhead."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy: parse and assert JSON",
      "question": "Groovy: check a response time limit in an assertion?",
      "options": ["if (prev.getTime() > 1500) AssertionResult.setFailure(true)", "if (prev.getLatency() > 1500) prev.setSuccessful(false)", "if (vars.get('time') > 1500) log.error('slow')", "prev.setTimeLimit(1500); AssertionResult.check()"],
      "correct": 0,
      "explanation": "Duration check."
    },
    {
      "topic": "groovy-and-jsr223-scripting",
      "section": "Groovy: build a JSON request body",
      "question": "Groovy: pretty-print JSON for debugging?",
      "options": ["map.pretty() on the parsed map", "JsonOutput.prettyPrint(JsonOutput.toJson(map))", "println map.toString() in the log", "JsonSlurper.prettyPrint(map) directly"],
      "correct": 1,
      "explanation": "Pretty print."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Logic controllers in depth",
      "question": "Only 30% of users should add a review. Which controller?",
      "options": ["Once Only Controller", "Loop Controller", "Random Controller", "Throughput Controller (30%)"],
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
      "options": ["If Controller with ${__groovy(vars.get('stock').toInteger() > 0)}", "While Controller with ${__groovy(vars.get('stock') > 0)}", "Throughput Controller set to the stock percentage", "Switch Controller with ${stock} as the index value"],
      "correct": 0,
      "explanation": "Condition."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Logic controllers in depth",
      "question": "Why tick 'Interpret condition as variable expression' in If Controller?",
      "options": ["It's required for any condition", "It makes evaluation slower", "Faster: uses a function, not JavaScript", "It has no effect at all"],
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
      "options": ["setUp Thread Group", "Concurrency Thread Group (plugin)", "tearDown Thread Group", "Ultimate Thread Group (core)"],
      "correct": 1,
      "explanation": "Plugins."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Thread group types",
      "question": "Which thread group targets a request rate rather than user count?",
      "options": ["Standard Thread Group with a timer", "setUp Thread Group run in a loop", "Arrivals / Free-Form Arrivals Thread Group", "Stepping Thread Group with a ramp"],
      "correct": 2,
      "explanation": "Open model."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Thread group types",
      "question": "Which plugin pairs with Concurrency Thread Group to hit a throughput goal?",
      "options": ["Constant Timer", "Gaussian Random Timer", "Throughput Shaping Timer", "Synchronizing Timer"],
      "correct": 2,
      "explanation": "Feedback."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Thread group types",
      "question": "Open Model Thread Group (JMeter 5.5+) is configured how?",
      "options": ["A thread count and ramp-up, nothing else", "A CSV file listing each arrival time", "A schedule like rate(10/sec) random_arrivals(5 min)", "No settings — it adapts to the server"],
      "correct": 2,
      "explanation": "Schedule expression."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Closed vs open workload model",
      "question": "In a closed model, what happens when the server slows down?",
      "options": ["Arrival rate stays fixed", "More users get added", "Users wait; arrivals drop", "Nothing changes"],
      "correct": 2,
      "explanation": "Closed loop."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Closed vs open workload model",
      "question": "In an open model, what happens when the server slows down?",
      "options": ["Arrivals drop as it slows", "New users keep arriving and queue", "The test stops itself", "Nothing changes"],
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
      "options": ["Slow responses cut load, masking overload", "They always create too much load", "They don't need any users to run", "They don't hide anything"],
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
      "options": ["${__javaScript(expression)}", "${__jexl3(expression)}", "${__groovy(expression)}", "${__eval(expression)}"],
      "correct": 2,
      "explanation": "Groovy function."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Useful functions and debugging",
      "question": "Function to read a variable whose name is built dynamically?",
      "options": ["${__P(product_${i})}", "${__V(product_${i})}", "${__eval(product_${i})}", "${__property(product_${i})}"],
      "correct": 1,
      "explanation": "Nested names."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Useful functions and debugging",
      "question": "Function to increment a counter per thread or globally?",
      "options": ["${__intSum(c,1)}", "${__UUID()}", "${__P(c)}", "${__counter(TRUE,c)}"],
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
      "options": ["Once Only Controller with a retry", "Random Controller with a limit", "While Controller with a counter", "Constant Timer and a Loop of 1"],
      "correct": 2,
      "explanation": "Bounded polling."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Hands-on lab: smart scripting with Groovy",
      "question": "Why cap while loops with a max count?",
      "options": ["JMeter requires a cap", "It makes loops faster", "There's no real reason", "To avoid infinite loops"],
      "correct": 3,
      "explanation": "Safety."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Interview questions",
      "question": "Interviewer: Throughput Controller vs Constant Throughput Timer?",
      "options": ["They're the same thing with two names", "The timer picks which branch runs", "Controller: how often a branch runs; timer: request rate", "The controller sets the rate; the timer sets branches"],
      "correct": 2,
      "explanation": "Different purpose."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Interview questions",
      "question": "Interviewer: open vs closed workload — which do you use for an e-commerce site and why?",
      "options": ["Open — visitors arrive regardless of response time", "Closed — users wait for each page to load", "Neither — use a fixed loop count only", "It doesn't matter for an online shop"],
      "correct": 0,
      "explanation": "Reasoning."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Interview questions",
      "question": "Interviewer: how do you simulate 20% of users checking out?",
      "options": ["Hard-code 20 threads in a separate checkout group", "Throughput Controller at 20% or a ratio-based switch", "Add a timer that delays 80% of users at checkout", "It isn't possible within one script in JMeter"],
      "correct": 1,
      "explanation": "Mix."
    },
    {
      "topic": "logic-controllers-thread-groups-and-workload-models",
      "section": "Interview questions",
      "question": "Interviewer: how do you debug a script that works for 1 user but fails for 50?",
      "options": ["Check data uniqueness, correlation scope, shared vars", "Add more listeners and rerun at 50 users", "Run the 50 users in GUI mode instead", "Increase the ramp-up time and nothing else"],
      "correct": 0,
      "explanation": "Concurrency issues."
    },

    // 2026-12-12: replacement set.
    {"topic":"correlation-regex-and-extractors","section":"Correlation","question":"The same user recorded the flow twice. Which values must be correlated?","options":["csrf, viewstate and basketId","csrf and basketId only","username, password and productId","Every value in both requests"],"correct":0,"explanation":"Record twice, compare, and correlate the values that differ: csrf, viewstate and basketId are sent by the server and change each time. The others are the same input both times.","code":"Recording 1, POST /login\n  username=ana&password=Secret1&csrf=7f3a9c&viewstate=AbC12\nRecording 2, POST /login\n  username=ana&password=Secret1&csrf=e91b04&viewstate=Zx981\nRecording 1, POST /basket/add\n  productId=42&qty=1&basketId=B-5531\nRecording 2, POST /basket/add\n  productId=42&qty=1&basketId=B-5602\nBoth recordings: same user, same product, same quantity"},
    {"topic":"correlation-regex-and-extractors","section":"Regex essentials for JMeter","question":"What does ${token} contain after this extractor runs?","options":["7f3a9c","TOKEN_NOT_FOUND","7f3a9c\"><input name=\"next\" value=\"/home","csrf\" value=\"7f3a9c\"><input name=\"next"],"correct":2,"explanation":"(.+) is greedy: it grabs as much as possible and backs off only to the last quote on the line. The lazy (.+?) would stop at the first quote and give 7f3a9c.","code":"Response body (one line)\n<input name=\"csrf\" value=\"7f3a9c\"><input name=\"next\" value=\"/home\">\n\nRegular Expression Extractor\n  Name of created variable   token\n  Regular expression         name=\"csrf\" value=\"(.+)\"\n  Template                   $1$\n  Match No.                  1\n  Default value              TOKEN_NOT_FOUND"},
    {"topic":"correlation-regex-and-extractors","section":"Regex essentials for JMeter","question":"What does ${itemId} hold after this extractor runs?","options":["77","ITEM_NOT_FOUND","item?id=77","7"],"correct":1,"explanation":"The unescaped ? makes the m optional, so the pattern looks for \"/ite\" or \"/item\" followed directly by \"id=\", which is not in the text; nothing matches and the default is used. Write /item\\?id=(\\d+).","code":"Response body\n<a href=\"/item?id=77\">Running shoes</a>\n<a href=\"/basket\">Basket</a>\n\nRegular Expression Extractor\n  Name of created variable   itemId\n  Regular expression         /item?id=(\\d+)\n  Template                   $1$\n  Match No.                  1\n  Default value              ITEM_NOT_FOUND"},
    {"topic":"correlation-regex-and-extractors","section":"Regex essentials for JMeter","question":"With Match No. -1, which variables does this extractor create?","options":["productId = p10 only, the first match","productId = one of p10, p11, p12 at random","productId_0 to productId_2, plus productId_count = 3","productId_1 to productId_3, plus productId_matchNr = 3"],"correct":3,"explanation":"Match No. -1 means all matches: JMeter creates productId_1, productId_2, productId_3 and productId_matchNr with the number of matches.","code":"Response body\n<li data-id=\"p10\">Boots</li>\n<li data-id=\"p11\">Sandals</li>\n<li data-id=\"p12\">Trainers</li>\n\nRegular Expression Extractor\n  Name of created variable   productId\n  Regular expression         data-id=\"(.+?)\"\n  Template                   $1$\n  Match No.                  -1"},
    {"topic":"correlation-regex-and-extractors","section":"Regex essentials for JMeter","question":"What does ${productId} hold for each iteration with this setting?","options":["Always p10, the first match","All four, as productId_1 to productId_4","One of p10 to p13, picked at random","Nothing, because 0 means no match is kept"],"correct":2,"explanation":"Match No. 1 is the first match, 0 is a random match and -1 is all matches.","code":"Response body (same on every iteration)\n<li data-id=\"p10\">Boots</li>\n<li data-id=\"p11\">Sandals</li>\n<li data-id=\"p12\">Trainers</li>\n<li data-id=\"p13\">Slippers</li>\n\nRegular Expression Extractor\n  Name of created variable   productId\n  Regular expression         data-id=\"(.+?)\"\n  Match No.                  0"},
    {"topic":"correlation-regex-and-extractors","section":"Regex essentials for JMeter","question":"Users 2 to 50 fail with \"403 invalid CSRF token\" and the server log shows the line below. What happened?","options":["The match failed, token was never set, and the literal ${token} was sent","The server cannot read variables, so JMeter must send them as headers","The extractor worked, but variables only apply to the next iteration","The lazy group (.+?) is not allowed in a Regular Expression Extractor"],"correct":0,"explanation":"Without a default value a failed match can leave the variable unset, so the request sends the literal text ${token}. Set a default such as TOKEN_NOT_FOUND so failures are obvious, then fix the pattern (the page field name is different).","code":"Server access log\nPOST /login  user=ana02  csrf=${token}  403\nPOST /login  user=ana03  csrf=${token}  403\n\nJMeter plan\n  02_LoginPage   GET /login\n    Regular Expression Extractor\n      Name of created variable   token\n      Regular expression         name=\"_csrf\" value=\"(.+?)\"\n      Default value              (empty)\n  03_Login       POST /login   csrf=${token}"},
    {"topic":"correlation-regex-and-extractors","section":"Groovy: extract in code with clear failures","question":"The login page for thread 3 has no csrf field. What does this JSR223 PostProcessor do?","options":["It stores an empty csrf and lets the sample pass","It throws an error that stops the whole test at once","It stores the literal text ${csrf} and passes","It fails the sample and logs \"CSRF missing for user 3\""],"correct":3,"explanation":"When find() fails, the else branch marks the sample failed with a clear message and writes an error with the thread number to jmeter.log, which is easier to debug than an empty variable.","code":"def body = prev.getResponseDataAsString()\ndef m = (body =~ /name=\"csrf\" value=\"(.+?)\"/)\nif (m.find()) {\n    vars.put(\"csrf\", m.group(1))\n} else {\n    prev.setSuccessful(false)\n    prev.setResponseMessage(\"CSRF token not found\")\n    log.error(\"CSRF missing for user ${ctx.getThreadNum()}\")\n}"},
    {"topic":"correlation-regex-and-extractors","section":"Groovy: pick a random match","question":"The product list was empty, so productId_matchNr is \"0\". What does vars.get(\"pickedProduct\") return after this script?","options":["\"productId_1\", the first variable name","null, because nothing was stored","\"0\", copied from productId_matchNr","A random product from the previous page"],"correct":1,"explanation":"With n = 0 the if block is skipped, so pickedProduct is never set and vars.get returns null (the next request would send the literal ${pickedProduct}).","code":"// JSR223 PostProcessor after the product list\n// productId was extracted with Match No. -1\nint n = vars.get(\"productId_matchNr\") as int\nif (n > 0) {\n    vars.put(\"pickedProduct\", vars.get(\"productId_\" + (new Random().nextInt(n) + 1)))\n}\nlog.info(\"Picked: \" + vars.get(\"pickedProduct\"))\n// Next sampler: GET /product/${pickedProduct}"},
    {"topic":"correlation-regex-and-extractors","section":"Groovy: pick a random match","question":"A colleague changed the random pick. What is wrong with this version?","options":["It can ask for productId_0, which does not exist, and never picks p12","Nothing; it picks p10, p11 or p12 with equal chance each time","nextInt(n) can return 3, one past the last of the three variables","vars.get cannot read variables made by an extractor"],"correct":0,"explanation":"nextInt(3) returns 0, 1 or 2, but the variables run from productId_1 to productId_3; the original adds 1 to get 1 to n.","code":"// productId was extracted with Match No. -1\n// productId_matchNr = \"3\"\n// productId_1 = p10, productId_2 = p11, productId_3 = p12\nint n = vars.get(\"productId_matchNr\") as int\nif (n > 0) {\n    def i = new Random().nextInt(n)\n    vars.put(\"pickedProduct\", vars.get(\"productId_\" + i))\n}"},
    {"topic":"correlation-regex-and-extractors","section":"Extractors","question":"Which extractor choice is best for each response?","options":["A Regular Expression, B JSON Extractor, C XPath2","A Boundary Extractor, B CSS Selector, C JSON Extractor","A JSON Extractor, B XPath2, C CSS Selector","A XPath2, B Regular Expression, C JSON Extractor"],"correct":2,"explanation":"JSON Extractor (JSONPath) suits JSON APIs, XPath2 suits XML and SOAP, and the CSS Selector Extractor reads HTML attributes such as input[name=csrf].","code":"Response A  (REST API, Content-Type: application/json)\n  {\"data\": {\"token\": \"a1b2\", \"expires\": 300}}\nResponse B  (SOAP, Content-Type: text/xml)\n  <soap:Body><orderId>9917</orderId></soap:Body>\nResponse C  (HTML form)\n  <input type=\"hidden\" name=\"csrf\" value=\"7f3a9c\">\n\nNeed: the token from A, the orderId from B, the csrf from C"},
    {"topic":"correlation-regex-and-extractors","section":"Extractors","question":"Which JSON path extracts the user id from this response?","options":["$.user.id","$.data.user.id","$.data.id","$.data.user"],"correct":1,"explanation":"The path follows the nesting from the root: $ → data → user → id. $.data.user would return the whole user object.","code":"{\n  \"data\": {\n    \"token\": \"a1b2\",\n    \"user\": {\n      \"id\": 7,\n      \"name\": \"ana\"\n    }\n  }\n}"},
    {"topic":"correlation-regex-and-extractors","section":"Extractors","question":"Which Boundary Extractor setting puts exactly a1b2 in the variable?","options":["Option 1","Option 2","Option 3","Option 4"],"correct":2,"explanation":"Option 3 starts right after token\":\" and stops at the next quote. Option 1 gives \":\"a1b2\", Option 2 gives a1b2\" (with the quote), Option 4 gives 300.","code":"Response body\n{\"token\":\"a1b2\",\"exp\":300}\n\nOption 1   left: token          right: ,\nOption 2   left: \"token\":\"      right: ,\nOption 3   left: token\":\"       right: \"\nOption 4   left: exp\":          right: }\n\nBoundary Extractor: value = text between the left and right boundary"},
    {"topic":"correlation-regex-and-extractors","section":"Extractors","question":"Which CSS Selector Extractor settings put 7f3a9c in ${csrf}?","options":["Expression input[name=csrf], attribute name","Expression csrf, attribute value","Expression input[name=csrf], attribute value","Expression //input[@name='csrf']/@value"],"correct":2,"explanation":"The CSS Selector input[name=csrf] picks the hidden input, and the attribute value returns 7f3a9c. Reading the name attribute returns \"csrf\"; the //... expression is XPath, not CSS.","code":"<form action=\"/login\" method=\"post\">\n  <input type=\"text\" name=\"username\">\n  <input type=\"password\" name=\"password\">\n  <input type=\"hidden\" name=\"csrf\" value=\"7f3a9c\">\n  <button type=\"submit\">Sign in</button>\n</form>\n\nExtractor implementation: default (JSoup)\nName of created variable: csrf"},
    {"topic":"correlation-regex-and-extractors","section":"Extractors","question":"Which extractor and expression read the order number from this SOAP response?","options":["XPath2 Extractor with //orderId/text()","JSON Extractor with $.orderId","CSS Selector with orderId, attribute value","Boundary Extractor with left orderId, right status"],"correct":0,"explanation":"XPath2 is the extractor for XML and SOAP; //orderId/text() returns 9917. JSONPath needs JSON, and orderId has no value attribute.","code":"<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<soap:Envelope xmlns:soap=\"http://schemas.xmlsoap.org/soap/envelope/\">\n  <soap:Body>\n    <createOrderResponse>\n      <orderId>9917</orderId>\n      <status>CREATED</status>\n    </createOrderResponse>\n  </soap:Body>\n</soap:Envelope>"},
    {"topic":"correlation-regex-and-extractors","section":"Correlation","question":"The basketId first appears in the response of 02_Product, but the junior extracts it from 05_Basket. What goes wrong?","options":["Nothing; an extractor can sit on any response that shows the value","Step 06 fails because a value can only be extracted once","Step 02 fails because it now waits for step 05's response","Steps 03 and 04 run before the value exists and send BASKET_NOT_FOUND"],"correct":3,"explanation":"Extract each value at its first appearance in a response; here 03 and 04 use ${basketId} before 05 has set it, so on the first iteration they send the default.","code":"01_Home        GET  /\n02_Product     GET  /product/42      (response sets basketId B-5531)\n03_AddToBasket POST /basket/add      basketId=${basketId}\n04_Shipping    POST /basket/ship     basketId=${basketId}\n05_Basket      GET  /basket          (response shows basketId again)\n   Regular Expression Extractor -> basketId\n06_Checkout    POST /checkout        basketId=${basketId}\nDefault value: BASKET_NOT_FOUND"},
    {"topic":"correlation-regex-and-extractors","section":"Correlation","question":"A recorded login works for user 1 but users 2 to 50 get \"invalid CSRF token\". What is the cause?","options":["The server limits the test to one user per IP address","The token from the recording is hard-coded in the request","Users 2 to 50 start before user 1 has logged out","The Cookie Manager sends user 1's cookie to every user"],"correct":1,"explanation":"A recorded script replays old values; dynamic values such as tokens must be extracted from a response and sent back as a variable like ${token}."},
    {"topic":"correlation-regex-and-extractors","section":"Interview questions","question":"Which statement about choosing an extractor is false?","options":["A Boundary Extractor is safest when the text around the value changes","A JSON Extractor is clearer and safer than a regex for JSON bodies","A regex suits HTML, response headers or mixed text responses","A Boundary Extractor needs no regex skills and is fast to run"],"correct":0,"explanation":"Boundary is a good choice when speed matters and the text around the value is stable; if that text changes, the boundaries no longer match."},
    {"topic":"correlation-regex-and-extractors","section":"Regex essentials for JMeter","question":"Which patterns put exactly 7f3a9c in $1$ for this body?","options":["A only","A, B and C","A and B","A, B, C and D"],"correct":2,"explanation":"Lazy (.+?) and [^\"]+ (anything except a quote) both stop at the closing quote. Greedy (.+) runs to the last quote on the line (7f3a9c\" id=\"t1), and \\d+ needs digits right up to the quote, so D finds no match.","code":"Response body (one line)\n<input type=\"hidden\" name=\"csrf\" value=\"7f3a9c\" id=\"t1\" />\n\nPattern A   name=\"csrf\" value=\"(.+?)\"\nPattern B   name=\"csrf\" value=\"([^\"]+)\"\nPattern C   name=\"csrf\" value=\"(.+)\"\nPattern D   name=\"csrf\" value=\"(\\d+)\"\n\nTemplate $1$, Match No. 1 for all four"},
    {"topic":"correlation-regex-and-extractors","section":"Regex essentials for JMeter","question":"What does the extractor capture here?","options":["ab-12-cd","ab","SID_NOT_FOUND","ab-12-cd;"],"correct":1,"explanation":"\\w+ matches word characters only (letters, digits and underscore), so it stops at the first hyphen and captures ab. Use [^;]+ to take everything up to the semicolon.","code":"Response header line\nHeader   Set-Cookie: sessionId=ab-12-cd; Path=/; HttpOnly\n\nRegular Expression Extractor\n  Field to check             Response Headers\n  Name of created variable   sid\n  Regular expression         sessionId=(\\w+)\n  Template                   $1$\n  Default value              SID_NOT_FOUND"},
    {"topic":"correlation-regex-and-extractors","section":"Regex essentials for JMeter","question":"Which value ends up in ${productName}?","options":["42","42Trail Boots","NAME_NOT_FOUND","Trail Boots"],"correct":3,"explanation":"The template picks which group to use: $1$ is the first group (42) and $2$ the second (Trail Boots).","code":"Response body\n<a id=\"42\" name=\"Trail Boots\" href=\"/p/42\">Trail Boots</a>\n\nRegular Expression Extractor\n  Name of created variable   productName\n  Regular expression         id=\"(\\d+)\" name=\"(.+?)\"\n  Template                   $2$\n  Match No.                  1\n  Default value              NAME_NOT_FOUND"},
    {"topic":"correlation-regex-and-extractors","section":"Groovy: extract in code with clear failures","question":"This page holds two forms. Which value does the script store in csrf?","options":["bbb222","aaa111 and bbb222, joined by a comma","aaa111","Nothing, because there is more than one match"],"correct":2,"explanation":"A single find() moves to the first match in the text, so group(1) is aaa111.","code":"// Response body of 02_Account (two forms on one page)\n// <input name=\"csrf\" value=\"aaa111\"> ... profile form\n// <input name=\"csrf\" value=\"bbb222\"> ... password form\ndef body = prev.getResponseDataAsString()\ndef m = (body =~ /name=\"csrf\" value=\"(.+?)\"/)\nif (m.find()) {\n    vars.put(\"csrf\", m.group(1))\n} else {\n    prev.setSuccessful(false)\n}"},
    {"topic":"correlation-regex-and-extractors","section":"Regex essentials for JMeter","question":"What does ${total} hold after this extractor runs?","options":["12,50, because the unescaped dot matches the comma","TOTAL_NOT_FOUND, because 12,50 has no dot","2.10, the first number with a real dot","12, because the dot ends the group"],"correct":0,"explanation":"An unescaped . matches any character, including the comma, so the pattern matches 12,50. Escape it as \\. when you mean a literal dot.","code":"Response body\n<span id=\"cart\">total=12,50;tax=2.10;currency=EUR</span>\n\nRegular Expression Extractor\n  Name of created variable   total\n  Regular expression         total=(\\d+.\\d+)\n  Template                   $1$\n  Match No.                  1\n  Default value              TOTAL_NOT_FOUND"},
    {"topic":"correlation-regex-and-extractors","section":"Groovy: pick a random match","question":"What does this JSR223 PostProcessor write to jmeter.log?","options":["Found 3: p10,p11","Found 3: null,p10,p11","Found 4: p10,p11,p12,null","Found 3: p10,p11,p12"],"correct":3,"explanation":"With Match No. -1 the variables run from productId_1 to productId_matchNr, so a loop from 1 to n reads all three.","code":"// productId_matchNr = \"3\"\n// productId_1 = p10, productId_2 = p11, productId_3 = p12\nint n = vars.get(\"productId_matchNr\") as int\ndef ids = []\nfor (int i = 1; i <= n; i++) {\n    ids << vars.get(\"productId_\" + i)\n}\nlog.info(\"Found ${n}: \" + ids.join(\",\"))"},
    {"topic":"correlation-regex-and-extractors","section":"Groovy: extract in code with clear failures","question":"Why does the course suggest a JSR223 PostProcessor that fails the sample when a value is missing?","options":["It is faster than every built-in extractor","A loud failure is easier to debug than an empty variable","Extractors cannot read HTML, only JSON bodies","It lets the request send ${token} without errors"],"correct":1,"explanation":"Failing the sample with a clear message (and logging it) shows exactly where correlation broke, instead of a confusing server error later."},
    {"topic":"correlation-regex-and-extractors","section":"Regex essentials for JMeter","question":"Where does the course say you should try out a new extraction pattern before running the test?","options":["In View Results Tree, using the RegExp Tester view","In jmeter.log, after a 50-user run in CLI mode","In the HTML dashboard built with -e -o after a run","In the Summary Report's error column during a run"],"correct":0,"explanation":"Test patterns in View Results Tree with the RegExp Tester view against a real response before relying on them."},
    {"topic":"correlation-regex-and-extractors","section":"Correlation","question":"Which statement about correlation is false?","options":["It captures a server value and sends it back in later requests","Session IDs, CSRF tokens, view state and order IDs are typical","It replaces every recorded value with a random generated one","The hard-coded value is replaced by a variable such as ${token}"],"correct":2,"explanation":"Correlation is about values the server sends; you capture them where they first appear. Random values are parameterization, not correlation."},
    {"topic":"correlation-regex-and-extractors","section":"Interview questions","question":"Login responses are JSON, but the team uses a regex to pull the token. A reviewer asks for a change. Which reasoning matches the course?","options":["Keep the regex: regex is always the fastest and safest","Use a JSON Extractor: it is clearer and safer for JSON bodies","Use XPath2: JSON can be read as XML by JMeter","Use a CSS Selector: tokens are always HTML attributes"],"correct":1,"explanation":"For JSON bodies the JSON Extractor is clearer and safer; regex is for HTML, headers or mixed text."},
    {"topic":"correlation-regex-and-extractors","section":"Extractors","question":"The HTML around a token never changes and the script must be fast, but the team has no regex skills. Which extractor fits?","options":["XPath2 Extractor","JSON Extractor","Regular Expression Extractor","Boundary Extractor"],"correct":3,"explanation":"The Boundary Extractor is fast and needs no regex: set a left and right boundary around the value, which works when the surrounding text is stable."},
    {"topic":"correlation-regex-and-extractors","section":"Regex essentials for JMeter","question":"Which pattern extracts 1299 from this text?","options":["Pattern 1","Pattern 2","Pattern 3","Pattern 4"],"correct":1,"explanation":"( and ) are special in regex, so the literal brackets must be escaped as \\( and \\). Pattern 1 makes (EUR) a group with no brackets to match, so it finds nothing and its $1$ would be EUR anyway; 3 and 4 are not valid regex.","code":"Response body\n<p>Price (EUR): 1299</p>\n\nCandidate patterns\n1   Price (EUR): (\\d+)\n2   Price \\(EUR\\): (\\d+)\n3   Price (EUR\\): (\\d+)\n4   Price \\(EUR): (\\d+)\nTemplate $1$ for all four"},
    {"topic":"correlation-regex-and-extractors","section":"Regex essentials for JMeter","question":"View Results Tree shows this for the failing login. What is the right fix?","options":["Change the pattern so it matches name=\"_csrf\" on the page","Remove the default value so the real token gets sent","Move the extractor to the response of 03_Login instead","Add a timer so the token has time to reach the variable"],"correct":0,"explanation":"The default shows the extractor ran but found nothing: the page calls the field _csrf, so name=\"csrf\" never matches. That is exactly why the course says to set a default value: failures become obvious.","code":"03_Login, Request tab\nPOST http://shop.local/login\nusername=ana02&password=Secret1&csrf=TOKEN_NOT_FOUND\nResponse: 403 Forbidden, \"invalid CSRF token\"\n\n02_LoginPage, Response tab (excerpt)\n<input type=\"hidden\" name=\"_csrf\" value=\"d41f7a\">\n\nExtractor on 02_LoginPage\n  Regular expression   name=\"csrf\" value=\"(.+?)\"\n  Default value        TOKEN_NOT_FOUND"},
    {"topic":"parameterization-and-test-design","section":"Parameterization","question":"Every virtual user logs in as ana, and the server locks the account. Which setting causes it?","options":["Sharing mode, which should be \"All threads\"","Recycle on EOF, which sends row 1 again to every user","Variable names, which must match the header row","Stop thread on EOF, which must be True for logins"],"correct":0,"explanation":"With \"All threads\" each read takes the next row, so users get different accounts; with each thread reading its own copy, every user starts at row 1 (ana).","code":"CSV Data Set Config\n  Filename                  users.csv\n  Variable names            username,password\n  Recycle on EOF            True\n  Stop thread on EOF        False\n  Sharing mode              Current thread\nusers.csv\n  ana,Secret1\n  ben,Secret2\n  cara,Secret3"},
    {"topic":"parameterization-and-test-design","section":"Parameterization","question":"Which account does the 7th read get?","options":["eli, because the file stays on its last row","No account; the thread stops at end of file","ben, because the file starts again at row 1","ana, because every read after EOF is row 1"],"correct":2,"explanation":"Each read takes the next row; after eli (read 5) recycle on EOF starts again at the top, so read 6 is ana and read 7 is ben.","code":"CSV Data Set Config\n  Filename           users.csv\n  Variable names     username,password\n  Recycle on EOF     True\n  Sharing mode       All threads\nusers.csv (5 rows, no header)\n  ana / ben / cara / dev / eli\nReads happen one after another across all users:\n  read 1 = ana, read 2 = ben, ..."},
    {"topic":"parameterization-and-test-design","section":"Parameterization","question":"Every request in one test day sends this body. Which part has the same value in every request sent on 12 December 2026?","options":["ref","day","qty","coupon"],"correct":1,"explanation":"__UUID, __Random and __RandomString give a fresh value each time; __time(yyyyMMdd) gives the date, 20261212, which stays the same all day.","code":"POST /api/orders\n{\n  \"ref\":     \"${__UUID()}\",\n  \"qty\":     ${__Random(1,5)},\n  \"day\":     \"${__time(yyyyMMdd)}\",\n  \"coupon\":  \"${__RandomString(8,abcdef)}\"\n}\nFunctions are evaluated each time the request is sent\nTest runs from 09:00 to 17:00 the same day"},
    {"topic":"parameterization-and-test-design","section":"Test design in JMeter","question":"With this command, what users, ramp-up and host does the run use?","options":["10 users, 30 s ramp-up, localhost","100 users, 60 s ramp-up, staging.local","100 users, no ramp-up, staging.local","100 users, 30 s ramp-up, staging.local"],"correct":3,"explanation":"__P(name,default) reads the property passed with -J, or falls back to the default: users=100 and host=staging.local come from -J, rampup was not passed so it is 30.","code":"In the plan\n  Number of threads    ${__P(users,10)}\n  Ramp-up period       ${__P(rampup,30)}\n  Server name          ${__P(host,localhost)}\n  Duration             ${__P(duration,600)}\n\nCommand\njmeter -n -t shop.jmx -Jusers=100 -Jhost=staging.local -l out.jtl"},
    {"topic":"parameterization-and-test-design","section":"Test design in JMeter","question":"The CI job asks for 200 users, but the run only starts 10. Why?","options":["-J values only work in GUI mode, so CI falls back to defaults","-Jrampup=100 overrides the user count with its own value","The property is named users in the plan but threads on the command line","__P can only read the host, not numbers such as thread counts"],"correct":2,"explanation":"__P(users,10) looks for a property called users; -Jthreads sets a different property, so the default 10 is used. Rename one so they match.","code":"In the plan\n  Number of threads    ${__P(users,10)}\n  Ramp-up period       ${__P(rampup,60)}\n  Server name          ${__P(host,localhost)}\n\nCI step\njmeter -n -t shop.jmx -Jthreads=200 -Jrampup=100 -Jhost=preprod.local -l ci.jtl\n\nRun log: Thread Group started 10 threads"},
    {"topic":"parameterization-and-test-design","section":"Think time and pacing","question":"About what throughput will this test reach?","options":["About 10 per second; the timer cannot speed users up","20 per second, because the timer enforces the target","1,200 per second, as set on the timer","About 2 per second, because the timer adds delay"],"correct":0,"explanation":"1,200 per minute is 20 per second, but 10 threads at 1 s per request can do at most about 10 per second. These timers only add delay, so you still need enough threads.","code":"Thread Group\n  Number of threads        10\n  Loop count               Infinite\n  01_Search (HTTP Request)\n    Constant Throughput Timer\n      Target throughput    1200 samples per minute\nMeasured: each 01_Search request takes about 1 s\nNo other timers in the plan\nGoal: 20 requests per second"},
    {"topic":"parameterization-and-test-design","section":"Think time and pacing","question":"Each user starts a new iteration every 10 seconds (pacing), whatever the iteration's own length. With 30 users, about how many iterations start per second?","options":["30 per second","About 4 per second","10 per second","3 per second"],"correct":3,"explanation":"Each user starts one iteration every 10 s, so 30 users start 30 / 10 = 3 iterations per second. The iteration itself takes about 6.9 s; pacing fills the rest so the rate stays steady.","code":"Thread Group (30 users, infinite loops)\n  Iteration\n    01_Home      ~0.5 s\n    think time   3 s\n    02_Search    ~0.8 s\n    think time   2 s\n    03_Product   ~0.6 s\n  Pacing: start each iteration 10 s after the previous one started"},
    {"topic":"parameterization-and-test-design","section":"Test design in JMeter","question":"Over 1,000 iterations, about how many times does the buy flow run?","options":["About 15","About 150","About 600","About 333"],"correct":1,"explanation":"Percent executions runs the child in that share of iterations: 15% of 1,000 is about 150, matching the 60/25/15 workload mix.","code":"Thread Group (20 users)\n  Throughput Controller \"Browse\"   Percent executions  60\n    Module Controller -> Fragment Browse\n  Throughput Controller \"Search\"   Percent executions  25\n    Module Controller -> Fragment Search\n  Throughput Controller \"Buy\"      Percent executions  15\n    Module Controller -> Fragment Buy\nTotal iterations across all users: 1,000"},
    {"topic":"parameterization-and-test-design","section":"Test design in JMeter","question":"The Checkout fragment never runs. Why?","options":["No Module Controller calls the Checkout fragment","Test Fragments only run in the setUp Thread Group","A plan may hold at most three Test Fragments","Fragments run in alphabetical order and Checkout is skipped"],"correct":0,"explanation":"Keep one Test Fragment per flow and call it with a Module Controller; a fragment that no Module Controller references is never run.","code":"Test Plan\n  Thread Group (50 users)\n    Module Controller -> Fragment Login\n    Module Controller -> Fragment Search\n    Module Controller -> Fragment Logout\n  Test Fragment \"Login\"\n  Test Fragment \"Search\"\n  Test Fragment \"Checkout\"\n  Test Fragment \"Logout\""},
    {"topic":"parameterization-and-test-design","section":"Test design in JMeter","question":"The same script must run against dev, staging and pre-prod with different loads. What does the course recommend?","options":["Keep three copies of the .jmx, one per environment","Edit the host and user count in the GUI before each run","Read host and load with __P() and pass -J values per run","Put the three hosts in a CSV file and recycle it"],"correct":2,"explanation":"Put server names and load numbers in properties (__P()) so the same script runs anywhere, and pass them with -J on the command line or from CI."},
    {"topic":"parameterization-and-test-design","section":"Parameterization","question":"The server rejects orders with \"orderRef already used\" after a few hundred orders. Which change fixes it?","options":["Use ${__Random(1,1000)} so the numbers are larger","Use ${__UUID()} for orderRef","Use ${__time(yyyyMMdd)} for orderRef","Read orderRef from a CSV with Recycle on EOF set to True"],"correct":1,"explanation":"__Random(1,100) has only 100 possible values, so repeats come quickly; a UUID is fresh for every request. The date repeats all day, and a recycled CSV repeats too.","code":"POST /api/orders\n{\n  \"orderRef\": \"ORD-${__Random(1,100)}\",\n  \"productId\": \"${productId}\",\n  \"qty\": 1\n}\nLoad: 50 users, 2,000 orders in 20 minutes\nServer rule: orderRef must be unique\nErrors start after about 40 orders"},
    {"topic":"parameterization-and-test-design","section":"Parameterization","question":"Which value could ${__RandomString(8,abcdef)} produce?","options":["A","B","C","D"],"correct":0,"explanation":"The first argument is the length (8) and the second the characters to choose from (a to f): only fadebcaf has 8 characters, all from that set. B has 7, C contains g, D uses digits.","code":"Body template\n{\n  \"coupon\": \"${__RandomString(8,abcdef)}\"\n}\nFunction: __RandomString(length, characters to use)\nCandidate values seen in four different logs\n  A  fadebcaf\n  B  fadebca\n  C  fadebcag\n  D  12345678"},
    {"topic":"parameterization-and-test-design","section":"Hands-on lab: end-to-end shop flow, fully correlated","question":"With login and logout in Once Only Controllers, how many logins does this run make?","options":["200 logins","10 logins","20 logins","1 login"],"correct":2,"explanation":"A Once Only Controller runs its children once per user (thread), so 20 users log in once each; search and product run 20 × 10 = 200 times. (Logout in a Once Only Controller also runs on the first iteration, a design choice the lab asks you to explain.)","code":"Thread Group\n  Number of threads    20\n  Loop count           10\n  Once Only Controller\n    01_Login\n  02_Search\n  03_Product\n  Once Only Controller\n    09_Logout"},
    {"topic":"parameterization-and-test-design","section":"Parameterization","question":"The test reports 100% errors, and the request shows the text below. What is wrong?","options":["The CSV names are user,pass; the request uses other names","The CSV must have a header row for the names to work","Sharing mode must be Current thread for logins","The CSV is read only after the first request"],"correct":0,"explanation":"The CSV creates ${user} and ${pass}; ${username} and ${password} are never set, so their literal text is sent. Make the names match.","code":"CSV Data Set Config\n  Filename         users.csv\n  Variable names   user,pass\n  Sharing mode     All threads\n02_Login, Request tab\nPOST /login\nusername=${username}&password=${password}\nResponse: 401 Unauthorized"},
    {"topic":"parameterization-and-test-design","section":"Think time and pacing","question":"50 users run with 10 s pacing. Under load an iteration now takes 12 s on its own. About how many iterations start per second?","options":["5 per second, because pacing keeps the rate fixed","6 per second, because pacing speeds users up","2.5 per second, because pacing is added after the 12 s","About 4.2 per second; pacing cannot shorten an iteration"],"correct":3,"explanation":"Pacing only adds delay up to the target interval. When an iteration already takes 12 s, each user starts one every 12 s: 50 / 12 ≈ 4.2 per second instead of 50 / 10 = 5."},
    {"topic":"parameterization-and-test-design","section":"Interview questions","question":"Which statement about think time and pacing is correct?","options":["Think time controls how often iterations start; pacing is the pause between steps","Think time is the pause between steps; pacing is how often each iteration starts","Both are the same setting with different names in different tools","Pacing is a timer that makes slow users send requests faster"],"correct":1,"explanation":"Think time is the pause between steps; pacing controls how often each iteration starts, which keeps the rate steady."},
    {"topic":"parameterization-and-test-design","section":"Think time and pacing","question":"Which statement about the Constant Throughput Timer is false?","options":["It makes threads send faster when the server is slow","It can only add delay to hit the target rate","You still need enough threads to reach the target rate","The Throughput Shaping Timer plugin is another way to hit a rate"],"correct":0,"explanation":"Throughput timers can only add delay, never speed users up; with too few threads the target cannot be reached."},
    {"topic":"parameterization-and-test-design","section":"Hands-on lab: end-to-end shop flow, fully correlated","question":"Which lab step is this plan still missing before the 20-user CLI run?","options":["Adding the CSV files with accounts and search terms","Applying the workload mix with Throughput Controllers","Replacing the hard-coded host and load numbers with __P()","Adding extractors where each dynamic value first appears"],"correct":2,"explanation":"Step 8 replaces hard-coded host and load numbers with __P() properties; here the host, port, threads and duration are still typed in.","code":"shop.jmx\n  HTTP Request Defaults: server name shop.local, port 3000\n  CSV Data Set Config users.csv (20 accounts)\n  CSV Data Set Config search.csv (30 terms)\n  Once Only Controller: 01_Login\n  Throughput Controllers: browse 60%, search 25%, buy 15%\n  Extractors for token, session and basket ID\n  Debug Sampler checked in View Results Tree\n  Thread Group: 20 threads, 600 s duration (typed in)"},
    {"topic":"parameterization-and-test-design","section":"Test design in JMeter","question":"A nightly job runs the plan against two environments. Which host does the pre-prod run hit?","options":["preprod.local, from the file name preprod.jtl","localhost, the default in __P","staging.local, kept from the first command","No host, so every request fails at once"],"correct":1,"explanation":"Each jmeter command is a separate run; the second passes no -Jhost, so __P(host,localhost) falls back to localhost. Pass -Jhost=preprod.local too.","code":"In the plan\n  Server name     ${__P(host,localhost)}\n  Threads         ${__P(users,10)}\n\nnightly.sh\njmeter -n -t shop.jmx -Jhost=staging.local -Jusers=50 -l staging.jtl\njmeter -n -t shop.jmx -Jusers=200 -l preprod.jtl\n\nSecond run log: Thread Group started 200 threads"},
    {"topic":"parameterization-and-test-design","section":"Test design in JMeter","question":"Why does the course put server names and load numbers in properties instead of the .jmx file?","options":["Properties make JMeter's own CPU use much lower","The .jmx cannot hold numbers such as thread counts","Properties are the only way to use a CSV file","The same script runs anywhere, with values passed by -J"],"correct":3,"explanation":"Properties keep one script reusable: pass the host and load with -J on the command line or from CI rather than editing the .jmx."},
    {"topic":"parameterization-and-test-design","section":"Hands-on lab: end-to-end shop flow, fully correlated","question":"Lab step 4 adds a Debug Sampler. What is it for?","options":["It replaces the extractors in the final run","It records the browser traffic a second time","It lets you check all variables in View Results Tree","It builds the HTML dashboard after the CLI run"],"correct":2,"explanation":"In the lab, a Debug Sampler shows every variable's value in View Results Tree, so you can confirm each extractor and CSV read worked."},
    {"topic":"parameterization-and-test-design","section":"Parameterization","question":"What does this part of the request look like when sent on 12 December 2026?","options":["/reports?day=20261212&n=2","/reports?day=12122026&n=4","/reports?day=2026-12-12&n=0","/reports?day=${__time(yyyyMMdd)}&n=2"],"correct":0,"explanation":"yyyyMMdd gives 20261212 (year, month, day, no separators), and __Random(1,3) gives 1, 2 or 3, so only the second option is possible.","code":"GET /reports?day=${__time(yyyyMMdd)}&n=${__Random(1,3)}\n\nFunction reference from the course\n  __Random(min,max)       a random number per request\n  __UUID()                a fresh UUID per request\n  __time(format)          the current time in that format\n  __RandomString(n,chars) n random characters from chars\nRun date: 12 December 2026"},
    {"topic":"parameterization-and-test-design","section":"Hands-on lab: end-to-end shop flow, fully correlated","question":"The lab's 20-user run shows 3% errors. What does step 9 ask you to do?","options":["Accept it; 3% is within the usual 5% limit","Raise the user count until the errors stabilise","Remove the failing samplers from the plan","Fix anything red, because the target error rate is 0%"],"correct":3,"explanation":"Step 9 runs 20 users for 10 minutes in CLI with a target error rate of 0%, and you fix anything red."},
    {"topic":"parameterization-and-test-design","section":"Think time and pacing","question":"The NFR needs exactly 40 requests per second for 30 minutes. Which setup can deliver it?","options":["Option A","Option B","Option C","Option D"],"correct":1,"explanation":"2,400 per minute is 40 per second. B has enough threads (up to about 100 per second) and the timer holds it to 40; C can reach only about 20; A about 10; D about 100 / 5 = 20 on average.","code":"Option A: 10 threads, no timer\n          each request takes about 1 s\nOption B: 100 threads, Constant Throughput Timer at 2,400/min\n          each request takes about 1 s\nOption C: 20 threads, Constant Throughput Timer at 2,400/min\n          each request takes about 1 s\nOption D: 100 threads, Uniform Random Timer 3 to 5 s\n          each request takes about 1 s"},
    {"topic":"parameterization-and-test-design","section":"Parameterization","question":"Fifty virtual users share one login and the server locks the account after 5 parallel sessions. What does the test actually measure?","options":["Account lockouts, not the system's performance","The real login performance under load","The pacing of the login step only","The cost of the CSV Data Set Config"],"correct":0,"explanation":"When users share an account, the server reacts to the sharing (lockouts) rather than to real load; give each user its own account from a CSV."},
    {"topic":"parameterization-and-test-design","section":"Test design in JMeter","question":"Which statement about the course's test design advice is false?","options":["Use one Test Fragment per flow, called by Module Controllers","Apply the mix with a Throughput or Weighted Switch Controller","Put every flow in one long Thread Group with no fragments","Put hosts and load numbers in properties passed with -J"],"correct":2,"explanation":"The course asks for modular scripts: one Test Fragment per flow called with Module Controllers, properties for environment values and a controller for the mix."},
    {"topic":"parameterization-and-test-design","section":"Hands-on lab: end-to-end shop flow, fully correlated","question":"In lab step 2, why record the flow a second time with a different user?","options":["To double the number of samplers in the script","To diff the recordings and spot the dynamic values","To create the second CSV file with search terms","To check the HTTPS certificate is still trusted"],"correct":1,"explanation":"Diffing two recordings in a text compare tool shows which values change (token, session, basket ID); those are the ones to extract and replace with variables."},
    {"topic":"parameterization-and-test-design","section":"Think time and pacing","question":"Which part of this user's timeline is pacing?","options":["The 3 s wait after 01_Home, before the search step","The 2 s wait after 02_Search, before the product page","The 0.5 s response time of 01_Home at the iteration start","The wait until t = 10 s, when the next iteration starts"],"correct":3,"explanation":"The 3 s and 2 s pauses between steps are think time; holding each iteration to start every 10 s is pacing, which keeps the rate steady.","code":"One user, one iteration\nt = 0.0 s   01_Home sent (0.5 s)\nt = 0.5 s   wait 3 s\nt = 3.5 s   02_Search sent (0.8 s)\nt = 4.3 s   wait 2 s\nt = 6.3 s   03_Product sent (0.6 s)\nt = 6.9 s   wait until t = 10.0 s\nt = 10.0 s  next iteration starts with 01_Home"},
    {"topic":"parameterization-and-test-design","section":"Parameterization","question":"Search terms must differ per user, and each user must keep its own login. Which setup matches the lab?","options":["Option A","Option B","Option C","Option D"],"correct":1,"explanation":"The lab creates users.csv with 20 test accounts and search.csv with 30 terms, read by two CSV Data Set Configs; \"All threads\" gives each read the next row. Random strings are not real accounts.","code":"Option A: one CSV, users.csv, with username,password,term\n          sharing mode Current thread\nOption B: users.csv (20 accounts) and search.csv (30 terms),\n          two CSV Data Set Configs, sharing mode All threads\nOption C: no CSV; username ${__RandomString(8,abcdef)}\n          and term ${__UUID()}\nOption D: one CSV with a single row: ana,Secret1,shoes\n          recycle on EOF True"},
    {"topic":"parameterization-and-test-design","section":"Test design in JMeter","question":"The workload model says 60% browse, 25% search and 15% buy. Which element applies that mix inside one Thread Group?","options":["A Throughput Controller per flow, in percent executions","A Constant Throughput Timer set to 60, 25 and 15","A CSV Data Set Config with 60, 25 and 15 rows","A Once Only Controller around each of the flows"],"correct":0,"explanation":"Use a Throughput Controller (percent executions) or a Weighted Switch Controller to apply the workload mix; the timer controls rate, not the mix."},
    {"topic":"groovy-and-jsr223-scripting","section":"Groovy vs BeanShell","question":"JMeter's own CPU climbs from 30% to 90% during the run. What in this script causes it?","options":["${...} in the body makes each value a new script to compile","log.info writes too much to jmeter.log","vars.put is slow because variables are shared by all users","Groovy is interpreted on every call, like BeanShell"],"correct":0,"explanation":"JMeter swaps ${orderId} into the script text before Groovy compiles it, so every new value is a new script and caching stops helping. Read values with vars.get(\"orderId\") instead.","code":"// JSR223 PostProcessor, language Groovy\n// \"Cache compiled script if available\" is ticked\ndef orderId = \"${orderId}\"\ndef qty = \"${qty}\"\nlog.info(\"Order \" + orderId + \" qty \" + qty)\nvars.put(\"lastOrder\", orderId)\n\n// 200 users, each order has a different orderId\n// JMeter CPU: 30% at start, 90% after 20 minutes"},
    {"topic":"groovy-and-jsr223-scripting","section":"Groovy vs BeanShell","question":"The CSV holds the username O\"Brien for one user. What happens when this script runs for that user?","options":["The quote is escaped automatically and the body is correct","The value is ignored and name becomes an empty string","The quote becomes part of the script, which no longer compiles","JMeter skips the row and reads the next user from the CSV"],"correct":2,"explanation":"${username} is pasted into the script text, so the script becomes def name = \"O\"Brien\", which is broken code. A value with quotes or code becomes part of the script; use vars.get(\"username\").","code":"// JSR223 PreProcessor, language Groovy\n// username comes from users.csv\ndef name = \"${username}\"\ndef body = '{\"user\":\"' + name + '\"}'\nvars.put(\"loginBody\", body)\nlog.info(\"Login body ready\")\n\n// For most users this works.\n// users.csv row 17:  O\"Brien,Secret17"},
    {"topic":"groovy-and-jsr223-scripting","section":"Groovy: build a JSON request body","question":"What does this JSR223 PreProcessor log?","options":["{\"orderId\":\"A-1001\",\"qty\":\"3\",\"user\":\"ana\",\"gift\":\"false\"}","{\"orderId\":\"A-1001\",\"qty\":3,\"user\":\"ana\",\"gift\":false}","[orderId:A-1001, qty:3, user:ana, gift:false]","{\"orderId\":\"A-1001\",\"qty\":21,\"user\":\"ana\",\"gift\":false}"],"correct":1,"explanation":"JsonOutput.toJson turns the map into JSON: strings in quotes, numbers and booleans without. 2 + 1 is the number 3. The [key:value] form is how Groovy prints a map, not JSON.","code":"import groovy.json.JsonOutput\n\nvars.put(\"username\", \"ana\")\ndef body = [\n    orderId : \"A-\" + 1001,\n    qty     : 2 + 1,\n    user    : vars.get(\"username\"),\n    gift    : false\n]\nvars.put(\"orderBody\", JsonOutput.toJson(body))\nlog.info(vars.get(\"orderBody\"))"},
    {"topic":"groovy-and-jsr223-scripting","section":"Groovy: build a JSON request body","question":"On 12 December 2026, which body could this PreProcessor produce for the user ana?","options":["{\"orderId\":\"3f1c…\",\"qty\":0,\"date\":\"2026-12-12\",\"user\":\"ana\"}","{\"orderId\":\"3f1c…\",\"qty\":6,\"date\":\"2026-12-12\",\"user\":\"ana\"}","{\"orderId\":\"3f1c…\",\"qty\":5,\"date\":\"20261212\",\"user\":\"ana\"}","{\"orderId\":\"3f1c…\",\"qty\":5,\"date\":\"2026-12-12\",\"user\":\"ana\"}"],"correct":3,"explanation":"nextInt(5) returns 0 to 4, so qty is 1 to 5; the format yyyy-MM-dd gives 2026-12-12 with dashes.","code":"import groovy.json.JsonOutput\n\ndef body = [\n    orderId : UUID.randomUUID().toString(),\n    qty     : new Random().nextInt(5) + 1,\n    date    : new Date().format(\"yyyy-MM-dd\"),\n    user    : vars.get(\"username\")\n]\nvars.put(\"orderBody\", JsonOutput.toJson(body))\n// In the HTTP Request body data: ${orderBody}"},
    {"topic":"groovy-and-jsr223-scripting","section":"Groovy: build a JSON request body","question":"The CSV Data Set Config names its columns user,pass. What does this script put in orderBody?","options":["{\"sku\":\"p10\",\"qty\":1,\"user\":\"ana\"}","{\"sku\":\"p10\",\"qty\":1,\"user\":\"${username}\"}","{\"sku\":\"p10\",\"qty\":1,\"user\":null}","The script fails because username is not defined"],"correct":2,"explanation":"The CSV created ${user}, not ${username}; vars.get returns null for a variable that was never set, and JsonOutput writes it as null.","code":"import groovy.json.JsonOutput\n\n// CSV Data Set Config: Variable names = user,pass\n// this thread read the row:  ana,Secret1\ndef body = [\n    sku     : \"p10\",\n    qty     : 1,\n    user    : vars.get(\"username\")\n]\nvars.put(\"orderBody\", JsonOutput.toJson(body))"},
    {"topic":"groovy-and-jsr223-scripting","section":"Groovy: parse and assert JSON","question":"The response is {\"status\":\"ok\",\"total\":12} and took 1,500 ms. What does this JSR223 Assertion do?","options":["Fails with \"Status was ok\"","Passes, because ok and OK are the same status","Fails with \"Too slow: 1500 ms\"","Passes, because the time is under 2,000 ms"],"correct":0,"explanation":"The comparison is case-sensitive, so \"ok\" != \"OK\" and the assertion fails with \"Status was ok\"; the time check does not fire at 1,500 ms.","code":"import groovy.json.JsonSlurper\n\ndef json = new JsonSlurper().parseText(prev.getResponseDataAsString())\nif (json.status != \"OK\") {\n    AssertionResult.setFailure(true)\n    AssertionResult.setFailureMessage(\"Status was ${json.status}\")\n}\nif (prev.getTime() > 2000) {\n    AssertionResult.setFailure(true)\n    AssertionResult.setFailureMessage(\"Too slow: ${prev.getTime()} ms\")\n}"},
    {"topic":"groovy-and-jsr223-scripting","section":"Groovy: parse and assert JSON","question":"The response is {\"status\":\"OK\"} and took exactly 2,000 ms. What is the outcome?","options":["Fails with \"Too slow: 2000 ms\"","Fails with \"Status was OK\"","Fails with both messages joined","Passes; neither check fires"],"correct":3,"explanation":"The status matches and 2000 > 2000 is false, so neither branch runs and the assertion passes.","code":"import groovy.json.JsonSlurper\n\ndef json = new JsonSlurper().parseText(prev.getResponseDataAsString())\nif (json.status != \"OK\") {\n    AssertionResult.setFailure(true)\n    AssertionResult.setFailureMessage(\"Status was ${json.status}\")\n}\nif (prev.getTime() > 2000) {\n    AssertionResult.setFailure(true)\n    AssertionResult.setFailureMessage(\"Too slow: ${prev.getTime()} ms\")\n}"},
    {"topic":"groovy-and-jsr223-scripting","section":"Groovy: parse and assert JSON","question":"The API now nests the status. What does this assertion report?","options":["It passes, because the status is OK","It fails with \"Status was null\"","It fails with \"Status was OK\"","It throws an error and stops the thread"],"correct":1,"explanation":"The top level has no status field, so json.status is null, which is not \"OK\". The check must read json.order.status.","code":"import groovy.json.JsonSlurper\n\n// Response body: {\"order\": {\"id\": 9917, \"status\": \"OK\"}}\ndef json = new JsonSlurper().parseText(prev.getResponseDataAsString())\nif (json.status != \"OK\") {\n    AssertionResult.setFailure(true)\n    AssertionResult.setFailureMessage(\"Status was ${json.status}\")\n}\n// response time: 300 ms"},
    {"topic":"groovy-and-jsr223-scripting","section":"Groovy: change the request at run time","question":"The sampler is set to GET /api/orders/0. What request is actually sent?","options":["GET /api/orders/p12 with Authorization: Bearer xyz789","GET /api/orders/0 with no extra header","GET /api/orders/p12 with Authorization: Bearer adminToken","GET /api/orders/0 with Authorization: Bearer xyz789"],"correct":0,"explanation":"In a PreProcessor, sampler is the request about to be sent: the script adds the header with the property's value and replaces the path before it goes out.","code":"// JSR223 PreProcessor under 04_Order (GET /api/orders/0)\n// props: adminToken = \"xyz789\"\n// vars:  pickedProduct = \"p12\"\nimport org.apache.jmeter.protocol.http.control.Header\n\nsampler.getHeaderManager().add(new Header(\"Authorization\", \"Bearer \" + props.get(\"adminToken\")))\nsampler.setPath(\"/api/orders/\" + vars.get(\"pickedProduct\"))\nlog.info(\"Path now \" + sampler.getPath())"},
    {"topic":"groovy-and-jsr223-scripting","section":"Objects available in JSR223","question":"Every main-group request sends \"Authorization: Bearer null\". What is the bug?","options":["The setUp group runs after the main group, so the token is late","props.get only works inside a JSR223 Sampler, not a PreProcessor","vars are per thread; the setUp must use props.put to share it","The JSON Extractor cannot run in a setUp Thread Group"],"correct":2,"explanation":"vars belong to one thread and cannot cross thread groups; store the token with props.put(\"adminToken\", vars.get(\"token\")) and read it with props.get.","code":"setUp Thread Group (1 user)\n  00_AdminLogin   POST /api/login   (JSON Extractor -> token)\n    JSR223 PostProcessor\n      vars.put(\"adminToken\", vars.get(\"token\"))\nThread Group (100 users)\n  JSR223 PreProcessor\n    def t = props.get(\"adminToken\")\n    vars.put(\"auth\", \"Bearer \" + t)\n  01_Orders   GET /api/orders   (header Authorization: ${auth})"},
    {"topic":"groovy-and-jsr223-scripting","section":"Objects available in JSR223","question":"What does the PreProcessor under 03_Product log?","options":["prev: 03_Product 200","prev: 02_Search 500","prev: 01_Home 200","prev: null null"],"correct":1,"explanation":"In a PreProcessor, prev is the previous sampler's result (02_Search, code 500); the current response exists only from PostProcessors onward.","code":"Thread Group (1 user, 1 loop)\n  01_Home      GET /            -> 200\n  02_Search    GET /search      -> 500\n  03_Product   GET /product/42  -> 200\n    JSR223 PreProcessor\n      log.info(\"prev: ${prev.getSampleLabel()} ${prev.getResponseCode()}\")\nNo other elements\nResponses are shown after each arrow"},
    {"topic":"groovy-and-jsr223-scripting","section":"Groovy: save failed responses for later","question":"Thread 3's sample 03_Pay failed with code 500 and an 800-character body. What does this JSR223 Listener write?","options":["errors.log gets one entry with the full 800-character body","errors_3.log gets one line with only the label and the code","Nothing, because the listener only writes successful samples","errors_3.log gets date, 03_Pay, 500, then 500 chars of body"],"correct":3,"explanation":"The file name uses the thread number (errors_3.log); the entry has the date, label and code, then take(500) keeps only the first 500 characters of the body. Only failed samples are written.","code":"// JSR223 Listener (Groovy)\nif (!prev.isSuccessful()) {\n    new File(\"errors_${ctx.getThreadNum()}.log\") <<\n        \"${new Date()} ${prev.getSampleLabel()} ${prev.getResponseCode()}\\n\" +\n        \"${prev.getResponseDataAsString().take(500)}\\n\\n\"\n}\n\n// thread number: 3\n// label 03_Pay, code 500, body length 800"},
    {"topic":"groovy-and-jsr223-scripting","section":"Objects available in JSR223","question":"Which line uses an object that is not available in its element?","options":["Line 1","Line 3","Line 5","Line 7"],"correct":2,"explanation":"AssertionResult is the result object of a JSR223 Assertion; a PreProcessor has no assertion result. SampleResult belongs to the JSR223 Sampler, sampler to pre-processors, and vars, props, ctx and log are always there.","code":"1  JSR223 Sampler:        SampleResult.setResponseData(\"ok\", \"UTF-8\")\n2  JSR223 Assertion:      AssertionResult.setFailure(true)\n3  JSR223 PreProcessor:   sampler.setPath(\"/api/v2/orders\")\n4  JSR223 PostProcessor:  def code = prev.getResponseCode()\n5  JSR223 PreProcessor:   AssertionResult.setFailureMessage(\"too slow\")\n6  JSR223 PostProcessor:  vars.put(\"id\", \"42\")\n7  Any JSR223 element:    log.info(\"thread \" + ctx.getThreadNum())\n8  Any JSR223 element:    props.put(\"ready\", \"true\")"},
    {"topic":"groovy-and-jsr223-scripting","section":"Groovy vs BeanShell","question":"What best explains these two runs of the same plan?","options":["BeanShell is interpreted on every call and made JMeter the bottleneck","Groovy skipped some of the checks, so it sent requests faster","The server warmed up between runs, so run 2 is not comparable","BeanShell measures time more accurately, so run 1 is the true result"],"correct":0,"explanation":"BeanShell is interpreted each call and becomes a bottleneck under load; in run 1 the load generator, not the server, was the limit (server CPU only 40%). Compiled, cached Groovy removes it.","code":"Same plan, same 50 users, same server\nRun 1   12 BeanShell PreProcessors and Assertions\n        JMeter CPU 95%, throughput 180 TPS, p95 3.9 s\nRun 2   same logic as JSR223 Groovy, cache ticked\n        JMeter CPU 22%, throughput 310 TPS, p95 1.1 s\nServer CPU: 40% in run 1, 70% in run 2\nServer logs: no errors in either run\nLoad generator: the same machine for both runs"},
    {"topic":"groovy-and-jsr223-scripting","section":"Groovy vs BeanShell","question":"Which JSR223 setup follows the course's advice?","options":["Setup A","Setup B","Setup C","Setup D"],"correct":3,"explanation":"Use JSR223 with Groovy, tick \"Cache compiled script\", and read values with vars.get (or the Parameters field), never ${var} in the body.","code":"Setup A  BeanShell PreProcessor, reads ${token} in the body\nSetup B  JSR223, language Groovy, cache unticked,\n         reads vars.get(\"token\")\nSetup C  JSR223, language Groovy, cache ticked,\n         reads ${token} in the script body\nSetup D  JSR223, language Groovy, cache ticked,\n         reads vars.get(\"token\")\nAll four run 200 users for 1 hour"},
    {"topic":"groovy-and-jsr223-scripting","section":"Interview questions","question":"Which statement about sharing data in JSR223 is false?","options":["vars holds variables for one thread (user) only","vars can pass a token from the setUp group to the main group","props is shared by all threads in the test","__setProperty can store a value for another thread group"],"correct":1,"explanation":"Variables are per thread and cannot cross thread groups; share data with props.put or __setProperty."},
    {"topic":"groovy-and-jsr223-scripting","section":"Objects available in JSR223","question":"Ten users each run 01_Login once, one after another. After all ten, what are vars \"logins\" (for any one user) and props \"logins\"?","options":["vars 1, props 10","vars 10, props 10","vars 1, props 1","vars 10, props 1"],"correct":0,"explanation":"vars is per thread, so each user counts only its own login (1); props is shared by all threads, so it counts all ten.","code":"// JSR223 PostProcessor under 01_Login\ndef n = (vars.get(\"logins\") ?: \"0\") as int\nvars.put(\"logins\", String.valueOf(n + 1))\n\ndef p = (props.get(\"logins\") ?: 0) as int\nprops.put(\"logins\", p + 1)\n\n// Thread Group: 10 users, 1 loop each\n// Assume the users run one after another"},
    {"topic":"groovy-and-jsr223-scripting","section":"Interview questions","question":"Which task most clearly calls for a JSR223 Groovy script rather than GUI elements?","options":["Pulling a token out of a JSON login response body","Waiting 3 to 5 seconds between steps like a real user","A JSON body with a random qty, today's date and a UUID","Keeping session cookies separately for each virtual user"],"correct":2,"explanation":"Script logic the GUI cannot do cleanly, such as dynamic bodies, complex parsing and custom checks; a JSON Extractor, a timer and the Cookie Manager cover the others."},
    {"topic":"groovy-and-jsr223-scripting","section":"Groovy: parse and assert JSON","question":"What does this JSR223 Assertion report for the response below?","options":["Passes, because the status is OK","Fails with \"Only 2 items\"","Fails with \"Status was OK\"","Fails with \"Only 3 items\""],"correct":1,"explanation":"The status check passes, but the list has 2 items, which is less than 3, so the assertion fails with \"Only 2 items\".","code":"import groovy.json.JsonSlurper\n\n// Response: {\"status\":\"OK\",\"items\":[{\"id\":\"p10\"},{\"id\":\"p11\"}]}\ndef json = new JsonSlurper().parseText(prev.getResponseDataAsString())\nif (json.status != \"OK\") {\n    AssertionResult.setFailure(true)\n    AssertionResult.setFailureMessage(\"Status was ${json.status}\")\n}\nif (json.items.size() < 3) {\n    AssertionResult.setFailure(true)\n    AssertionResult.setFailureMessage(\"Only ${json.items.size()} items\")\n}"},
    {"topic":"groovy-and-jsr223-scripting","section":"Groovy: build a JSON request body","question":"The JSON body script was put in a JSR223 PostProcessor under 05_Order instead of a PreProcessor. What does the first 05_Order request send?","options":["A fresh JSON body built just before the request","An empty body, because PostProcessors clear Body Data","The body from another user's last request","The literal text ${orderBody}, since the script runs after it"],"correct":3,"explanation":"A PostProcessor runs after the sampler, so on the first request orderBody is not set and the literal ${orderBody} is sent; later requests would get the previous iteration's body. Build bodies in a PreProcessor.","code":"05_Order   POST /api/orders\n  Body Data: ${orderBody}\n  JSR223 PostProcessor (Groovy)\n    import groovy.json.JsonOutput\n    def body = [qty: new Random().nextInt(5) + 1, user: vars.get(\"username\")]\n    vars.put(\"orderBody\", JsonOutput.toJson(body))\nFirst iteration of each user\norderBody has not been set by anything else"},
    {"topic":"groovy-and-jsr223-scripting","section":"Groovy: change the request at run time","question":"pickedProduct was never set because the product list was empty. What path does this PreProcessor send?","options":["/api/orders/42, because null leaves the path unchanged","/api/orders/, with nothing after the slash","/api/orders/null","/api/orders/${pickedProduct}"],"correct":2,"explanation":"vars.get returns null for an unset variable, and string concatenation turns it into the text \"null\", so the request goes to /api/orders/null and gets a 404.","code":"// JSR223 PreProcessor under 04_Order\n// vars: pickedProduct is not set (empty product list)\nsampler.setPath(\"/api/orders/\" + vars.get(\"pickedProduct\"))\nlog.info(\"Path now \" + sampler.getPath())\n\n// 04_Order was recorded as GET /api/orders/42\n// No other element changes the path\n// Response for this request: 404 Not Found"},
    {"topic":"groovy-and-jsr223-scripting","section":"Interview questions","question":"Will the main Thread Group read the token stored this way?","options":["Yes: __setProperty stores a property every thread can read","No: properties set in setUp are cleared before the main group","No: __setProperty only works in the same thread group","Yes, but only for the first user of the main group"],"correct":0,"explanation":"Properties are shared by all threads; __setProperty (or props.put) is the course's way to pass data between thread groups. (The ${...} inside the script body would still be better replaced by props.put.)","code":"setUp Thread Group (1 user)\n  00_AdminLogin   POST /api/login\n    JSON Extractor -> token   ($.data.token)\n    JSR223 PostProcessor\n      log.info(\"${__setProperty(adminToken,${token})}\")\nThread Group (100 users)\n  JSR223 PreProcessor\n    vars.put(\"auth\", \"Bearer \" + props.get(\"adminToken\"))"},
    {"topic":"groovy-and-jsr223-scripting","section":"Groovy vs BeanShell","question":"Which statement about Groovy and BeanShell is false?","options":["BeanShell is interpreted on every call","Groovy should run in a JSR223 element with caching ticked","Groovy uses modern, maintained Java-compatible syntax","BeanShell is compiled once and cached, so it scales better"],"correct":3,"explanation":"It is the other way round: JSR223 Groovy is compiled and cached and much faster; BeanShell is interpreted on every call and becomes a bottleneck."},
    {"topic":"groovy-and-jsr223-scripting","section":"Interview questions","question":"Which of these needs no script at all?","options":["A body with a random quantity, today's date and a UUID","Reading an order ID from a JSON response","One check on a JSON field and a time limit together","A per-thread file holding every failed response"],"correct":1,"explanation":"A JSON Extractor reads a JSON field with no code; dynamic bodies, combined custom checks and writing failure files are the jobs the course gives to JSR223 Groovy."},
    {"topic":"groovy-and-jsr223-scripting","section":"Groovy: build a JSON request body","question":"What JSON does this script store?","options":["{\"user\":\"ana\",\"lines\":[{\"sku\":\"p10\",\"qty\":1},{\"sku\":\"p12\",\"qty\":2}],\"total\":2}","{\"user\":\"ana\",\"lines\":\"[sku:p10, qty:1], [sku:p12, qty:2]\",\"total\":2}","{\"user\":\"ana\",\"lines\":[{\"sku\":\"p10\",\"qty\":1},{\"sku\":\"p12\",\"qty\":2}],\"total\":3}","{\"user\":\"ana\",\"lines\":[[\"p10\",1],[\"p12\",2]],\"total\":2}"],"correct":0,"explanation":"JsonOutput turns a list of maps into a JSON array of objects, and lines.size() is 2.","code":"import groovy.json.JsonOutput\n\ndef lines = [\n    [sku: \"p10\", qty: 1],\n    [sku: \"p12\", qty: 2]\n]\ndef body = [user: \"ana\", lines: lines, total: lines.size()]\nvars.put(\"orderBody\", JsonOutput.toJson(body))\nlog.info(vars.get(\"orderBody\"))"},
    {"topic":"groovy-and-jsr223-scripting","section":"Groovy: save failed responses for later","question":"In a run, thread 2 had 12 failed samples, thread 5 had 3 and the other threads none. Which files does this listener leave?","options":["One errors.log holding all 15 failures","errors_1.log to errors_10.log, most of them empty","errors_2.log with 12 entries and errors_5.log with 3","errors_2.log and errors_5.log, each with only the last failure"],"correct":2,"explanation":"A file is created only when a thread has a failure, one per thread number, and << appends, so every failure is kept.","code":"// JSR223 Listener (Groovy)\nif (!prev.isSuccessful()) {\n    new File(\"errors_${ctx.getThreadNum()}.log\") <<\n        \"${new Date()} ${prev.getSampleLabel()} ${prev.getResponseCode()}\\n\" +\n        \"${prev.getResponseDataAsString().take(500)}\\n\\n\"\n}\n// Run: 10 threads, 2,000 samples in total\n// Failed: thread 2 = 12, thread 5 = 3"},
    {"topic":"groovy-and-jsr223-scripting","section":"Groovy: parse and assert JSON","question":"The response is {\"status\":\"ERROR\"} and took 2,400 ms. What failure message does the report show?","options":["Status was ERROR","Too slow: 2400 ms","Status was ERROR; Too slow: 2400 ms","No message, because the first failure stops the script"],"correct":1,"explanation":"Both checks fire; the second setFailureMessage replaces the first, so the report shows \"Too slow: 2400 ms\". To keep both, build one combined message.","code":"import groovy.json.JsonSlurper\n\ndef json = new JsonSlurper().parseText(prev.getResponseDataAsString())\nif (json.status != \"OK\") {\n    AssertionResult.setFailure(true)\n    AssertionResult.setFailureMessage(\"Status was ${json.status}\")\n}\nif (prev.getTime() > 2000) {\n    AssertionResult.setFailure(true)\n    AssertionResult.setFailureMessage(\"Too slow: ${prev.getTime()} ms\")\n}"},
    {"topic":"groovy-and-jsr223-scripting","section":"Groovy vs BeanShell","question":"A JSR223 Groovy element has \"Cache compiled script\" unticked. What is the effect under load?","options":["None; Groovy is always cached whatever the setting","The script runs once per test and is then skipped","Variables from vars.get stop working in the script","The script is compiled again each time, wasting CPU"],"correct":3,"explanation":"The speed of JSR223 Groovy comes from compiling once and caching; untick the cache and it compiles each call, which costs CPU under load."},
    {"topic":"groovy-and-jsr223-scripting","section":"Objects available in JSR223","question":"In a JSR223 PreProcessor you need to change the URL of the request about to be sent. Which object do you use?","options":["prev","ctx","sampler","AssertionResult"],"correct":2,"explanation":"sampler is the current sampler in pre-processors, used to change the URL, headers or body at run time; prev is the previous result."},
    {"topic":"groovy-and-jsr223-scripting","section":"Groovy: change the request at run time","question":"Why must the code that adds an Authorization header with sampler.getHeaderManager() sit in a JSR223 PreProcessor?","options":["In a PreProcessor, sampler is the request that is about to be sent","PostProcessors cannot import Java classes such as Header","Headers can only be added once per test, before the first sampler","props.get works only inside PreProcessors"],"correct":0,"explanation":"sampler is the current sampler in pre-processors, so changes to its URL, headers or body go out with the request; after the sampler has run, it is too late for that request."},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Logic controllers in depth","question":"The login response is {\"status\":\"ok\"}. Which samplers run in this iteration?","options":["02_Login and 05_Logout only","02_Login, 03_Dashboard, 04_Orders and 05_Logout","02_Login only; the false condition stops the thread","03_Dashboard and 04_Orders only"],"correct":0,"explanation":"\"ok\" == \"OK\" is false in Groovy (case-sensitive), so the If Controller skips its children; samplers outside it still run.","code":"Thread Group (1 user, 1 loop)\n  02_Login   POST /api/login\n    JSON Extractor -> status   ($.status)\n  If Controller\n    Condition: ${__groovy(vars.get(\"status\") == \"OK\")}\n    Interpret condition as variable expression: ticked\n      03_Dashboard   GET /dashboard\n      04_Orders      GET /orders\n  05_Logout  POST /logout"},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Logic controllers in depth","question":"The order never reaches COMPLETE. How many status requests does this While Controller send?","options":["9 requests","11 requests","10 requests","It never stops, because the status never changes"],"correct":2,"explanation":"The condition is checked before each pass: tries goes 0, 1, ... 9 and each time a request is sent; after the 10th request tries is 10 and the loop ends. That is the course's \"poll until COMPLETE, give up after 10 tries\".","code":"JSR223 PreProcessor before the loop: vars.put(\"tries\", \"0\")\nvars.put(\"orderStatus\", \"PENDING\")\nWhile Controller\n  Condition: ${__groovy(vars.get(\"orderStatus\") != \"COMPLETE\" && (vars.get(\"tries\") as int) < 10)}\n    06_Status   GET /orders/${orderId}/status\n      JSON Extractor -> orderStatus   ($.status)\n      JSR223 PostProcessor\n        vars.put(\"tries\", String.valueOf((vars.get(\"tries\") as int) + 1))\nServer answers PENDING every time"},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Logic controllers in depth","question":"Someone wrote || instead of &&. The status becomes COMPLETE on the 4th request and stays COMPLETE. How many requests are sent?","options":["4 requests, as soon as the status is COMPLETE","10 requests, because tries < 10 keeps the loop going","3 requests, one before each PENDING answer","It never stops, because one side is always true"],"correct":1,"explanation":"With ||, the loop runs while either side is true: after the 4th request the status is COMPLETE, but tries < 10 stays true until the 10th request, so 10 are sent. (If the status never changed, it would loop forever.)","code":"vars at start: tries = \"0\", orderStatus = \"PENDING\"\nWhile Controller\n  Condition: ${__groovy(vars.get(\"orderStatus\") != \"COMPLETE\" || (vars.get(\"tries\") as int) < 10)}\n    06_Status   GET /orders/${orderId}/status\n      JSON Extractor -> orderStatus   ($.status)\n      JSR223 PostProcessor\n        vars.put(\"tries\", String.valueOf((vars.get(\"tries\") as int) + 1))\nAnswers: PENDING, PENDING, PENDING, COMPLETE, COMPLETE, ...\nEach request takes about 200 ms"},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Logic controllers in depth","question":"Which requests does this ForEach Controller send?","options":["GET /product/p10 only","GET /product/productId_1 to productId_3","GET /product/3, the match count","GET /product/p10, then p11, then p12"],"correct":3,"explanation":"The ForEach Controller loops over var_1 to var_N (productId_1 to productId_3), putting each value in pid for its children.","code":"Variables after the extractor (Match No. -1)\n  productId_1 = p10\n  productId_2 = p11\n  productId_3 = p12\n  productId_matchNr = 3\nForEach Controller\n  Input variable prefix          productId\n  Output variable name           pid\n  Add \"_\" before number          ticked\n    07_Product   GET /product/${pid}"},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Logic controllers in depth","question":"How many 02_Search samples does this run record?","options":["6","10","30","15"],"correct":2,"explanation":"Each of the 5 users runs 2 iterations, and in each iteration the Loop Controller repeats 02_Search 3 times: 5 × 2 × 3 = 30.","code":"Thread Group\n  Number of threads    5\n  Loop count           2\n  01_Home\n  Loop Controller (loop count 3)\n    02_Search\n  03_Product\nNo errors; every thread finishes all loops"},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Logic controllers in depth","question":"Each pass of the children takes about 5 seconds. About how many passes run inside this controller per iteration?","options":["About 6 passes, then 04_Logout","1 pass, then 04_Logout","30 passes, one per second","It runs until the test ends; logout never runs"],"correct":0,"explanation":"The Runtime Controller time-boxes its children: about 30 s / 5 s = 6 passes, then the flow moves on to 04_Logout.","code":"Thread Group (1 user, 1 loop)\n  01_Login\n  Runtime Controller\n    Runtime (seconds)   30\n      02_Search      (~2 s with think time)\n      03_Product     (~3 s with think time)\n  04_Logout\nChildren repeat until the runtime is used up"},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Closed vs open workload model","question":"Both runs hit the same slow release. Which run shows the problem the way real traffic would?","options":["Run X, because fewer requests means a fairer test","Run X, the open model, because users are fixed","Neither, because response times differ between runs","Run Y, the open model, which exposes the queueing"],"correct":3,"explanation":"In a closed model (X) the load drops when the app slows, hiding the queue. An open model (Y) keeps arrivals fixed like real traffic, so the queue builds up and shows.","code":"Run X: 100 fixed users, looping\n  Response time   1 s -> 4 s\n  Throughput      20/s -> 12.5/s\n  Queue on server stays short\nRun Y: 20 fresh users arrive per second\n  Response time   1 s -> 9 s\n  Throughput      20/s\n  Active users    40 -> 260, request queue growing"},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Hands-on lab: smart scripting with Groovy","question":"Lab step 7 swaps in an Arrivals Thread Group at 5 arrivals per second. What should you expect when the app slows from 0.5 s to 3 s per request?","options":["Arrivals fall to match the slower app, so throughput drops","Arrivals stay at 5/s, so active users and the queue grow","JMeter stops starting users until the app recovers","Nothing changes, because arrivals ignore response times"],"correct":1,"explanation":"An open model keeps the arrival rate fixed whatever the server does, so slower responses mean more users in flight at once: the queueing real users would hit."},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Thread group types","question":"In which order do these thread groups run?","options":["Prepare, then Shop users, then Cleanup","Cleanup, then Shop users, then Prepare, as in the tree","All three at the same time","Shop users first, then Prepare and Cleanup together"],"correct":0,"explanation":"setUp Thread Groups prepare data before the test and tearDown Thread Groups clean up after it, wherever they sit in the tree.","code":"Test Plan\n  tearDown Thread Group \"Cleanup\"\n    99_DeleteTestOrders\n  Thread Group \"Shop users\" (200 users, 30 min)\n    01_Login ... 08_Logout\n  setUp Thread Group \"Prepare\"\n    00_CreateTestUsers\n    00_LoginAdmin  (stores adminToken with props.put)\nListed in the order they appear in the tree"},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Thread group types","question":"Which thread group type fits this schedule?","options":["Standard Thread Group","setUp Thread Group","Ultimate Thread Group","Arrivals Thread Group"],"correct":2,"explanation":"A fully custom schedule of ramps and holds is what the Ultimate Thread Group (plugin) is for; the standard one only ramps once, and Arrivals models arrivals per second.","code":"Required schedule\n0 to 60 s       ramp 0 to 50 users\n60 to 360 s     hold 50 users\n360 to 390 s    jump to 200 users\n390 to 510 s    hold 200 users\n510 to 540 s    back to 50 users\n540 to 840 s    hold 50 users, then stop\nUsers, not arrivals, are what the schedule controls"},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Useful functions and debugging","question":"What does 08_Product request?","options":["/product/productId_2","/product/p11","/product/p10","/product/${productId_2}"],"correct":1,"explanation":"The inner ${idx} becomes 2, giving the name productId_2, and __V evaluates that name, so the path is /product/p11.","code":"Variables\n  productId_1 = p10\n  productId_2 = p11\n  productId_3 = p12\n  idx = 2\n08_Product\n  GET /product/${__V(productId_${idx})}\nFunction list from the course: __V = nested variable names"},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Useful functions and debugging","question":"Which emails do the first three threads send?","options":["user0, user1 and user2 @test.local","user1@test.local for all three users","user${__threadNum}@test.local, sent as typed","user1, user2 and user3 @test.local"],"correct":3,"explanation":"__threadNum returns the current thread's number, starting at 1, so each user registers its own address.","code":"Thread Group (3 users, 1 loop)\n  01_Register   POST /api/register\n    Body (JSON)\n    {\n      \"email\": \"user${__threadNum}@test.local\",\n      \"plan\": \"free\"\n    }\nThreads are numbered from 1"},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Useful functions and debugging","question":"A new extractor fails at 200 users and the HTML report shows 40% errors. What does the course's debugging advice say to do first?","options":["Raise the heap and re-run the 200-user test","Add more timers so the extractor has more time","Run 1 user for 1 loop and inspect it in View Results Tree","Remove the extractor and hard-code the recorded value"],"correct":2,"explanation":"Always run 1 user for 1 loop first, then check the request, the response and the variables (View Results Tree with its testers, Debug Sampler, log.info in jmeter.log)."},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Logic controllers in depth","question":"Which If Controller setup matches the course's advice?","options":["Setup A","Setup B","Setup C","Setup D"],"correct":1,"explanation":"Use the expression ${__groovy(vars.get(\"status\") == \"OK\")} with \"Interpret condition as variable expression\" ticked.","code":"Setup A  Condition: vars.get(\"status\") == \"OK\"\n         Interpret condition as variable expression: ticked\nSetup B  Condition: ${__groovy(vars.get(\"status\") == \"OK\")}\n         Interpret condition as variable expression: ticked\nSetup C  Condition: ${__groovy(vars.get(\"status\") == \"OK\")}\n         Interpret condition as variable expression: unticked\nSetup D  Condition: ${status} = OK\n         Interpret condition as variable expression: ticked"},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Interview questions","question":"Which statement about closed and open workload models is false?","options":["Closed keeps a fixed number of users who loop","Open keeps the arrival rate fixed whatever the server does","In a closed model, load falls when the system slows down","An open model hides queueing, which makes it safer to use"],"correct":3,"explanation":"The open model is the one that exposes queueing the way real traffic does; the closed model hides it because load drops as the app slows."},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Thread group types","question":"The business says \"about 30 new visitors arrive every second, however slow the site is\". Which thread group models that?","options":["Standard Thread Group with 30 users","Arrivals Thread Group at 30 per second","setUp Thread Group with 30 users","Concurrency Thread Group at 30 users"],"correct":1,"explanation":"A fixed arrival rate is an open model; the Arrivals Thread Group (or Free-Form Arrivals) starts new users at that rate. The others hold a number of users."},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Thread group types","question":"A reviewer checks this test plan. Which mapping is wrong?","options":["Row 1","Row 3","Row 5","Row 6"],"correct":2,"explanation":"New users arriving at a fixed rate is an open model, which is the Arrivals Thread Group; a Standard Thread Group holds a fixed number of looping users.","code":"Need                                          Thread group\n1  Create test accounts before the test       setUp Thread Group\n2  Delete test orders after the test          tearDown Thread Group\n3  Reach 400 users in 4 steps of 100          Concurrency Thread Group\n4  Custom ramps, holds and a mid-test spike   Ultimate Thread Group\n5  New users arriving at 10 per second        Standard Thread Group\n6  Fixed 50 users with ramp-up and duration   Standard Thread Group\nReviewer: one row is wrong"},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Closed vs open workload model","question":"This closed-model test \"passed\" with throughput falling as times rose. Why is that result misleading?","options":["Throughput fell because the generator ran short of heap","The think time should have been removed from the plan","Looping users send less as the app slows, hiding the queue","p95 is the wrong KPI to judge a closed-model test"],"correct":2,"explanation":"In a closed model load drops when the server slows, so the queue never forms; real arrivals keep coming, so production would queue. An open model would show it.","code":"Closed model: 150 users looping, 4 s think time\nMinute   p95     Throughput   Server queue\n5        0.9 s   30/s         short\n15       2.5 s   23/s         short\n25       5.8 s   15/s         short\nConclusion in the report:\n\"No queueing seen, the app copes with peak\"\nProduction peak: about 30 new visitors per second"},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Hands-on lab: smart scripting with Groovy","question":"Why does lab step 1 call the login API in a setUp Thread Group and store the admin token with props.put?","options":["So each of the main users logs in as admin in parallel","So it runs once before the test and every thread can read it","So the token is per thread and cannot leak to other users","So the login is excluded from JMeter's CPU measurement"],"correct":1,"explanation":"setUp prepares data once before the test; a property (props) is shared by all threads, so the main group can read it with props.get(\"adminToken\")."},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Logic controllers in depth","question":"What happens with this ForEach Controller when the product list is empty?","options":["07_Product runs once with /product/${pid}","07_Product runs once with /product/productId_1","The thread stops because the loop has nothing to do","07_Product does not run; the flow goes to 08_Basket"],"correct":3,"explanation":"The ForEach Controller loops over var_1 to var_N; with no matches there is nothing to loop over, so its children are skipped.","code":"Variables after the extractor (Match No. -1, no matches)\n  productId_matchNr = 0\nForEach Controller\n  Input variable prefix          productId\n  Output variable name           pid\n  Add \"_\" before number          ticked\n    07_Product   GET /product/${pid}\n08_Basket   GET /basket\nDefault value on the extractor: none"},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Logic controllers in depth","question":"Which statement about the controllers in the course is false?","options":["The While Controller repeats until its condition fails","The Loop Controller repeats a fixed number of times","The ForEach Controller repeats until a time limit is reached","The Runtime Controller time-boxes its children"],"correct":2,"explanation":"The ForEach Controller loops over var_1 to var_N; time-boxing is the Runtime Controller's job."},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Logic controllers in depth","question":"Which controller choice in this design note is wrong?","options":["Row 2","Row 3","Row 4","Row 5"],"correct":3,"explanation":"Running children only when a condition is true is the If Controller's job; the other rows match the course's list.","code":"Need                                          Controller\n1  Search exactly 5 times per iteration       Loop Controller\n2  Poll until status is COMPLETE              While Controller\n3  Visit every product found (Match No. -1)   ForEach Controller\n4  Stop browsing after at most 60 seconds     Runtime Controller\n5  Open the dashboard only if login was OK    Loop Controller\n6  Vary which search type runs                Random Order Controller\nReviewer: one row is wrong"},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Logic controllers in depth","question":"A While Controller polls the order status but never ends. What is missing?","options":["A Loop Controller around the While Controller to stop it","A longer Constant Timer so the order completes sooner","An If Controller inside so the status is checked twice","An extractor under 06_Status to update orderStatus, plus a cap on tries"],"correct":3,"explanation":"The condition reads orderStatus, but nothing updates it inside the loop, so it stays PENDING forever. Extract the status from each response and, as in the course, give up after 10 tries.","code":"While Controller\n  Condition: ${__groovy(vars.get(\"orderStatus\") != \"COMPLETE\")}\n    06_Status   GET /orders/${orderId}/status\n    Constant Timer (2000 ms)\nNote: orderStatus was set to PENDING before the loop\nServer answers: PENDING, PENDING, COMPLETE\nView Results Tree: hundreds of 06_Status samples\nEvery 06_Status response body: {\"status\":\"...\"}"},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Useful functions and debugging","question":"You want to see your log.info lines while working in the JMeter GUI. Where does the course say to look?","options":["In View Results Tree's Response tab","In jmeter.log, opened with the Log Viewer icon","In the HTML dashboard's errors table","In the Summary Report's label column"],"correct":1,"explanation":"log.info writes to jmeter.log; in the GUI you open it with the Log Viewer icon."},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Logic controllers in depth","question":"The stock response is {\"stock\":3,\"status\":\"OK\"}. Which of these If Controllers run their children?","options":["1 and 3","1, 2 and 3","1 only","1, 3 and 4"],"correct":0,"explanation":"Variables hold strings: \"3\" as int is 3, which is > 0 but not > 5; \"3\" == \"3\" is true; \"OK\" == \"ok\" is false because the comparison is case-sensitive.","code":"JSON Extractor -> stock    ($.stock)\nJSON Extractor -> status   ($.status)\nIf 1: ${__groovy((vars.get(\"stock\") as int) > 0)}\nIf 2: ${__groovy(vars.get(\"status\") == \"ok\")}\nIf 3: ${__groovy(vars.get(\"stock\") == \"3\")}\nIf 4: ${__groovy((vars.get(\"stock\") as int) > 5)}\nAll four: \"Interpret condition as variable expression\" ticked\nJSON Extractor values are stored as text"},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Closed vs open workload model","question":"The NFR says \"handle 50 new orders per second at peak\". Which model should the test use, and why?","options":["Closed, because fixed users give a stable, repeatable load","Closed, because open models cannot be run from the CLI","Open, because a fixed arrival rate keeps coming as the app slows","Open, because it always produces lower response times"],"correct":2,"explanation":"A requirement stated as arrivals per second is an open workload; keeping arrivals fixed is how real traffic behaves and it exposes queueing. Know which model your test uses."},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Useful functions and debugging","question":"Which debugging tool shows every JMeter variable after a step, without writing code?","options":["A Constant Timer under the step","A Debug Sampler or Debug PostProcessor","The Throughput Controller","The tearDown Thread Group"],"correct":1,"explanation":"The Debug Sampler and Debug PostProcessor are part of the course's debugging toolkit; their output in View Results Tree lists the variables."},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Thread group types","question":"The team wants 400 users reached in four equal steps, holding each step for a while. Which thread group does the course name for that?","options":["Arrivals Thread Group","tearDown Thread Group","setUp Thread Group","Concurrency Thread Group"],"correct":3,"explanation":"The Concurrency Thread Group (plugin) reaches a target concurrency in steps; Arrivals sets arrivals per second, and setUp/tearDown handle data before and after."},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Interview questions","question":"Why does a closed-model test often look healthier than production during a slowdown?","options":["Closed models skip the slowest requests","Closed models report averages instead of percentiles","Its users wait for replies, so load drops as the app slows","Its users arrive faster when the app is slow"],"correct":2,"explanation":"Closed keeps a fixed number of users, so load falls when the system slows; open keeps the arrival rate fixed and exposes the queueing real traffic causes."},
    {"topic":"logic-controllers-thread-groups-and-workload-models","section":"Hands-on lab: smart scripting with Groovy","question":"Which plan follows lab steps 1 and 2?","options":["Plan A","Plan B","Plan C","Plan D"],"correct":0,"explanation":"Steps 1 and 2 log in once in a setUp group, store the token as a property and read it in the main group with props.get. vars cannot cross groups (B), C logs in all the time, and tearDown runs after the test (D).","code":"Plan A  setUp: login, props.put(\"adminToken\", vars.get(\"token\"))\n        main:  PreProcessor reads props.get(\"adminToken\")\nPlan B  setUp: login, vars.put(\"adminToken\", vars.get(\"token\"))\n        main:  PreProcessor reads vars.get(\"adminToken\")\nPlan C  main:  every user calls the admin login each iteration\n        main:  PreProcessor reads vars.get(\"token\")\nPlan D  tearDown: login, props.put(\"adminToken\", vars.get(\"token\"))\n        main:  PreProcessor reads props.get(\"adminToken\")"},
  ] as MasterSeedQuestion[]).map(retireFirst(120)),
};
