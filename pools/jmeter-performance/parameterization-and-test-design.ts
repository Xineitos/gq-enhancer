import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "parameterization-and-test-design",
  "idPrefix": "jm.param",
  "questions": [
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
    }
  ]
};
