import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "groovy-and-jsr223-scripting",
  "idPrefix": "jm.groovy",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Groovy vs BeanShell","question":"500 users each have a different username from a CSV file. What is the problem with this script?","options":["Each username is swapped into the text, so each one compiles a new script","Groovy can't read ${username}, so user is always null in the body","The cache keeps the first user's name, so all 500 send the same one","Nothing; with the cache ticked the script compiles only once in total"],"correct":0,"explanation":"JMeter replaces ${username} in the script text before Groovy compiles it, so every new value is a new script and caching stops helping; vars.get(\"username\") avoids this.","code":"// JSR223 PreProcessor, language groovy, Cache compiled script ticked\ndef user = \"${username}\"\ndef body = [user: user, qty: 1]\nvars.put(\"orderBody\", groovy.json.JsonOutput.toJson(body))\nlog.info(\"built body for \" + user)"},
    {"section":"Groovy vs BeanShell","question":"One user's CSV row holds the comment: say \"hi\" to all. What goes wrong for that user?","options":["Nothing; Groovy escapes the quotes in the value","The value is logged with a length of 16 characters","The quotes end the string early and the rest runs as script code","JMeter skips the element because the value has quotes"],"correct":2,"explanation":"The value is pasted into the script text, so its quotes close the string and hi becomes code; reading it with vars.get(\"userComment\") keeps it as data.","code":"// JSR223 PostProcessor, language groovy\ndef comment = \"${userComment}\"\nlog.info(\"comment length \" + comment.length())\nvars.put(\"lastComment\", comment)\n// CSV column userComment for this user: say \"hi\" to all"},
    {"section":"Groovy vs BeanShell","question":"The same 50-user test runs before and after a change. What does the table show?","options":["The server became faster after the change","JMeter itself was the bottleneck before the switch","Groovy uses more CPU than BeanShell per call","The BeanShell run measured the server more accurately"],"correct":1,"explanation":"Server CPU did not change, but JMeter's own CPU fell from 92% to 35%; interpreted BeanShell was slowing the load generator and inflating response times.","code":"Run     Script elements          Users  JMeter CPU  p95\nBefore  BeanShell PostProcessor  50     92%         1.9 s\nAfter   JSR223 Groovy, cached    50     35%         0.6 s\nServer CPU in both runs: 40%\nServer code and test data: unchanged"},
    {"section":"Groovy vs BeanShell","question":"Which of these lines read a value without defeating the script cache?","options":["b and c, because single quotes stop the swap","a and b, because both use double quotes","All of them, because the cache is ticked","Only the line that sets b"],"correct":3,"explanation":"JMeter swaps every ${…} in the script text before Groovy sees it, whatever the quotes, so only vars.get keeps the script text the same for every value.","code":"// JSR223 PreProcessor, Cache compiled script ticked\ndef a = \"${host}\"\ndef b = vars.get(\"host\")\ndef c = '${orderId}'\nlog.info(\"token \" + \"${token}\")"},
    {"section":"Groovy vs BeanShell","question":"What does JMeter do with a ${var} written inside a JSR223 script body?","options":["Leaves it for Groovy to resolve when the script runs","Turns it into a vars.get(\"var\") call automatically","Swaps the current value into the script text first","Removes it and writes a warning to jmeter.log"],"correct":2,"explanation":"The value is swapped into the script text before Groovy compiles it, which is why each new value means a new compile and why quotes or code in a value become part of the script."},
    {"section":"Groovy vs BeanShell","question":"Every request in a 500-user test carries this element. What should change?","options":["Tick \"Cache compiled script\" so it compiles once","Switch the language to BeanShell for short scripts","Replace vars.put with props.put to share the work","Move the script into a JSR223 Listener instead"],"correct":0,"explanation":"Groovy's speed comes from compiling once and reusing the cached script; without the tick it compiles again on every call.","code":"JSR223 PostProcessor\n  Language: groovy\n  Cache compiled script: unticked\n  Script: vars.put(\"code\", prev.getResponseCode())\nRun: 500 users, every request has this element"},
    {"section":"Objects available in JSR223","question":"A setUp group stores a token with vars.put(\"adminToken\", …), but the main group reads null. Which change fixes it?","options":["Store it with vars.putObject instead of vars.put","Read it in the main group with \"${adminToken}\"","Store it with ctx in setUp and read it with ctx","Store it with props.put and read it with props.get"],"correct":3,"explanation":"vars are per thread and cannot cross thread groups; props are shared by all threads, so props.put in setUp and props.get in the main group pass the token."},
    {"section":"Objects available in JSR223","question":"What does this PreProcessor log?","options":["code 200","code 302","The code of GET /orders","code null, as nothing was sent yet"],"correct":1,"explanation":"In a PreProcessor, prev is the previous sampler's result, POST /login; the response of GET /orders does not exist until PostProcessors run.","code":"// The thread runs: 1. GET /home (200)  2. POST /login (302)  3. GET /orders\n// This JSR223 PreProcessor is attached to request 3\ndef code = prev.getResponseCode()\nvars.put(\"lastCode\", code)\nlog.info(\"code \" + code)"},
    {"section":"Objects available in JSR223","question":"Which objects fit jobs A to D, in order?","options":["sampler, prev, props, log","prev, sampler, props, log","sampler, prev, vars, log","ctx, prev, vars, log"],"correct":0,"explanation":"sampler is the request about to run, prev the previous result, props are shared by all threads (vars are per thread), and log writes to jmeter.log.","code":"Jobs for JSR223 scripts:\nA. change the URL of the request about to be sent\nB. read the body of the response just received\nC. share a value with another thread group\nD. write a line to jmeter.log"},
    {"section":"Objects available in JSR223","question":"Which statement about the JSR223 objects is false?","options":["ctx is the JMeterContext with the thread number","AssertionResult is used inside a JSR223 Assertion","vars is shared, so one put is seen by every user","sampler is the request about to be sent in a PreProcessor"],"correct":2,"explanation":"vars holds variables for one thread (user) only; props is the object shared by all threads."},
    {"section":"Objects available in JSR223","question":"How does this JSR223 Sampler's result appear in View Results Tree?","options":["calc-discount, green, response total=105","calc-discount, red, response total=105","calc-discount, red, response total=120","JSR223 Sampler, red, response total=105"],"correct":1,"explanation":"total is 105, so total < 100 is false and the sample is marked failed; SampleResult sets the label, the response data and the success flag.","code":"// JSR223 Sampler\ndef price = 120\ndef total = price - 15\nSampleResult.setSampleLabel(\"calc-discount\")\nSampleResult.setResponseData(\"total=\" + total, \"UTF-8\")\nSampleResult.setSuccessful(total < 100)"},
    {"section":"Objects available in JSR223","question":"Later in the run, thread ana runs the log line. What does it log?","options":["cy / cy","ana / ana","cy / ana","ana / cy"],"correct":3,"explanation":"Each thread has its own vars, so ana still sees ana; props are shared by all threads, so the last write (cy) wins.","code":"// Threads ana, ben and cy each run these two lines, in that order:\nvars.put(\"lastUser\", vars.get(\"username\"))\nprops.put(\"lastUser\", vars.get(\"username\"))\n// Later, thread ana runs:\nlog.info(vars.get(\"lastUser\") + \" / \" + props.get(\"lastUser\"))"},
    {"section":"Groovy: build a JSON request body","question":"What is stored in orderBody for user ana?","options":["{\"user\":\"ana\",\"qty\":\"3\",\"tags\":[\"new\",\"sale\"]}","[user:ana, qty:3, tags:[new, sale]]","{\"user\":\"ana\",\"qty\":3,\"tags\":[\"new\",\"sale\"]}","{\"user\":\"${username}\",\"qty\":3,\"tags\":[\"new\",\"sale\"]}"],"correct":2,"explanation":"JsonOutput.toJson turns the map into JSON text, keeping 3 as a number; vars.get reads the real username.","code":"import groovy.json.JsonOutput\n\ndef body = [\n    user : vars.get(\"username\"),\n    qty  : 2 + 1,\n    tags : [\"new\", \"sale\"]\n]\nvars.put(\"orderBody\", JsonOutput.toJson(body))"},
    {"section":"Groovy: build a JSON request body","question":"The API rejects the body this PreProcessor builds. What is wrong?","options":["The map is never converted with JsonOutput","Body Data cannot use a ${orderBody} variable","vars.put cannot store text made from a map","The map keys must be written in double quotes"],"correct":0,"explanation":"The lesson builds the map and converts it with JsonOutput.toJson; toString() gives Groovy's map text, not JSON.","code":"def body = [\n    orderId : UUID.randomUUID().toString(),\n    qty     : 3\n]\nvars.put(\"orderBody\", body.toString())\n// HTTP Request Body Data: ${orderBody}"},
    {"section":"Groovy: build a JSON request body","question":"Which qty values can this body contain?","options":["1 to 5","0 to 5","1 to 4","0 to 4"],"correct":3,"explanation":"nextInt(5) returns 0 to 4; the lesson adds + 1 to get a quantity from 1 to 5.","code":"import groovy.json.JsonOutput\ndef body = [\n    orderId : UUID.randomUUID().toString(),\n    qty     : new Random().nextInt(5)\n]\nvars.put(\"orderBody\", JsonOutput.toJson(body))"},
    {"section":"Groovy: build a JSON request body","question":"This user's CSV row has no username column, so vars.get(\"username\") returns null. What is sent?","options":["{\"user\":\"null\",\"qty\":1}","{\"user\":null,\"qty\":1}","{\"user\":\"${username}\",\"qty\":1}","{\"user\":\"\",\"qty\":1}"],"correct":1,"explanation":"vars.get returns a real null for a missing variable, and JsonOutput writes it as JSON null; the literal ${username} only appears when ${…} is used in a GUI field.","code":"import groovy.json.JsonOutput\ndef body = [\n    user : vars.get(\"username\"),\n    qty  : 1\n]\nvars.put(\"orderBody\", JsonOutput.toJson(body))"},
    {"section":"Groovy: build a JSON request body","question":"On 5 March 2026, what is stored in orderBody?","options":["{\"date\":\"2026-03-05\",\"qty\":2}","{\"date\":\"2026-3-5\",\"qty\":2}","{\"date\":\"05-03-2026\",\"qty\":2}","{\"date\":\"2026-05-03\",\"qty\":2}"],"correct":0,"explanation":"yyyy-MM-dd gives the four-digit year, two-digit month and two-digit day in that order.","code":"import groovy.json.JsonOutput\ndef body = [\n    date : new Date().format(\"yyyy-MM-dd\"),\n    qty  : 2\n]\nvars.put(\"orderBody\", JsonOutput.toJson(body))"},
    {"section":"Groovy: build a JSON request body","question":"The body PreProcessor runs before each of one user's 3 order requests. How do the orderId values compare?","options":["The same in all 3, as the script is cached","The same in all 3, as vars are per thread","Different each time, as the script runs per request","Different only if the cache is unticked"],"correct":2,"explanation":"Caching keeps the compiled script, not its results; each run calls UUID.randomUUID() again, so every request gets a fresh ID."},
    {"section":"Groovy: parse and assert JSON","question":"The response body is {\"status\":\"ok\",\"items\":[1,2]}. What happens?","options":["The assertion passes, as the status is ok","It fails with the message \"Status was ok\"","It fails with the message \"Status was OK\"","It fails with the message \"Status was null\""],"correct":1,"explanation":"The comparison is case-sensitive, so \"ok\" is not \"OK\"; the message shows the value actually read from the JSON.","code":"import groovy.json.JsonSlurper\ndef json = new JsonSlurper().parseText(prev.getResponseDataAsString())\nif (json.status != \"OK\") {\n    AssertionResult.setFailure(true)\n    AssertionResult.setFailureMessage(\"Status was ${json.status}\")\n}"},
    {"section":"Groovy: parse and assert JSON","question":"The body is {\"status\":\"ERROR\"} and the response took 2,400 ms. Which failure message is reported?","options":["Status was ERROR","Status was ERROR and Too slow: 2400 ms","None; the first failure ends the script","Too slow: 2400 ms"],"correct":3,"explanation":"Both if blocks run, and the second setFailureMessage replaces the first message, so only the time message is left.","code":"def json = new groovy.json.JsonSlurper().parseText(prev.getResponseDataAsString())\nif (json.status != \"OK\") {\n    AssertionResult.setFailure(true)\n    AssertionResult.setFailureMessage(\"Status was ${json.status}\")\n}\nif (prev.getTime() > 2000) {\n    AssertionResult.setFailure(true)\n    AssertionResult.setFailureMessage(\"Too slow: ${prev.getTime()} ms\")\n}"},
    {"section":"Groovy: parse and assert JSON","question":"The body is {\"status\":\"OK\"} and the response took exactly 2,000 ms. What is the result?","options":["It fails with \"Too slow: 2000 ms\"","It fails with \"Status was OK\"","The assertion passes","It fails with both messages"],"correct":2,"explanation":"The status matches and 2000 > 2000 is false, so neither block runs; only responses over 2,000 ms fail.","code":"def json = new groovy.json.JsonSlurper().parseText(prev.getResponseDataAsString())\nif (json.status != \"OK\") {\n    AssertionResult.setFailure(true)\n    AssertionResult.setFailureMessage(\"Status was ${json.status}\")\n}\nif (prev.getTime() > 2000) {\n    AssertionResult.setFailure(true)\n    AssertionResult.setFailureMessage(\"Too slow: ${prev.getTime()} ms\")\n}"},
    {"section":"Groovy: parse and assert JSON","question":"The API now returns {\"data\":{\"status\":\"OK\"}}. What does this assertion report?","options":["It fails with \"Status was null\"","It passes, as the status is still OK","It fails with \"Status was OK\"","It fails with \"Status was data\""],"correct":0,"explanation":"json.status reads a top-level field, which no longer exists, so it is null; the check would need json.data.status.","code":"import groovy.json.JsonSlurper\ndef json = new JsonSlurper().parseText(prev.getResponseDataAsString())\nif (json.status != \"OK\") {\n    AssertionResult.setFailure(true)\n    AssertionResult.setFailureMessage(\"Status was ${json.status}\")\n}"},
    {"section":"Groovy: parse and assert JSON","question":"Which statement about the lesson's assertion script is false?","options":["JsonSlurper turns the response text into objects","prev.getTime() gives the response time in ms","setFailure(true) is what marks the assertion failed","JsonSlurper turns a map into JSON request text"],"correct":3,"explanation":"Turning a map into JSON text is JsonOutput's job; JsonSlurper does the reverse and parses JSON text."},
    {"section":"Groovy: parse and assert JSON","question":"In a JSR223 Assertion, which object gives the response being checked?","options":["sampler","prev","ctx","SampleResult"],"correct":1,"explanation":"In post-processors and assertions, prev is the SampleResult just produced, with its code, time and body."},
    {"section":"Groovy: change the request at run time","question":"Which request goes out after this PreProcessor runs?","options":["GET /api/orders/p11 with Authorization: Bearer abc123","GET /api/orders/placeholder with Authorization: Bearer abc123","GET /api/orders/p11 with no Authorization header","GET /api/orders/p11 with Authorization: Bearer null"],"correct":0,"explanation":"A PreProcessor runs before the request is sent, so setPath and the added header both apply to this request; the token is read from the shared property.","code":"// JSR223 PreProcessor on GET /api/orders/placeholder (HTTP Header Manager attached)\n// setUp ran props.put(\"adminToken\", \"abc123\"); this user's pickedProduct is \"p11\"\nimport org.apache.jmeter.protocol.http.control.Header\nsampler.getHeaderManager().add(new Header(\"Authorization\", \"Bearer \" + props.get(\"adminToken\")))\nsampler.setPath(\"/api/orders/\" + vars.get(\"pickedProduct\"))"},
    {"section":"Groovy: change the request at run time","question":"pickedProduct was never set for this user. Which path is logged?","options":["path /api/orders/${pickedProduct}","path /api/orders/placeholder","path /api/orders/null","path /api/orders/"],"correct":2,"explanation":"vars.get returns null for a missing variable, and adding null to a string gives the text null; ${pickedProduct} only stays literal when typed in a GUI field.","code":"// JSR223 PreProcessor on GET /api/orders/placeholder\ndef id = vars.get(\"pickedProduct\")\nsampler.setPath(\"/api/orders/\" + id)\nlog.info(\"path \" + sampler.getPath())\n// (no extractor ever stored pickedProduct)"},
    {"section":"Groovy: change the request at run time","question":"How many login requests does this plan send?","options":["200","1","201","2000"],"correct":1,"explanation":"The setUp group logs in once and stores the token as a property; all 200 threads read the same property on every loop.","code":"setUp Thread Group (1 thread, 1 loop)\n  POST /login  -> JSON Extractor: token\n  JSR223 PostProcessor: props.put(\"adminToken\", vars.get(\"token\"))\nThread Group (200 threads, 10 loops)\n  GET /api/orders\n    JSR223 PreProcessor: header \"Bearer \" + props.get(\"adminToken\")"},
    {"section":"Groovy: change the request at run time","question":"Which call in the lesson's PreProcessor changes where the request goes?","options":["sampler.getHeaderManager().add(...)","vars.put(\"path\", \"/api/orders/...\")","prev.setPath(\"/api/orders/...\")","sampler.setPath(\"/api/orders/...\")"],"correct":3,"explanation":"sampler is the request about to be sent, and setPath changes its path; prev is the previous result, not the request."},
    {"section":"Groovy: change the request at run time","question":"The first GET goes out to /api/orders/0 with no Authorization header. Why?","options":["props cannot be read from inside a PostProcessor","The Header import path in the script is wrong","A PostProcessor runs after the request was sent","setPath only works on POST requests, not GET"],"correct":2,"explanation":"Changing the request at run time belongs in a JSR223 PreProcessor, which runs before the sampler; a PostProcessor runs after the response arrives.","code":"// JSR223 PostProcessor attached to GET /api/orders/0\nimport org.apache.jmeter.protocol.http.control.Header\nsampler.getHeaderManager().add(new Header(\"Authorization\", \"Bearer \" + props.get(\"adminToken\")))\nsampler.setPath(\"/api/orders/\" + vars.get(\"pickedProduct\"))\nlog.info(\"request updated\")"},
    {"section":"Groovy: save failed responses for later","question":"Thread 3's 03_Pay request fails with a 500 and an 800-character body. What is written?","options":["One entry in errors_3.log with the first 500 characters","One entry in errors_3.log with all 800 characters","One entry in a shared errors.log with 500 characters","Nothing, because the sample's code is 500"],"correct":0,"explanation":"The file name includes the thread number, and take(500) keeps only the first 500 characters of the body.","code":"// JSR223 Listener\nif (!prev.isSuccessful()) {\n    new File(\"errors_${ctx.getThreadNum()}.log\") <<\n        \"${new Date()} ${prev.getSampleLabel()} ${prev.getResponseCode()}\\n\" +\n        \"${prev.getResponseDataAsString().take(500)}\\n\\n\"\n}"},
    {"section":"Groovy: save failed responses for later","question":"Thread 3 fails twice during the run. What does errors_3.log contain at the end?","options":["Only the second failure, which overwrote the first","Only the first failure; later ones are skipped","One file per failure, so the log holds only one","Both failures, the second written after the first"],"correct":3,"explanation":"The << operator appends to the file, so each failure adds a new entry to the same per-thread file.","code":"// JSR223 Listener\nif (!prev.isSuccessful()) {\n    new File(\"errors_${ctx.getThreadNum()}.log\") <<\n        \"${new Date()} ${prev.getSampleLabel()} ${prev.getResponseCode()}\\n\" +\n        \"${prev.getResponseDataAsString().take(500)}\\n\\n\"\n}"},
    {"section":"Groovy: save failed responses for later","question":"A failed response body is only 120 characters long. How much of it is written?","options":["500 characters, padded with spaces","All 120 characters","None; take(500) needs at least 500","Only the first 100 characters"],"correct":1,"explanation":"take(500) returns at most 500 characters, so a shorter string comes back whole.","code":"// JSR223 Listener\nif (!prev.isSuccessful()) {\n    def body = prev.getResponseDataAsString()      // 120 characters\n    new File(\"errors_${ctx.getThreadNum()}.log\") <<\n        \"${prev.getSampleLabel()} ${prev.getResponseCode()}\\n${body.take(500)}\\n\\n\"\n}"},
    {"section":"Groovy: save failed responses for later","question":"Why does the lesson put the error-saving script in a JSR223 Listener?","options":["It runs after each sample, so prev holds the finished result","PreProcessors are not allowed to use new File(...)","Listeners are the only elements where ctx exists","Listeners run once, at the very end of the test"],"correct":0,"explanation":"A listener sees each sample once it is finished, so prev.isSuccessful() and the response body are available to write out."},
    {"section":"Groovy: save failed responses for later","question":"The 03_Pay sample fails with code 500. What does the first line of the entry look like?","options":["03_Pay 500 <date and time>","500 03_Pay <date and time>","<date and time> 03_Pay 500","<date and time> 500 03_Pay"],"correct":2,"explanation":"The first line is the date, then the sample label, then the response code, in the order they appear in the string.","code":"// JSR223 Listener\nif (!prev.isSuccessful()) {\n    new File(\"errors_${ctx.getThreadNum()}.log\") <<\n        \"${new Date()} ${prev.getSampleLabel()} ${prev.getResponseCode()}\\n\" +\n        \"${prev.getResponseDataAsString().take(500)}\\n\\n\"\n}"},
    {"section":"Groovy: save failed responses for later","question":"Why does the file name include ctx.getThreadNum()?","options":["So entries are sorted by time","So each thread writes its own file","So the file rotates every 500 characters","So the name is shared as a property"],"correct":1,"explanation":"ctx gives the thread number, so each thread (user) writes to its own errors_N.log file."},
    {"section":"Interview questions","question":"Which task is the weakest case for writing a JSR223 script?","options":["Building a JSON body with a random quantity and a UUID","Checking a JSON field and a time limit in one assertion","Polling with logic that depends on several values","Reading one JSON field a JSON Extractor handles cleanly"],"correct":3,"explanation":"Scripts are for logic the GUI cannot do cleanly; a single field is a clean job for a JSON Extractor."},
    {"section":"Interview questions","question":"Group A runs first and newBatch is \"B7\". What does group B log?","options":["x=B7 y=B7","x=B7 y=null","x=null y=B7","x=null y=null"],"correct":2,"explanation":"Variables are per thread and cannot cross thread groups, while properties are shared, so only the props value reaches group B.","code":"// Thread Group A, JSR223 PostProcessor\nvars.put(\"batchId\", vars.get(\"newBatch\"))\nprops.put(\"batchId\", vars.get(\"newBatch\"))\n// Thread Group B, JSR223 PreProcessor (runs after A)\ndef x = vars.get(\"batchId\")\ndef y = props.get(\"batchId\")\nlog.info(\"x=\" + x + \" y=\" + y)"},
    {"section":"Interview questions","question":"Which line should change before this assertion runs at load?","options":["def expected = \"${expectedStatus}\", to use vars.get","The import line, as JsonSlurper is not needed","The parseText line, as prev is not set in assertions","The failure message, as ${json.status} defeats the cache"],"correct":0,"explanation":"expectedStatus is a JMeter variable pasted into the script text, so each value means a new compile; ${json.status} is a Groovy expression on a script variable, as in the lesson's own example.","code":"import groovy.json.JsonSlurper\ndef json = new JsonSlurper().parseText(prev.getResponseDataAsString())\ndef expected = \"${expectedStatus}\"\nif (json.status != expected) {\n    AssertionResult.setFailure(true)\n    AssertionResult.setFailureMessage(\"Status was ${json.status}\")\n}"},
    {"section":"Interview questions","question":"A plan has many long JSR223 scripts and JMeter's CPU runs high. What does the interview answer suggest?","options":["Switch the long ones to BeanShell, which starts faster","Untick the cache so JMeter uses less memory","Merge every script into one large script per request","Keep scripts short, cached and only for what the GUI can't do"],"correct":3,"explanation":"Use scripts only for logic the GUI cannot do cleanly, keep them short and cached; BeanShell is interpreted on every call and is slower."},
    {"section":"Objects available in JSR223","question":"The /pay response code is 401. What does this PostProcessor change?","options":["needLogin is \"true\" for every user, plus a line in jmeter.log","needLogin is \"true\" for this user only, plus a line in jmeter.log","The sample is marked failed and the request is sent again","needLogin is \"true\" for this user, shown as the response body"],"correct":1,"explanation":"vars belong to the current thread (user), so only this user's needLogin changes, and log.warn writes to jmeter.log; nothing here fails or resends the sample.","code":"// JSR223 PostProcessor on POST /pay\nif (prev.getResponseCode() == \"401\") {\n    vars.put(\"needLogin\", \"true\")\n    log.warn(\"user ${ctx.getThreadNum()} must log in again\")\n}"},
  ] as SeedQuestion[]).map(retireAt([13,20,22,26,28,31,34,35,36,39,41,45,46,47,49])),
};
