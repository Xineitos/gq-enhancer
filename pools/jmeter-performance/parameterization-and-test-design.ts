import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "parameterization-and-test-design",
  "idPrefix": "jm.param",
  "questions": ([
    {
      "section": "Parameterization",
      "question": "Why parameterize user logins?",
      "options": ["To reduce the load on the server", "To avoid needing correlation", "Because JMeter can't reuse logins", "So each user logs in as itself"],
      "correct": 3,
      "explanation": "Shared accounts cause lockouts and unrealistic sessions."
    },
    {
      "section": "Parameterization",
      "question": "Which element reads per-user data from a file?",
      "options": [
        "CSV Data Set Config",
        "Debug Sampler",
        "Constant Timer",
        "Summary Report"
      ],
      "correct": 0,
      "explanation": "Config element for CSV data."
    },
    {
      "section": "Parameterization",
      "question": "Which CSV sharing mode gives each user a different row?",
      "options": [
        "All threads",
        "Current thread only",
        "Edit mode",
        "None"
      ],
      "correct": 0,
      "explanation": "Each read takes the next row."
    },
    {
      "section": "Parameterization",
      "question": "What does 'recycle on EOF' do?",
      "options": ["Stops the test when rows run out", "Loops back to the top of the file", "Deletes rows once they're used", "Skips the last row in the file"],
      "correct": 1,
      "explanation": "Reuse rows."
    },
    {
      "section": "Parameterization",
      "question": "Variable names username,password in a CSV config create what?",
      "options": ["${username} and ${password} vars", "A new sampler per column", "A listener for each column", "A properties file for them"],
      "correct": 0,
      "explanation": "Columns map to variables."
    },
    {
      "section": "Parameterization",
      "question": "What does ${__Random(1,100)} produce?",
      "options": ["A random number from 1 to 100", "A random number from 0 to 99", "A random 100-char string", "A random UUID with 100 bits"],
      "correct": 0,
      "explanation": "Random function."
    },
    {
      "section": "Parameterization",
      "question": "What does ${__UUID()} produce?",
      "options": [
        "The thread number",
        "The current date",
        "A unique identifier",
        "A random digit"
      ],
      "correct": 2,
      "explanation": "Unique per call."
    },
    {
      "section": "Parameterization",
      "question": "What does ${__time(yyyyMMdd)} produce?",
      "options": ["The total test duration", "Today as yyyyMMdd", "A random date and time", "Epoch milliseconds only"],
      "correct": 1,
      "explanation": "Formatted time."
    },
    {
      "section": "Parameterization",
      "question": "What does ${__RandomString(8,abcdef)} produce?",
      "options": ["8 random digits", "A random 8-char UUID", "8 chars from a–f", "The literal \"abcdef\""],
      "correct": 2,
      "explanation": "Random string."
    },
    {
      "section": "Parameterization",
      "question": "Fifty users share one account and the server locks it. What's the fix?",
      "options": ["Add more threads per account", "Remove the assertions on login", "Feed unique accounts via CSV config", "Increase JMeter's heap size"],
      "correct": 2,
      "explanation": "Parameterize credentials."
    },
    {
      "section": "Parameterization",
      "question": "Why vary search terms across users?",
      "options": ["It reduces errors in the test", "JMeter caps repeated values", "HTTP requires different values", "Repeats hit caches, unrealistically"],
      "correct": 3,
      "explanation": "Avoid cache effects."
    },
    {
      "section": "Think time and pacing",
      "question": "What is think time?",
      "options": ["The time between test runs", "Server-side processing time", "The length of the ramp-up", "The pause between steps (timers)"],
      "correct": 3,
      "explanation": "User pauses."
    },
    {
      "section": "Think time and pacing",
      "question": "What is pacing?",
      "options": ["The pause between steps", "The ramp-down period", "How often iterations start", "The network latency"],
      "correct": 2,
      "explanation": "Iteration rate."
    },
    {
      "section": "Think time and pacing",
      "question": "Which timer helps hit an exact throughput rate?",
      "options": [
        "Constant Throughput Timer",
        "Uniform Random Timer",
        "Debug Sampler",
        "Once Only Controller"
      ],
      "correct": 0,
      "explanation": "Rate control."
    },
    {
      "section": "Think time and pacing",
      "question": "Which plugin timer shapes throughput over time?",
      "options": [
        "Gaussian Timer",
        "Synchronizing Timer only",
        "Cookie Timer",
        "Throughput Shaping Timer"
      ],
      "correct": 3,
      "explanation": "Plugin for exact rates."
    },
    {
      "section": "Think time and pacing",
      "question": "Without think time, a few users generate what?",
      "options": ["Almost no load at all", "Realistic, production-like load", "Unrealistically high rates", "Mostly errors, not load"],
      "correct": 2,
      "explanation": "Real users pause."
    },
    {
      "section": "Think time and pacing",
      "question": "Think time vs pacing in one line?",
      "options": ["They mean exactly the same thing in JMeter", "Pacing is the pause between individual steps", "Think time pauses steps; pacing spaces iterations", "Think time sets how many users are active"],
      "correct": 2,
      "explanation": "Different controls."
    },
    {
      "section": "Test design in JMeter",
      "question": "How should scripts be kept modular?",
      "options": ["One huge Thread Group for everything", "Copy and paste each flow as needed", "A separate JMeter install per flow", "Test Fragments + Module Controllers"],
      "correct": 3,
      "explanation": "Reusable flows."
    },
    {
      "section": "Test design in JMeter",
      "question": "What does a Module Controller do?",
      "options": [
        "Records traffic",
        "Writes CSVs",
        "Builds reports",
        "Calls a Test Fragment"
      ],
      "correct": 3,
      "explanation": "Reuse fragments."
    },
    {
      "section": "Test design in JMeter",
      "question": "Why put host and load numbers in properties?",
      "options": ["One script runs in any environment", "To hide them from other testers", "It makes JMeter run faster", "Groovy requires it for scripts"],
      "correct": 0,
      "explanation": "Environment independence."
    },
    {
      "section": "Test design in JMeter",
      "question": "What does ${__P(users,10)} do?",
      "options": ["Sets users to 10 for good", "Creates 10 samplers", "Reads users, default 10", "Prints 10 to the log"],
      "correct": 2,
      "explanation": "Property function."
    },
    {
      "section": "Test design in JMeter",
      "question": "How do you pass a property on the command line?",
      "options": [
        "-Jusers=100",
        "--users 100",
        "-U 100",
        "users=100.jmx"
      ],
      "correct": 0,
      "explanation": "-J sets a local property."
    },
    {
      "section": "Test design in JMeter",
      "question": "Which controller applies a percentage mix of flows?",
      "options": ["Throughput Controller (percent)", "Random Order Controller", "Interleave Controller", "Switch Controller by index"],
      "correct": 0,
      "explanation": "Workload mix."
    },
    {
      "section": "Test design in JMeter",
      "question": "Which controller can apply weighted flows as an alternative?",
      "options": [
        "If Controller",
        "Runtime Controller",
        "Weighted Switch Controller",
        "Loop Controller"
      ],
      "correct": 2,
      "explanation": "Weighted choice."
    },
    {
      "section": "Test design in JMeter",
      "question": "The same script must run on dev, staging and pre-prod. Best approach?",
      "options": ["__P() for host and load, then pass -J", "Make three copies, one per environment", "Edit the .jmx before each run", "Change it in the GUI every time"],
      "correct": 0,
      "explanation": "One script, many environments."
    },
    {
      "section": "Test design in JMeter",
      "question": "Command to run shop.jmx with 100 users against staging?",
      "options": ["jmeter -n -t shop.jmx -Gusers=100 -Ghost=staging.local", "jmeter -gui -t shop.jmx -Jusers=100 -Jhost=staging", "jmeter -n -t shop.jmx -Jusers=100 -Jhost=staging.local -l out.jtl", "jmeter -n shop.jmx users=100 host=staging.local > out.jtl"],
      "correct": 2,
      "explanation": "Properties via -J."
    },
    {
      "section": "Test design in JMeter",
      "question": "Default for ${__P(host,localhost)} when no property is passed?",
      "options": [
        "An error",
        "Empty string",
        "localhost",
        "staging"
      ],
      "correct": 2,
      "explanation": "Second argument is the default."
    },
    {
      "section": "Hands-on lab: end-to-end shop flow, fully correlated",
      "question": "How many test accounts does users.csv hold in the lab?",
      "options": [
        "1",
        "1,000",
        "20",
        "None"
      ],
      "correct": 2,
      "explanation": "One per user in the run."
    },
    {
      "section": "Hands-on lab: end-to-end shop flow, fully correlated",
      "question": "Where can login and logout go if they should run once per user?",
      "options": [
        "A Loop Controller",
        "A Listener",
        "A Once Only Controller",
        "A Timer"
      ],
      "correct": 2,
      "explanation": "Runs once per thread."
    },
    {
      "section": "Hands-on lab: end-to-end shop flow, fully correlated",
      "question": "Which mix does the lab apply?",
      "options": ["Buy 100% of the time", "Equal thirds of each", "Browse 60, search 25, buy 15", "Search only, no buying"],
      "correct": 2,
      "explanation": "Throughput Controllers."
    },
    {
      "section": "Hands-on lab: end-to-end shop flow, fully correlated",
      "question": "What is the target error rate for the 20-user, 10-minute lab run?",
      "options": [
        "5%",
        "20%",
        "0%",
        "50%"
      ],
      "correct": 2,
      "explanation": "Fix anything red."
    },
    {
      "section": "Hands-on lab: end-to-end shop flow, fully correlated",
      "question": "What element shows all variables during debugging?",
      "options": [
        "Summary Report",
        "Constant Timer",
        "HTTP Defaults",
        "Debug Sampler"
      ],
      "correct": 3,
      "explanation": "View in View Results Tree."
    },
    {
      "section": "Hands-on lab: end-to-end shop flow, fully correlated",
      "question": "What gets committed at the end of the lab?",
      "options": ["Only the HTML report", "Nothing — it's throwaway", "The JMeter binaries", "shop.jmx, CSVs and the report"],
      "correct": 3,
      "explanation": "Version control."
    },
    {
      "section": "Parameterization",
      "question": "Which function gives a per-thread counter?",
      "options": [
        "__counter",
        "__UUID",
        "__time",
        "__P"
      ],
      "correct": 0,
      "explanation": "Counter function."
    },
    {
      "section": "Parameterization",
      "question": "Where should CSV files live for a script in Git?",
      "options": [
        "Alongside the .jmx in the repo",
        "Only on a laptop",
        "In the JMeter bin folder",
        "Emailed"
      ],
      "correct": 0,
      "explanation": "Versioned data."
    },
    {
      "section": "Think time and pacing",
      "question": "Constant Throughput Timer controls what?",
      "options": [
        "Number of threads",
        "Samples per minute",
        "Response timeout",
        "Heap size"
      ],
      "correct": 1,
      "explanation": "Rate per minute."
    },
    {
      "section": "Test design in JMeter",
      "question": "Which element type is a Test Fragment?",
      "options": ["A Listener that saves results", "Reusable, called by Module Controllers", "A Sampler that runs on its own", "A Timer shared across groups"],
      "correct": 1,
      "explanation": "Modular design."
    },
    {
      "section": "Parameterization",
      "question": "Using real customer data in CSVs is…",
      "options": ["Recommended for realism", "Required for valid tests", "Harmless if internal", "Risky — use masked data"],
      "correct": 3,
      "explanation": "Privacy."
    },
    {
      "section": "Think time and pacing",
      "question": "With realistic think time, how many users do you need for the same throughput?",
      "options": [
        "Fewer",
        "More",
        "The same",
        "None"
      ],
      "correct": 1,
      "explanation": "Each user sends less."
    },
    {
      "section": "Test design in JMeter",
      "question": "Why separate data, flows and configuration?",
      "options": ["It makes JMeter run faster", "Easier upkeep and reuse", "HTTP requires it", "It hides errors in reports"],
      "correct": 1,
      "explanation": "Clean design."
    },
    {
      "section": "Parameterization",
      "question": "A CSV with 10 rows and 50 users without recycle and stop-on-EOF set stops after?",
      "options": [
        "The rows run out",
        "Never",
        "One minute",
        "Immediately"
      ],
      "correct": 0,
      "explanation": "Plan enough data."
    },
    {
      "section": "Test design in JMeter",
      "question": "-J vs editing the .jmx for each run?",
      "options": ["Editing the .jmx is safer", "They're identical in effect", "-J: one script, values at run time", "-J only works in the GUI"],
      "correct": 2,
      "explanation": "Runtime values."
    },
    {
      "section": "Think time and pacing",
      "question": "Why is steady pacing useful?",
      "options": ["It removes the need for think time", "It increases the error rate", "It keeps throughput steady", "It changes the user count"],
      "correct": 2,
      "explanation": "Predictable rate."
    },
    {
      "section": "Parameterization",
      "question": "Which function returns a random UUID per call?",
      "options": [
        "__Random",
        "__threadNum",
        "__time",
        "__UUID"
      ],
      "correct": 3,
      "explanation": "Unique IDs."
    },
    {
      "section": "Test design in JMeter",
      "question": "Which property function reads a value set with -J?",
      "options": [
        "__V",
        "__counter",
        "__UUID",
        "__P"
      ],
      "correct": 3,
      "explanation": "Property read."
    },
    {
      "section": "Interview questions",
      "question": "How do you make one script run in many environments?",
      "options": ["Copy it once per environment", "Change values in the GUI each time", "__P() for host, users, ramp, duration; pass -J", "Hard-code staging and edit as needed"],
      "correct": 2,
      "explanation": "Standard answer."
    },
    {
      "section": "Parameterization",
      "question": "Per-user search terms come from where in the lab?",
      "options": [
        "Hard-coded",
        "search.csv with 30 terms",
        "The response body",
        "Random letters only"
      ],
      "correct": 1,
      "explanation": "Second CSV."
    },
    {
      "section": "Think time and pacing",
      "question": "Uniform Random Timer adds what?",
      "options": ["A fixed request rate", "A constant plus random delay", "No delay at all", "An extra loop"],
      "correct": 1,
      "explanation": "Varied think time."
    },
    {
      "section": "Test design in JMeter",
      "question": "Login per iteration vs once per user — what decides it?",
      "options": ["The JMeter version in use", "How real users behave", "The JMeter heap size", "The report format chosen"],
      "correct": 1,
      "explanation": "Explain your choice."
    },
    {
      "section": "Parameterization",
      "question": "Which config element defines constant variables for the whole plan?",
      "options": [
        "Debug Sampler",
        "User Defined Variables",
        "Cookie Manager",
        "Cache Manager"
      ],
      "correct": 1,
      "explanation": "Plan-wide values."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Parameterization","question":"The CSV Data Set Config below is shared by all threads. What does the 5th read return?","options":["ana / Secret1, because the file starts again from the top","dev / Secret4, because the last row repeats","Empty values, because the file has run out","ben / Secret2, because the 5th read skips the first row"],"correct":0,"explanation":"With 'All threads' each read takes the next row, and recycle on EOF loops back to the top after the 4th row.","code":"Rows in users.csv\nana,Secret1\nben,Secret2\ncho,Secret3\ndev,Secret4\nVariable names username,password, recycle on EOF True, sharing mode All threads"},
    {"section":"Parameterization","question":"Thread 1 reads the first row of users.csv. What body does this login request send?","options":["user=ana&pass=Secret1","user=username&pass=password","user=${username}&pass=${password}","user=ana,Secret1&pass="],"correct":0,"explanation":"The CSV Data Set Config puts each column of the row into the variable named for it, and ${...} is replaced in the request.","code":"users.csv first row:   ana,Secret1\nCSV Data Set Config\n  Filename:         users.csv\n  Variable names:   username,password\nHTTP Request: Login (POST body)\n  user=${username}&pass=${password}"},
    {"section":"Parameterization","question":"Which value could ${__RandomString(8,abcdef)} produce?","options":["A","B","C","D"],"correct":0,"explanation":"It builds 8 characters taken from a to f; B has digits, C has g and m, and D is only 4 characters long.","code":"Candidate values seen in a log:\n  A  facedeed\n  B  cafe1234\n  C  fadedgem\n  D  beef"},
    {"section":"Parameterization","question":"The test ran on 12 December 2026. What did this request send as the date?","options":["12122026","2026-12-12","20261212","1212"],"correct":2,"explanation":"__time with the format yyyyMMdd gives the four-digit year, then month, then day: 20261212.","code":"HTTP Request: Create report\n  Path:  /reports\n  Body:  {\"day\": \"${__time(yyyyMMdd)}\",\n          \"id\": \"${__UUID()}\"}\nRun date: 12 December 2026"},
    {"section":"Parameterization","question":"Fifty virtual users run this script. What does the test end up measuring?","options":["Real login performance for 50 different users","Search speed only, because login is cached","Nothing, JMeter skips locked accounts","Account lockouts rather than performance"],"correct":3,"explanation":"Fifty users sharing one account get it locked, so the test measures lockouts, not performance; feed each user its own account from a CSV.","code":"Thread Group (50 users)\n  HTTP Request: Login\n    user=testuser01&pass=Secret1\n  HTTP Request: Search\nServer log: account testuser01 locked after 5 failed parallel logins"},
    {"section":"Parameterization","question":"Which value can ${__Random(1,100)} never produce?","options":["/product/1","/product/100","/product/42","/product/0"],"correct":3,"explanation":"__Random(1,100) gives a fresh number from 1 to 100 per request, so 0 is outside the range.","code":"HTTP Request: Product page\n  Path:  /product/${__Random(1,100)}\nPaths seen so far in the log:\n  /product/1   /product/57   /product/100\nWhich path will never appear?"},
    {"section":"Parameterization","question":"Every one of the 20 users logs in as ana. Which setting should change?","options":["Sharing mode should be All threads","Recycle on EOF should be False","The variable names should be in capitals","The file should have only one row"],"correct":0,"explanation":"The lesson's set-up uses sharing mode 'All threads' so each read takes the next row and each user gets a different one.","code":"CSV Data Set Config\n  Filename:          users.csv  (20 rows)\n  Variable names:    username,password\n  Recycle on EOF:    True\n  Sharing mode:      Current thread"},
    {"section":"Parameterization","question":"Why does the lesson use a CSV Data Set Config for logins?","options":["To store the results of each request","To set the number of threads from a file","To keep session cookies between requests","So each user logs in with its own account"],"correct":3,"explanation":"Each user should log in with its own account and search different terms, read from users.csv with a CSV Data Set Config."},
    {"section":"Think time and pacing","question":"Why can't this test reach its target throughput?","options":["The timer needs to be set to 1,200 per minute","The Constant Throughput Timer only works with one thread","Throughput timers always halve the target rate","The timer can only add delay; 5 threads cannot make 10 per second"],"correct":3,"explanation":"Each thread makes at most about 1 request a second, and these timers never speed users up, so you need enough threads to reach the rate.","code":"Thread Group: 5 threads, loop forever\n  HTTP Request: Search      (each response takes about 1 s)\n  Constant Throughput Timer: 600 samples per minute (10 per second)\nNo other timers\nMeasured: about 5 samples per second"},
    {"section":"Think time and pacing","question":"What throughput does this design aim for?","options":["20 requests per second","5 requests per second","80 requests per second","400 requests per second"],"correct":0,"explanation":"Each user starts an iteration every 20 s, so 100 users start 5 iterations a second, and 5 × 4 requests = 20 requests per second.","code":"Thread Group: 100 users\nEach iteration: 4 HTTP requests\nPacing: each user starts an iteration every 20 seconds\n(every iteration finishes well inside 20 seconds)\nTarget throughput = ?"},
    {"section":"Think time and pacing","question":"Which item in this design note is pacing rather than think time?","options":["Item 1","Item 2","Item 3","Item 4"],"correct":2,"explanation":"Think time is the pause between steps; pacing controls how often each iteration (journey) starts.","code":"Design note, checkout flow\n  1  Wait 5 s after the home page before searching\n  2  Wait 8 s on the product page before adding to cart\n  3  Start one checkout journey every 60 s per user\n  4  Wait 3 s on the cart page before paying"},
    {"section":"Think time and pacing","question":"The plan must step the rate up over time. Which timer from the lesson fits?","options":["Uniform Random Timer on each step","Constant Timer under the group","Debug Sampler with a short loop","Throughput Shaping Timer plugin"],"correct":3,"explanation":"To hit an exact rate use the Constant Throughput Timer or the Throughput Shaping Timer plugin, which can change the rate over time.","code":"Target rate schedule\n  0-10 min:    20 requests per second\n  10-20 min:   50 requests per second\n  20-30 min:   80 requests per second\nEach step must hit its exact rate"},
    {"section":"Think time and pacing","question":"A Constant Throughput Timer is added to a plan that is already too slow for its target. What can the timer do?","options":["Speed the users up until the target is reached","Start extra threads automatically","Only add delay, so the rate will stay below the target","Remove the think time from every sampler"],"correct":2,"explanation":"These timers can only add delay, never speed users up, so you still need enough threads to reach the target rate."},
    {"section":"Think time and pacing","question":"How does the lesson describe think time?","options":["The pause between steps, added with timers","How often each iteration starts","The time the server takes to respond","The total length of the ramp-up"],"correct":0,"explanation":"Think time is the pause between steps, added with timers; pacing is how often each iteration starts."},
    {"section":"Think time and pacing","question":"What does pacing protect in a test?","options":["The number of virtual users","A steady throughput","The size of the CSV file","The error rate of each sampler"],"correct":1,"explanation":"Pacing controls how often each iteration starts, so throughput stays steady."},
    {"section":"Test design in JMeter","question":"With this command, which host and user count does the plan use?","options":["staging.local with 100 users","localhost with 10 users","staging.local with 10 users","localhost with 100 users"],"correct":0,"explanation":"-J sets each property and __P() reads it, so users is 100 and host is staging.local; the defaults are only used when no value is passed.","code":"jmeter -n -t shop.jmx -Jusers=100 -Jrampup=60 -Jhost=staging.local -l out.jtl\n# in the plan:\n#   Number of threads:  ${__P(users,10)}\n#   Server name:        ${__P(host,localhost)}\n#   Ramp-up:            ${__P(rampup,30)}"},
    {"section":"Test design in JMeter","question":"The tester expected 100 users. How many threads start?","options":["10, because the property users was never set","100, because JMeter matches user to users","0, because the property name is wrong","The run stops with an unknown property error"],"correct":0,"explanation":"-Juser sets a property named user, but the plan reads users, so __P falls back to its default of 10.","code":"jmeter -n -t shop.jmx -Juser=100 -Jhost=staging.local -l out.jtl\n# in the plan:\n#   Number of threads:  ${__P(users,10)}\n#   Server name:        ${__P(host,localhost)}\n#   Ramp-up:            ${__P(rampup,30)}"},
    {"section":"Test design in JMeter","question":"This CI file runs the same plan twice. How many users does the pre-prod job run?","options":["50, carried over from the staging job","10, the default in __P","0, because no users value is passed","100, the JMeter default"],"correct":1,"explanation":"Each job passes its own -J values; pre-prod never sets users, so ${__P(users,10)} gives the default 10.","code":"jobs:\n  load-staging:\n    script: jmeter -n -t shop.jmx -Jhost=staging.local -Jusers=50 -l staging.jtl\n  load-preprod:\n    script: jmeter -n -t shop.jmx -Jhost=preprod.local -l preprod.jtl\n# shop.jmx threads: ${__P(users,10)}"},
    {"section":"Test design in JMeter","question":"The workload model says 60% browse, 25% search, 15% buy. What is wrong with this plan?","options":["Throughput Controllers cannot use percentages","Buy should be the largest share","A Weighted Switch Controller must be used instead","Search is set to 30% instead of 25%"],"correct":3,"explanation":"The controllers should follow the mix 60 / 25 / 15; here search is 30, so the mix adds up to 105% and overloads search.","code":"Thread Group\n  Throughput Controller (percent executions): 60   -> Browse\n  Throughput Controller (percent executions): 30   -> Search\n  Throughput Controller (percent executions): 15   -> Buy\n1,000 iterations planned"},
    {"section":"Test design in JMeter","question":"With the mix set correctly to 60 / 25 / 15, about how many of 1,000 iterations run the Buy flow?","options":["15","600","250","150"],"correct":3,"explanation":"15% of 1,000 iterations is 150.","code":"Thread Group (1,000 iterations in total)\n  Throughput Controller (percent executions): 60   -> Browse\n  Throughput Controller (percent executions): 25   -> Search\n  Throughput Controller (percent executions): 15   -> Buy\nMix now matches the workload model"},
    {"section":"Test design in JMeter","question":"In this plan, what runs the Login fragment?","options":["The Test Fragment runs on its own at start-up","The Module Controller that points to it","The Thread Group runs every fragment in order","A Throughput Controller decides when it runs"],"correct":1,"explanation":"Keep one Test Fragment per flow and call it with a Module Controller.","code":"Test Plan\n  Test Fragment: Login flow\n  Test Fragment: Search flow\n  Thread Group\n    Module Controller -> Login flow\n    Module Controller -> Search flow"},
    {"section":"Test design in JMeter","question":"The tester runs this command, but the Thread Group still starts 50 users. Why?","options":["The thread count is hard-coded, not read with __P()","-J only works in GUI mode","The value must be passed with -Gusers=200","200 is above JMeter's thread limit"],"correct":0,"explanation":"-J only sets a property; the plan must read it with ${__P(users,...)} for the value to be used.","code":"jmeter -n -t shop.jmx -Jusers=200 -l out.jtl\n# in the plan:\n#   Number of threads:  50\n#   Ramp-up:            ${__P(rampup,30)}\n#   Server name:        ${__P(host,localhost)}"},
    {"section":"Test design in JMeter","question":"Which statement about properties is true, according to the lesson?","options":["-J values must also be typed into the .jmx file","__P() can only read numbers, not host names","Load numbers in properties let one script run anywhere","Properties are only read in GUI mode"],"correct":2,"explanation":"Put server names and load numbers in properties so the same script runs anywhere, and pass them with -J."},
    {"section":"Test design in JMeter","question":"Which controller is the lesson's alternative to the Throughput Controller for applying the mix?","options":["Once Only Controller","Module Controller","Weighted Switch Controller","Loop Controller"],"correct":2,"explanation":"Use a Throughput Controller (percent executions) or a Weighted Switch Controller to apply the workload mix."},
    {"section":"Hands-on lab: end-to-end shop flow, fully correlated","question":"Login and logout are in a Once Only Controller. How many logins does this lab run make?","options":["800","20","40","1"],"correct":1,"explanation":"A Once Only Controller runs its children once per user, so 20 users log in 20 times however many iterations follow.","code":"Thread Group: 20 users, 10 minutes, loop forever\n  Once Only Controller\n    01_Login\n  Throughput Controllers: browse 60, search 25, buy 15\nEach user completes about 40 iterations"},
    {"section":"Hands-on lab: end-to-end shop flow, fully correlated","question":"The lab run finished with this summary. What does the lab say to do next?","options":["Nothing, under 1% is a pass","Raise the target to 1% and commit","Run with 200 users to see if errors drop","Fix anything red until the error rate is 0%"],"correct":3,"explanation":"The lab runs 20 users for 10 minutes with a target error rate of 0% and says to fix anything red.","code":"Lab run: 20 users, 10 minutes, CLI mode\n  Samples:     4,000\n  Errors:      32\n  Error rate:  0.8%\n  Target:      0%"},
    {"section":"Hands-on lab: end-to-end shop flow, fully correlated","question":"Which lab step is this learner skipping?","options":["Recording a second time and diffing the two recordings","Creating the CSV files","Adding a Debug Sampler","Adding extractors where values first appear"],"correct":0,"explanation":"Step 2 records again with a different user and diffs the two recordings, so dynamic values are found rather than guessed.","code":"Learner notes\n  Step 1  Recorded the full shop flow once\n  Step 3  Added extractors for every value I guessed was dynamic\n  Step 4  Debug Sampler shows the variables\n  Step 5  users.csv (20 rows), search.csv (30 terms)"},
    {"section":"Hands-on lab: end-to-end shop flow, fully correlated","question":"This Debug Sampler output appears in View Results Tree during lab step 4. Which value shows the script still uses a hard-coded value?","options":["host","basketId","password","username"],"correct":1,"explanation":"The basket ID is dynamic and must be extracted where it first appears; the same value for every user means it is still the recorded one.","code":"JMeterVariables (from the Debug Sampler)\n  basketId=B-1001        (same for every user)\n  host=localhost\n  password=Secret7\n  username=gil"},
    {"section":"Hands-on lab: end-to-end shop flow, fully correlated","question":"Which files does the lab ask you to create for test data?","options":["users.csv with 30 accounts and search.csv with 20 terms","users.csv with 20 accounts and search.csv with 30 terms","One data.csv with 50 rows for both","users.csv only, with 20 accounts"],"correct":1,"explanation":"Step 5 creates users.csv with 20 test accounts and search.csv with 30 terms, each with its own CSV Data Set Config."},
    {"section":"Hands-on lab: end-to-end shop flow, fully correlated","question":"Lab step 8 replaces hard-coded host and load numbers. With what?","options":["User Defined Variables only","__P() properties","CSV Data Set Config rows","Values typed in before each run"],"correct":1,"explanation":"Step 8 replaces the hard-coded host and load numbers with __P() properties."},
    {"section":"Hands-on lab: end-to-end shop flow, fully correlated","question":"Which mix does lab step 7 apply with Throughput Controllers?","options":["Browse 25, search 60, buy 15","Browse 60, search 15, buy 25","Browse 50, search 25, buy 25","Browse 60, search 25, buy 15"],"correct":3,"explanation":"Step 7 applies browse 60%, search 25% and buy 15% with Throughput Controllers."},
    {"section":"Interview questions","question":"A candidate answers the think time question like this. What is wrong?","options":["The two definitions are swapped","Pacing is not related to throughput","Think time is not added with timers","There is no difference between them"],"correct":0,"explanation":"Think time is the pause between steps; pacing is how often each iteration starts, which controls the rate.","code":"Q: Think time vs pacing?\nA: Pacing is the pause between steps, added with a timer.\n   Think time is how often each iteration starts, so it\n   controls the rate. Both are set in the Thread Group.\nInterviewer: \"Are you sure?\""},
    {"section":"Interview questions","question":"A candidate describes how they ran a script in three environments. What should they have done?","options":["Keep one copy and edit the host in the GUI before each run","Put the host names in users.csv","Use __P() for host, users and ramp-up, and pass -J values","Use a Once Only Controller per environment"],"correct":2,"explanation":"Parameterize host, users, ramp-up and duration with __P() and pass -J values from the command line or CI.","code":"\"I keep three copies of the script: shop-dev.jmx,\n shop-staging.jmx and shop-preprod.jmx. Before each\n run I open the right one in the GUI and check the\n host and user count by hand.\"\nInterviewer: \"How could this be simpler?\""},
    {"section":"Interview questions","question":"An interviewer asks which CSV sharing mode gives each user a different row. Which answer is right?","options":["Current thread, so each thread reads its own copy","All threads, where each read takes the next row","Recycle on EOF, so rows repeat","Stop thread on EOF, so rows are never reused"],"correct":1,"explanation":"'All threads' is the sharing mode where each read takes the next row."},
    {"section":"Interview questions","question":"Why does a Constant Throughput Timer not remove the need to size threads, as an interview answer?","options":["It sets the thread count by itself","It only adds delay, so enough threads are still needed","It works only in GUI mode, not in CLI runs","It replaces think time with pacing for each user"],"correct":1,"explanation":"These timers can only add delay, never speed users up, so you still need enough threads to reach the target rate."},
    {"section":"Interview questions","question":"Which use case from the lesson is about running one script in several environments?","options":["Fifty users sharing one account","Dev, staging and pre-prod with different loads","A 60 / 25 / 15 browse, search and buy mix","Searching for different terms per user"],"correct":1,"explanation":"Use case 2: the same script must run against dev, staging and pre-prod with different loads, without editing the .jmx."},
    {"section":"Parameterization","question":"Which list holds only functions the lesson uses to generate fresh values per request?","options":["__P, __UUID, __time and __Random","__P, __Random, __RandomString and __time","__Random, __UUID, __time and __RandomString","__UUID, __P, __RandomString and __Random"],"correct":2,"explanation":"__Random, __UUID, __time and __RandomString generate fresh values; __P reads a property such as one passed with -J."},
    {"section":"Test design in JMeter","question":"How does the lesson say flows should be organised in a script?","options":["All flows in one long Thread Group","One Test Fragment per flow, called with Module Controllers","One .jmx file per flow, run one after another","One Transaction Controller holding every flow"],"correct":1,"explanation":"Keep scripts modular: one Test Fragment per flow, called with Module Controllers."},
    {"section":"Think time and pacing","question":"Which element in this plan is there to hold an exact rate rather than to add think time?","options":["Constant Timer (4000 ms)","Uniform Random Timer (3000 ms + up to 2000 ms)","Constant Throughput Timer (1,200 samples per minute)","Thread Group (40 threads)"],"correct":2,"explanation":"Timers under each step add think time; the Constant Throughput Timer is the lesson's element for hitting an exact rate.","code":"Thread Group (40 threads)\n  01_Home\n    Constant Timer (4000 ms)\n  02_Search\n    Uniform Random Timer (3000 ms + up to 2000 ms)\n  Constant Throughput Timer (1,200 samples per minute)"},
    {"section":"Parameterization","question":"Three threads share search.csv and keep reading terms. What does the 7th read return?","options":["desk","sofa","lamp","An empty value"],"correct":2,"explanation":"Each read takes the next row and recycle on EOF starts again at the top, so reads go lamp, sofa, desk, lamp, sofa, desk, lamp.","code":"Rows in search.csv\nlamp\nsofa\ndesk\nVariable names term, recycle on EOF True, sharing mode All threads\nReads so far: lamp, sofa, desk, lamp, sofa, desk"},
  ] as SeedQuestion[]).map(retireAt([11,28,33,34,35,36,38,40,41,44,45,46,48,49,50])),
};
