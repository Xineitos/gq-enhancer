import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "correlation-regex-and-extractors",
  "idPrefix": "jm.corr",
  "questions": ([
    {
      "section": "Correlation",
      "question": "What is correlation?",
      "options": ["Comparing two reports side by side", "Adding users until results line up", "Capturing server values to send back later", "Matching CPU graphs to response times"],
      "correct": 2,
      "explanation": "Session IDs, tokens, IDs."
    },
    {
      "section": "Correlation",
      "question": "Why does a recorded script often fail from user 2 onward?",
      "options": ["JMeter only supports one user by default", "The JMeter heap is too small for more", "It replays dynamic values from recording", "Timers are missing between the steps"],
      "correct": 2,
      "explanation": "Values must be extracted."
    },
    {
      "section": "Correlation",
      "question": "Which values typically need correlation?",
      "options": ["Static image, CSS and script asset URLs", "Session IDs, CSRF tokens, view state, order IDs", "The server hostname and port in each URL", "The HTTP method and path of each request"],
      "correct": 1,
      "explanation": "Server-generated values."
    },
    {
      "section": "Correlation",
      "question": "First step to find values to correlate?",
      "options": [
        "Record the flow twice",
        "Increase threads",
        "Delete cookies",
        "Disable assertions"
      ],
      "correct": 0,
      "explanation": "Compare two recordings."
    },
    {
      "section": "Correlation",
      "question": "After finding a differing value, where do you extract it?",
      "options": ["In the last request that uses it", "Where it first appears in a response", "In the test plan's name field", "In a listener after the run"],
      "correct": 1,
      "explanation": "First appearance."
    },
    {
      "section": "Correlation",
      "question": "After extracting, what replaces the hard-coded value?",
      "options": [
        "A random number",
        "Nothing",
        "The literal string TOKEN",
        "A variable such as ${token}"
      ],
      "correct": 3,
      "explanation": "Reference the variable."
    },
    {
      "section": "Correlation",
      "question": "Login passes for user 1 but users 2–50 get 'invalid CSRF token'. Why?",
      "options": ["The server is overloaded at 50 users", "The CSRF token was hard-coded", "Too many timers slow the login", "The Java version is too old"],
      "correct": 1,
      "explanation": "Needs correlation."
    },
    {
      "section": "Correlation",
      "question": "An order ID created in one step is needed in the next. What do you do?",
      "options": ["Hard-code a known order ID from testing", "Skip the step that depends on the order", "Use a random ID in the expected range", "Extract it and pass it as a variable"],
      "correct": 3,
      "explanation": "Chaining."
    },
    {
      "section": "Extractors",
      "question": "Best extractor for JSON APIs?",
      "options": ["XPath2 Extractor", "CSS Selector Extractor", "Boundary Extractor only", "JSON Extractor (JSONPath)"],
      "correct": 3,
      "explanation": "Clear and safe for JSON."
    },
    {
      "section": "Extractors",
      "question": "Example JSONPath to get a token?",
      "options": [
        "$.data.token",
        "//data/token",
        "input[name=token]",
        "(.+?)"
      ],
      "correct": 0,
      "explanation": "JSONPath syntax."
    },
    {
      "section": "Extractors",
      "question": "Best extractor for XML or SOAP?",
      "options": [
        "JSON Extractor",
        "CSS Selector",
        "Regex only",
        "XPath2"
      ],
      "correct": 3,
      "explanation": "XML paths."
    },
    {
      "section": "Extractors",
      "question": "Which extractor needs no regex skills and is fast?",
      "options": [
        "XPath2",
        "JSON Schema",
        "Boundary Extractor",
        "CSS Selector"
      ],
      "correct": 2,
      "explanation": "Left and right boundaries."
    },
    {
      "section": "Extractors",
      "question": "Which extractor fits HTML attributes like input[name=csrf]?",
      "options": [
        "CSS Selector",
        "JSON Extractor",
        "XPath2 for JSON",
        "Boundary for binary"
      ],
      "correct": 0,
      "explanation": "Attribute value."
    },
    {
      "section": "Extractors",
      "question": "Which extractor works for headers or mixed text?",
      "options": [
        "JSON Extractor",
        "XPath2",
        "Regular Expression",
        "Debug Sampler"
      ],
      "correct": 2,
      "explanation": "Most flexible."
    },
    {
      "section": "Extractors",
      "question": "Regex vs JSON extractor for a JSON body?",
      "options": ["Regex, always — it's faster", "Neither works on JSON", "XPath2, as JSON maps to XML", "JSON Extractor — clearer, safer"],
      "correct": 3,
      "explanation": "Use structure."
    },
    {
      "section": "Extractors",
      "question": "When is the Boundary Extractor a good choice?",
      "options": [
        "When the value is in XML attributes only",
        "When you need random matches",
        "Never",
        "When speed matters and surrounding text is stable"
      ],
      "correct": 3,
      "explanation": "Fast extraction."
    },
    {
      "section": "Regex essentials for JMeter",
      "question": "What does (.+?) do?",
      "options": ["Matches nothing at all", "A greedy match to the line's end", "A lazy group, stopping at the next match", "Matches only digits"],
      "correct": 2,
      "explanation": "Most used pattern."
    },
    {
      "section": "Regex essentials for JMeter",
      "question": "Difference between (.+) and (.+?)?",
      "options": [
        "They are identical",
        "(.+?) only matches numbers",
        "(.+) is lazy",
        "(.+) is greedy; (.+?) is lazy"
      ],
      "correct": 3,
      "explanation": "Greedy grabs as much as possible."
    },
    {
      "section": "Regex essentials for JMeter",
      "question": "What does \\d+ match?",
      "options": [
        "Any character",
        "Whitespace",
        "Letters only",
        "One or more digits"
      ],
      "correct": 3,
      "explanation": "Digit class."
    },
    {
      "section": "Regex essentials for JMeter",
      "question": "What does [^\"]+ match?",
      "options": ["Anything but a quote", "Only quote characters", "Only digits", "Nothing at all"],
      "correct": 0,
      "explanation": "Negated class."
    },
    {
      "section": "Regex essentials for JMeter",
      "question": "Why escape \\. in a regex?",
      "options": [
        "Dots are illegal",
        "To make it lazy",
        "A plain dot matches any character",
        "JMeter requires it for headers"
      ],
      "correct": 2,
      "explanation": "Literal dot."
    },
    {
      "section": "Regex essentials for JMeter",
      "question": "What does the template $1$ mean?",
      "options": [
        "The first sampler",
        "One dollar",
        "The first capture group",
        "Match number 1 only"
      ],
      "correct": 2,
      "explanation": "Group reference."
    },
    {
      "section": "Regex essentials for JMeter",
      "question": "Match No. 1 means?",
      "options": [
        "The first match",
        "A random match",
        "All matches",
        "The last match"
      ],
      "correct": 0,
      "explanation": "Match number."
    },
    {
      "section": "Regex essentials for JMeter",
      "question": "Match No. 0 means?",
      "options": [
        "The first match",
        "No match",
        "All matches",
        "A random match"
      ],
      "correct": 3,
      "explanation": "Random selection."
    },
    {
      "section": "Regex essentials for JMeter",
      "question": "Match No. -1 creates what?",
      "options": ["One variable only", "var_1…var_N + var_matchNr", "An error at runtime", "One random match"],
      "correct": 1,
      "explanation": "All matches."
    },
    {
      "section": "Regex essentials for JMeter",
      "question": "Why set a default value like TOKEN_NOT_FOUND?",
      "options": ["To make tests pass anyway", "It's required syntax", "To speed up the regex", "So failures are obvious"],
      "correct": 3,
      "explanation": "Easy debugging."
    },
    {
      "section": "Regex essentials for JMeter",
      "question": "Where can you test regex patterns in JMeter?",
      "options": ["The Summary Report's search box", "The Backend Listener's settings tab", "View Results Tree's RegExp Tester", "The Debug PostProcessor's output"],
      "correct": 2,
      "explanation": "Built-in tester."
    },
    {
      "section": "Regex essentials for JMeter",
      "question": "What does \\w+ match?",
      "options": [
        "Word characters",
        "Whitespace",
        "Only digits",
        "Only quotes"
      ],
      "correct": 0,
      "explanation": "Letters, digits, underscore."
    },
    {
      "section": "Regex essentials for JMeter",
      "question": "Pattern name=\"csrf\" value=\"(.+?)\" captures what?",
      "options": [
        "The CSRF token value",
        "The field name",
        "The whole page",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Lazy capture between quotes."
    },
    {
      "section": "Groovy: extract in code with clear failures",
      "question": "In Groovy, what does body =~ /pattern/ create?",
      "options": [
        "A boolean only",
        "A string copy",
        "A Matcher",
        "A JSON object"
      ],
      "correct": 2,
      "explanation": "Regex find operator."
    },
    {
      "section": "Groovy: extract in code with clear failures",
      "question": "What does m.find() return when the token is missing?",
      "options": [
        "true",
        "null pointer",
        "false",
        "The token"
      ],
      "correct": 2,
      "explanation": "No match."
    },
    {
      "section": "Groovy: extract in code with clear failures",
      "question": "Why fail the sample when the token is missing?",
      "options": ["To slow the test down slightly", "JMeter requires it for extractors", "To skip the next request safely", "An empty value is harder to debug"],
      "correct": 3,
      "explanation": "Loud failures."
    },
    {
      "section": "Groovy: extract in code with clear failures",
      "question": "What does vars.put(\"csrf\", m.group(1)) do?",
      "options": ["Sends a request with it", "Logs it as an error", "Stores the token in a thread var", "Creates a global property"],
      "correct": 2,
      "explanation": "Per-user variable."
    },
    {
      "section": "Groovy: extract in code with clear failures",
      "question": "What does ctx.getThreadNum() return?",
      "options": [
        "The current thread number",
        "The JMeter version",
        "The response code",
        "The loop count"
      ],
      "correct": 0,
      "explanation": "Which user."
    },
    {
      "section": "Groovy: pick a random match",
      "question": "With Match No. -1 on productId, what holds the count?",
      "options": [
        "productId_count",
        "productId_0",
        "matchNr_productId",
        "productId_matchNr"
      ],
      "correct": 3,
      "explanation": "Count variable."
    },
    {
      "section": "Groovy: pick a random match",
      "question": "Why pick a random product per user?",
      "options": ["So users vary, not all opening one item", "To reduce the load on the server", "To skip the need for correlation", "JMeter requires random selection"],
      "correct": 0,
      "explanation": "Realism."
    },
    {
      "section": "Groovy: pick a random match",
      "question": "What does new Random().nextInt(n) + 1 produce?",
      "options": [
        "0 to n−1 only",
        "Always 1",
        "A negative number",
        "A number from 1 to n"
      ],
      "correct": 3,
      "explanation": "Index into var_1..var_n."
    },
    {
      "section": "Correlation",
      "question": "What is the full correlation sequence?",
      "options": ["Record twice, compare, find, extract, replace", "Record once, then run it straight at full load", "Add timers between steps, then add listeners", "Increase JMeter's heap, then add more users"],
      "correct": 0,
      "explanation": "Six steps."
    },
    {
      "section": "Extractors",
      "question": "Which extractor uses //orderId/text()?",
      "options": [
        "XPath2",
        "JSON Extractor",
        "Boundary",
        "CSS Selector"
      ],
      "correct": 0,
      "explanation": "XPath expression."
    },
    {
      "section": "Regex essentials for JMeter",
      "question": "Greedy (.+) between quotes on a line with many quotes captures what?",
      "options": ["Everything up to the last quote", "Everything up to the first quote", "Nothing — greedy groups fail", "Only the digits between quotes"],
      "correct": 0,
      "explanation": "Greedy overshoots."
    },
    {
      "section": "Correlation",
      "question": "Which tool helps diff two recordings?",
      "options": [
        "A text compare tool",
        "A CPU monitor",
        "Lighthouse",
        "MAT"
      ],
      "correct": 0,
      "explanation": "Compare request bodies."
    },
    {
      "section": "Extractors",
      "question": "JSON Extractor is which element type?",
      "options": [
        "Pre-Processor",
        "Sampler",
        "Post-Processor",
        "Timer"
      ],
      "correct": 2,
      "explanation": "Reads responses."
    },
    {
      "section": "Regex essentials for JMeter",
      "question": "If an extractor can't find a value and has no default, what happens?",
      "options": ["JMeter stops the whole test immediately", "The test passes correctly regardless", "It stays unset or stale, causing odd failures", "JMeter retries the extractor until found"],
      "correct": 2,
      "explanation": "Set a default."
    },
    {
      "section": "Interview questions",
      "question": "How do you find values to correlate?",
      "options": ["Guess from the parameter names in requests", "Add more users and see which requests fail", "Record twice, compare, trace each change back", "Look only at the listener output after a run"],
      "correct": 2,
      "explanation": "Standard approach."
    },
    {
      "section": "Interview questions",
      "question": "Regex vs JSON extractor vs Boundary?",
      "options": ["Regex, always — it handles every case", "JSON for JSON, regex for HTML, Boundary for speed", "Boundary, always — it's the fastest", "Never extract — hard-code values instead"],
      "correct": 1,
      "explanation": "Choose by content."
    },
    {
      "section": "Correlation",
      "question": "A view state value changes per session. What must you do?",
      "options": [
        "Correlate it",
        "Hard-code it",
        "Ignore it",
        "Delete the form"
      ],
      "correct": 0,
      "explanation": "Dynamic value."
    },
    {
      "section": "Regex essentials for JMeter",
      "question": "How do you escape a question mark in a regex?",
      "options": [
        "\\?",
        "??",
        "/?",
        "?!"
      ],
      "correct": 0,
      "explanation": "Special character."
    },
    {
      "section": "Extractors",
      "question": "CSS Selector extractor for input[name=csrf] reads which attribute in the example?",
      "options": [
        "href",
        "src",
        "class",
        "value"
      ],
      "correct": 3,
      "explanation": "Attribute value."
    },
    {
      "section": "Correlation",
      "question": "Why does correlation matter for realistic load?",
      "options": ["It increases the error rate", "Each user needs its own valid session", "It reduces the number of users", "It only affects how reports look"],
      "correct": 1,
      "explanation": "Valid sessions."
    },
    {
      "section": "Regex essentials for JMeter",
      "question": "Which Match No. would you use to loop over all products with a ForEach Controller?",
      "options": [
        "0",
        "-1",
        "1",
        "100"
      ],
      "correct": 1,
      "explanation": "Creates numbered variables."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Correlation","question":"Two recordings of the same flow are compared. Which values need correlation?","options":["csrf and sid, sent by the server","user only, the value that was typed in","csrf, sid and user, as all three differ","None, because two users were recorded"],"correct":0,"explanation":"csrf and sid are server-generated dynamic values, so they must be extracted and sent back; user differs only because a different account was typed in, which is a test-data choice, not a server value.","code":"Recording A (user ana):\nPOST /login    csrf=7f3a9c&user=ana\nGET  /basket?sid=AB12\nRecording B (user ben):\nPOST /login    csrf=e41d07&user=ben\nGET  /basket?sid=QZ98"},
    {"section":"Correlation","question":"Where should the extractor for the csrf value be added?","options":["On step 3, the first request that sends it","On step 4, the last response that shows it","On step 2, where it first appears in a response","On step 5, the request that really needs it"],"correct":2,"explanation":"Correlation extracts each value where it first appears in a response, which is the GET /login response; steps 3 and 5 are requests that send it back.","code":"1. GET  /home      response: <a href=\"/login\">\n2. GET  /login     response: <input name=\"csrf\" value=\"7f3a9c\">\n3. POST /login     body: csrf=7f3a9c&user=ana\n4. GET  /account   response: <meta csrf=\"7f3a9c\">\n5. POST /transfer  body: csrf=7f3a9c&amount=10"},
    {"section":"Correlation","question":"A recorded login script is run with 3 users. What is the root cause of these results?","options":["The username is not taken from a variable","The csrf value is still hard-coded from the recording","The server is already overloaded at 3 users","The login request needs a timer before it"],"correct":1,"explanation":"Every thread sends the recorded token 7f3a9c, which is only valid for one session; the username is already a variable, and 3 users is not a load problem.","code":"Thread 1  POST /login  200  OK\nThread 2  POST /login  403  invalid CSRF token\nThread 3  POST /login  403  invalid CSRF token\nBody sent by every thread:\ncsrf=7f3a9c&user=${username}"},
    {"section":"Correlation","question":"This recorded script runs with 20 users. What is wrong, and what fixes it?","options":["Nothing; ORD-5521 exists, so every user can read and pay it","Extract orderId from the GET /api/orders/ORD-5521 response","Add a timer between the POST and GET so the order is saved","All users reuse ORD-5521; extract orderId from the POST response"],"correct":3,"explanation":"The order ID is created in the POST response, so it is extracted there and later requests use ${orderId}; the GET already needs the ID, so it can't be where it is extracted.","code":"Recorded flow:\nPOST /api/orders              -> {\"orderId\":\"ORD-5521\",\"status\":\"NEW\"}\nGET  /api/orders/ORD-5521\nPOST /api/orders/ORD-5521/pay\nRun: 20 users, 1 loop each"},
    {"section":"Correlation","question":"Which statement about correlation is false?","options":["A value that differs between two recordings may need correlation","Each value is extracted where it first appears in a response","Only values in URLs need it; recorded form fields can stay","View state and order IDs are captured fresh for every user"],"correct":2,"explanation":"Dynamic values can sit anywhere in a request, including form fields such as a CSRF token; any server-generated value must be extracted and replaced with a variable."},
    {"section":"Correlation","question":"In the six correlation steps, what comes right after \"find the values that differ\"?","options":["Find where each value first appears in a response","Extract each value from the response","Replace each value with a variable","Compare the requests of the two recordings"],"correct":0,"explanation":"The order is: record twice, compare the requests, find the values that differ, find where each first appears in a response, extract it there, then replace the hard-coded value with a variable."},
    {"section":"Correlation","question":"Which request body is correct after correlation?","options":["basketId=${basketId}&csrf=${csrf}","basketId=$1$&csrf=$1$","basketId=basket&csrf=token","basketId=${basket}&csrf=${token}"],"correct":3,"explanation":"Variables are referenced by the extractor's reference name inside ${…}; the form field names stay as they are, and $1$ is only the extractor's template.","code":"Recorded request:\nPOST /checkout   body: basketId=88213&csrf=7f3a9c\nExtractors added earlier:\n  basketId value -> reference name basket\n  csrf value     -> reference name token"},
    {"section":"Extractors","question":"A JSON Extractor uses the path $.data.token on this response. What value is stored?","options":["legacy-123","eyJhbGci.abc","3600","[\"eyJhbGci.abc\", \"legacy-123\"]"],"correct":1,"explanation":"$.data.token starts at the root, goes into the data object and reads its token field; the top-level token is a different path ($.token).","code":"{\n  \"status\": \"ok\",\n  \"data\": {\n    \"token\": \"eyJhbGci.abc\",\n    \"expiresIn\": 3600\n  },\n  \"token\": \"legacy-123\"\n}"},
    {"section":"Extractors","question":"Which extractor and expression fit this response best?","options":["XPath2 Extractor with //orderId/text()","JSON Extractor with the path $.orderId","CSS Selector with input[name=orderId]","Boundary Extractor with left { and right }"],"correct":0,"explanation":"XPath2 is the extractor for XML and SOAP, and //orderId/text() reads the text of the orderId element; there is no JSON or HTML input here.","code":"<soap:Envelope>\n  <soap:Body>\n    <CreateOrderResponse>\n      <orderId>ORD-77</orderId>\n    </CreateOrderResponse>\n  </soap:Body>\n</soap:Envelope>"},
    {"section":"Extractors","question":"What does ${token} hold after this Boundary Extractor runs?","options":["\"Zx9-41\"","Zx9-41\",\"next\":\"/p2","Zx9-41","Zx9-41\",\"next"],"correct":2,"explanation":"The value is the text between the left boundary and the first right boundary (a quote) after it, so the quotes themselves are not included.","code":"Response:  {\"id\":7,\"token\":\"Zx9-41\",\"next\":\"/p2\"}\nBoundary Extractor\n  Name of created variable: token\n  Left Boundary:  token\":\"\n  Right Boundary: \"\n  Match No.: 1"},
    {"section":"Extractors","question":"What does this CSS Selector Extractor return?","options":["hidden","b7e21f","csrf","An empty string, from the user field"],"correct":1,"explanation":"input[name=csrf] selects the input whose name is csrf, and the attribute setting reads its value attribute, b7e21f.","code":"<form action=\"/login\" method=\"post\">\n  <input type=\"hidden\" name=\"csrf\" value=\"b7e21f\">\n  <input type=\"text\" name=\"user\" value=\"\">\n</form>\nCSS Selector Extractor:\n  Expression: input[name=csrf]   Attribute: value"},
    {"section":"Extractors","question":"The order ID you need is only in a response header: Location: /orders/9912?step=2. Which extractor fits?","options":["JSON Extractor with $.orderId","XPath2 Extractor with //orderId/text()","CSS Selector with input[name=orderId]","Regular Expression Extractor on the headers"],"correct":3,"explanation":"Regular expressions work on HTML, headers or any text; the JSON, XPath2 and CSS extractors need a JSON, XML or HTML body."},
    {"section":"Extractors","question":"Which extractor and example expression are wrongly paired?","options":["JSON Extractor with $.data.token","XPath2 Extractor with //orderId/text()","CSS Selector with //input/@value","Regular Expression with name=\"csrf\" value=\"(.+?)\""],"correct":2,"explanation":"//input/@value is an XPath-style path; a CSS Selector looks like input[name=csrf] with an attribute such as value."},
    {"section":"Extractors","question":"A value always sits between token\":\" and the next quote in stable text, and extraction must be as cheap as possible. Which extractor fits?","options":["Boundary Extractor","XPath2 Extractor","CSS Selector Extractor","Regular Expression with greedy (.+)"],"correct":0,"explanation":"The Boundary Extractor is fast and needs no regex, and it suits text where what surrounds the value is stable; a greedy regex would also overshoot."},
    {"section":"Regex essentials for JMeter","question":"What does this extractor store?","options":["7f3a9c","7f3a9c\"><input name=\"sid\" value=\"AB12\">","AB12","7f3a9c\"><input name=\"sid\" value=\"AB12"],"correct":3,"explanation":"(.+) is greedy, so it grabs as much as possible and only gives back enough to match the last quote on the line; the lazy (.+?) would stop at 7f3a9c.","code":"Response: <input name=\"csrf\" value=\"7f3a9c\"><input name=\"sid\" value=\"AB12\">\nReference Name: csrf\nRegular Expression: name=\"csrf\" value=\"(.+)\"\nTemplate: $1$\nMatch No.: 1"},
    {"section":"Regex essentials for JMeter","question":"With Match No. -1, how many matches does this pattern find?","options":["1","3","2","0"],"correct":1,"explanation":"The unescaped dot matches any character, so it matches the \".\" in 10.50, the x in 10x50 and even a digit in 1050; \\. would match only the first line.","code":"Response lines:\nprice=10.50\nprice=10x50\nprice=1050\nRegular Expression: price=(\\d+.\\d+)\nMatch No.: -1"},
    {"section":"Regex essentials for JMeter","question":"After this extractor runs, what are ${id_2} and ${id_matchNr}?","options":["57 and 3","41 and 3","57 and 2","93 and 3"],"correct":0,"explanation":"Match No. -1 keeps every match as id_1, id_2, id_3 in order and stores the count in id_matchNr, so id_2 is 57 and there are 3 matches.","code":"Response: id=41;id=57;id=93\nReference Name: id\nRegular Expression: id=(\\d+)\nTemplate: $1$\nMatch No.: -1"},
    {"section":"Regex essentials for JMeter","question":"The login failed, so the response is an error. Which header does the next request send?","options":["Authorization: Bearer ${token}","Authorization: Bearer session expired","Authorization: Bearer TOKEN_NOT_FOUND","Authorization: Bearer with an empty value"],"correct":2,"explanation":"When the pattern doesn't match, the extractor sets the default value, so the failure is obvious in the request instead of a confusing error.","code":"Response: {\"error\":\"session expired\"}\nReference Name: token\nRegular Expression: \"token\":\"(.+?)\"\nTemplate: $1$   Match No.: 1\nDefault Value: TOKEN_NOT_FOUND\nNext request header: Authorization: Bearer ${token}"},
    {"section":"Regex essentials for JMeter","question":"An extractor has no default value. It matched on iteration 1 but not on iteration 2. What can the next request send on iteration 2?","options":["TOKEN_NOT_FOUND, which JMeter fills in itself","The old value still left from iteration 1","Nothing, because JMeter skips the request","An empty string, as the variable is cleared"],"correct":1,"explanation":"Without a default, a failed match can leave the variable unset or holding an old value, so the request sends ${token} or a stale value and fails with a confusing server error."},
    {"section":"Regex essentials for JMeter","question":"What is captured here?","options":["sku-42","sku-42?ref=home","NONE","sku"],"correct":3,"explanation":"\\w+ matches word characters only (letters, digits, underscore), so it stops at the hyphen; [^\"]+ would have taken the whole path.","code":"Response: <a href=\"/p/sku-42?ref=home\">\nRegular Expression: href=\"/p/(\\w+)\nTemplate: $1$\nMatch No.: 1\nDefault Value: NONE"},
    {"section":"Regex essentials for JMeter","question":"Which pattern matches this text and captures shoes?","options":["Both A and B","Only A","Only B","Neither, because & ends the group"],"correct":2,"explanation":"In A the unescaped ? makes the h optional instead of matching a literal ?, so A finds no match; B escapes it as \\? and captures shoes.","code":"Text:      GET /search?q=shoes&page=2\nPattern A: /search?q=(\\w+)\nPattern B: /search\\?q=(\\w+)\nTemplate:  $1$\nMatch No.: 1"},
    {"section":"Regex essentials for JMeter","question":"What does ${dataId} hold after this extractor runs?","options":["A-17 or B-02, picked at random","Always A-17","Always B-02","Both, as dataId_1 and dataId_2"],"correct":0,"explanation":"Match No. 0 picks a random match; only -1 creates numbered variables, and 1 would always give the first match.","code":"Response: data-id=\"A-17\" data-id=\"B-02\"\nReference Name: dataId\nRegular Expression: data-id=\"([^\"]+)\"\nTemplate: $1$\nMatch No.: 0"},
    {"section":"Regex essentials for JMeter","question":"What is stored with this template?","options":["ana","ana;admin","role=admin","admin"],"correct":3,"explanation":"In the template, $1$ is the first capture group and $2$ the second, so $2$ gives the text captured by the second (\\w+).","code":"Response: user=ana;role=admin\nRegular Expression: user=(\\w+);role=(\\w+)\nTemplate: $2$\nMatch No.: 1\nReference Name: role"},
    {"section":"Regex essentials for JMeter","question":"An extractor named sid with Match No. -1 finds 4 matches. Which variable is NOT created?","options":["sid_1","sid_5","sid_4","sid_matchNr"],"correct":1,"explanation":"Match No. -1 creates one numbered variable per match (sid_1 to sid_4) plus sid_matchNr holding the count 4."},
    {"section":"Regex essentials for JMeter","question":"A Debug Sampler shows these variables. What do they tell you?","options":["The csrf extractor found no match on its response","The page really contains the text TOKEN_NOT_FOUND","The productId extractor used Match No. 0","The orderId extractor has no default value set"],"correct":0,"explanation":"TOKEN_NOT_FOUND is the default value, which shows the csrf pattern failed; productId_1, _2 and _matchNr come from Match No. -1.","code":"csrf=TOKEN_NOT_FOUND\norderId=ORD-5521\nproductId_1=p10\nproductId_2=p11\nproductId_matchNr=2"},
    {"section":"Groovy: extract in code with clear failures","question":"The login page has an empty token. What does this script do?","options":["Stores an empty string as the csrf value","Stores the text \"> as the csrf value","Fails the sample with \"CSRF token not found\"","Throws because m.group(1) is null"],"correct":2,"explanation":"(.+?) needs at least one character and then a closing quote, and none follows, so find() returns false and the else branch fails the sample loudly.","code":"def body = '<input name=\"csrf\" value=\"\">'\ndef m = (body =~ /name=\"csrf\" value=\"(.+?)\"/)\nif (m.find()) {\n    vars.put(\"csrf\", m.group(1))\n} else {\n    prev.setSuccessful(false)\n    prev.setResponseMessage(\"CSRF token not found\")\n}"},
    {"section":"Groovy: extract in code with clear failures","question":"The response body is \"id=7 id=12 id=30\". What is logged?","options":["orderId=30","orderId=7","orderId=7,12,30","orderId=id=7"],"correct":1,"explanation":"One call to find() moves to the first match only, and group(1) is the captured digits without the id= text.","code":"def body = prev.getResponseDataAsString()\ndef m = (body =~ /id=(\\d+)/)\nif (m.find()) {\n    vars.put(\"orderId\", m.group(1))\n}\nlog.info(\"orderId=\" + vars.get(\"orderId\"))"},
    {"section":"Groovy: extract in code with clear failures","question":"The token is missing from the response. How does this sample look in View Results Tree?","options":["Green; a post-processor cannot change the result","Green, with token set to an empty value","Red, with the message TOKEN_NOT_FOUND","Red, with the response message \"token missing\""],"correct":3,"explanation":"prev is the sample just run, so setSuccessful(false) marks it failed and setResponseMessage explains why, which is the loud failure the lesson recommends.","code":"def body = prev.getResponseDataAsString()\ndef m = (body =~ /\"token\":\"(.+?)\"/)\nif (!m.find()) {\n    prev.setSuccessful(false)\n    prev.setResponseMessage(\"token missing\")\n    log.error(\"token missing for user ${ctx.getThreadNum()}\")\n}"},
    {"section":"Groovy: extract in code with clear failures","question":"What does this script store in csrf?","options":["7f3a9c","AB12\"><input name=\"csrf\" value=\"7f3a9c","AB12","null"],"correct":2,"explanation":"The pattern lacks name=\"csrf\", so the first value=\"…\" on the page wins, and that is the sid field; the lesson's pattern anchors on the field name.","code":"def body = '<input name=\"sid\" value=\"AB12\"><input name=\"csrf\" value=\"7f3a9c\">'\ndef m = (body =~ /value=\"(.+?)\"/)\nif (m.find()) {\n    vars.put(\"csrf\", m.group(1))\n}\nprintln vars.get(\"csrf\")"},
    {"section":"Groovy: extract in code with clear failures","question":"This page has no csrf field. What happens?","options":["It stays green; csrf=${csrf} or a stale value is sent","It fails the sample with \"CSRF token not found\"","JMeter stops this thread at the next request","csrf is set to TOKEN_NOT_FOUND automatically"],"correct":0,"explanation":"Without the else branch nothing fails the sample, and an unset variable is sent as the literal ${csrf} (or a stale value), giving a confusing server error.","code":"def body = prev.getResponseDataAsString()\ndef m = (body =~ /name=\"csrf\" value=\"(.+?)\"/)\nif (m.find()) {\n    vars.put(\"csrf\", m.group(1))\n}\n// next request body: csrf=${csrf}"},
    {"section":"Groovy: extract in code with clear failures","question":"In the lesson's script, which call is the one that marks the sample as failed?","options":["prev.setResponseMessage(\"CSRF token not found\")","log.error(\"CSRF missing for user ...\")","vars.put(\"csrf\", null)","prev.setSuccessful(false)"],"correct":3,"explanation":"setSuccessful(false) fails the sample; setResponseMessage only adds the reason and log.error only writes a log line."},
    {"section":"Groovy: pick a random match","question":"Which values can pickedProduct get?","options":["p10 or p11 only","p10, p11 or p12","p11 or p12 only","p10, p11, p12 or null"],"correct":1,"explanation":"nextInt(3) gives 0, 1 or 2, and +1 turns that into 1 to 3, exactly the range productId_1 to productId_3.","code":"// productId_1=p10  productId_2=p11  productId_3=p12  productId_matchNr=3\nint n = vars.get(\"productId_matchNr\") as int\nif (n > 0) {\n    def i = new Random().nextInt(n) + 1\n    vars.put(\"pickedProduct\", vars.get(\"productId_\" + i))\n}"},
    {"section":"Groovy: pick a random match","question":"What is wrong with this version of the random pick?","options":["It never reads productId_3 and may read productId_0","It can read productId_4, past the last match","Nothing, it picks from all three","It always reads productId_1, never the rest"],"correct":0,"explanation":"nextInt(3) returns 0 to 2, so without +1 it looks up productId_0, which does not exist, and never productId_3.","code":"// productId_1 .. productId_3 exist, productId_matchNr=3\nint n = vars.get(\"productId_matchNr\") as int\nif (n > 0) {\n    int r = new Random().nextInt(n)\n    vars.put(\"pickedProduct\", vars.get(\"productId_\" + r))\n}"},
    {"section":"Groovy: pick a random match","question":"The extractor found no products and pickedProduct was never set. What is requested?","options":["GET /product/0","GET /product/productId_1","GET /product/${pickedProduct}","GET /product/ with an empty value"],"correct":2,"explanation":"The n > 0 guard skips the pick, and a variable that was never set is sent as the literal text ${pickedProduct}.","code":"// productId_matchNr=0\nint n = vars.get(\"productId_matchNr\") as int\nif (n > 0) {\n    vars.put(\"pickedProduct\", vars.get(\"productId_\" + (new Random().nextInt(n) + 1)))\n}\n// next request: GET /product/${pickedProduct}"},
    {"section":"Groovy: pick a random match","question":"The random-pick script finds productId_matchNr empty every time. Which extractor setting is most likely wrong?","options":["The default value is set","Match No. is 1 instead of -1","The template is $1$","The reference name is productId"],"correct":1,"explanation":"Only Match No. -1 creates productId_1 to productId_N plus productId_matchNr; with Match No. 1 just productId is set."},
    {"section":"Groovy: pick a random match","question":"Suppose nextInt returns 0 here. What is stored in pickedProduct?","options":["productId_0, which does not exist","b","d","a"],"correct":3,"explanation":"The +1 shifts the 0-based random number to the 1-based variable names, so 0 reads productId_1, which is a.","code":"// productId_matchNr=4: productId_1=a, productId_2=b, productId_3=c, productId_4=d\nint n = vars.get(\"productId_matchNr\") as int\nif (n > 0) {\n    int r = new Random().nextInt(n)\n    vars.put(\"pickedProduct\", vars.get(\"productId_\" + (r + 1)))\n}"},
    {"section":"Interview questions","question":"A recorded script gives these results. What is the most likely cause?","options":["The server saturates at 10 users","The ramp-up period is too short for 10","A session value is hard-coded from the recording","JMeter runs out of heap memory at 10 users"],"correct":2,"explanation":"90% errors means 9 of 10 users fail while one passes, the pattern of a session or token replayed from the recording.","code":"Users  Samples  Errors  Error %\n1      120      0       0.00%\n10     1200     1080    90.00%\nFailed request: POST /cart/add\nResponse: 409 Invalid session"},
    {"section":"Interview questions","question":"A JSON response is read with the regex \"token\":\"(.+?)\". Why does the interview answer favour the JSON Extractor here?","options":["It reads the structure, so it is clearer and safer","Regex cannot read JSON responses at all","It is the only extractor with a default value","It is faster than any other extractor"],"correct":0,"explanation":"The JSON Extractor follows the JSON structure by path, which is clearer and safer; regex still works on any text but depends on the exact formatting."},
    {"section":"Interview questions","question":"Two recordings differ only in basket. Where should it be extracted?","options":["From POST /cart with a Regular Expression Extractor","From GET /product with a CSS Selector Extractor","Nowhere; item and qty match, so keep it recorded","From GET /basket with a JSON Extractor"],"correct":3,"explanation":"Extract the value at its first appearance, which is the JSON body of GET /basket, and the JSON Extractor fits a JSON body.","code":"Recording 1: POST /cart  basket=88213&item=p10&qty=1\nRecording 2: POST /cart  basket=90457&item=p10&qty=1\nSearching earlier responses of recording 1 for 88213:\n  1. GET /home     -> not found\n  2. GET /basket   -> {\"basketId\":\"88213\"}\n  3. GET /product  -> data-basket=\"88213\""},
    {"section":"Interview questions","question":"In the interview answer, what follows comparing the requests of two recordings?","options":["Adding a default value to every variable","Searching earlier responses for each changing value","Raising users until some requests fail","Replacing every value with a __Random() call"],"correct":1,"explanation":"After comparing, you search earlier responses for each changing value and extract it at its first appearance."},
  ] as SeedQuestion[]).map(retireAt([4,6,11,13,15,16,19,29,31,34,36,41,42,46,49])),
};
