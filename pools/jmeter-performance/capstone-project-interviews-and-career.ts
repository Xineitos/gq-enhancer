import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "capstone-project-interviews-and-career",
  "idPrefix": "jm.capstone",
  "questions": [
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
    }
  ]
};
