import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "api-performance-testing",
  "idPrefix": "jm.api",
  "questions": [
    {
      "section": "Building an API request in JMeter",
      "question": "Why test at API level instead of only the UI?",
      "options": [
        "APIs never fail",
        "UI tests are illegal",
        "Faster to script, stable across UI changes, isolates the backend",
        "It needs no assertions"
      ],
      "correct": 2,
      "explanation": "Most modern perf work is API level."
    },
    {
      "section": "Building an API request in JMeter",
      "question": "Where does raw JSON go in an HTTP Request?",
      "options": [
        "The Body Data tab",
        "The URL",
        "The Path field only",
        "A listener"
      ],
      "correct": 0,
      "explanation": "Raw body."
    },
    {
      "section": "Building an API request in JMeter",
      "question": "Which header tells the server the body is JSON?",
      "options": [
        "Accept-Language: en",
        "Cookie: json",
        "Host: json",
        "Content-Type: application/json"
      ],
      "correct": 3,
      "explanation": "Media type."
    },
    {
      "section": "Building an API request in JMeter",
      "question": "Which header sends a bearer token?",
      "options": [
        "Authorization: Bearer ${token}",
        "Token: ${token}",
        "Cookie: bearer",
        "X-Auth-User"
      ],
      "correct": 0,
      "explanation": "Standard header."
    },
    {
      "section": "Building an API request in JMeter",
      "question": "Where is the Import from cURL option?",
      "options": [
        "File > Export",
        "Run > cURL",
        "Tools > Import from cURL",
        "Help > About"
      ],
      "correct": 2,
      "explanation": "Converts cURL to samplers."
    },
    {
      "section": "Building an API request in JMeter",
      "question": "How can Postman or Swagger collections get into JMeter?",
      "options": [
        "They can't",
        "Via converters, then clean up",
        "Copy-paste only screenshots",
        "Automatically in GUI"
      ],
      "correct": 1,
      "explanation": "Converters exist."
    },
    {
      "section": "Building an API request in JMeter",
      "question": "Which HTTP methods does the HTTP Request support?",
      "options": [
        "Only GET",
        "Only POST",
        "Only SOAP",
        "GET, POST, PUT, PATCH and DELETE"
      ],
      "correct": 3,
      "explanation": "All standard methods."
    },
    {
      "section": "Authentication patterns",
      "question": "Which element handles Basic auth?",
      "options": [
        "Cookie Manager",
        "Authorization Manager",
        "Cache Manager",
        "Debug Sampler"
      ],
      "correct": 1,
      "explanation": "Basic credentials."
    },
    {
      "section": "Authentication patterns",
      "question": "Where is a token all users share best fetched?",
      "options": [
        "Every request",
        "A listener",
        "A setUp group, stored in a property",
        "A tearDown group"
      ],
      "correct": 2,
      "explanation": "Fetch once."
    },
    {
      "section": "Authentication patterns",
      "question": "Where is a per-user token fetched?",
      "options": [
        "Once for the whole test",
        "Once per user, e.g. in a Once Only Controller",
        "In a listener",
        "Never"
      ],
      "correct": 1,
      "explanation": "Per thread."
    },
    {
      "section": "Authentication patterns",
      "question": "How do you handle an expired token mid-test?",
      "options": [
        "Restart JMeter",
        "Refresh on 401 with an If/While Controller or on a timer",
        "Ignore errors",
        "Hard-code a new token"
      ],
      "correct": 1,
      "explanation": "Token refresh."
    },
    {
      "section": "Authentication patterns",
      "question": "A load test fails after 60 minutes with 401s. Likely cause?",
      "options": [
        "The token expired and wasn't refreshed",
        "The server ran out of disk",
        "JMeter crashed",
        "The CSV ran out"
      ],
      "correct": 0,
      "explanation": "Expiry."
    },
    {
      "section": "Authentication patterns",
      "question": "OAuth2 client credentials tokens are obtained how?",
      "options": [
        "From the browser",
        "From the HTML report",
        "From a timer",
        "A token call in a setUp group or once per user"
      ],
      "correct": 3,
      "explanation": "Token endpoint."
    },
    {
      "section": "Authentication patterns",
      "question": "Where do API keys usually go?",
      "options": [
        "In headers",
        "In the HTML report",
        "In the thread count",
        "In the timer"
      ],
      "correct": 0,
      "explanation": "Header-based auth."
    },
    {
      "section": "Authentication patterns",
      "question": "In the snippet, what triggers re-login?",
      "options": [
        "Any 200",
        "A 401 response sets needLogin for an If Controller",
        "A timer",
        "A CSV row"
      ],
      "correct": 1,
      "explanation": "Conditional refresh.",
      "code": "if (prev.getResponseCode() == \"401\") {\n    vars.put(\"needLogin\", \"true\")\n}"
    },
    {
      "section": "Assertions and chaining",
      "question": "Which assertion checks status codes like 200 or 201?",
      "options": [
        "Size Assertion only",
        "Duration Assertion",
        "No assertion",
        "Response Assertion on the response code"
      ],
      "correct": 3,
      "explanation": "Response code check."
    },
    {
      "section": "Assertions and chaining",
      "question": "Which assertion checks a JSON path exists or equals a value?",
      "options": [
        "JSON Assertion",
        "Size Assertion",
        "Duration Assertion",
        "XPath only"
      ],
      "correct": 0,
      "explanation": "JSON check."
    },
    {
      "section": "Assertions and chaining",
      "question": "How can JSON Schema be validated?",
      "options": [
        "In Groovy",
        "Only in GUI",
        "With a Timer",
        "With the Cookie Manager"
      ],
      "correct": 0,
      "explanation": "Custom validation."
    },
    {
      "section": "Assertions and chaining",
      "question": "Duration Assertion checks…",
      "options": [
        "Body text",
        "Response time against a limit",
        "Cookies",
        "Headers only"
      ],
      "correct": 1,
      "explanation": "Time limit."
    },
    {
      "section": "Assertions and chaining",
      "question": "Size Assertion checks…",
      "options": [
        "Response size",
        "Response time",
        "Status code only",
        "CPU"
      ],
      "correct": 0,
      "explanation": "Bytes."
    },
    {
      "section": "Assertions and chaining",
      "question": "Recommended chain for clean data?",
      "options": [
        "Only create",
        "Only read",
        "Create, read, update, delete in the same flow",
        "Delete first"
      ],
      "correct": 2,
      "explanation": "CRUD chain."
    },
    {
      "section": "Assertions and chaining",
      "question": "How does the GET know which item to read after a POST?",
      "options": [
        "Use a random id",
        "Hard-code id 1",
        "Extract the returned id and use /items/${id}",
        "Skip the GET"
      ],
      "correct": 2,
      "explanation": "Chaining."
    },
    {
      "section": "Assertions and chaining",
      "question": "Alternative to deleting data in the flow?",
      "options": [
        "Clean up in a tearDown Thread Group",
        "Leave it forever",
        "Restart the database",
        "Use a listener"
      ],
      "correct": 0,
      "explanation": "Cleanup."
    },
    {
      "section": "Other protocols to know",
      "question": "How is SOAP tested in JMeter?",
      "options": [
        "JDBC Request",
        "WebDriver only",
        "It can't be",
        "HTTP Request with an XML body plus an XPath2 Extractor"
      ],
      "correct": 3,
      "explanation": "XML over HTTP."
    },
    {
      "section": "Other protocols to know",
      "question": "Which sampler applies database load?",
      "options": [
        "HTTP Request",
        "JSR223 Assertion",
        "Debug Sampler",
        "JDBC Request"
      ],
      "correct": 3,
      "explanation": "SQL load."
    },
    {
      "section": "Other protocols to know",
      "question": "How are gRPC and WebSocket tested?",
      "options": [
        "Via plugins",
        "Not possible",
        "With timers",
        "With listeners"
      ],
      "correct": 0,
      "explanation": "Plugins."
    },
    {
      "section": "Other protocols to know",
      "question": "JMS is used for…",
      "options": [
        "Message queues",
        "Databases",
        "Rendering",
        "Email only"
      ],
      "correct": 0,
      "explanation": "Messaging."
    },
    {
      "section": "Building an API request in JMeter",
      "question": "Why are API scripts more stable than UI recordings?",
      "options": [
        "APIs have no auth",
        "They don't need correlation",
        "APIs change less often than the UI",
        "JMeter prefers APIs"
      ],
      "correct": 2,
      "explanation": "Stability."
    },
    {
      "section": "Building an API request in JMeter",
      "question": "The checkout is slow. How does API testing help?",
      "options": [
        "It renders the page",
        "It measures JavaScript",
        "It changes the UI",
        "It isolates whether the backend is the bottleneck"
      ],
      "correct": 3,
      "explanation": "Backend isolation."
    },
    {
      "section": "Assertions and chaining",
      "question": "Why add assertions to API calls under load?",
      "options": [
        "To slow the test",
        "Required by HTTP",
        "A 200 response can still contain wrong data",
        "To skip errors"
      ],
      "correct": 2,
      "explanation": "Validate content."
    },
    {
      "section": "Authentication patterns",
      "question": "Which extractor typically captures the token from a JSON login response?",
      "options": [
        "JSON Extractor",
        "Boundary for XML",
        "CSS Selector",
        "XPath2"
      ],
      "correct": 0,
      "explanation": "JSON body."
    },
    {
      "section": "Building an API request in JMeter",
      "question": "Accept: application/json tells the server what?",
      "options": [
        "The body is JSON",
        "To use XML",
        "The client wants JSON back",
        "To close the connection"
      ],
      "correct": 2,
      "explanation": "Response type."
    },
    {
      "section": "Assertions and chaining",
      "question": "POST create usually returns which status code?",
      "options": [
        "404",
        "500",
        "201",
        "302 only"
      ],
      "correct": 2,
      "explanation": "Created."
    },
    {
      "section": "Authentication patterns",
      "question": "Why fetch a shared token only once in setUp?",
      "options": [
        "Tokens can't be reused",
        "JMeter limits logins",
        "It's slower",
        "To avoid hammering the auth server and to match real usage"
      ],
      "correct": 3,
      "explanation": "Efficiency."
    },
    {
      "section": "Building an API request in JMeter",
      "question": "Which element sets common headers for all API calls?",
      "options": [
        "Summary Report",
        "HTTP Header Manager",
        "Loop Controller",
        "Constant Timer"
      ],
      "correct": 1,
      "explanation": "Shared headers."
    },
    {
      "section": "Assertions and chaining",
      "question": "A tearDown Thread Group runs when?",
      "options": [
        "Before the test",
        "After the main test",
        "Every iteration",
        "Never"
      ],
      "correct": 1,
      "explanation": "Cleanup phase."
    },
    {
      "section": "Interview questions",
      "question": "How do you handle OAuth tokens in JMeter?",
      "options": [
        "Fetch in setUp or once per user, extract, send in Authorization, refresh on 401 or before expiry",
        "Hard-code one",
        "Disable auth",
        "Use cookies only"
      ],
      "correct": 0,
      "explanation": "Standard answer."
    },
    {
      "section": "Interview questions",
      "question": "How do you keep test data clean in API tests?",
      "options": [
        "Never create data",
        "Restore backups daily",
        "Ignore it",
        "Chain CRUD in the flow or clean up in tearDown"
      ],
      "correct": 3,
      "explanation": "Clean data."
    },
    {
      "section": "Building an API request in JMeter",
      "question": "Which element type is the HTTP Request?",
      "options": [
        "Listener",
        "Sampler",
        "Timer",
        "Config Element"
      ],
      "correct": 1,
      "explanation": "Sends requests."
    },
    {
      "section": "Authentication patterns",
      "question": "Refreshing tokens on a timer means…",
      "options": [
        "Waiting for 401",
        "Never refreshing",
        "Refreshing per request",
        "Getting a new token before it expires"
      ],
      "correct": 3,
      "explanation": "Proactive refresh."
    },
    {
      "section": "Assertions and chaining",
      "question": "Why chain update after create?",
      "options": [
        "To delete first",
        "To avoid auth",
        "To test realistic flows on data that exists",
        "It's required"
      ],
      "correct": 2,
      "explanation": "Realistic sequence."
    },
    {
      "section": "Other protocols to know",
      "question": "XPath2 Extractor is used with which payloads?",
      "options": [
        "XML/SOAP",
        "JSON only",
        "Binary images",
        "CSV"
      ],
      "correct": 0,
      "explanation": "XML paths."
    },
    {
      "section": "Building an API request in JMeter",
      "question": "What is a good first API test target for practice?",
      "options": [
        "An API you control, like a local json-server",
        "A bank's production API",
        "A random public API",
        "A competitor's API"
      ],
      "correct": 0,
      "explanation": "Permission matters."
    },
    {
      "section": "Assertions and chaining",
      "question": "JSON Assertion vs Response Assertion on a JSON body?",
      "options": [
        "Same thing",
        "JSON Assertion checks a specific path; Response Assertion matches text",
        "JSON Assertion only checks codes",
        "Response Assertion parses JSON"
      ],
      "correct": 1,
      "explanation": "Precision."
    },
    {
      "section": "Authentication patterns",
      "question": "Where should real API credentials live?",
      "options": [
        "In the test plan name",
        "In comments",
        "In CSVs or properties outside the script, never hard-coded",
        "In the report"
      ],
      "correct": 2,
      "explanation": "Secrets handling."
    },
    {
      "section": "Building an API request in JMeter",
      "question": "Most modern performance work happens at which level?",
      "options": [
        "UI pixel level",
        "API level",
        "Hardware level",
        "Spreadsheet level"
      ],
      "correct": 1,
      "explanation": "APIs."
    },
    {
      "section": "Assertions and chaining",
      "question": "What should GET /items/${id} assert after create?",
      "options": [
        "That CPU is low",
        "That the item exists with expected fields",
        "That the page renders",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Validate chain."
    },
    {
      "section": "Authentication patterns",
      "question": "Why not log in on every single request?",
      "options": [
        "It's unrealistic and loads the auth service",
        "It's faster",
        "Tokens can't be reused",
        "JMeter requires it"
      ],
      "correct": 0,
      "explanation": "Realism."
    },
    {
      "section": "Building an API request in JMeter",
      "question": "Converted Postman requests usually need what?",
      "options": [
        "Nothing",
        "Deleting",
        "Cleanup, correlation and parameterization",
        "GUI mode"
      ],
      "correct": 2,
      "explanation": "Converted scripts aren't final."
    },
    {
      "section": "Other protocols to know",
      "question": "Which protocol sampler fits testing message brokers?",
      "options": [
        "JDBC Request",
        "HTTP Request",
        "Debug Sampler",
        "JMS sampler"
      ],
      "correct": 3,
      "explanation": "Queues."
    }
  ]
};
