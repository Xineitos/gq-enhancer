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
    }
  ]
};
