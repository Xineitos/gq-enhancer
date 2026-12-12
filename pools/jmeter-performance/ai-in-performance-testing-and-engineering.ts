import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "ai-in-performance-testing-and-engineering",
  "idPrefix": "jm.ai",
  "questions": ([
    {
      "section": "Where AI helps, and what you must verify",
      "question": "Where does AI save the most time in performance work?",
      "options": ["Signing off test environments", "Sizing and buying servers", "Writing NFRs with no input data", "Scripting, analysis and reporting"],
      "correct": 3,
      "explanation": "Speed-ups."
    },
    {
      "section": "Where AI helps, and what you must verify",
      "question": "What must you verify when AI drafts NFRs?",
      "options": ["Spelling and grammar only", "Nothing — AI drafts are fine", "Targets match business data", "That the format looks tidy"],
      "correct": 2,
      "explanation": "Human check."
    },
    {
      "section": "Where AI helps, and what you must verify",
      "question": "What must you verify when AI builds a workload model from logs?",
      "options": [
        "The colour of charts",
        "Nothing",
        "Numbers against the raw logs",
        "Only the totals' format"
      ],
      "correct": 2,
      "explanation": "Check two numbers yourself."
    },
    {
      "section": "Where AI helps, and what you must verify",
      "question": "What must you verify when AI converts a HAR to a JMeter script?",
      "options": ["Only that the file name is right", "Correlation is done; 1 user runs clean", "Nothing — the conversion is exact", "That every sampler has comments"],
      "correct": 1,
      "explanation": "Script validity."
    },
    {
      "section": "Where AI helps, and what you must verify",
      "question": "What must you verify for AI-generated test data?",
      "options": ["That each record is long enough", "Nothing — synthetic data is safe", "That every value is fully random", "No real personal data, valid formats"],
      "correct": 3,
      "explanation": "Privacy and validity."
    },
    {
      "section": "Where AI helps, and what you must verify",
      "question": "What must you verify in AI analysis summaries?",
      "options": ["Only that the tone is professional", "Nothing — summaries are reliable", "That it fits the word count", "Every figure matches the data"],
      "correct": 3,
      "explanation": "No invented numbers."
    },
    {
      "section": "Where AI helps, and what you must verify",
      "question": "How do you confirm an AI-suggested root cause?",
      "options": ["Evidence, then a fix and retest", "Trust it if it sounds confident", "Ask a second AI to confirm it", "Ignore it and pick your own"],
      "correct": 0,
      "explanation": "Proof."
    },
    {
      "section": "Where AI helps, and what you must verify",
      "question": "What must you check in AI-drafted reports?",
      "options": ["Nothing — reports are low risk", "Only that the length is right", "Only the heading structure", "Tone, accuracy, no invented facts"],
      "correct": 3,
      "explanation": "Editorial check."
    },
    {
      "section": "Where AI helps, and what you must verify",
      "question": "During execution, what can AI do?",
      "options": ["Rewrite slow parts of the app live", "Provision more servers on its own", "Watch metrics and stop runaway tests", "Approve the release by itself"],
      "correct": 2,
      "explanation": "Monitoring assist."
    },
    {
      "section": "Where AI helps, and what you must verify",
      "question": "AI says the bottleneck is the database. What next?",
      "options": ["Rewrite the queries it blamed, then redeploy", "Check DB metrics and traces, then prove it with a fix", "Accept it and close the investigation as done", "Add users until the database visibly falls over"],
      "correct": 1,
      "explanation": "Verify."
    },
    {
      "section": "The ML ideas behind it",
      "question": "Anomaly detection on time series uses what?",
      "options": [
        "A baseline plus deviation",
        "Random guesses",
        "A fixed list of URLs",
        "CSS rules"
      ],
      "correct": 0,
      "explanation": "Statistical idea."
    },
    {
      "section": "The ML ideas behind it",
      "question": "Which ML idea predicts future capacity needs?",
      "options": [
        "Clustering CSS",
        "Forecasting from trends",
        "Sorting logs alphabetically",
        "Thread dumps"
      ],
      "correct": 1,
      "explanation": "Capacity planning."
    },
    {
      "section": "The ML ideas behind it",
      "question": "Clustering logs helps find what?",
      "options": [
        "Faster CPUs",
        "Heap size",
        "Test users",
        "New error patterns"
      ],
      "correct": 3,
      "explanation": "Grouping similar logs."
    },
    {
      "section": "The ML ideas behind it",
      "question": "Which APM features already use these ideas?",
      "options": ["The JMeter Summary Report", "Dynatrace Davis and Datadog Watchdog", "VisualVM and its sampler plugins", "Lighthouse performance audits"],
      "correct": 1,
      "explanation": "Built-in AI."
    },
    {
      "section": "Prompting well for performance work",
      "question": "What context should you give an AI for analysis?",
      "options": ["App type, stack, NFRs, test type, load", "Just \"analyse this\" so it isn't biased", "The raw JTL only, with no other details", "Your login so it can pull data itself"],
      "correct": 0,
      "explanation": "Context matters."
    },
    {
      "section": "Prompting well for performance work",
      "question": "What should you paste: data or screenshots?",
      "options": ["Data, e.g. statistics.json", "Only report screenshots", "Nothing — just describe it", "A screen recording"],
      "correct": 0,
      "explanation": "Machine-readable."
    },
    {
      "section": "Prompting well for performance work",
      "question": "Why ask for structured output like a table?",
      "options": [
        "Easier to verify and use",
        "To make it longer",
        "AI requires it",
        "To hide errors"
      ],
      "correct": 0,
      "explanation": "Structure."
    },
    {
      "section": "Prompting well for performance work",
      "question": "Why ask the AI to show its working and uncertainty?",
      "options": ["To check reasoning and spot guesses", "To make the answer take longer", "Because the law requires it", "To get shorter, cleaner answers"],
      "correct": 0,
      "explanation": "Transparency."
    },
    {
      "section": "Prompting well for performance work",
      "question": "What must never be pasted into public AI tools?",
      "options": ["Anonymised metric summaries", "Public product documentation", "Secrets, tokens or customer data", "Your question about the results"],
      "correct": 2,
      "explanation": "Data protection."
    },
    {
      "section": "Prompting well for performance work",
      "question": "Before sharing data with AI you should?",
      "options": [
        "Encrypt it with a password in the prompt",
        "Mask it and follow company AI policy",
        "Share everything",
        "Post it publicly"
      ],
      "correct": 1,
      "explanation": "Policy."
    },
    {
      "section": "Prompting well for performance work",
      "question": "In the prompt template, what is task 4?",
      "options": ["Write the test code", "Say what the data can't tell us", "Recommend server purchases", "Delete the outliers first"],
      "correct": 1,
      "explanation": "Limits of data."
    },
    {
      "section": "Prompting well for performance work",
      "question": "The template asks the AI to explain the knee with what?",
      "options": [
        "Moore's Law",
        "Pareto principle",
        "Ohm's Law",
        "Little's Law"
      ],
      "correct": 3,
      "explanation": "Capacity reasoning."
    },
    {
      "section": "AI agents and guardrails",
      "question": "What makes an agent different from a chat assistant?",
      "options": [
        "It only answers questions",
        "It has no model",
        "It calls tools in a loop and acts",
        "It runs offline only"
      ],
      "correct": 2,
      "explanation": "Tool use."
    },
    {
      "section": "AI agents and guardrails",
      "question": "What might a performance agent do when p95 jumps?",
      "options": ["Drop and rebuild the database", "Approve the release on its own", "Shut down monitoring to save cost", "Take a thread dump and draft an RCA"],
      "correct": 3,
      "explanation": "Example action."
    },
    {
      "section": "AI agents and guardrails",
      "question": "Building blocks of an agent?",
      "options": ["Only a chat interface for engineers", "Only a database of past test results", "An LLM API, tools, a bounded loop, logs", "Only JMeter with an AI listener plugin"],
      "correct": 2,
      "explanation": "Components."
    },
    {
      "section": "AI agents and guardrails",
      "question": "What is MCP?",
      "options": ["Model Context Protocol for tools", "A JMeter plugin for AI prompts", "A garbage collection algorithm", "A CSS framework for dashboards"],
      "correct": 0,
      "explanation": "Tool integration."
    },
    {
      "section": "AI agents and guardrails",
      "question": "Which guardrail is required before any change to systems?",
      "options": [
        "None",
        "A bigger heap",
        "More users",
        "Human approval"
      ],
      "correct": 3,
      "explanation": "Human in the loop."
    },
    {
      "section": "AI agents and guardrails",
      "question": "Why use read-only credentials where possible?",
      "options": ["It limits damage if it misbehaves", "It makes queries run faster", "JMeter requires read-only access", "There's no real reason to"],
      "correct": 0,
      "explanation": "Least privilege."
    },
    {
      "section": "AI agents and guardrails",
      "question": "Which hard limits should an agent that starts tests have?",
      "options": ["A minimum JVM heap size", "A maximum report font size", "Maximum users and duration", "No limits, to save time"],
      "correct": 2,
      "explanation": "Safety caps."
    },
    {
      "section": "AI agents and guardrails",
      "question": "Why keep full audit logs of agent actions?",
      "options": ["To fill disk space on purpose", "To make the agent run faster", "Because HTTP requires it", "To trace everything it did"],
      "correct": 3,
      "explanation": "Accountability."
    },
    {
      "section": "AI agents and guardrails",
      "question": "How should AI output be treated?",
      "options": ["As the final, trusted answer", "As a junior teammate's draft", "As useless noise to ignore", "As a binding legal document"],
      "correct": 1,
      "explanation": "Verify it."
    },
    {
      "section": "AI agents and guardrails",
      "question": "Biggest risk of AI in performance work?",
      "options": [
        "Too much accuracy",
        "Slow typing",
        "Confidently wrong numbers",
        "Too many tests"
      ],
      "correct": 2,
      "explanation": "Hallucination."
    },
    {
      "section": "Groovy: call an LLM from a pipeline step",
      "question": "Where does the snippet get the API key?",
      "options": [
        "Hard-coded in the script",
        "The HTML report",
        "An environment variable",
        "A comment"
      ],
      "correct": 2,
      "explanation": "Never hard-code keys."
    },
    {
      "section": "Groovy: call an LLM from a pipeline step",
      "question": "Which file does the snippet summarize?",
      "options": ["jmeter.log", "gc.log", "users.csv", "statistics.json"],
      "correct": 3,
      "explanation": "Results stats."
    },
    {
      "section": "Groovy: call an LLM from a pipeline step",
      "question": "Why might you need to adjust headers and body shape?",
      "options": ["Each LLM provider's API differs", "JMeter rewrites them per run", "Groovy requires a fixed shape", "There's no reason to change them"],
      "correct": 0,
      "explanation": "Provider docs."
    },
    {
      "section": "Groovy: a simple anomaly flag without AI",
      "question": "What threshold flags an anomaly in the snippet?",
      "options": ["Any response over 1 ms", "Anything below the mean", "Exactly the mean value", "Over 3 std devs above the mean"],
      "correct": 3,
      "explanation": "3 sigma."
    },
    {
      "section": "Groovy: a simple anomaly flag without AI",
      "question": "Why wait for more than 30 samples?",
      "options": ["To save memory on the agent", "It's a hard JMeter limit", "There's no particular reason", "So mean and deviation mean something"],
      "correct": 3,
      "explanation": "Warm-up."
    },
    {
      "section": "Groovy: a simple anomaly flag without AI",
      "question": "Why build a non-AI anomaly baseline?",
      "options": ["AI can't detect anomalies at all", "It's required by the course", "To check AI against a simple method", "To slow the tests down"],
      "correct": 2,
      "explanation": "Baseline."
    },
    {
      "section": "Hands-on lab: AI-driven end-to-end mini project",
      "question": "In the modelling step, how many numbers do you check yourself?",
      "options": [
        "Two",
        "None",
        "All of them by AI",
        "Only the total"
      ],
      "correct": 0,
      "explanation": "Spot-check."
    },
    {
      "section": "Hands-on lab: AI-driven end-to-end mini project",
      "question": "Which file is exported for the scripting step?",
      "options": ["A heap dump of the app", "A HAR file from DevTools", "A GC log from the JVM", "The HTML report folder"],
      "correct": 1,
      "explanation": "Browser traffic."
    },
    {
      "section": "Hands-on lab: AI-driven end-to-end mini project",
      "question": "What limit does the stretch agent have?",
      "options": ["It can scale to unlimited users", "It always runs exactly 1,000 users", "It's not allowed to use JMeter", "It never runs above 50 users"],
      "correct": 3,
      "explanation": "Hard limit."
    },
    {
      "section": "Hands-on lab: AI-driven end-to-end mini project",
      "question": "What does the reflection cover?",
      "options": ["Where AI helped, erred, and what caught it", "Only how much the AI tools cost to run", "Only screenshots of every AI conversation", "Only which prompts produced the best text"],
      "correct": 0,
      "explanation": "Learning."
    },
    {
      "section": "Hands-on lab: AI-driven end-to-end mini project",
      "question": "For the RCA step, what do you paste?",
      "options": ["The full heap dump, so nothing is missed", "Three trimmed thread dumps from /lock", "The full JTL with every sample row", "The app's database connection strings"],
      "correct": 1,
      "explanation": "Trimmed data."
    },
    {
      "section": "Interview questions",
      "question": "How do you use AI in performance testing?",
      "options": ["To replace engineers on the team", "For drafts, checking every number", "Never, as it's too risky", "Only for writing emails"],
      "correct": 1,
      "explanation": "Balanced answer."
    },
    {
      "section": "Interview questions",
      "question": "Risks of AI in this field?",
      "options": ["Confident wrong numbers, leaks, over-trust", "None — the tools are mature and reliable", "Mostly that it's too slow for real runs", "Mostly that its licences are expensive"],
      "correct": 0,
      "explanation": "Risks."
    },
    {
      "section": "Interview questions",
      "question": "Describe an AI agent for performance engineering.",
      "options": ["An LLM with tools, run in a bounded loop with approvals and logs", "A chat window that answers performance questions on request", "A JMeter listener that summarises each run as it finishes", "A database trigger that fires when response times go up"],
      "correct": 0,
      "explanation": "Agent design."
    },
    {
      "section": "Where AI helps, and what you must verify",
      "question": "Can AI convert OpenAPI specs into JMeter steps?",
      "options": ["No — it can't read OpenAPI", "Yes, perfectly with no checks", "Only for SOAP-based services", "Yes, but verify it runs clean"],
      "correct": 3,
      "explanation": "Draft scripts."
    },
    {
      "section": "AI agents and guardrails",
      "question": "Which environments need extra care before an agent runs tests?",
      "options": [
        "Shared environments",
        "A local laptop only",
        "None",
        "Only production databases offline"
      ],
      "correct": 0,
      "explanation": "Approval needed."
    },
    {
      "section": "Prompting well for performance work",
      "question": "Why say 'You are a senior performance engineer' in a prompt?",
      "options": ["It's required prompt syntax", "It sets the role and depth", "It makes the AI respond faster", "It has no effect at all"],
      "correct": 1,
      "explanation": "Role framing."
    },
    {
      "section": "The ML ideas behind it",
      "question": "What is a baseline in anomaly detection?",
      "options": [
        "The maximum value",
        "Expected normal behaviour",
        "The test start time",
        "The number of users"
      ],
      "correct": 1,
      "explanation": "Normal range."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Where AI helps, and what you must verify","question":"You spot-check the AI's workload summary against the raw log. Which AI figure does not hold up?","options":["The total of 54,000 requests","The average rate of 25 requests per second","The 60% search share","None; both spot checks match the summary"],"correct":1,"explanation":"54,000 requests in 3,600 seconds is 15 per second, not 25. The total matches and 32,400 / 54,000 is 60%. This is why the lesson says to check the numbers against the raw logs.","code":"AI summary of the peak hour (12:00 to 13:00)\n  total requests          54,000\n  average rate            25 requests per second\n  search share of traffic 60%\nSpot checks on the raw log\n  count of 12:00-12:59 lines (grep -c)       54000\n  count of 'GET /search' in those lines      32400"},
    {"section":"Where AI helps, and what you must verify","question":"An AI converted a HAR file into this script. What does the 1-user run show?","options":["Correlation is incomplete: csrf is hard-coded","The script is fine; 403 is normal for one user","The test data CSV has invalid formats","The server needs more threads for checkout"],"correct":0,"explanation":"For AI-converted scripts the lesson says to verify that correlation is complete and the script runs 1 user clean. A token copied from the recording is stale, so the server rejects it.","code":"1-user debug run of the AI-converted checkout script\n01_Home        200\n02_Login       200\n03_AddToCart   403   body: \"invalid csrf token\"\n04_Checkout    403\nrequest 03 sends csrf=7f3a9c, copied as-is from the HAR file"},
    {"section":"Where AI helps, and what you must verify","question":"Which two checks does this AI-generated test data fail?","options":["Real personal data, and an invalid date format","Values are not random enough, and rows are too short","The file has too few rows, and emails are too long","Card digits repeat, and the header row is missing"],"correct":0,"explanation":"For test data the lesson says to verify there is no real personal data and that formats are valid. Row u002 is a real customer, and 30 February is not a valid date.","code":"user_id,email,card_last4,date_of_birth\nu001,test.user001@example.test,4242,1991-04-12\nu002,maria.k.lopez@gmail.com,1881,1988-11-03\nu003,test.user003@example.test,4242,1990-02-30\n(note: row u002 was copied from the production customer export)"},
    {"section":"Where AI helps, and what you must verify","question":"What is wrong with this AI-drafted executive summary?","options":["The tone is too formal for an executive summary","It is too short; summaries need at least a page","Its figures do not match the data, so facts are invented","Nothing; drafts are allowed to round the numbers"],"correct":2,"explanation":"For reports the lesson says to verify tone, accuracy and that no facts are invented. Checkout broke the NFR at 150 users and the run never got near 2,000 TPS.","code":"AI draft:\n  \"All transactions met the p95 < 1500 ms NFR at 150 users.\n   The database was the bottleneck at 2,000 TPS.\"\nYour verified results table:\n  checkout p95 at 150 users = 2,140 ms\n  peak throughput           = 410 TPS"},
    {"section":"Where AI helps, and what you must verify","question":"An AI monitor stopped a planned 8-hour soak test after 4 minutes with \"anomaly: CPU above 20%\". What should you verify?","options":["That the AI has the latest model version","That the soak test had enough users","That the HTML report was generated","That the anomaly thresholds are sensible"],"correct":3,"explanation":"During execution AI watches metrics, flags anomalies and stops runaway tests, but you must verify the thresholds are sensible. 20% CPU is normal under load, so the stop was a false alarm."},
    {"section":"The ML ideas behind it","question":"Anomaly detection on this time series would flag which hour?","options":["09","10","11","12"],"correct":2,"explanation":"Anomaly detection compares each value with a baseline plus a normal deviation. Only 11:00, at 910 ms, is far outside its usual 460 ms give or take 30.","code":"hour   usual p95 (last 4 weeks)   today's p95\n09     420 ms, give or take 30    435 ms\n10     450 ms, give or take 35    470 ms\n11     460 ms, give or take 30    910 ms\n12     480 ms, give or take 40    500 ms"},
    {"section":"The ML ideas behind it","question":"Which ML idea produced this, and what stands out?","options":["Clustering; C3 is a new error pattern from today","Forecasting; C1 will keep growing next month","Clustering; C1 is the biggest, so it is the new one","Anomaly detection; C2 is above its baseline"],"correct":0,"explanation":"Clustering logs groups similar messages so that new error patterns stand out. C3 is small but first appeared today, which is exactly what clustering is used to find.","code":"cluster  count   sample message                                   first seen\nC1       8,210   Timeout calling payment-api after 5000 ms        3 weeks ago\nC2       2,004   Order not found: id=<n>                          3 weeks ago\nC3          37   NullPointerException in CouponService.apply      today 10:42\n(clusters built from 10,251 error log lines)"},
    {"section":"The ML ideas behind it","question":"If the trend continues, in which month does the peak reach the tested knee?","options":["May","June","July","September"],"correct":2,"explanation":"Forecasting capacity from trends: peak grows by 30 TPS a month, so May 320, June 350 and July 380, the tested knee.","code":"month   peak TPS\nJan     200\nFeb     230\nMar     260\nApr     290\ntested capacity (knee): 380 TPS"},
    {"section":"The ML ideas behind it","question":"A team wants an alert when tonight's p95 is far from its usual level for that hour. Which ML idea fits?","options":["Forecasting capacity from trends","Clustering logs into error patterns","A regular expression extractor","Anomaly detection: a baseline plus deviation"],"correct":3,"explanation":"Comparing a value with its usual level and how far it may normally vary is anomaly detection on a time series. Forecasting looks ahead, and clustering groups log lines."},
    {"section":"The ML ideas behind it","question":"Which statement about the ML ideas in the lesson is false?","options":["Anomaly detection compares values to a baseline plus deviation","Forecasting projects future capacity from trends","Dynatrace Davis and Datadog Watchdog already use these ideas","Clustering logs is how capacity is forecast"],"correct":3,"explanation":"Clustering groups logs to find new error patterns; forecasting capacity uses trends. The other three statements are straight from the lesson."},
    {"section":"Prompting well for performance work","question":"What does the lesson's prompting guidance say this prompt is missing?","options":["Context and NFRs, and data instead of a screenshot","A request to answer in fewer words","A request to use a newer AI model","The full heap dump so the AI has every detail"],"correct":0,"explanation":"Give context (app type, stack, NFRs, test type, load profile) and give data such as statistics.json, not screenshots. Without NFRs, \"fast enough\" has no answer.","code":"The whole prompt sent to the AI tool\n\"Here is a screenshot of our Grafana dashboard.\n Is the app fast enough?\"\nAttachment: grafana.png\n(no other text or files were sent)"},
    {"section":"Prompting well for performance work","question":"What must be done before this is pasted into a public AI tool?","options":["Nothing; context and data are exactly what it needs","Remove the NFRs, which are company secrets","Replace statistics.json with dashboard screenshots","Remove or mask the password and the bearer token"],"correct":3,"explanation":"Never paste secrets or tokens into public AI tools; mask first and follow your company's AI policy. The statistics and NFRs are the useful part.","code":"Context: Spring Boot shop, NFR p95 < 1500 ms, step load 25/50/100 users\nData: statistics.json for each step (pasted below)\nNotes from the app config:\n  jdbc:postgresql://db.prod:5432/shop?user=app&password=Xy7!pq\n  Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.e30.Zm9v"},
    {"section":"Prompting well for performance work","question":"Compared with task 3 of the lesson's prompt template, what is missing from this reply?","options":["A table of transactions breaking the NFRs","The knee in users and TPS","A larger number of hypotheses","The evidence for each one and the next check"],"correct":3,"explanation":"Task 3 asks for the top 3 bottleneck hypotheses, each with the evidence for it and the next check. Bare guesses cannot be verified.","code":"AI reply to task 3 (top 3 bottleneck hypotheses):\n1. The database is slow.\n2. The JVM needs more memory.\n3. The network might be congested.\n(end of reply)"},
    {"section":"Prompting well for performance work","question":"Which check catches the error in the AI's claim?","options":["None; 150 users has the highest p95, so it is right","p95 at 150 users is 1,900 ms, not 4,300 ms","TPS is highest at 100 users (160), not at 150","TPS at 150 users is 62, so the test failed early"],"correct":2,"explanation":"Verify every figure the AI quotes against the data: TPS is 160 at 100 users and 158 at 150, so it does not peak at 150. Response time climbs while TPS stops rising after 100 users.","code":"users  TPS   p95\n25     62    410 ms\n50     121   480 ms\n100    160   1,900 ms\n150    158   4,300 ms\nAI: \"Throughput peaks at 150 users, so that is the knee.\""},
    {"section":"Prompting well for performance work","question":"For help reading a thread problem, what does the lesson say to give the AI?","options":["A thread dump section, pasted as text","A screenshot of the VisualVM threads tab","The full heap dump file of the app","A photo of the Grafana screen"],"correct":0,"explanation":"Give data, not screenshots: paste statistics.json, a CSV extract or a thread dump section. Full heap dumps must never go into public AI tools."},
    {"section":"AI agents and guardrails","question":"Which guardrails did this agent run break?","options":["No human approval, and no hard limit on users","Only that it read a file it should not open","Only that it queried Prometheus too often","None; every step was logged, so it is fine"],"correct":0,"explanation":"Tests against shared environments and any change to systems need human approval first, and agents need hard limits on users and duration. Logging alone is not enough.","code":"step 1  run_jmeter(users=50, minutes=10, env=staging-shared)    approved_by: none\nstep 2  read_file(report/statistics.json)\nstep 3  query_prometheus(p95)\nstep 4  run_jmeter(users=400, minutes=60, env=staging-shared)   approved_by: none\nstep 5  restart_service(orders)                                 approved_by: none"},
    {"section":"AI agents and guardrails","question":"Which two settings break the lesson's guardrails?","options":["max_users and max_duration_minutes","The read-write credentials and audit_log: off","max_loop_steps and the list of tools","take_thread_dump and max_users"],"correct":1,"explanation":"Guardrails include read-only credentials where possible and full audit logs. The user, duration and loop limits are exactly the hard limits the lesson asks for.","code":"agent:\n  tools: [run_jmeter, read_file, query_prometheus, take_thread_dump]\n  credentials: prometheus-admin      # read-write\n  max_users: 50\n  max_duration_minutes: 30\n  max_loop_steps: 20\n  audit_log: off"},
    {"section":"AI agents and guardrails","question":"Which building block of an agent is missing from this loop?","options":["An LLM API to choose the next action","Tool definitions the model can call","A list that stores what happened so far","A loop limit and a log of each action"],"correct":3,"explanation":"The building blocks are an LLM API, tool definitions, a loop with limits and logs of every action. This loop runs forever and records nothing outside memory.","code":"history = [task]\nwhile True:\n    action = llm.next_action(history)\n    result = tools.run(action)\n    history.append(result)"},
    {"section":"AI agents and guardrails","question":"Which of these is NOT a tool the lesson lists for a performance agent?","options":["Run JMeter","Read a file","Query metrics","Approve a release"],"correct":3,"explanation":"The lesson's tool examples are run JMeter, read a file and query metrics. Approvals stay with humans, never with the agent."},
    {"section":"AI agents and guardrails","question":"An agent sees pool waits on staging and proposes raising the Hikari pool size. What should happen next?","options":["A human reviews and approves the change first","The agent applies it, since it is only staging","The agent applies it, then logs it for review","The agent restarts the app to test the idea"],"correct":0,"explanation":"Human approval is required before any change to systems. The agent can propose the change and the evidence; a person decides."},
    {"section":"Groovy: call an LLM from a pipeline step","question":"What is wrong with this change to the lesson's script?","options":["The URL should be hard-coded in the script too","The method should be GET, as it only reads a reply","The API key is hard-coded instead of read from env","Content-Type must be text/plain for a prompt body"],"correct":2,"explanation":"The lesson's script reads the key from an environment variable and never hard-codes it. A key in the code ends up in Git and in anyone's copy of the script.","code":"import groovy.json.JsonOutput\ndef conn = new URL(System.getenv(\"LLM_API_URL\")).openConnection()\nconn.setRequestMethod(\"POST\")\nconn.setDoOutput(true)\nconn.setRequestProperty(\"Content-Type\", \"application/json\")\nconn.setRequestProperty(\"Authorization\", \"Bearer sk-live-8f2a61c9d0\")"},
    {"section":"Groovy: call an LLM from a pipeline step","question":"What does this print?","options":["{\"model\":\"perf-model\",\"max_tokens\":\"800\",\"messages\":{\"role\":\"user\",\"content\":\"Summarize\"}}","{\"model\":\"perf-model\",\"max_tokens\":800,\"messages\":[[\"role\",\"user\"],[\"content\",\"Summarize\"]]}","{\"model\":\"perf-model\",\"max_tokens\":800,\"messages\":[{\"role\":\"user\",\"content\":\"Summarize\"}]}","[model:perf-model, max_tokens:800, messages:[[role:user, content:Summarize]]]"],"correct":2,"explanation":"A Groovy map becomes a JSON object and a list becomes an array, so messages is an array holding one object. Numbers stay numbers, and toJson returns JSON text, not Groovy map syntax.","code":"import groovy.json.JsonOutput\ndef payload = JsonOutput.toJson([\n    model: \"perf-model\",\n    max_tokens: 800,\n    messages: [[role: \"user\", content: \"Summarize\"]]\n])\nprintln payload"},
    {"section":"Groovy: call an LLM from a pipeline step","question":"LLM_MODEL is not set in the CI job. What does this print?","options":["{\"max_tokens\":800}","{\"model\":null,\"max_tokens\":800}","{\"model\":\"\",\"max_tokens\":800}","{\"model\":\"LLM_MODEL\",\"max_tokens\":800}"],"correct":1,"explanation":"System.getenv returns null for a missing variable and toJson writes it as null, so the request goes out with no model and the provider rejects it. Check the variables before calling.","code":"import groovy.json.JsonOutput\n// LLM_MODEL is not defined in this job's environment\ndef payload = JsonOutput.toJson([\n    model: System.getenv(\"LLM_MODEL\"),\n    max_tokens: 800\n])\nprintln payload"},
    {"section":"Groovy: call an LLM from a pipeline step","question":"What does the last line of the lesson's script print?","options":["The statistics.json file that was sent","Only the HTTP status code of the call","The payload, to confirm what was sent","The provider's reply, parsed from its JSON"],"correct":3,"explanation":"The payload is written to the output stream, then JsonSlurper parses the response from the input stream and println shows that parsed reply.","code":"import groovy.json.JsonSlurper\n// conn is the HTTP connection to LLM_API_URL\nconn.setRequestProperty(\"Content-Type\", \"application/json\")\nconn.setRequestProperty(\"Authorization\", \"Bearer \" + System.getenv(\"LLM_API_KEY\"))\nconn.outputStream.withWriter { it << payload }\nprintln new JsonSlurper().parse(conn.inputStream)"},
    {"section":"Groovy: call an LLM from a pipeline step","question":"What is the problem with this debug line in a CI step?","options":["Nothing; the key comes from an environment variable","It calls the API twice, so costs double","It writes the secret key into the build log","getenv cannot be used inside a string"],"correct":2,"explanation":"Reading the key from the environment is right, but printing it puts the secret in the CI log. Keys must never be exposed, in code or in logs.","code":"import groovy.json.JsonOutput\ndef url = System.getenv(\"LLM_API_URL\")\ndef key = System.getenv(\"LLM_API_KEY\")\nprintln \"Calling ${url} with key ${key}\"\ndef conn = new URL(url).openConnection()\n// the CI build log is visible to the whole company"},
    {"section":"Groovy: a simple anomaly flag without AI","question":"After 40 samples this label has a mean of 400 ms and a standard deviation of about 10 ms. Which next sample logs a warning?","options":["415 ms","425 ms","430 ms","480 ms"],"correct":3,"explanation":"The flag needs more than 3 standard deviations above the mean, about 400 + 3 x 10 = 430 ms (a bit higher, since the new sample is added first). Only 480 ms is above it.","code":"// stats for label 02_Search: n = 40, mean = 400 ms, sd about 10 ms\ns.n++; double d = x - s.mean; s.mean += d / s.n; s.m2 += d * (x - s.mean)\nif (s.n > 30) {\n    double sd = Math.sqrt(s.m2 / (s.n - 1))\n    if (x > s.mean + 3 * sd) log.warn(\"Anomaly: ${prev.getSampleLabel()} ${x} ms\")\n}"},
    {"section":"Groovy: a simple anomaly flag without AI","question":"The first 19 samples of a label are about 400 ms and sample 20 takes 5,000 ms. What does the listener log?","options":["Nothing, because there are only 20 samples so far","A warning, as 5,000 ms is far above the mean","A warning, then the stats reset to zero","An error, because sd cannot be computed yet"],"correct":0,"explanation":"The check only runs when n is over 30, so that the mean and deviation mean something. With 20 samples nothing is logged, however big the spike.","code":"s.n++; double d = x - s.mean; s.mean += d / s.n; s.m2 += d * (x - s.mean)\nprops.put(key, s)\nif (s.n > 30) {\n    double sd = Math.sqrt(s.m2 / (s.n - 1))\n    if (x > s.mean + 3 * sd) log.warn(\"Anomaly: ${prev.getSampleLabel()} ${x} ms\")\n}"},
    {"section":"Groovy: a simple anomaly flag without AI","question":"A 900 ms 02_Search sample logs no warning, although 01_Home averages 120 ms. Why?","options":["The listener only checks the first label","The stats are kept per label; Search's mean is 880 ms","900 ms is under the default JMeter timeout","props is cleared after every sample"],"correct":1,"explanation":"The key includes the sample label, so each label has its own mean and deviation. 900 ms is normal for 02_Search, well within 880 + 3 x 20.","code":"def key = \"stats_\" + prev.getSampleLabel()\ndef s = props.get(key) ?: [n: 0, mean: 0d, m2: 0d]\ndouble x = prev.getTime()\n// 01_Home:   50 samples, mean 120 ms\n// 02_Search: 50 samples, mean 880 ms, sd about 20 ms"},
    {"section":"Groovy: a simple anomaly flag without AI","question":"Where does this listener keep its running statistics between samples?","options":["In a CSV file written after each sample","In the JTL results file, one row per label","In a local variable that resets per sample","In props, under a key built from the label"],"correct":3,"explanation":"The map with n, mean and m2 is stored in props under \"stats_\" plus the sample label, so it survives from one sample to the next.","code":"def key = \"stats_\" + prev.getSampleLabel()\ndef s = props.get(key) ?: [n: 0, mean: 0d, m2: 0d]\ndouble x = prev.getTime()\ns.n++; double d = x - s.mean; s.mean += d / s.n; s.m2 += d * (x - s.mean)\nprops.put(key, s)"},
    {"section":"Groovy: a simple anomaly flag without AI","question":"What does sd hold in this snippet?","options":["The standard deviation of response time","The mean response time of the label","The 95th percentile of response time","The error rate of the label"],"correct":0,"explanation":"m2 is the running sum of squared differences from the mean; dividing by n - 1 and taking the square root gives the standard deviation, as the comment says.","code":"// Rolling mean and std dev of response time per label\ns.n++; double d = x - s.mean; s.mean += d / s.n; s.m2 += d * (x - s.mean)\nprops.put(key, s)\nif (s.n > 30) {\n    double sd = Math.sqrt(s.m2 / (s.n - 1))\n}"},
    {"section":"Hands-on lab: AI-driven end-to-end mini project","question":"The AI said \"peak hour 13:00 with 9,120 requests\". What does your check show?","options":["The AI is right on both the hour and the count","The hour is right but the count is 7,400","The count is right but the peak hour is 12:00","Both are wrong; the peak is 11:00 with 6,010"],"correct":2,"explanation":"The busiest hour is 12 with 9,120 requests; 13:00 had 7,400. Checking two of the numbers yourself is exactly step 1 of the lab.","code":"$ awk '{print $4}' access.log | cut -c14-15 | sort | uniq -c | sort -rn | head -3\n   9120 12\n   7400 13\n   6010 11\n# column 4 looks like [12/Dec/2026:12:03:11"},
    {"section":"Hands-on lab: AI-driven end-to-end mini project","question":"An AI wrote this JSR223 Assertion. What happens on the response {\"status\":\"OK\"}?","options":["The sample passes, as the status is OK","The sample fails with \"Unexpected status: OK\"","The script throws an error parsing the JSON","The assertion is skipped for JSON responses"],"correct":1,"explanation":"The condition is inverted: it fails the sample exactly when the status is OK. This is why the lab says to review AI scripts line by line and run them.","code":"import groovy.json.JsonSlurper\ndef json = new JsonSlurper().parseText(prev.getResponseDataAsString())\nif (json.status == \"OK\") {\n    AssertionResult.setFailure(true)\n    AssertionResult.setFailureMessage(\"Unexpected status: ${json.status}\")\n}"},
    {"section":"Hands-on lab: AI-driven end-to-end mini project","question":"What breaks the rule for the stretch-goal agent?","options":["It runs JMeter in CLI mode with -n","It reads the user count from the command line","It writes results to out.jtl","It allows up to 500 users instead of at most 50"],"correct":3,"explanation":"The lab's agent must never run above 50 users. The check here lets anything up to 500 through.","code":"import subprocess, sys\nusers = int(sys.argv[1])\nif users > 500:\n    raise SystemExit(\"too many users\")\nsubprocess.run([\"jmeter\", \"-n\", \"-t\", \"plan.jmx\", f\"-Jusers={users}\", \"-l\", \"out.jtl\"])"},
    {"section":"Hands-on lab: AI-driven end-to-end mini project","question":"Which dynamic value did the AI miss?","options":["expires, returned by /login","logo.png, loaded in step 5","sessionToken, from 1 and sent in 2","qty, sent in the checkout body"],"correct":2,"explanation":"sessionToken comes back from /login and is sent again as X-Session, so it must be correlated too. expires is not sent back, and qty is user input, not a server value.","code":"1  POST /login      response: {\"sessionToken\":\"a81f77\",\"expires\":3600}\n2  GET  /cart       request header  X-Session: a81f77\n3  GET  /checkout   response: <input name=\"csrf\" value=\"9d2c01\">\n4  POST /checkout   request body: csrf=9d2c01&qty=1\n5  GET  /static/logo.png\nAI: \"Only csrf (from 3, used in 4) needs correlation.\""},
    {"section":"Hands-on lab: AI-driven end-to-end mini project","question":"In step 6 of the lab, what is the AI's executive summary drafted from?","options":["The raw JTL, before any checks","Your verified numbers, then you edit it","The AI's own estimate of the results","The previous project's report"],"correct":1,"explanation":"Step 6 asks AI to draft the executive summary from your verified numbers, then you edit it."},
    {"section":"Interview questions","question":"Which risks from the lesson does this candidate's answer show?","options":["Only cost; public AI tools are expensive","Data leakage and over-trusting its output","Only speed; the report takes too long","None; this is the lesson's suggested use"],"correct":1,"explanation":"The lesson's risks are wrong numbers stated confidently, data leakage and over-trusting suggestions. Customer data must be masked and numbers verified.","code":"Interviewer: How do you use AI in performance testing?\nCandidate:   I paste the full JTL and our customer database export\n             into a public AI chatbot and send its report to the\n             client as it is. It is always right about the numbers.\n(end of answer)"},
    {"section":"Interview questions","question":"Which is NOT one of the AI risks the lesson names?","options":["Wrong numbers stated with confidence","Data leakage","Over-trusting its suggestions","Making the tests run slower"],"correct":3,"explanation":"The lesson's risks are wrong numbers stated confidently, data leakage and over-trusting suggestions. Nothing says AI slows the tests down."},
    {"section":"Interview questions","question":"An interviewer asks how you proved an AI-suggested GC bottleneck was real. Which answer fits the lesson?","options":["The AI was confident, so I reported it as found","GC logs showed it, and a retest after tuning improved","A second AI tool gave the same answer","I added users until the app ran out of memory"],"correct":1,"explanation":"AI suggests causes; you verify the cause with evidence and a retest. Confidence or a second AI opinion is not proof."},
    {"section":"Interview questions","question":"What would make this agent design match the lesson's answer?","options":["Hard limits, approvals for changes, and logs of every step","A faster model so the loop finishes sooner","More tools, such as deploying code changes","Running it only at night when nobody is watching"],"correct":0,"explanation":"The lesson's agent runs in a loop with hard limits and approvals and logs every step. \"Keep going until\", unapproved restarts and optional logs break all three.","code":"Interviewer: Describe an AI agent for performance engineering.\nCandidate:   It runs JMeter, reads Prometheus and thread dumps,\n             and keeps going until p95 is under 1.5 s.\n             It may restart services if needed. Logs are optional.\n(end of answer)"},
    {"section":"Interview questions","question":"In the lesson's interview answer, what does the agent produce at the end?","options":["A draft RCA","A signed-off release","A production config change","A final client invoice"],"correct":0,"explanation":"The agent runs tests and reads metrics and dumps within hard limits and approvals, producing a draft RCA and logging every step."},
  ] as SeedQuestion[]).map(retireAt([1,2,3,8,11,12,13,17,20,22,27,30,32,33,49])),
};
