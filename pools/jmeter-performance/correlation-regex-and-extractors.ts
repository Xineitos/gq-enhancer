import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "correlation-regex-and-extractors",
  "idPrefix": "jm.corr",
  "questions": [
    {
      "section": "Correlation",
      "question": "What is correlation?",
      "options": [
        "Comparing two reports",
        "Adding more users",
        "Capturing dynamic server values and sending them back in later requests",
        "Measuring CPU"
      ],
      "correct": 2,
      "explanation": "Session IDs, tokens, IDs."
    },
    {
      "section": "Correlation",
      "question": "Why does a recorded script often fail from user 2 onward?",
      "options": [
        "JMeter only supports 1 user",
        "The heap is too small",
        "It replays hard-coded dynamic values from the recording",
        "Timers are missing"
      ],
      "correct": 2,
      "explanation": "Values must be extracted."
    },
    {
      "section": "Correlation",
      "question": "Which values typically need correlation?",
      "options": [
        "Static image URLs",
        "Session IDs, CSRF tokens, view state, order IDs",
        "The server hostname",
        "The HTTP method"
      ],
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
      "options": [
        "In the last request",
        "Where it first appears in a response",
        "In the test plan name",
        "In the listener"
      ],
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
      "options": [
        "The server is overloaded",
        "The CSRF token was hard-coded from the recording",
        "Too many timers",
        "Java version"
      ],
      "correct": 1,
      "explanation": "Needs correlation."
    },
    {
      "section": "Correlation",
      "question": "An order ID created in one step is needed in the next. What do you do?",
      "options": [
        "Hard-code a known ID",
        "Skip the step",
        "Use a random ID",
        "Extract it from the create response and pass it as a variable"
      ],
      "correct": 3,
      "explanation": "Chaining."
    },
    {
      "section": "Extractors",
      "question": "Best extractor for JSON APIs?",
      "options": [
        "XPath2",
        "CSS Selector",
        "Boundary only",
        "JSON Extractor (JSONPath)"
      ],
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
      "options": [
        "Regex always",
        "Neither works",
        "XPath2",
        "JSON Extractor, because it's clearer and safer"
      ],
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
      "options": [
        "Matches nothing",
        "A greedy match",
        "A lazy capture group that stops at the first match of what follows",
        "Matches only digits"
      ],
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
      "options": [
        "Anything except a quote",
        "Only quotes",
        "Digits",
        "Nothing"
      ],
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
      "options": [
        "One variable only",
        "var_1 to var_N plus var_matchNr",
        "An error",
        "A random variable"
      ],
      "correct": 1,
      "explanation": "All matches."
    },
    {
      "section": "Regex essentials for JMeter",
      "question": "Why set a default value like TOKEN_NOT_FOUND?",
      "options": [
        "To make tests pass",
        "It is required syntax",
        "To speed up regex",
        "So extraction failures are obvious"
      ],
      "correct": 3,
      "explanation": "Easy debugging."
    },
    {
      "section": "Regex essentials for JMeter",
      "question": "Where can you test regex patterns in JMeter?",
      "options": [
        "Summary Report",
        "Backend Listener",
        "View Results Tree's RegExp Tester",
        "Constant Timer"
      ],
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
      "options": [
        "To slow the test",
        "JMeter requires it",
        "To skip the next request",
        "An empty variable is harder to debug than a clear failure"
      ],
      "correct": 3,
      "explanation": "Loud failures."
    },
    {
      "section": "Groovy: extract in code with clear failures",
      "question": "What does vars.put(\"csrf\", m.group(1)) do?",
      "options": [
        "Sends a request",
        "Logs an error",
        "Stores the captured token in a thread variable",
        "Creates a property"
      ],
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
      "options": [
        "So users behave differently instead of opening the same item",
        "To reduce load",
        "To skip correlation",
        "Required by JMeter"
      ],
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
      "options": [
        "Record twice, compare, find differing values, find first appearance, extract, replace",
        "Record once and run",
        "Add timers, add listeners",
        "Increase heap, add users"
      ],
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
      "options": [
        "Everything up to the last quote",
        "Up to the first quote",
        "Nothing",
        "Only digits"
      ],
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
      "options": [
        "JMeter stops",
        "The test passes correctly",
        "The variable may stay unset or old, causing confusing failures",
        "It retries"
      ],
      "correct": 2,
      "explanation": "Set a default."
    },
    {
      "section": "Interview questions",
      "question": "How do you find values to correlate?",
      "options": [
        "Guess based on names",
        "Add more users",
        "Record twice, compare, then search earlier responses for each changing value",
        "Look only at listeners"
      ],
      "correct": 2,
      "explanation": "Standard approach."
    },
    {
      "section": "Interview questions",
      "question": "Regex vs JSON extractor vs Boundary?",
      "options": [
        "Always regex",
        "JSON for JSON bodies, regex for HTML/headers, Boundary when speed matters and text is stable",
        "Always Boundary",
        "Never extract"
      ],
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
      "options": [
        "It increases errors",
        "Each user needs its own valid session and tokens",
        "It reduces users",
        "It only affects reports"
      ],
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
    }
  ]
};
