import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "recording-cli-runs-and-html-reports",
  "idPrefix": "jm.record",
  "questions": [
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
    }
  ]
};
