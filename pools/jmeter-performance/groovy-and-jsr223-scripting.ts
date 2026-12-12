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
      "options": ["It can't send HTTP requests itself", "It's interpreted every call — a bottleneck", "It isn't bundled with JMeter 5", "It only runs inside the GUI"],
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
      "options": ["It's a syntax error in Groovy", "It defeats caching and can inject code", "Variables don't exist inside Groovy", "It slows down the network calls"],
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
      "options": ["It's older and fully interpreted", "It needs no Java and runs in the GUI", "Compiled, cached and modern syntax", "There's no real difference now"],
      "correct": 2,
      "explanation": "Interview answer."
    },
    {
      "section": "Objects available in JSR223",
      "question": "What is vars?",
      "options": ["Properties shared by all threads", "The script's logger instance", "This thread's (user's) variables", "The response of the last sample"],
      "correct": 2,
      "explanation": "Per-thread."
    },
    {
      "section": "Objects available in JSR223",
      "question": "What is props?",
      "options": ["Properties shared by all threads", "Variables for the current thread", "The previous sample's result", "The sampler about to run"],
      "correct": 0,
      "explanation": "Global."
    },
    {
      "section": "Objects available in JSR223",
      "question": "How do you share data between thread groups?",
      "options": ["vars.put in the first group, then read", "A Timer element shared by both groups", "A Listener that copies the values over", "props.put / __setProperty, then read"],
      "correct": 3,
      "explanation": "Variables can't cross threads."
    },
    {
      "section": "Objects available in JSR223",
      "question": "What is ctx?",
      "options": ["A config file for the script", "JMeterContext: thread, sampler, prev", "The current CSV data row", "The cookie store for the thread"],
      "correct": 1,
      "explanation": "Context object."
    },
    {
      "section": "Objects available in JSR223",
      "question": "What is prev in a post-processor?",
      "options": ["The next request to run", "The whole test plan", "The previous SampleResult", "A shared property value"],
      "correct": 2,
      "explanation": "Result just finished."
    },
    {
      "section": "Objects available in JSR223",
      "question": "What is sampler in a pre-processor?",
      "options": ["The last sample's result", "The script logger", "The sampler about to run", "The CSV data file"],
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
      "options": ["Writing values to a file", "Sending an extra request", "Logging debug output", "Storing non-string objects"],
      "correct": 3,
      "explanation": "Objects, not just strings."
    },
    {
      "section": "Objects available in JSR223",
      "question": "In a PreProcessor, is prev the current response?",
      "options": ["Yes — it's the current response", "It's always null there", "No — it's the previous sample's", "It's the next sampler's result"],
      "correct": 2,
      "explanation": "Current response exists from PostProcessors on."
    },
    {
      "section": "Groovy: build a JSON request body",
      "question": "Which class converts a map to JSON?",
      "options": ["groovy.json.JsonSlurper", "groovy.util.XmlParser", "java.lang.StringBuilder", "groovy.json.JsonOutput"],
      "correct": 3,
      "explanation": "JsonOutput.toJson."
    },
    {
      "section": "Groovy: build a JSON request body",
      "question": "How is the generated body used in the HTTP Request?",
      "options": ["As a request header", "As part of the URL", "As a cookie value", "Body Data: ${orderBody}"],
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
      "options": ["0 to 5 inclusive", "Always exactly 5", "1 to 6 inclusive", "1 to 5 inclusive"],
      "correct": 3,
      "explanation": "nextInt(5) is 0–4."
    },
    {
      "section": "Groovy: build a JSON request body",
      "question": "new Date().format(\"yyyy-MM-dd\") produces?",
      "options": ["Epoch time in ms", "A random date", "The year only", "Today as yyyy-MM-dd"],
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
      "options": ["Non-OK status, or over 2,000 ms", "Any 200 response with a body", "Empty cookies on the response", "A URL longer than 2,000 chars"],
      "correct": 0,
      "explanation": "Two checks.",
      "code": "if (json.status != \"OK\") { AssertionResult.setFailure(true) }\nif (prev.getTime() > 2000) { AssertionResult.setFailure(true) }"
    },
    {
      "section": "Groovy: parse and assert JSON",
      "question": "What does AssertionResult.setFailureMessage do?",
      "options": ["Retries the failed sample", "Logs to the console only", "Explains why it failed", "Ends the whole test"],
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
      "options": ["vars.put(\"Authorization\", \"Bearer \" + token)", "log.info(\"Authorization: Bearer \" + token)", "props.put(\"Authorization\", token) in setUp", "sampler.getHeaderManager().add(new Header(...))"],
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
      "options": ["Every response, to one shared file", "Only the response headers, per sampler", "Nothing — listeners can't write files", "Failed responses to a file per thread"],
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
      "options": ["Add more users to spread the load", "Replace it with cached JSR223 Groovy", "Run the test in GUI mode instead", "Remove the timers between samplers"],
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
      "options": ["A property shared by all threads", "A variable for this thread only", "A column from the CSV data file", "A header on the last response"],
      "correct": 0,
      "explanation": "Global property."
    },
    {
      "section": "Groovy: parse and assert JSON",
      "question": "json.status in the example refers to?",
      "options": ["The HTTP status code of the reply", "The status field in the parsed JSON", "The current thread's run state", "The overall test result status"],
      "correct": 1,
      "explanation": "Parsed field."
    },
    {
      "section": "Groovy vs BeanShell",
      "question": "Why keep JSR223 scripts short?",
      "options": ["JMeter limits script length", "Easier upkeep, cheaper per call", "Groovy forbids long scripts", "It changes the test results"],
      "correct": 1,
      "explanation": "Good practice."
    },
    {
      "section": "Groovy: build a JSON request body",
      "question": "Why generate bodies in Groovy instead of hard-coding?",
      "options": ["To reduce the number of users", "To skip the need for assertions", "To speed up recording the script", "Each request gets fresh, real data"],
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
      "options": ["org.apache.jmeter.protocol.http.util.HTTPHeader", "org.apache.jmeter.protocol.http.sampler.Header", "org.apache.http.message.BasicHeaderElement", "org.apache.jmeter.protocol.http.control.Header"],
      "correct": 3,
      "explanation": "JMeter class."
    },
    {
      "section": "Groovy vs BeanShell",
      "question": "What happens to caching if a script contains ${var}?",
      "options": ["Each new value compiles a new script", "Nothing — caching still works fine", "Scripts run faster with ${var}", "The script gets encrypted"],
      "correct": 0,
      "explanation": "Cache key changes."
    },
    {
      "section": "Interview questions",
      "question": "When do you write a script instead of using GUI elements?",
      "options": ["Always — scripts beat GUI elements", "For logic the GUI can't do cleanly", "Never — avoid scripts altogether", "Only inside listener elements"],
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
      "options": ["That it's written in BeanShell", "That it's under 10 lines long", "Nothing in particular", "No changing ${...} values inside"],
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
      "options": ["vars.put(\"success\", \"true\")", "props.put(\"ok\", true)", "SampleResult.setSuccessful(true)", "log.info(\"pass\") at the end"],
      "correct": 2,
      "explanation": "Set result state."
    }
  ]
};
