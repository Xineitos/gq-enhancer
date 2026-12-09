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
      "options": [
        "JMeter's root certificate",
        "A new browser",
        "Java 6",
        "A VPN"
      ],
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
      "options": [
        "They break JMeter",
        "They are illegal",
        "Images, CSS, JS and fonts clutter the script and aren't the business flow",
        "They make HTTPS fail"
      ],
      "correct": 2,
      "explanation": "Keep scripts clean."
    },
    {
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "What does this pattern exclude?",
      "options": [
        "All HTML pages",
        "All POST requests",
        "Images, CSS, JS, fonts and icons",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "URL exclude pattern.",
      "code": ".*\\.(png|jpg|gif|css|js|woff2?|ico)"
    },
    {
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "Another way to handle embedded resources instead of excluding them?",
      "options": [
        "Untick 'Retrieve all embedded resources' and use the Cache Manager",
        "Delete the browser cache",
        "Use a bigger heap",
        "Run in GUI mode"
      ],
      "correct": 0,
      "explanation": "Alternative approach."
    },
    {
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "After recording, what should you do with sampler names?",
      "options": [
        "Leave the URLs",
        "Rename them meaningfully, like 01_Home",
        "Delete them",
        "Number them randomly"
      ],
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
      "options": [
        "CLI tests are free",
        "The GUI and listeners use memory and CPU and distort results",
        "GUI cannot send HTTP",
        "CLI adds more users automatically"
      ],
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
      "options": [
        "Exit on error",
        "Enable OAuth",
        "Export the script",
        "Build the HTML dashboard into an output folder after the run"
      ],
      "correct": 3,
      "explanation": "Report generation."
    },
    {
      "section": "GUI vs CLI",
      "question": "How do you build a report from an existing results file?",
      "options": [
        "jmeter -r results.jtl",
        "jmeter --rebuild",
        "jmeter -x report",
        "jmeter -g results.jtl -o report2/"
      ],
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
      "options": [
        "jmeter -n -t plan.jmx -l results.jtl -e -o report/",
        "jmeter plan.jmx",
        "jmeter -gui -t plan.jmx",
        "java plan.jmx"
      ],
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
      "options": [
        "HEAP=\"16k\"",
        "MEMORY=max",
        "HEAP=\"-Xms1g -Xmx4g\"",
        "THREADS=4g"
      ],
      "correct": 2,
      "explanation": "Initial 1 GB, max 4 GB."
    },
    {
      "section": "JMeter heap",
      "question": "Why does JMeter's own heap matter?",
      "options": [
        "It doesn't matter",
        "It changes server heap",
        "It sets think time",
        "A generator that runs out of heap or GCs heavily gives misleading results"
      ],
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
      "options": [
        "View Results Tree for every request",
        "All listeners",
        "Only graph listeners in GUI",
        "None heavy; write a JTL and build the dashboard afterwards"
      ],
      "correct": 3,
      "explanation": "Low overhead."
    },
    {
      "section": "Which listeners to use during a load test",
      "question": "How can you watch results live without heavy listeners?",
      "options": [
        "Keep the GUI open",
        "Use View Results Tree",
        "Print every response",
        "Stream to InfluxDB with a Backend Listener"
      ],
      "correct": 3,
      "explanation": "Live dashboards."
    },
    {
      "section": "Hands-on lab: record, clean up and run your first test",
      "question": "Which config elements does the lab add first?",
      "options": [
        "Only a Listener",
        "Only a Timer",
        "A JDBC Request",
        "HTTP Request Defaults, Cookie Manager and Header Manager"
      ],
      "correct": 3,
      "explanation": "Base setup."
    },
    {
      "section": "Hands-on lab: record, clean up and run your first test",
      "question": "Which timer does the lab add?",
      "options": [
        "Constant Throughput Timer at 1,000 TPS",
        "Uniform Random Timer (3,000 ms constant + 2,000 ms random)",
        "No timer",
        "A 1 ms constant timer"
      ],
      "correct": 1,
      "explanation": "Realistic think time."
    },
    {
      "section": "Hands-on lab: record, clean up and run your first test",
      "question": "Why run with 1 user and View Results Tree first?",
      "options": [
        "To fix red results before scaling up",
        "To measure peak load",
        "To build the dashboard",
        "To test the network"
      ],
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
      "options": [
        "That text which must appear is present",
        "The CPU usage",
        "The thread count",
        "The heap size"
      ],
      "correct": 0,
      "explanation": "Content check."
    },
    {
      "section": "Hands-on lab: record, clean up and run your first test",
      "question": "Which numbers should you note from report/index.html?",
      "options": [
        "Only the start time",
        "The JMeter version",
        "The 95th percentile and error % per transaction",
        "Disk usage"
      ],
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
      "options": [
        "Delete them from the server",
        "Use GUI mode",
        "URL exclude patterns or untick embedded resources and use the Cache Manager",
        "Increase the heap"
      ],
      "correct": 2,
      "explanation": "Two approaches."
    },
    {
      "section": "Interview questions",
      "question": "Which listeners do you use during a load test?",
      "options": [
        "View Results Tree",
        "None heavy; JTL in CLI plus the HTML dashboard, or a Backend Listener",
        "Every listener available",
        "Only graphs in GUI"
      ],
      "correct": 1,
      "explanation": "Low overhead answer."
    },
    {
      "section": "GUI vs CLI",
      "question": "A test run from the GUI with View Results Tree shows high response times. What's a likely cause?",
      "options": [
        "The server is always slow",
        "JMeter itself was overloaded by the GUI and listener",
        "The network is down",
        "Java is missing"
      ],
      "correct": 1,
      "explanation": "Generator overhead."
    },
    {
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "Where is the JMeter root certificate file?",
      "options": [
        "lib/ext/cert.pem",
        "The test plan",
        "/etc/hosts",
        "bin/ApacheJMeterTemporaryRootCA.crt"
      ],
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
      "options": [
        "The test plan",
        "An HTML dashboard such as index.html",
        "Java source code",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Dashboard output."
    },
    {
      "section": "Hands-on lab: record, clean up and run your first test",
      "question": "After debugging, what load does the lab run?",
      "options": [
        "1,000 users instantly",
        "20 users, 20 s ramp-up, 5 minutes",
        "1 user forever",
        "No users"
      ],
      "correct": 1,
      "explanation": "Small realistic run."
    },
    {
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "Why might a recorded script have dozens of extra requests?",
      "options": [
        "Static resources and third-party calls were recorded",
        "JMeter duplicates requests",
        "The heap was too small",
        "The proxy port was wrong"
      ],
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
      "options": [
        "OutOfMemoryError or long GC pauses in JMeter",
        "Faster responses",
        "Fewer users",
        "Shorter reports"
      ],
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
      "options": [
        "They send extra requests",
        "They change server code",
        "They hold results in memory and use CPU",
        "They delete data"
      ],
      "correct": 2,
      "explanation": "Overhead."
    },
    {
      "section": "Hands-on lab: record, clean up and run your first test",
      "question": "What should the lab script's samplers be renamed to?",
      "options": [
        "01_Home, 02_Search, 03_Product",
        "Request1, Request2",
        "GET, POST",
        "Their full URLs"
      ],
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
      "options": [
        "Delete all assertions",
        "Add more listeners",
        "Switch to GUI load",
        "Disable View Results Tree and scale up"
      ],
      "correct": 3,
      "explanation": "Prepare real run."
    },
    {
      "section": "Recording with the HTTP(S) Test Script Recorder",
      "question": "Recording saves time compared with what?",
      "options": [
        "Running tests",
        "Reading reports",
        "Writing every request by hand",
        "Installing Java"
      ],
      "correct": 2,
      "explanation": "Fast script creation."
    }
  ]
};
