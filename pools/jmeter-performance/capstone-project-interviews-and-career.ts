import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "capstone-project-interviews-and-career",
  "idPrefix": "jm.capstone",
  "questions": ([
    {
      "section": "Capstone: performance engineering of a shop",
      "question": "What practice app does the capstone use?",
      "options": ["Your practice app with bad endpoints", "A production banking system", "A competitor's public website", "No app — only mock responses"],
      "correct": 0,
      "explanation": "Lab app."
    },
    {
      "section": "Capstone: performance engineering of a shop",
      "question": "Which runs must the capstone include?",
      "options": ["Only a single smoke test at 1 user", "Only a spike test at peak load", "Load, step stress and a 1-hour soak", "A load test only, with no soak run"],
      "correct": 2,
      "explanation": "Test runs."
    },
    {
      "section": "Capstone: performance engineering of a shop",
      "question": "How many RCAs with evidence does the capstone require?",
      "options": [
        "One",
        "Two",
        "Five",
        "None"
      ],
      "correct": 1,
      "explanation": "Thread dump and heap/GC."
    },
    {
      "section": "Capstone: performance engineering of a shop",
      "question": "What should each RCA include?",
      "options": [
        "Before and after numbers",
        "Only opinions",
        "Only screenshots",
        "Only code"
      ],
      "correct": 0,
      "explanation": "Evidence of improvement."
    },
    {
      "section": "Capstone: performance engineering of a shop",
      "question": "Where can the distributed run happen if you skip the cloud?",
      "options": [
        "Nowhere",
        "Docker containers",
        "On paper",
        "In the GUI"
      ],
      "correct": 1,
      "explanation": "Alternative."
    },
    {
      "section": "Capstone: performance engineering of a shop",
      "question": "Which client-side deliverable is required?",
      "options": ["A heap dump taken from the app", "A custom JMeter plugin for the UI", "Lighthouse before and after a fix", "A WebPageTest run with no changes"],
      "correct": 2,
      "explanation": "Client side."
    },
    {
      "section": "Capstone: performance engineering of a shop",
      "question": "What must accompany the AI-assisted analysis?",
      "options": [
        "Nothing",
        "The API key",
        "A note on what you verified",
        "A screenshot of the prompt only"
      ],
      "correct": 2,
      "explanation": "Verification."
    },
    {
      "section": "Capstone: performance engineering of a shop",
      "question": "How long is the final report?",
      "options": [
        "50 pages",
        "One line",
        "2 to 4 pages",
        "No report"
      ],
      "correct": 2,
      "explanation": "Concise."
    },
    {
      "section": "Capstone: performance engineering of a shop",
      "question": "Where should all capstone deliverables live?",
      "options": [
        "A USB stick",
        "Your Git repo",
        "Email only",
        "Nowhere"
      ],
      "correct": 1,
      "explanation": "Portfolio."
    },
    {
      "section": "Capstone: performance engineering of a shop",
      "question": "Which pipeline deliverable is required?",
      "options": ["A manual run from the GUI", "No CI — runs stay local", "A smoke test with an NFR gate", "Only a nightly cron job"],
      "correct": 2,
      "explanation": "CI."
    },
    {
      "section": "Capstone: performance engineering of a shop",
      "question": "What does the README include?",
      "options": ["Screenshots and explanations", "Passwords for the test env", "Nothing — it's optional", "Only the licence text"],
      "correct": 0,
      "explanation": "Readable portfolio."
    },
    {
      "section": "Final report outline",
      "question": "What comes first in the final report?",
      "options": ["The appendix of raw result data", "The raw JMeter logs from each run", "The full test plan source code", "A 3–5 line summary with pass/fail"],
      "correct": 3,
      "explanation": "Lead with results."
    },
    {
      "section": "Final report outline",
      "question": "How should results be presented against NFRs?",
      "options": [
        "As a poem",
        "As raw JTL",
        "As a table",
        "Not at all"
      ],
      "correct": 2,
      "explanation": "Clear comparison."
    },
    {
      "section": "Final report outline",
      "question": "Where do graphs go?",
      "options": [
        "The title",
        "Nowhere",
        "An appendix",
        "The executive summary only"
      ],
      "correct": 2,
      "explanation": "Supporting detail."
    },
    {
      "section": "Final report outline",
      "question": "Which sections follow the results table?",
      "options": ["Bottlenecks, fixes, risks and advice", "Only acknowledgements and thanks", "Only a glossary of technical terms", "Only the raw JTL files attached"],
      "correct": 0,
      "explanation": "Report flow."
    },
    {
      "section": "Interview preparation",
      "question": "What does STAR stand for?",
      "options": [
        "Start, Test, Analyze, Report",
        "Scope, Time, Assets, Risk",
        "Script, Thread, Assert, Run",
        "Situation, Task, Action, Result"
      ],
      "correct": 3,
      "explanation": "Story format."
    },
    {
      "section": "Interview preparation",
      "question": "What should the Result in a STAR story include?",
      "options": [
        "A feeling",
        "A job title",
        "Nothing",
        "A number"
      ],
      "correct": 3,
      "explanation": "Quantified."
    },
    {
      "section": "Interview preparation",
      "question": "Example capstone story from the course?",
      "options": ["p95 checkout 4.2 s → 900 ms by fixing a lock", "Installed JMeter and recorded a script", "Used the GUI to run a quick test", "Read a blog post on performance"],
      "correct": 0,
      "explanation": "Concrete result."
    },
    {
      "section": "Interview preparation",
      "question": "How many stories should you prepare?",
      "options": [
        "One short story per topic",
        "None",
        "One for the whole career",
        "Only failures"
      ],
      "correct": 0,
      "explanation": "Coverage."
    },
    {
      "section": "Interview preparation",
      "question": "Average vs percentiles: which do you report and why?",
      "options": ["Averages, as they're simpler", "Neither — report the maximum", "Only the single maximum value", "Percentiles — averages hide outliers"],
      "correct": 3,
      "explanation": "Common question."
    },
    {
      "section": "Interview preparation",
      "question": "Thread dump vs heap dump: when do you take each?",
      "options": ["They're the same thing", "Heap for locks; thread for leaks", "Thread for leaks; heap for locks", "Thread for stuck threads; heap for memory"],
      "correct": 3,
      "explanation": "Different tools."
    },
    {
      "section": "Interview preparation",
      "question": "How do you know the load generator isn't the bottleneck?",
      "options": ["Watch its CPU, memory and network; CPU < ~70%", "Trust it — generators are rarely the limit", "Run in GUI mode to watch it directly", "Add more listeners to measure it"],
      "correct": 0,
      "explanation": "Generator health."
    },
    {
      "section": "Interview preparation",
      "question": "Why practise answers out loud?",
      "options": ["It's required in interviews", "It builds fluency for interviews", "To memorise word-for-word scripts", "There's no real reason to"],
      "correct": 1,
      "explanation": "Delivery."
    },
    {
      "section": "Scenario questions",
      "question": "Production is slow but tests passed. Possible reasons?",
      "options": ["Tests are always right; prod is wrong", "Users are misreporting the slowness", "Data, mix, caching, env, third parties", "Only the JMeter version differs"],
      "correct": 2,
      "explanation": "Gap analysis."
    },
    {
      "section": "Scenario questions",
      "question": "Error rate jumps to 30% at 200 users. First checks?",
      "options": ["Add more users to confirm", "Ignore errors and keep going", "Delete the test and restart", "Error codes, validity, logs, pools"],
      "correct": 3,
      "explanation": "Diagnose."
    },
    {
      "section": "Scenario questions",
      "question": "Why can production data volume differ from test?",
      "options": ["They're always identical", "Test DBs are often far smaller", "Production has no data", "Tests use more data"],
      "correct": 1,
      "explanation": "Volume effect."
    },
    {
      "section": "Scenario questions",
      "question": "How can caching make tests look better than production?",
      "options": ["Repeated requests hit warm caches", "Caching slows tests down", "Caches don't exist in tests", "It has no effect at all"],
      "correct": 0,
      "explanation": "Unrealistic data."
    },
    {
      "section": "Resume and job search",
      "question": "How should resume bullets be written?",
      "options": [
        "Only tool names",
        "Action plus a number",
        "Long paragraphs",
        "Without results"
      ],
      "correct": 1,
      "explanation": "Impact."
    },
    {
      "section": "Resume and job search",
      "question": "Example strong bullet?",
      "options": ["Responsible for performance testing of apps", "Used JMeter to run load tests on the APIs", "Worked on performance issues across teams", "Found lock contention via thread dumps, p95 −78%"],
      "correct": 3,
      "explanation": "Specific."
    },
    {
      "section": "Resume and job search",
      "question": "Example job title for the resume?",
      "options": ["QA Analyst (Manual Testing)", "Performance Engineer (JMeter, JVM, AWS)", "Software Developer in Test (Java)", "DevOps Engineer (Kubernetes, CI)"],
      "correct": 1,
      "explanation": "Targeted title."
    },
    {
      "section": "Resume and job search",
      "question": "What should you link on the resume?",
      "options": ["Your capstone repo and write-up", "Your account password", "Nothing — keep it plain", "Random unrelated repos"],
      "correct": 0,
      "explanation": "Proof of skill."
    },
    {
      "section": "Resume and job search",
      "question": "Which credential is suggested?",
      "options": ["AWS Solutions Architect Associate", "ISTQB Performance or BlazeMeter", "Certified Scrum Master (CSM)", "Oracle Java SE Programmer"],
      "correct": 1,
      "explanation": "Optional credential."
    },
    {
      "section": "Resume and job search",
      "question": "How should you apply?",
      "options": ["Mass-apply with one general resume", "Never tailor — keep it consistent", "Apply to one job and wait to hear", "Small batches, top bullets tailored"],
      "correct": 3,
      "explanation": "Targeted."
    },
    {
      "section": "Resume and job search",
      "question": "Which search terms are suggested?",
      "options": ["Performance tester/engineer, load testing, SRE, JMeter", "Manual QA tester, test analyst, UAT coordinator", "Front-end developer, React engineer, UI developer", "Data analyst, BI developer, reporting analyst"],
      "correct": 0,
      "explanation": "Job search."
    },
    {
      "section": "Resume and job search",
      "question": "Which skills belong in the skills block?",
      "options": ["Manual testing and test case writing", "JMeter, Groovy, correlation, modelling, JVM", "Selenium, Cucumber and UI automation", "Office tools: Excel, Word, PowerPoint"],
      "correct": 1,
      "explanation": "Relevant skills."
    },
    {
      "section": "Command cheat sheet",
      "question": "Which command builds a report from existing results?",
      "options": ["jmeter -n -t out.jtl", "jcmd <pid> report out.jtl", "jps -g out.jtl -o report2/", "jmeter -g out.jtl -o report2/"],
      "correct": 3,
      "explanation": "Report generation."
    },
    {
      "section": "Command cheat sheet",
      "question": "Which command takes a heap dump?",
      "options": ["jcmd <pid> Thread.print", "jcmd <pid> GC.heap_dump /tmp/app.hprof", "jstat -gc <pid> /tmp/app.hprof", "jmap -histo <pid> > /tmp/app.hprof"],
      "correct": 1,
      "explanation": "Heap dump."
    },
    {
      "section": "Command cheat sheet",
      "question": "Which command shows GC stats every 5 s?",
      "options": ["jstat -gcutil <pid> 5000", "jcmd <pid> GC.run 5000", "iostat -x 5", "vmstat -gc 5"],
      "correct": 0,
      "explanation": "GC stats."
    },
    {
      "section": "Command cheat sheet",
      "question": "Which command runs Lighthouse on a local app?",
      "options": ["jmeter -lighthouse localhost:3000", "jcmd lighthouse http://localhost:3000", "lighthouse.jmx http://localhost:3000", "npx lighthouse http://localhost:3000 --view"],
      "correct": 3,
      "explanation": "Client side."
    },
    {
      "section": "Command cheat sheet",
      "question": "Which command lists Java process ids?",
      "options": [
        "ps java",
        "java -ps",
        "jps -l",
        "jcmd list"
      ],
      "correct": 2,
      "explanation": "Find PIDs."
    },
    {
      "section": "Glossary",
      "question": "What is the knee?",
      "options": ["The very first request sent in a test", "Where latency climbs as throughput flattens", "A JMeter plugin for capacity planning", "The peak throughput reached at any load"],
      "correct": 1,
      "explanation": "Capacity point."
    },
    {
      "section": "Glossary",
      "question": "What is pacing?",
      "options": ["The pause between actions", "The ramp-up time", "Time between iteration starts", "The total test duration"],
      "correct": 2,
      "explanation": "Iteration rate."
    },
    {
      "section": "Glossary",
      "question": "What is parameterization?",
      "options": ["Feeding different data per user", "Capturing values from the server", "Adding timers between samplers", "Spreading load across machines"],
      "correct": 0,
      "explanation": "Data variety."
    },
    {
      "section": "Glossary",
      "question": "What is the difference between open and closed models?",
      "options": ["They're the same thing", "Fixed arrival rate vs fixed looping users", "Open models have no users at all", "Closed models have no think time"],
      "correct": 1,
      "explanation": "Workload models."
    },
    {
      "section": "Glossary",
      "question": "What are controller and worker?",
      "options": ["Two GC algorithms", "Distributed JMeter roles", "Two types of listener", "Two types of timer"],
      "correct": 1,
      "explanation": "Roles."
    },
    {
      "section": "Recommended resources",
      "question": "Where are JMeter release notes?",
      "options": ["web.dev/performance", "gceasy.io/release-notes", "jmeter.apache.org/changes.html", "github.com/jmeter/releases"],
      "correct": 2,
      "explanation": "Changes page."
    },
    {
      "section": "Recommended resources",
      "question": "Which site explains Core Web Vitals?",
      "options": [
        "web.dev",
        "jmeter-plugins.org",
        "gceasy.io",
        "eclipse.dev/mat"
      ],
      "correct": 0,
      "explanation": "Google docs."
    },
    {
      "section": "Recommended resources",
      "question": "Which site hosts JMeter plugins?",
      "options": [
        "web.dev",
        "fastthread.io",
        "gceasy.io",
        "jmeter-plugins.org"
      ],
      "correct": 3,
      "explanation": "Plugins."
    },
    {
      "section": "Interview preparation",
      "question": "'Walk me through your process end to end' should cover?",
      "options": ["Installing JMeter and its plugins", "Writing scripts and recording flows", "NFRs, model, scripts, run, analysis, retest", "Running the test and sharing the report"],
      "correct": 2,
      "explanation": "Life cycle."
    },
    {
      "section": "Capstone: performance engineering of a shop",
      "question": "Why does the capstone include both a UI-flow and an API script?",
      "options": ["One is a backup for the other", "JMeter needs two scripts", "Protocol flows and backend isolation", "There's no particular reason"],
      "correct": 2,
      "explanation": "Breadth."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Capstone: performance engineering of a shop","question":"Which capstone deliverable is missing from this repo?","options":["A Lighthouse run before and after a fix","A 1-hour soak test with monitoring","A CI smoke test with an NFR gate","A second RCA, from a heap dump or GC log"],"correct":3,"explanation":"The capstone needs two RCAs with evidence: one from thread dumps and one from a heap dump or GC log. Everything else on the list is there.","code":"shop-perf-capstone/\n  strategy/     NFRs, workload model with Little's Law sizing, test types\n  jmeter/       ui-flow.jmx, api.jmx, modules/\n  ci/           smoke test with an NFR gate\n  runs/         load/, stress-step/, soak-1h/, distributed-2-workers/\n  rca/          lock-contention-from-thread-dumps.md\n  lighthouse/   before.html, after.html\n  ai/           ai-analysis.md, what-i-verified.md\n  report.pdf, README.md (with screenshots)"},
    {"section":"Capstone: performance engineering of a shop","question":"What does this RCA still need for the capstone?","options":["Before and after numbers for the fix","A screenshot of the JMeter GUI","A second root cause to compare","The full .hprof file in the repo"],"correct":0,"explanation":"Each capstone RCA needs evidence plus before and after numbers. \"Much better now\" proves nothing; give heap after GC, errors or p95 before and after the fix.","code":"RCA 2: memory leak on /leak\nEvidence:   heap dump in MAT; CACHE retains 480 MB of a 512 MB heap\nRoot cause: static list that is never cleared\nFix:        removed the static CACHE list\nResult:     \"much better now\""},
    {"section":"Capstone: performance engineering of a shop","question":"Which three capstone requirements does this JMeter suite miss?","options":["Timers, assertions and a CI gate","Modular, correlated and parameterized","Groovy, a UI-flow script and an API script","Soak, stress and distributed runs"],"correct":1,"explanation":"The capstone suite must be modular, correlated and parameterized. One huge thread group is not modular, a fixed sessionId is not correlated and one shared login is not parameterized.","code":"Review notes for api.jmx\n- one 900-line thread group, nothing split into modules\n- sessionId copied from the recording, sent as a fixed value\n- every virtual user logs in as test1 / test1\n- assertions and timers are in place"},
    {"section":"Capstone: performance engineering of a shop","question":"Which run does not meet the capstone requirements?","options":["soak","load","stress-step","distributed"],"correct":0,"explanation":"The capstone asks for a 1-hour soak. A 20-minute run is too short to show slow degradation such as a memory leak.","code":"run           users             duration   monitoring\nload          100               30 min     InfluxDB/Grafana + server\nstress-step   25/50/100/200     40 min     InfluxDB/Grafana + server\nsoak          100               20 min     InfluxDB/Grafana + server\ndistributed   200 on 2 workers  20 min     InfluxDB/Grafana + server"},
    {"section":"Capstone: performance engineering of a shop","question":"What evidence must the capstone's two RCAs come from?","options":["Both from the JMeter HTML report for each run","One from Lighthouse and one from a Grafana board","One from thread dumps, one from a heap dump or GC log","Both from the AI-assisted analysis and its notes"],"correct":2,"explanation":"Deliverable 6 is two RCAs with evidence: one from thread dumps and one from a heap dump or GC log, each with before and after numbers."},
    {"section":"Final report outline","question":"What is missing from this final report outline?","options":["A glossary of JMeter terms","The raw JTL files pasted into the body","A section on how JMeter was installed","An executive summary with pass/fail at the start"],"correct":3,"explanation":"The outline starts with an executive summary of 3 to 5 lines with pass/fail. The rest of this outline matches the lesson.","code":"1. Scope and environment\n2. Workload model\n3. Results vs NFRs (table)\n4. Bottlenecks and root causes\n5. Fixes and the improvement achieved\n6. Risks and recommendations\n7. Appendix: graphs"},
    {"section":"Final report outline","question":"What does this executive summary lack most?","options":["More detail on the tools used","A longer list of the team members","A clear pass/fail against the NFRs","A link to the JMeter download page"],"correct":2,"explanation":"The executive summary is 3 to 5 lines with pass/fail. This one says what was done but not whether the system met its NFRs.","code":"Executive summary\nWe ran several tests over two weeks using JMeter and Grafana.\nThe team worked hard and learned a lot about the system.\nMany graphs are included in the appendix for reference.\n(end of summary)"},
    {"section":"Final report outline","question":"Which transactions fail the NFRs in this results table?","options":["checkout and payment","search and checkout","checkout only","search, checkout and payment"],"correct":0,"explanation":"checkout breaks the p95 target (1,910 ms) and payment breaks the error target (1.6%). search is close at 1,480 ms but still under 1,500.","code":"NFRs: p95 < 1500 ms, errors < 1%\ntransaction  p95        errors\nlogin        640 ms     0.1%\nsearch       1,480 ms   0.4%\ncheckout     1,910 ms   0.2%\npayment      890 ms     1.6%"},
    {"section":"Final report outline","question":"A reviewer says the report body is buried under 12 full-page Grafana graphs. Where does the outline put them?","options":["In the executive summary, before pass/fail","Between scope and the workload model","Nowhere; graphs do not belong in reports","In an appendix at the end"],"correct":3,"explanation":"The outline ends with an appendix with graphs, so the body stays focused on results vs NFRs, root causes, fixes, risks and recommendations."},
    {"section":"Final report outline","question":"What improvement should the \"fixes\" section state?","options":["About 76% lower checkout p95","About 24% lower checkout p95","About 31% lower checkout p95","About 317% lower checkout p95"],"correct":0,"explanation":"(2.5 - 0.6) / 2.5 = 0.76, so checkout p95 dropped by about 76%. The report states the improvement achieved with numbers.","code":"Fix: removed the synchronized price cache\n             before    after\ncheckout p95  2.5 s    0.6 s\nerrors        0.3%     0.3%\n(same load, same environment, same duration)"},
    {"section":"Interview preparation","question":"Which part of this STAR story is weak?","options":["The Situation, which needs more history","The Task, which should list every tool","The Action, which is too specific","The Result, which has no number"],"correct":3,"explanation":"STAR ends with a Result with a number, such as \"p95 checkout went from 4.2 s to 900 ms\". \"A lot faster\" gives the interviewer nothing to remember.","code":"Situation: checkout was slow in the capstone soak test.\nTask:      find out why and fix it.\nAction:    took 3 thread dumps, found a synchronized cache, removed it.\nResult:    it got a lot faster.\n(told in an interview)"},
    {"section":"Interview preparation","question":"An interviewer asks about averages vs percentiles using these results. Which statement is right?","options":["The average is 200 ms, same as p95","The average is 390 ms, pulled up by one slow request","The average is 2,100 ms, the middle of the two times","The average is 4,000 ms, set by the slowest request"],"correct":1,"explanation":"(3,800 + 4,000) / 20 = 390 ms, which no real request took. Percentiles show what users actually got: 19 of 20 (95%) were at or below 200 ms.","code":"20 requests to /search:\n  19 requests took 200 ms each\n   1 request took 4,000 ms\naverage = (19 x 200 + 4,000) / 20\n(all from one test run at steady load)"},
    {"section":"Interview preparation","question":"Which of these is on the lesson's list of topics to practise out loud?","options":["Groovy vs BeanShell","Kubernetes operators","React hooks","SQL normal forms"],"correct":0,"explanation":"The practice list includes Groovy vs BeanShell, along with correlation, think time vs pacing, closed vs open models, thread vs heap dumps and more."},
    {"section":"Interview preparation","question":"You are asked about the hardest performance issue you solved, and your only project is the capstone. What does the lesson suggest?","options":["Say honestly that you have not solved one yet","Describe an issue you read about in a blog post","Tell a capstone RCA as a STAR story with numbers","List every tool you have installed and used"],"correct":2,"explanation":"The capstone gives you real stories with numbers; prepare them in STAR form, for example the synchronized cache found in thread dumps."},
    {"section":"Interview preparation","question":"Which sentence is the Action in this STAR story?","options":["Sentence 1","Sentence 2","Sentence 3","Sentence 4"],"correct":2,"explanation":"STAR is Situation (1), Task (2), Action (3) and Result with a number (4). The Action is what you did.","code":"1. The soak test showed heap after GC climbing every hour.\n2. I had to find what kept the memory alive.\n3. I compared two heap dumps in MAT and removed a static cache.\n4. Heap after GC stayed flat at 300 MB and the OOM was gone.\n(sentences in story order)"},
    {"section":"Scenario questions","question":"Production is slow but the tests passed. Which reasons from the lesson does this comparison show?","options":["Third parties and the client side","Data volume, workload mix and caching","Only environment differences in hardware","The JMeter version and its plugins"],"correct":1,"explanation":"The tables differ hugely in size (data volume), search is far more of the traffic (mix) and the test kept hitting the same cached products (caching).","code":"                 test environment            production\norders table     50,000 rows                 180 million rows\nsearch share     10% of traffic              45% of traffic\nproduct cache    warm, same 20 products      cold, 2 million products\nthird parties    none called                 none called"},
    {"section":"Scenario questions","question":"The error rate jumps to about 30% at 200 users. What should you check next?","options":["The database connection pool and its timeout","Add more users to confirm the errors","Assume JMeter is broken and rerun it","Raise -Xmx, as memory must be short"],"correct":0,"explanation":"Check the error types and codes first: these 500s are all connection pool timeouts (4,100 of 13,700, about 30%). Pools and timeouts are on the lesson's list.","code":"code  count   message\n200   9,600   OK\n500   4,100   HikariPool-1 - Connection is not available,\n              request timed out after 30000ms\n(all at 200 users, server CPU 35%)"},
    {"section":"Scenario questions","question":"The error rate jumps at 200 users. What does this error breakdown point to?","options":["The database connection pool is exhausted","A memory leak building up in the cart service","The load generator ran out of CPU and memory","Test validity: the csrf correlation is failing"],"correct":3,"explanation":"Checking test validity is on the lesson's list. Server logs and pools are fine, and every error is a rejected csrf token, so the script is sending bad values.","code":"label          code  count   message\n03_AddToCart   403   3,900   invalid csrf token\n04_Checkout    403   3,900   not logged in\nall others     200   9,200   OK\nserver logs: no exceptions, pools and CPU normal"},
    {"section":"Scenario questions","question":"Production is slow but the tests passed. Which reason from the lesson fits?","options":["The client side, in the browser","Data volume in the production database","A third-party payment provider","The workload mix in production"],"correct":0,"explanation":"Server times match the test, but real users wait 7.8 s for the page. The time is spent in the browser, which is the client-side reason on the lesson's list.","code":"server response time p95 (APM)         180 ms\nJMeter test p95                        170 ms\npage load p95 for real users           7.8 s\nlargest file per page: 6 MB hero image, render-blocking scripts\n(same release in test and production)"},
    {"section":"Scenario questions","question":"Production checkout is slow but the tests passed. Which reason fits?","options":["The workload mix that production traffic has","Caching that only the test environment used","The client side, in the users' browsers","A third party the test replaced with a stub"],"correct":3,"explanation":"Only checkout differs, and it calls a third party that the test stubbed at 20 ms. Third parties are one of the lesson's reasons why production differs from tests.","code":"                     test environment        production\npayment call         stub, replies in 20 ms  real provider, p95 2.5 s\ncheckout p95         600 ms                  3.1 s\nother transactions   same in both            same in both\n(same data volume and cache settings)"},
    {"section":"Resume and job search","question":"Which two changes does the lesson call for in this resume?","options":["Remove the skills line, and add a photo at the top","Make every bullet longer, and drop all the numbers","A targeted title, and an action plus a number per bullet","Put the tools in the title, and drop the 78% bullet"],"correct":2,"explanation":"Title the resume for the job you want and lead every bullet with an action and a number. Only the lock contention bullet already does that.","code":"Resume title: IT Professional\n- Responsible for load testing\n- Identified lock contention via thread dumps, cutting checkout p95 by 78%\n- Familiar with many tools\nSkills list: JMeter, Groovy/JSR223, MAT, VisualVM, InfluxDB/Grafana"},
    {"section":"Resume and job search","question":"Your top 3 bullets don't match this job ad. What does the lesson say to do?","options":["Tailor the top 3 bullets to this job ad","Send it as is; the skills list covers it","Remove all bullets and list tools only","Apply anyway with a cover letter instead"],"correct":0,"explanation":"Apply in small, targeted batches and tailor the top 3 bullets to each job ad, here leading with your JMeter, Groovy, Grafana and JVM work.","code":"Job ad: Performance Engineer\n  Must have:    JMeter, Groovy, Grafana, JVM tuning\n  Nice to have: AWS EC2, Docker\nYour current top 3 bullets:\n  Lighthouse audit; Selenium UI tests; Excel status reports"},
    {"section":"Resume and job search","question":"Along with your capstone repo, what does the lesson say to link on your resume?","options":["Your full JMeter install folder","Your personal social media","The raw JTL files from every run","A short write-up of the project"],"correct":3,"explanation":"Link your capstone repo and a short write-up, so a hiring manager can see the work and the results quickly."},
    {"section":"Resume and job search","question":"Which skill is NOT on the lesson's list for the resume skills block?","options":["InfluxDB/Grafana","Lighthouse","AWS EC2","Selenium UI automation"],"correct":3,"explanation":"The lesson's list covers JMeter, Groovy/JSR223, correlation, workload modelling, InfluxDB/Grafana, Prometheus, APM, JVM tuning, dump analysis, Lighthouse, Jenkins or GitHub Actions, AWS EC2, Docker and AI-assisted analysis."},
    {"section":"Resume and job search","question":"Which bullet follows \"lead every bullet with an action and a number\"?","options":["Responsible for memory analysis with MAT and VisualVM tools","Skilled in heap dumps, GC logs and JVM tuning on Java apps","Was part of a team that worked on memory problems in prod","Fixed a static-cache leak found in MAT, heap after GC 1.9 GB to 300 MB"],"correct":3,"explanation":"Only the last bullet starts with an action (Fixed) and gives a number for the result. The others list duties or skills without impact."},
    {"section":"Command cheat sheet","question":"What do these two commands produce?","options":["Two test runs, each with its own report","One run, and report2/ stays empty","One run with a report, then a second report from the same results","One run with no report, then a report from a heap dump"],"correct":2,"explanation":"The first command runs the plan in CLI mode and writes out.jtl plus an HTML report in report/. jmeter -g builds a report from existing results, so report2/ is made from the same out.jtl.","code":"$ jmeter -n -t plan.jmx -l out.jtl -e -o report/\n$ jmeter -g out.jtl -o report2/\n# report/ and report2/ did not exist before\n# no other commands were run\n# both run from the project folder"},
    {"section":"Command cheat sheet","question":"What does printf show, and what do you search for in td.txt?","options":["1124, and nid=0x1124","4388, and nid=4388","1124, and tid=0x1124","112a, and nid=0x112a"],"correct":0,"explanation":"4388 in hex is 1124 (4,096 + 256 + 32 + 4), and the busiest thread's stack is the one with nid=0x1124 in the thread dump.","code":"$ top -H -p 4321\n  PID  %CPU  COMMAND\n 4388  97.0  java\n 4350   0.8  java\n$ printf '%x\\n' 4388"},
    {"section":"Command cheat sheet","question":"Which commands match these tasks?","options":["A jcmd, B jstack, C jstat, D jmap","A jps -l, B jcmd Thread.print, C jcmd GC.heap_dump, D jstat -gcutil","A jps -l, B jcmd GC.heap_dump, C jcmd Thread.print, D jstat -gcutil","A top -H, B jstat -gcutil, C jcmd Thread.print, D vmstat 5"],"correct":1,"explanation":"The cheat sheet: jps -l finds Java pids, jcmd Thread.print writes a thread dump, jcmd GC.heap_dump takes a heap dump and jstat -gcutil <pid> 5000 prints GC stats every 5 s.","code":"A  find the Java process id\nB  write a thread dump to a file\nC  take a heap dump\nD  print GC stats every 5 s\n(use the course cheat sheet)"},
    {"section":"Command cheat sheet","question":"How often does this print a line?","options":["1,000 lines, then it stops","Every 1,000 seconds","After every 1,000 GCs","Every second, until stopped"],"correct":3,"explanation":"The last argument is the interval in milliseconds: the cheat sheet's jstat -gcutil <pid> 5000 prints every 5 s, so 1000 prints every second.","code":"$ jps -l\n7781 /opt/shop/orders.jar\n$ jstat -gcutil 7781 1000\n  S0     S1     E      O      M     YGC   FGC\n  0.00  45.10  62.33  71.02  95.40   118     3"},
    {"section":"Command cheat sheet","question":"Which command produces the missing file?","options":["npx lighthouse http://localhost:3000 --view","jmeter -n -t lighthouse.jmx -l after.jtl","jcmd 3000 Lighthouse.run --view","npx lighthouse before.html --compare"],"correct":0,"explanation":"The cheat sheet's client-side command is npx lighthouse http://localhost:3000 --view. Run it again after the fix to get the \"after\" report.","code":"lighthouse/before.html   performance score 54, run before the fix\nlighthouse/after.html    (missing)\nfix applied:             lazy-loaded the hero images\napp runs locally on port 3000\n(capstone deliverable 7: Lighthouse before and after)"},
    {"section":"Glossary","question":"What is p95 for these 20 response times?","options":["2,900 ms","640 ms","379 ms","510 ms"],"correct":1,"explanation":"p95 is the time that 95% of requests were at or below. 95% of 20 is 19 requests, and the 19th sorted value is 640 ms. 2,900 ms is the maximum.","code":"sorted response times (ms), 20 requests:\n110 120 125 130 140 150 160 170 180 200\n210 230 250 280 310 350 420 510 640 2900\n(average: about 379 ms)\n(one steady-load test run)"},
    {"section":"Glossary","question":"Roughly how many iterations per second do these users start?","options":["About 12.5 per second","About 20 per second","About 5 per second","About 500 per second"],"correct":2,"explanation":"Pacing is the interval between the starts of iterations, so each user starts one every 10 s: 50 / 10 = 5 per second. The 4 s iteration fits inside the pacing.","code":"users                      50\npacing                     10 s (time between iteration starts)\none iteration takes        about 4 s\nthink time inside script   included in the 4 s\ntest length                30 min"},
    {"section":"Glossary","question":"Which test uses an open workload model?","options":["Test A","Test B","Test C","Test D"],"correct":1,"explanation":"An open model fixes the arrival rate; a closed model has a fixed number of looping users. Only Test B sets an arrival rate.","code":"Test A: 100 users loop forever, 5 s think time between actions\nTest B: users arrive at 20 per second, whatever the response time\nTest C: 50 users loop for 30 min with 10 s pacing\nTest D: 10 users run the script once each\n(choose the open model)"},
    {"section":"Glossary","question":"Where is the knee in this step test?","options":["Around 50 users","Around 100 users","Around 150 users","Around 200 users"],"correct":2,"explanation":"The knee is where response time climbs and throughput flattens. At 150 users p95 jumps to 900 ms and TPS stops growing (240, then 242 at 200 users).","code":"users   TPS   p95\n50      100   300 ms\n100     198   320 ms\n150     240   900 ms\n200     242   2,400 ms"},
    {"section":"Glossary","question":"Which glossary terms describe A and B?","options":["A parameterization, B correlation","A pacing, B think time","A correlation, B pacing","A correlation, B parameterization"],"correct":3,"explanation":"Correlation captures dynamic server values and sends them back; parameterization feeds different data per user or iteration.","code":"A  the sessionId is captured from the login response and sent back\nB  usernames are read from users.csv, a different one for each user\n(both are set up in the same JMeter script)\n(each user logs in once per iteration)\n(choose the matching pair)"},
    {"section":"Recommended resources","question":"You need to analyse a gc.log from your soak test. Which recommended resource fits?","options":["web.dev","jmeter-plugins.org","GCeasy","jmeter.apache.org/changes.html"],"correct":2,"explanation":"The lesson recommends fastThread and GCeasy for dump and GC log analysis; GCeasy is the GC log one."},
    {"section":"Recommended resources","question":"Which recommended resource do you use to open a heap dump?","options":["fastThread","web.dev","Grafana's JMeter dashboards","Eclipse Memory Analyzer (MAT)"],"correct":3,"explanation":"Eclipse Memory Analyzer (MAT) opens .hprof heap dumps; fastThread is for thread dumps."},
    {"section":"Recommended resources","question":"Which resources match these tasks?","options":["A changes.html, B jmeter-plugins.org, C fastThread, D web.dev","A jmeter-plugins.org, B changes.html, C GCeasy, D web.dev","A changes.html, B jmeter-plugins.org, C web.dev, D fastThread","A web.dev, B jmeter-plugins.org, C fastThread, D changes.html"],"correct":0,"explanation":"Release notes are at jmeter.apache.org/changes.html, plugins at jmeter-plugins.org, fastThread analyses thread dumps and web.dev covers Core Web Vitals.","code":"A  check what changed in the latest JMeter release\nB  find extra JMeter plugins\nC  analyse a thread dump\nD  learn about Core Web Vitals\n(use the lesson's recommended resources)"},
    {"section":"Recommended resources","question":"Which Grafana resource does the lesson recommend?","options":["Grafana's Kubernetes tutorials","Grafana's JMeter dashboards","Grafana's Loki log guides","Grafana's alerting cookbook"],"correct":1,"explanation":"The lesson recommends Grafana's JMeter dashboards, which fit the InfluxDB/Grafana monitoring used in the capstone runs."},
    {"section":"Recommended resources","question":"Which of these is NOT among the lesson's recommended resources?","options":["The Apache JMeter User Manual and Best Practices pages","fastThread and GCeasy for dump and GC log analysis","The original Udemy JMeter bootcamp course","A JMeter question tag on a developer forum"],"correct":3,"explanation":"The list is the JMeter User Manual and Best Practices, JMeter Plugins, Eclipse MAT, fastThread and GCeasy, web.dev, Grafana's JMeter dashboards, the release notes and the original Udemy course."},
  ] as SeedQuestion[]).map(retireAt([3,4,7,8,9,11,13,14,17,19,22,23,32,40,50])),
};
