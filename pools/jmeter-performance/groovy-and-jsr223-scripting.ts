import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "groovy-and-jsr223-scripting",
  "idPrefix": "jm.groovy",
  "questions": [
    {
      "section": "Groovy vs BeanShell",
      "question": "Why avoid BeanShell under load?",
      "options": [
        "It can't send HTTP",
        "It is interpreted on every call and becomes a bottleneck",
        "It's not installed",
        "It only runs in GUI"
      ],
      "correct": 1,
      "explanation": "Use JSR223 Groovy."
    },
    {
      "section": "Groovy vs BeanShell",
      "question": "Which setting must be ticked for JSR223 Groovy performance?",
      "options": [
        "Cache compiled script",
        "Interpret as BeanShell",
        "Retrieve embedded resources",
        "Use KeepAlive"
      ],
      "correct": 0,
      "explanation": "Compile once."
    },
    {
      "section": "Groovy vs BeanShell",
      "question": "Why never paste ${var} inside a cached Groovy script?",
      "options": [
        "It is a syntax error",
        "It defeats caching and can inject unexpected code",
        "Variables don't exist",
        "It slows the network"
      ],
      "correct": 1,
      "explanation": "Use vars.get()."
    },
    {
      "section": "Groovy vs BeanShell",
      "question": "How should a JSR223 script read a JMeter variable?",
      "options": [
        "${var}",
        "vars.get(\"var\")",
        "props.var",
        "System.getenv(\"var\")"
      ],
      "correct": 1,
      "explanation": "Safe access."
    },
    {
      "section": "Groovy vs BeanShell",
      "question": "Another safe way to pass values to a script?",
      "options": [
        "Inline ${var}",
        "Hard-coding",
        "The Parameters field",
        "Comments"
      ],
      "correct": 2,
      "explanation": "Parameters are passed as args."
    },
    {
      "section": "Groovy vs BeanShell",
      "question": "Two reasons to prefer JSR223 Groovy over BeanShell?",
      "options": [
        "It's older; it's interpreted",
        "It needs no Java; it's GUI only",
        "Compiled and cached so much faster; modern maintained syntax",
        "No reasons"
      ],
      "correct": 2,
      "explanation": "Interview answer."
    },
    {
      "section": "Objects available in JSR223",
      "question": "What is vars?",
      "options": [
        "Properties for all threads",
        "The logger",
        "Variables for the current thread (user)",
        "The response"
      ],
      "correct": 2,
      "explanation": "Per-thread."
    },
    {
      "section": "Objects available in JSR223",
      "question": "What is props?",
      "options": [
        "Properties shared by all threads",
        "Per-thread variables",
        "The previous result",
        "The sampler"
      ],
      "correct": 0,
      "explanation": "Global."
    },
    {
      "section": "Objects available in JSR223",
      "question": "How do you share data between thread groups?",
      "options": [
        "vars.put only",
        "A Timer",
        "A Listener",
        "props.put or __setProperty, then read in the other group"
      ],
      "correct": 3,
      "explanation": "Variables can't cross threads."
    },
    {
      "section": "Objects available in JSR223",
      "question": "What is ctx?",
      "options": [
        "A config file",
        "The JMeterContext: thread number, current sampler, previous result",
        "A CSV row",
        "A cookie"
      ],
      "correct": 1,
      "explanation": "Context object."
    },
    {
      "section": "Objects available in JSR223",
      "question": "What is prev in a post-processor?",
      "options": [
        "The next request",
        "The test plan",
        "The previous SampleResult",
        "A property"
      ],
      "correct": 2,
      "explanation": "Result just finished."
    },
    {
      "section": "Objects available in JSR223",
      "question": "What is sampler in a pre-processor?",
      "options": [
        "The last result",
        "The logger",
        "The current sampler about to run",
        "A CSV file"
      ],
      "correct": 2,
      "explanation": "Change it before sending."
    },
    {
      "section": "Objects available in JSR223",
      "question": "Where does log write?",
      "options": [
        "The response body",
        "A CSV",
        "jmeter.log",
        "The HTML report"
      ],
      "correct": 2,
      "explanation": "log.info, log.error."
    },
    {
      "section": "Objects available in JSR223",
      "question": "Which object is used in a JSR223 Assertion to fail it?",
      "options": [
        "SampleResult only",
        "AssertionResult",
        "props",
        "ctx"
      ],
      "correct": 1,
      "explanation": "setFailure(true)."
    },
    {
      "section": "Objects available in JSR223",
      "question": "Which object sets the label and data in a JSR223 Sampler?",
      "options": [
        "SampleResult",
        "AssertionResult",
        "vars",
        "log"
      ],
      "correct": 0,
      "explanation": "Sampler result."
    },
    {
      "section": "Objects available in JSR223",
      "question": "vars.putObject is used for…",
      "options": [
        "Writing to a file",
        "Sending a request",
        "Logging",
        "Storing non-string objects in a thread variable"
      ],
      "correct": 3,
      "explanation": "Objects, not just strings."
    },
    {
      "section": "Objects available in JSR223",
      "question": "In a PreProcessor, is prev the current response?",
      "options": [
        "Yes",
        "It is null always",
        "No, it's the previous sampler's result",
        "It's the next sampler"
      ],
      "correct": 2,
      "explanation": "Current response exists from PostProcessors on."
    },
    {
      "section": "Groovy: build a JSON request body",
      "question": "Which class converts a map to JSON?",
      "options": [
        "JsonSlurper",
        "XmlParser",
        "StringBuilder",
        "groovy.json.JsonOutput"
      ],
      "correct": 3,
      "explanation": "JsonOutput.toJson."
    },
    {
      "section": "Groovy: build a JSON request body",
      "question": "How is the generated body used in the HTTP Request?",
      "options": [
        "As a header",
        "As the URL",
        "As a cookie",
        "Body Data: ${orderBody}"
      ],
      "correct": 3,
      "explanation": "Variable in body."
    },
    {
      "section": "Groovy: build a JSON request body",
      "question": "What does UUID.randomUUID().toString() give?",
      "options": [
        "A random number 1–5",
        "A unique order ID string",
        "Today's date",
        "The username"
      ],
      "correct": 1,
      "explanation": "Unique ID."
    },
    {
      "section": "Groovy: build a JSON request body",
      "question": "new Random().nextInt(5) + 1 produces?",
      "options": [
        "0 to 5",
        "Always 5",
        "1 to 6",
        "A number from 1 to 5"
      ],
      "correct": 3,
      "explanation": "nextInt(5) is 0–4."
    },
    {
      "section": "Groovy: build a JSON request body",
      "question": "new Date().format(\"yyyy-MM-dd\") produces?",
      "options": [
        "Epoch time",
        "A random date",
        "The year only",
        "Today's date as yyyy-MM-dd"
      ],
      "correct": 3,
      "explanation": "Formatted date."
    },
    {
      "section": "Groovy: parse and assert JSON",
      "question": "Which class parses JSON text in Groovy?",
      "options": [
        "JsonOutput",
        "JsonBuilder only",
        "XmlSlurper",
        "JsonSlurper"
      ],
      "correct": 3,
      "explanation": "parseText."
    },
    {
      "section": "Groovy: parse and assert JSON",
      "question": "What fails this assertion?",
      "options": [
        "status not OK, or response time over 2,000 ms",
        "Any 200 response",
        "Empty cookies",
        "A long URL"
      ],
      "correct": 0,
      "explanation": "Two checks.",
      "code": "if (json.status != \"OK\") { AssertionResult.setFailure(true) }\nif (prev.getTime() > 2000) { AssertionResult.setFailure(true) }"
    },
    {
      "section": "Groovy: parse and assert JSON",
      "question": "What does AssertionResult.setFailureMessage do?",
      "options": [
        "Retries the sample",
        "Logs to the console only",
        "Explains why the assertion failed",
        "Ends the test"
      ],
      "correct": 2,
      "explanation": "Readable failure."
    },
    {
      "section": "Groovy: parse and assert JSON",
      "question": "prev.getResponseDataAsString() returns?",
      "options": [
        "The response body as text",
        "The headers only",
        "The response code",
        "The URL"
      ],
      "correct": 0,
      "explanation": "Body text."
    },
    {
      "section": "Groovy: change the request at run time",
      "question": "How do you add an Authorization header at run time?",
      "options": [
        "vars.put(\"Authorization\")",
        "log.info(header)",
        "props.clear()",
        "sampler.getHeaderManager().add(new Header(\"Authorization\", ...))"
      ],
      "correct": 3,
      "explanation": "Header Manager on the sampler."
    },
    {
      "section": "Groovy: change the request at run time",
      "question": "What does sampler.setPath(...) change?",
      "options": [
        "The thread count",
        "The request path",
        "The timer",
        "The response"
      ],
      "correct": 1,
      "explanation": "Dynamic URL."
    },
    {
      "section": "Groovy: change the request at run time",
      "question": "In which element type can you modify the sampler before it's sent?",
      "options": [
        "JSR223 PreProcessor",
        "JSR223 PostProcessor",
        "Listener",
        "Assertion"
      ],
      "correct": 0,
      "explanation": "Before sending."
    },
    {
      "section": "Groovy: save failed responses for later",
      "question": "What does this listener write?",
      "options": [
        "Every response",
        "Only headers",
        "Nothing",
        "Failed responses to a file per thread"
      ],
      "correct": 3,
      "explanation": "Error log per thread.",
      "code": "if (!prev.isSuccessful()) {\n    new File(\"errors_${ctx.getThreadNum()}.log\") << prev.getResponseDataAsString().take(500)\n}"
    },
    {
      "section": "Groovy: save failed responses for later",
      "question": "prev.isSuccessful() is false when…",
      "options": [
        "The sample passed",
        "The test ended",
        "The sample failed",
        "Always"
      ],
      "correct": 2,
      "explanation": "Success flag."
    },
    {
      "section": "Groovy: save failed responses for later",
      "question": "What does .take(500) do on a string?",
      "options": [
        "Waits 500 ms",
        "Keeps only the first 500 characters",
        "Takes 500 samples",
        "Removes 500 chars from the end"
      ],
      "correct": 1,
      "explanation": "Truncate."
    },
    {
      "section": "Groovy vs BeanShell",
      "question": "An old script full of BeanShell slows down at 50 users. Fix?",
      "options": [
        "Add more users",
        "Replace it with JSR223 Groovy with caching",
        "Use GUI mode",
        "Remove timers"
      ],
      "correct": 1,
      "explanation": "Performance fix."
    },
    {
      "section": "Objects available in JSR223",
      "question": "Which object would you use to get the thread number?",
      "options": [
        "vars.threads",
        "props.thread",
        "ctx.getThreadNum()",
        "log.thread"
      ],
      "correct": 2,
      "explanation": "Context."
    },
    {
      "section": "Objects available in JSR223",
      "question": "Can a variable set with vars.put be read by another thread?",
      "options": [
        "No",
        "Yes always",
        "Only in setUp",
        "Only via log"
      ],
      "correct": 0,
      "explanation": "Per-thread."
    },
    {
      "section": "Groovy vs BeanShell",
      "question": "Which language should JSR223 elements use?",
      "options": [
        "BeanShell",
        "Groovy",
        "VBScript",
        "Perl"
      ],
      "correct": 1,
      "explanation": "Recommended."
    },
    {
      "section": "Objects available in JSR223",
      "question": "props.get(\"adminToken\") reads what?",
      "options": [
        "A property shared by all threads",
        "A thread variable",
        "A CSV column",
        "A header"
      ],
      "correct": 0,
      "explanation": "Global property."
    },
    {
      "section": "Groovy: parse and assert JSON",
      "question": "json.status in the example refers to?",
      "options": [
        "The HTTP status code",
        "The status field of the parsed JSON",
        "The thread status",
        "The test status"
      ],
      "correct": 1,
      "explanation": "Parsed field."
    },
    {
      "section": "Groovy vs BeanShell",
      "question": "Why keep JSR223 scripts short?",
      "options": [
        "JMeter limits length",
        "Easier to maintain and cheaper per call",
        "Groovy forbids long scripts",
        "It changes results"
      ],
      "correct": 1,
      "explanation": "Good practice."
    },
    {
      "section": "Groovy: build a JSON request body",
      "question": "Why generate bodies in Groovy instead of hard-coding?",
      "options": [
        "To reduce users",
        "To skip assertions",
        "To speed up recording",
        "Each request gets fresh, realistic data"
      ],
      "correct": 3,
      "explanation": "Dynamic data."
    },
    {
      "section": "Objects available in JSR223",
      "question": "Which object would a post-processor use to read the response code?",
      "options": [
        "prev.getResponseCode()",
        "sampler.getCode()",
        "vars.code",
        "log.code"
      ],
      "correct": 0,
      "explanation": "Result object."
    },
    {
      "section": "Groovy: change the request at run time",
      "question": "Header class import used in the example?",
      "options": [
        "java.net.Header",
        "groovy.Header",
        "javax.Header",
        "org.apache.jmeter.protocol.http.control.Header"
      ],
      "correct": 3,
      "explanation": "JMeter class."
    },
    {
      "section": "Groovy vs BeanShell",
      "question": "What happens to caching if a script contains ${var}?",
      "options": [
        "Each different value creates a new script, defeating caching",
        "Nothing",
        "Faster",
        "It encrypts"
      ],
      "correct": 0,
      "explanation": "Cache key changes."
    },
    {
      "section": "Interview questions",
      "question": "When do you write a script instead of using GUI elements?",
      "options": [
        "Always",
        "For logic the GUI can't do cleanly: dynamic bodies, complex parsing, custom checks",
        "Never",
        "Only for listeners"
      ],
      "correct": 1,
      "explanation": "Interview answer."
    },
    {
      "section": "Objects available in JSR223",
      "question": "Which object stores data between iterations for all threads?",
      "options": [
        "props",
        "vars",
        "prev",
        "sampler"
      ],
      "correct": 0,
      "explanation": "Shared."
    },
    {
      "section": "Groovy: parse and assert JSON",
      "question": "JSR223 Assertion fails on slow responses using what?",
      "options": [
        "props.time",
        "ctx.time()",
        "prev.getTime()",
        "vars.time"
      ],
      "correct": 2,
      "explanation": "Elapsed time."
    },
    {
      "section": "Groovy vs BeanShell",
      "question": "What does 'Cache compiled script' require of the script?",
      "options": [
        "That it's BeanShell",
        "That it's under 10 lines",
        "Nothing",
        "That it doesn't embed changing ${...} values"
      ],
      "correct": 3,
      "explanation": "Stable script text."
    },
    {
      "section": "Objects available in JSR223",
      "question": "log.error writes where?",
      "options": [
        "The response",
        "A CSV",
        "jmeter.log at error level",
        "stderr of the server"
      ],
      "correct": 2,
      "explanation": "Logging."
    },
    {
      "section": "Groovy: save failed responses for later",
      "question": "Why log failed responses to files during a test?",
      "options": [
        "To investigate errors after the run",
        "To speed up tests",
        "To fix errors automatically",
        "Required by JMeter"
      ],
      "correct": 0,
      "explanation": "Debugging aid."
    },
    {
      "section": "Objects available in JSR223",
      "question": "In a JSR223 Sampler, how do you mark the result as successful?",
      "options": [
        "vars.success()",
        "props.ok",
        "SampleResult.setSuccessful(true)",
        "log.pass()"
      ],
      "correct": 2,
      "explanation": "Set result state."
    }
  ]
};
