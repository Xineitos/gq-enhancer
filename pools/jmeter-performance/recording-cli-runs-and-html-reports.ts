import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "recording-cli-runs-and-html-reports",
  "idPrefix": "jm.record",
  "questions": ([
    {
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "How does the HTTP(S) Test Script Recorder capture traffic?",
      "options": [
        "It acts as a proxy",
        "It reads browser history",
        "It scans server logs",
        "It decompiles the app"
      ],
      "correct": 0,
      "explanation": "Point the browser at it."
    },
    {
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "Default recorder port?",
      "options": [
        "80",
        "443",
        "3306",
        "8888"
      ],
      "correct": 3,
      "explanation": "Proxy port 8888."
    },
    {
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "What must you install to record HTTPS?",
      "options": ["JMeter's root certificate", "A different browser", "An older Java version", "A VPN client"],
      "correct": 0,
      "explanation": "ApacheJMeterTemporaryRootCA.crt."
    },
    {
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "Where should recorded samplers go?",
      "options": [
        "A Listener",
        "A Recording Controller",
        "A Timer",
        "The bin folder"
      ],
      "correct": 1,
      "explanation": "Recorder target."
    },
    {
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "Why exclude static files when recording?",
      "options": ["They break JMeter's recorder", "They can't legally be recorded", "They clutter it and aren't the flow", "They make HTTPS recording fail"],
      "correct": 2,
      "explanation": "Keep scripts clean."
    },
    {
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "What does this pattern exclude?",
      "options": ["All HTML page requests", "All POST form requests", "Images, CSS, JS, fonts, icons", "Only third-party domains"],
      "correct": 2,
      "explanation": "URL exclude pattern.",
      "code": ".*\\.(png|jpg|gif|css|js|woff2?|ico)"
    },
    {
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "Another way to handle embedded resources instead of excluding them?",
      "options": ["Untick embedded resources; use Cache Manager", "Clear the browser cache before recording", "Give JMeter a bigger heap", "Record in GUI mode only"],
      "correct": 0,
      "explanation": "Alternative approach."
    },
    {
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "After recording, what should you do with sampler names?",
      "options": ["Leave them as the raw URLs", "Rename them, e.g. 01_Home", "Delete them after recording", "Number them in random order"],
      "correct": 1,
      "explanation": "Readable reports."
    },
    {
      "section": "GUI vs CLI",
      "question": "What should the JMeter GUI be used for?",
      "options": [
        "Running real load tests",
        "Building and debugging scripts",
        "Production monitoring",
        "Generating CSVs"
      ],
      "correct": 1,
      "explanation": "CLI for real runs."
    },
    {
      "section": "GUI vs CLI",
      "question": "Why run real tests in CLI mode?",
      "options": ["CLI runs are free; GUI is paid", "The GUI and listeners skew results", "The GUI can't send HTTP requests", "CLI adds more users automatically"],
      "correct": 1,
      "explanation": "Avoid generator overhead."
    },
    {
      "section": "GUI vs CLI",
      "question": "What does -n mean?",
      "options": [
        "Number of users",
        "No assertions",
        "New report",
        "Non-GUI mode"
      ],
      "correct": 3,
      "explanation": "CLI flag."
    },
    {
      "section": "GUI vs CLI",
      "question": "What does -t specify?",
      "options": [
        "Timeout",
        "The test plan file",
        "Thread count",
        "Template"
      ],
      "correct": 1,
      "explanation": "jmx file."
    },
    {
      "section": "GUI vs CLI",
      "question": "What does -l specify?",
      "options": [
        "The log level",
        "The listener",
        "The results (JTL) file",
        "The loop count"
      ],
      "correct": 2,
      "explanation": "Results output."
    },
    {
      "section": "GUI vs CLI",
      "question": "What do -e -o do together?",
      "options": ["Exit when the first error occurs", "Enable OAuth tokens for the run", "Export the script as plain XML", "Build the HTML dashboard into a folder"],
      "correct": 3,
      "explanation": "Report generation."
    },
    {
      "section": "GUI vs CLI",
      "question": "How do you build a report from an existing results file?",
      "options": ["jmeter -r results.jtl -o report2/", "jmeter --rebuild results.jtl", "jmeter -x results.jtl -o report2/", "jmeter -g results.jtl -o report2/"],
      "correct": 3,
      "explanation": "-g generates from JTL."
    },
    {
      "section": "GUI vs CLI",
      "question": "Which listener must be disabled for real runs?",
      "options": [
        "None",
        "View Results Tree",
        "Simple Data Writer",
        "Backend Listener"
      ],
      "correct": 1,
      "explanation": "Very heavy listener."
    },
    {
      "section": "GUI vs CLI",
      "question": "Which command runs a plan in CLI and builds a dashboard?",
      "options": ["jmeter -n -t plan.jmx -l results.jtl -e -o report/", "jmeter -t plan.jmx -l results.jtl -g report/", "jmeter -gui -t plan.jmx -l results.jtl -e", "jmeter -n plan.jmx -o results.jtl -r report/"],
      "correct": 0,
      "explanation": "Standard CLI run."
    },
    {
      "section": "JMeter heap",
      "question": "Where do you raise JMeter's heap on Linux?",
      "options": [
        "lib/ext",
        "user.properties only",
        "The test plan",
        "bin/jmeter"
      ],
      "correct": 3,
      "explanation": "HEAP setting in the start script."
    },
    {
      "section": "JMeter heap",
      "question": "Example heap setting from the course?",
      "options": ["HEAP=\"-Xss16k\"", "MEMORY=\"max\"", "HEAP=\"-Xms1g -Xmx4g\"", "THREADS=\"4g\""],
      "correct": 2,
      "explanation": "Initial 1 GB, max 4 GB."
    },
    {
      "section": "JMeter heap",
      "question": "Why does JMeter's own heap matter?",
      "options": ["It doesn't matter at all", "It changes the server's heap", "It sets the think time", "A starved generator skews results"],
      "correct": 3,
      "explanation": "Generator health."
    },
    {
      "section": "JMeter heap",
      "question": "On Windows which file sets the heap?",
      "options": [
        "jmeter.sh only",
        "pom.xml",
        "jmeter.bat",
        "settings.json"
      ],
      "correct": 2,
      "explanation": "Batch start script."
    },
    {
      "section": "Which listeners to use during a load test",
      "question": "Which listeners should run during a load test?",
      "options": ["View Results Tree for each request", "All listeners, to capture everything", "Only graph listeners in the GUI", "None heavy; JTL, then the dashboard"],
      "correct": 3,
      "explanation": "Low overhead."
    },
    {
      "section": "Which listeners to use during a load test",
      "question": "How can you watch results live without heavy listeners?",
      "options": ["Keep the GUI open while it runs", "Use View Results Tree in CLI", "Print every response to the log", "Stream to InfluxDB via Backend Listener"],
      "correct": 3,
      "explanation": "Live dashboards."
    },
    {
      "section": "Hands-on lab: record, clean up and run your first test",
      "question": "Which config elements does the lab add first?",
      "options": ["Only a Summary Report listener", "Only a Constant Timer per sampler", "A JDBC Request and its connection", "Defaults, Cookie and Header Managers"],
      "correct": 3,
      "explanation": "Base setup."
    },
    {
      "section": "Hands-on lab: record, clean up and run your first test",
      "question": "Which timer does the lab add?",
      "options": ["Constant Throughput Timer at 1,000 TPS", "Uniform Random Timer (3 s + 2 s random)", "No timer, to push maximum load", "A 1 ms Constant Timer on each sampler"],
      "correct": 1,
      "explanation": "Realistic think time."
    },
    {
      "section": "Hands-on lab: record, clean up and run your first test",
      "question": "Why run with 1 user and View Results Tree first?",
      "options": ["To fix red results before scaling", "To measure the peak load", "To build the dashboard", "To test the network speed"],
      "correct": 0,
      "explanation": "Debug first."
    },
    {
      "section": "Hands-on lab: record, clean up and run your first test",
      "question": "What should each step be wrapped in?",
      "options": [
        "A Loop Controller",
        "A Listener",
        "A Transaction Controller",
        "A Timer"
      ],
      "correct": 2,
      "explanation": "Business steps in the report."
    },
    {
      "section": "Hands-on lab: record, clean up and run your first test",
      "question": "What does the Response Assertion check in the lab?",
      "options": ["Required text is present", "The CPU usage", "The thread count", "The heap size"],
      "correct": 0,
      "explanation": "Content check."
    },
    {
      "section": "Hands-on lab: record, clean up and run your first test",
      "question": "Which numbers should you note from report/index.html?",
      "options": ["Only the start time", "The JMeter version", "p95 and error % per transaction", "Disk usage on the server"],
      "correct": 2,
      "explanation": "Key KPIs."
    },
    {
      "section": "Hands-on lab: record, clean up and run your first test",
      "question": "What browser proxy setting is used during recording?",
      "options": [
        "google.com:80",
        "127.0.0.1:3306",
        "localhost:8888",
        "No proxy"
      ],
      "correct": 2,
      "explanation": "Recorder address."
    },
    {
      "section": "Interview questions",
      "question": "How do you exclude static resources in recording?",
      "options": ["Delete them from the server before you record", "Record in GUI mode only, then edit by hand", "Exclude patterns, or untick and use Cache Manager", "Increase JMeter's heap so they don't matter"],
      "correct": 2,
      "explanation": "Two approaches."
    },
    {
      "section": "Interview questions",
      "question": "Which listeners do you use during a load test?",
      "options": ["View Results Tree, saved to a file", "None heavy; JTL + dashboard or Backend Listener", "Every listener available, for full detail", "Only the graph listeners, in GUI mode"],
      "correct": 1,
      "explanation": "Low overhead answer."
    },
    {
      "section": "GUI vs CLI",
      "question": "A test run from the GUI with View Results Tree shows high response times. What's a likely cause?",
      "options": ["The server is always slow under any load", "The GUI and listener overloaded JMeter", "The network dropped packets during the run", "Java isn't installed on the server"],
      "correct": 1,
      "explanation": "Generator overhead."
    },
    {
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "Where is the JMeter root certificate file?",
      "options": ["lib/ext/ApacheJMeterRootCA.pem", "Inside the .jmx test plan itself", "bin/jmeter.properties as a property", "bin/ApacheJMeterTemporaryRootCA.crt"],
      "correct": 3,
      "explanation": "Generated in bin."
    },
    {
      "section": "GUI vs CLI",
      "question": "What file format are results usually written in?",
      "options": [
        "PNG",
        "DOCX",
        "JTL",
        "MP4"
      ],
      "correct": 2,
      "explanation": "JMeter results."
    },
    {
      "section": "GUI vs CLI",
      "question": "What is in the report folder after -e -o?",
      "options": ["A copy of the test plan", "An HTML dashboard (index.html)", "The raw JTL in CSV format", "A log file for each thread"],
      "correct": 1,
      "explanation": "Dashboard output."
    },
    {
      "section": "Hands-on lab: record, clean up and run your first test",
      "question": "After debugging, what load does the lab run?",
      "options": ["1,000 users at once", "20 users, 20 s ramp, 5 min", "1 user, forever", "No users at all"],
      "correct": 1,
      "explanation": "Small realistic run."
    },
    {
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "Why might a recorded script have dozens of extra requests?",
      "options": ["Static and third-party calls were recorded", "JMeter duplicates each request it records", "The JMeter heap was too small while recording", "The proxy port was set to the wrong value"],
      "correct": 0,
      "explanation": "Exclude them."
    },
    {
      "section": "GUI vs CLI",
      "question": "Which flag combination generates a report folder named report?",
      "options": [
        "-r report",
        "-g -n",
        "-l report",
        "-e -o report/"
      ],
      "correct": 3,
      "explanation": "Output folder."
    },
    {
      "section": "JMeter heap",
      "question": "What symptom suggests the JMeter machine needs more heap?",
      "options": ["OutOfMemoryError or long GC pauses", "Faster responses than expected", "Fewer users than configured", "Shorter reports than usual"],
      "correct": 0,
      "explanation": "Generator memory pressure."
    },
    {
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "Which element type is the recorder?",
      "options": [
        "Sampler",
        "Non-Test Element",
        "Listener",
        "Assertion"
      ],
      "correct": 1,
      "explanation": "Added via Non-Test Elements."
    },
    {
      "section": "GUI vs CLI",
      "question": "Can you build a dashboard from a JTL after the test has finished?",
      "options": [
        "No, never",
        "Yes, with -g",
        "Only in GUI",
        "Only with plugins"
      ],
      "correct": 1,
      "explanation": "Post-run reporting."
    },
    {
      "section": "Which listeners to use during a load test",
      "question": "Why are listeners expensive during load?",
      "options": ["They send extra requests", "They change server code", "They hold results and use CPU", "They delete data"],
      "correct": 2,
      "explanation": "Overhead."
    },
    {
      "section": "Hands-on lab: record, clean up and run your first test",
      "question": "What should the lab script's samplers be renamed to?",
      "options": ["01_Home, 02_Search, 03_Product", "Request1, Request2, Request3", "GET, POST and PUT", "Their full URLs"],
      "correct": 0,
      "explanation": "Ordered business names."
    },
    {
      "section": "GUI vs CLI",
      "question": "Running CLI mode, how do you pass the test plan path?",
      "options": [
        "With -p plan",
        "With -t plan.jmx",
        "As the last argument only",
        "Through the GUI"
      ],
      "correct": 1,
      "explanation": "Test plan flag."
    },
    {
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "Before recording, where do you point the recorder's target?",
      "options": [
        "A Recording Controller",
        "A CSV file",
        "The Summary Report",
        "An Assertion"
      ],
      "correct": 0,
      "explanation": "Target controller."
    },
    {
      "section": "GUI vs CLI",
      "question": "Is the GUI acceptable for a 500-user run?",
      "options": [
        "Yes",
        "Only on weekends",
        "No, use CLI",
        "Only with Groovy"
      ],
      "correct": 2,
      "explanation": "CLI for real load."
    },
    {
      "section": "JMeter heap",
      "question": "What does -Xmx set?",
      "options": [
        "Minimum threads",
        "Max response time",
        "Max users",
        "Maximum heap size"
      ],
      "correct": 3,
      "explanation": "JVM flag."
    },
    {
      "section": "Hands-on lab: record, clean up and run your first test",
      "question": "What should you do after the 1-user debug run?",
      "options": ["Delete all assertions", "Add more listeners", "Switch to GUI load mode", "Disable VRT and scale up"],
      "correct": 3,
      "explanation": "Prepare real run."
    },
    {
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "Recording saves time compared with what?",
      "options": ["Running tests", "Reading reports", "Hand-writing requests", "Installing Java"],
      "correct": 2,
      "explanation": "Fast script creation."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"GUI vs CLI","question":"This nightly job is meant to be a non-GUI run. What is wrong with the command?","options":["-l must come before -t","-e -o cannot be used in a script","-n is missing, so it is not a non-GUI run","results.jtl must be called results.csv"],"correct":2,"explanation":"-n means non-GUI; without it this is not the CLI mode the lesson says real tests must use.","code":"#!/bin/bash\n# nightly load test\ncd /opt/perf\njmeter -t checkout.jmx -l results.jtl -e -o report/\necho \"done\""},
    {"section":"GUI vs CLI","question":"No report folder appears after this command. Why?","options":["The -e flag is missing from the -e -o pair","-o needs an absolute path","-l must be removed for -o to work","Reports can only be built from the GUI"],"correct":0,"explanation":"The lesson's command uses the -e -o pair to build the HTML dashboard into a folder after the run; -o alone does not do it here.","code":"#!/bin/bash\ncd /opt/perf\njmeter -n -t checkout.jmx -l results.jtl -o report/\nls report/\n# ls: cannot access 'report/': No such file or directory"},
    {"section":"GUI vs CLI","question":"What does this command do?","options":["Builds an HTML dashboard from the existing results file","Runs the test again and writes a new results.jtl","Opens results.jtl in the JMeter GUI","Merges results.jtl into the test plan"],"correct":0,"explanation":"jmeter -g results.jtl -o report2/ builds a report from an existing results file without running a test.","code":"#!/bin/bash\ncd /opt/perf\n# yesterday's run left results.jtl behind\njmeter -g results.jtl -o report2/\nls report2/index.html"},
    {"section":"GUI vs CLI","question":"The tester swapped two values. What goes wrong?","options":["Nothing, JMeter works out which file is which","Only the report folder name is wrong","JMeter tries to load results.jtl as the test plan","Only the -n flag stops working"],"correct":2,"explanation":"-t is the test plan and -l is the results file, so the swapped command loads the wrong file as the plan and would write results over plan.jmx.","code":"#!/bin/bash\ncd /opt/perf\n# -t should be the plan, -l the results file\njmeter -n -t results.jtl -l plan.jmx -e -o report/\necho \"exit code $?\""},
    {"section":"GUI vs CLI","question":"After this CI step, which file should the team open to see the dashboard?","options":["out/checkout.jtl","checkout.jmx","out/report/index.html","out/html/index.html"],"correct":3,"explanation":"-e -o builds the HTML dashboard into the folder after -o, here out/html, whose entry page is index.html.","code":"#!/bin/bash\nset -e\nmkdir -p out\njmeter -n -t checkout.jmx -l out/checkout.jtl -e -o out/html\necho \"Report built\""},
    {"section":"GUI vs CLI","question":"Two runs of the same plan give very different results. What is the most likely explanation?","options":["The server was slower on the day of Run A","CLI mode sends fewer requests than the GUI","Run B skipped the assertions, so it was faster","The GUI and View Results Tree overloaded JMeter in Run A"],"correct":3,"explanation":"The GUI and listeners eat memory and CPU and distort results, blaming the server for the load generator's problem.","code":"Run A: GUI mode, View Results Tree open, 300 users\n  95th pct 8.4 s, load generator CPU 100%\nRun B: CLI mode, View Results Tree disabled, 300 users\n  95th pct 1.3 s, load generator CPU 45%\nServer CPU about the same in both runs"},
    {"section":"GUI vs CLI","question":"What is the GUI meant for, according to the lesson?","options":["Running every load test","Producing the HTML dashboard for the team","Building and debugging scripts","Streaming results to InfluxDB"],"correct":2,"explanation":"Use the GUI only to build and debug; run real tests in non-GUI (CLI) mode."},
    {"section":"GUI vs CLI","question":"What does each flag in this command do?","options":["-n non-GUI, -t test plan, -l results file, -e -o HTML dashboard","-n new run, -t threads, -l log level, -e -o export output","-n no listeners, -t timer, -l loop count, -e -o error output","-n network, -t timeout, -l listener, -e -o email report"],"correct":0,"explanation":"-n means non-GUI, -t is the test plan, -l is the results file, and -e -o builds the HTML dashboard into a folder after the run.","code":"#!/bin/bash\n# full flag check\njmeter -n -t plan.jmx -l results.jtl -e -o report/\n# -n ?   -t ?   -l ?   -e -o ?\necho \"ok\""},
    {"section":"Recording with the HTTP(S) Test Script Recorder","question":"The recorder uses the lesson's exclude pattern. Which of these recorded URLs stay in the script?","options":["Only /product/42","/product/42 and /img/logo.svg","/product/42 and /fonts/inter.woff","All four, patterns only apply after recording"],"correct":1,"explanation":"svg is not in the list, so /img/logo.svg is still recorded; woff2? matches woff and woff2, and jpg is listed.","code":"Exclude pattern:  .*\\.(png|jpg|gif|css|js|woff2?|ico)\nRequests seen:\n  /product/42\n  /img/hero.jpg\n  /fonts/inter.woff\n  /img/logo.svg"},
    {"section":"Recording with the HTTP(S) Test Script Recorder","question":"In the pattern below, what does the part woff2? match?","options":["Only files ending in .woff2","Files ending in .woff or .woff2","Any file whose name contains woff","Files ending in .woff followed by any character"],"correct":1,"explanation":"The ? makes the character before it optional, so woff2? matches both woff and woff2.","code":".*\\.(png|jpg|gif|css|js|woff2?|ico)\nimages  png jpg gif ico\nstyles  css\nscripts  js\nfonts  woff2?"},
    {"section":"Recording with the HTTP(S) Test Script Recorder","question":"Nothing is being recorded. What is wrong with this setup?","options":["The target must be a Listener, not a Recording Controller","The recorder only works on port 80","The browser should not use a proxy at all","The browser points at port 8080, but the recorder listens on 8888"],"correct":3,"explanation":"The recorder acts as a proxy on port 8888 by default, so the browser must use localhost:8888.","code":"HTTP(S) Test Script Recorder\n  Port:             8888\n  Target:           Thread Group > Recording Controller\nBrowser proxy settings\n  Host: localhost   Port: 8080"},
    {"section":"Recording with the HTTP(S) Test Script Recorder","question":"The browser shows this when recording an HTTPS site. Which step was skipped?","options":["Raising JMeter's heap in bin/jmeter","Unticking Retrieve all embedded resources","Installing bin/ApacheJMeterTemporaryRootCA.crt","Adding a Cache Manager to the plan"],"correct":2,"explanation":"For HTTPS you must install JMeter's root certificate, bin/ApacheJMeterTemporaryRootCA.crt, so the browser trusts the recorder.","code":"Your connection is not private\n  NET::ERR_CERT_AUTHORITY_INVALID\n  Issuer: _ DO NOT INSTALL unless this is your JMeter root CA\nRecorder port: 8888, browser proxy: localhost:8888\nPlain HTTP pages record fine"},
    {"section":"Recording with the HTTP(S) Test Script Recorder","question":"A recorded script replays every request below for each user. Why does that overstate the load?","options":["Real browsers mostly serve static files from cache","JMeter sends each static request twice","Static files are always larger than pages","Static files can only be served over HTTPS"],"correct":0,"explanation":"Static files bloat the script, and real browsers mostly serve them from cache, so replaying every one overstates the load.","code":"Recording Controller (64 samplers)\n  01  GET /                     page\n  02  GET /css/main.css         static\n  03  GET /js/app.js            static\n  04  GET /img/hero.jpg         static\n  ... 60 more, mostly fonts and images"},
    {"section":"Recording with the HTTP(S) Test Script Recorder","question":"Instead of exclude patterns, what is the other approach the lesson gives for embedded resources?","options":["Delete the static files from the test server","Record with the browser cache turned off","Raise the heap so they cost less memory","Untick embedded resources; use the Cache Manager"],"correct":3,"explanation":"Either exclude static files with URL patterns, or untick 'Retrieve all embedded resources' and handle caching with the Cache Manager."},
    {"section":"Recording with the HTTP(S) Test Script Recorder","question":"What does the lesson's first use case say recording saves you?","options":["Running the test in CLI mode","Writing about 40 requests by hand","Installing the root certificate","Building the HTML dashboard"],"correct":1,"explanation":"Use case 1 records a search flow through the proxy instead of writing 40 requests by hand."},
    {"section":"JMeter heap","question":"A 2,000-user test shows this on the load generator. What does it mean for the results?","options":["JMeter's own GC pauses are inflating the response times","The server is the bottleneck, since 6.2 s is slow","GC on the load generator has no effect on results","The server's heap must be raised to 4 GB"],"correct":0,"explanation":"A generator that spends its time in GC delays requests, and the pauses get added to the measured times, so the server looks slower than it is.","code":"Load generator (JMeter) during the run\n  JMeter heap: 1 GB minimum and maximum\n  JMeter time spent in GC:  35%\n  Server CPU: 40%, server GC: 2%\nReported 95th pct: 6.2 s"},
    {"section":"JMeter heap","question":"Which change does the lesson suggest for this generator?","options":["Add more View Results Tree listeners to spread the load","Move the HEAP line into the .jmx test plan","Lower the server's heap so it matches JMeter's","Raise JMeter's heap, for example HEAP=\"-Xms1g -Xmx4g\""],"correct":3,"explanation":"For bigger tests, raise JMeter's own memory in bin/jmeter; the lesson's example is HEAP=\"-Xms1g -Xmx4g\".","code":"# bin/jmeter (excerpt)\nHEAP=\"-Xms1g -Xmx1g\"\n# Test: 2,000 users, 4 hours\n# Symptom: JMeter OutOfMemoryError after 50 minutes\n# View Results Tree: disabled"},
    {"section":"JMeter heap","question":"A Windows user edited this file, but JMeter's memory did not change. Why?","options":["The heap can only be changed in jmeter.properties","Windows does not let JMeter use more than 1 GB","On Windows the heap is set in jmeter.bat","The change only applies after reinstalling Java"],"correct":2,"explanation":"Raise JMeter's memory in bin/jmeter, or jmeter.bat on Windows; this user starts jmeter.bat, which was not changed.","code":"C:\\tools\\apache-jmeter-5.6.3\\bin\\\n  edited:      jmeter (heap raised to 4 GB)\n  not changed: jmeter.bat\n  jmeter.properties\nStarted with: jmeter.bat"},
    {"section":"JMeter heap","question":"Why can a load generator that is short of heap make the server look slower?","options":["Its own pauses delay requests and are added to response times","It sends extra requests that the server must answer","It lowers the server's heap to match its own","It turns off the server's garbage collection"],"correct":0,"explanation":"The generator's own pauses delay requests and get added to the measured response times."},
    {"section":"JMeter heap","question":"Where is JMeter's own heap raised on Linux or macOS?","options":["In the test plan .jmx","In lib/ext","In bin/jmeter","In report/index.html"],"correct":2,"explanation":"Raise JMeter's own memory in bin/jmeter (or jmeter.bat on Windows)."},
    {"section":"Which listeners to use during a load test","question":"An 8-hour soak test keeps crashing. What should change?","options":["Disable View Results Tree and write a JTL file in CLI mode","Add a second View Results Tree to share the load","Shorten the test to 2 hours so it fits in memory","Run the soak test from the GUI to watch the memory"],"correct":0,"explanation":"View Results Tree keeps every request and response in memory, so long runs crash; write a JTL in CLI mode and build the dashboard afterwards.","code":"Test plan, soak test (8 hours, 400 users)\n  Thread Group\n    ... 12 samplers ...\n  View Results Tree       (enabled)\nRun 3: java.lang.OutOfMemoryError after 2 h 40 min"},
    {"section":"Which listeners to use during a load test","question":"The team wants to watch results live during a long run. Which option fits the lesson?","options":["A","B","C","D"],"correct":1,"explanation":"Stream results live to InfluxDB with a Backend Listener instead of using heavy listeners.","code":"The team wants to see response times and errors during the run.\nThe run is 6 hours long, in CLI mode, with no heavy listeners.\nOption A is View Results Tree.\nOption B is a Backend Listener sending to InfluxDB.\nOption C is GUI graph listeners, and D prints every response to the log."},
    {"section":"Which listeners to use during a load test","question":"Why does View Results Tree slow or crash the generator in a long run?","options":["It sends a copy of each request to the server","It keeps every request and response in JMeter's memory","It writes the results file twice","It disables CLI mode while it is enabled"],"correct":1,"explanation":"Listeners such as View Results Tree keep every request and response in memory, slowing the generator or crashing it with out-of-memory."},
    {"section":"Which listeners to use during a load test","question":"Which listener setup does the lesson recommend for a load test?","options":["View Results Tree on, Summary Report on, in the GUI","Every listener on, to keep full detail","No heavy listeners; JTL file in CLI, dashboard after","Only GUI graph listeners, saved as images"],"correct":2,"explanation":"Use none heavy: write a JTL in CLI mode and build the HTML dashboard afterwards, or stream to InfluxDB with a Backend Listener."},
    {"section":"Hands-on lab: record, clean up and run your first test","question":"Which step in this lab log is out of order?","options":["Step A","Step B","Step C","Step D"],"correct":2,"explanation":"The lab first runs 1 user with View Results Tree to fix red results, then disables it and scales to 20 users in CLI.","code":"Step A  Record home, search and product through localhost:8888\nStep B  Rename samplers to 01_Home, 02_Search, 03_Product\nStep C  Set 20 users, 20 s ramp-up, 5 minutes; run in CLI\nStep D  Add View Results Tree, run 1 user, fix red results\nStep E  Open report/index.html, note 95th pct and error %"},
    {"section":"Hands-on lab: record, clean up and run your first test","question":"The lab's Uniform Random Timer is set as shown. Which delay can it NOT produce?","options":["3.2 seconds","4.5 seconds","4.9 seconds","5.5 seconds"],"correct":3,"explanation":"3,000 ms constant plus up to 2,000 ms random gives delays between 3 and 5 seconds, so 5.5 s is impossible.","code":"Uniform Random Timer\n  Constant Delay Offset (ms):  3000\n  Random Delay Maximum (ms):   2000\nPlaced under: Thread Group\nEach step waits: offset + a random part"},
    {"section":"Hands-on lab: record, clean up and run your first test","question":"At what rate does the lab's final run start its users?","options":["1 user per second","20 users per second","All 20 at once","1 user every 20 seconds"],"correct":0,"explanation":"20 users over a 20 second ramp-up starts 1 user per second.","code":"Thread Group (lab step 10)\n  Number of threads:   20\n  Ramp-up (seconds):   20\n  Duration:            5 minutes\n  View Results Tree:   disabled"},
    {"section":"Hands-on lab: record, clean up and run your first test","question":"This is from the lab's report/index.html. Which transaction is worst on the two numbers the lab asks you to note?","options":["01_Home","02_Search","03_Product","Total"],"correct":2,"explanation":"The lab asks for the 95th percentile and error % per transaction; 03_Product is worst on both (1,640 ms and 2.17%).","code":"Transaction    Samples   Avg ms   95th pct ms   Error %\n01_Home          600       180         320       0.00%\n02_Search        600       410         950       0.50%\n03_Product       600       390       1,640       2.17%\nTotal           1800       327       1,100       0.89%"},
    {"section":"Hands-on lab: record, clean up and run your first test","question":"Which elements does lab step 2 add to the plan before recording?","options":["Recording Controller, Uniform Random Timer and Summary Report","HTTP Request Defaults, HTTP Cookie Manager and HTTP Header Manager","View Results Tree, Backend Listener and Aggregate Report","CSV Data Set Config, JSON Extractor and Duration Assertion"],"correct":1,"explanation":"Step 2 adds HTTP Request Defaults (protocol, server and port), an HTTP Cookie Manager and an HTTP Header Manager."},
    {"section":"Hands-on lab: record, clean up and run your first test","question":"What does the lab's Response Assertion on each step check?","options":["That the response time is under 2 seconds","That text which must appear is in the response","That the server returned exactly 1 cookie","That the generator's heap is large enough"],"correct":1,"explanation":"Step 7 adds a Response Assertion on each step that checks for text that must appear."},
    {"section":"Hands-on lab: record, clean up and run your first test","question":"Where does the lab's recorder put the recorded samplers?","options":["In a Recording Controller","In the View Results Tree","In a Transaction Controller only","In the HTML report folder"],"correct":0,"explanation":"Step 3 sets the recorder's target to a Recording Controller; Transaction Controllers are added later in step 6."},
    {"section":"Interview questions","question":"A candidate answers this interview question. Which part is wrong?","options":["Part 1","Part 2","Part 3","Part 4"],"correct":3,"explanation":"-e -o builds the HTML dashboard into the given folder after the run; -n is what selects non-GUI mode.","code":"Q: What does -e -o do on the command line?\nA: (1) It runs after the test finishes.\n   (2) It builds the HTML dashboard.\n   (3) It writes it into the folder given after -o.\n   (4) It also turns on non-GUI mode."},
    {"section":"Interview questions","question":"Why must real tests run in non-GUI mode, as an interview answer?","options":["The GUI and listeners use memory and CPU and distort results","Non-GUI mode sends requests over a faster protocol","The GUI cannot save results to a JTL file","Non-GUI mode runs the assertions twice for accuracy"],"correct":0,"explanation":"The GUI and listeners use memory and CPU and distort the results."},
    {"section":"Interview questions","question":"An interviewer asks how to keep static resources out of a recording. Which answer matches the lesson?","options":["Raise JMeter's heap so the extra requests do not matter","Run the recording in non-GUI mode with -n","Add URL exclude patterns in the recorder","Record each page twice and compare the two scripts"],"correct":2,"explanation":"Add URL exclude patterns in the recorder, or untick 'Retrieve all embedded resources' and use the Cache Manager."},
    {"section":"Interview questions","question":"Which statement about results files would be a wrong interview answer?","options":["A JTL can be turned into a dashboard later with -g","-l names the results file the run writes","Heavy listeners are not needed if you write a JTL","A JTL can only be read while the test is running"],"correct":3,"explanation":"jmeter -g results.jtl -o report2/ builds a report from an existing results file after the run."},
    {"section":"Recording with the HTTP(S) Test Script Recorder","question":"Which recorder setting does this recording plan get wrong?","options":["Line 1","Line 2","Line 3","Line 4"],"correct":1,"explanation":"The recorder should record into a Recording Controller; View Results Tree is a listener, not a target for samplers.","code":"Recorder plan\n  1  Add Non-Test Elements > HTTP(S) Test Script Recorder\n  2  Target controller: View Results Tree\n  3  URL patterns to exclude: lesson pattern\n  4  Browser proxy: localhost:8888"},
    {"section":"GUI vs CLI","question":"A plan works in the GUI and is ready for a 500-user run. Which two changes does the lesson call for?","options":["Keep the GUI open and add a Summary Report","Enable View Results Tree and raise the ramp-up","Run it in CLI mode with View Results Tree disabled","Lower the users to 50 and keep the GUI open"],"correct":2,"explanation":"Use the GUI only to build and debug; run real tests in CLI mode with View Results Tree disabled."},
    {"section":"Which listeners to use during a load test","question":"This plan is about to run in CLI mode for 2 hours. Which element should be disabled first?","options":["View Results Tree","Backend Listener (InfluxDB)","Transaction Controller: 01_Home","Thread Group"],"correct":0,"explanation":"View Results Tree keeps every request and response in memory; the Backend Listener is the lesson's way to stream results live.","code":"Test Plan\n  Thread Group (300 users, 2 hours)\n    Transaction Controller: 01_Home\n    Transaction Controller: 02_Search\n  View Results Tree\n  Backend Listener (InfluxDB)"},
    {"section":"Hands-on lab: record, clean up and run your first test","question":"These samplers were just recorded. What does lab step 5 ask you to do with them?","options":["Leave the URLs as names so they match the server logs","Delete them and write the requests by hand","Rename them to meaningful names such as 01_Home, 02_Search","Move them into View Results Tree"],"correct":2,"explanation":"Step 5 stops recording and renames the samplers to meaningful names (01_Home, 02_Search, 03_Product).","code":"Recording Controller\n  GET /\n  GET /search?q=lamp\n  GET /product/42\n(recording stopped)"},
    {"section":"Interview questions","question":"A candidate describes their setup. Which interview point from the lesson does it break?","options":["Static resources should have been excluded first","Real tests must run in non-GUI mode; the GUI distorts results","The -e -o pair should have been used in the GUI","Recording should have been done in CLI mode"],"correct":1,"explanation":"The GUI and listeners use memory and CPU and distort results, so high times may be the generator's problem, not the server's.","code":"Candidate: \"For the 400-user test I ran JMeter in the GUI,\n            and View Results Tree stayed open so I could see\n            every response. The response times were high,\n            so I reported the server as the bottleneck.\"\nInterviewer: \"Hmm.\""},
  ] as SeedQuestion[]).map(retireAt([16,20,27,28,30,31,32,35,39,42,45,46,47,48,50])),
};
