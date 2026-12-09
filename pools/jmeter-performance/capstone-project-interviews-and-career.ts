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
      "options": [
        "Your practice app with the bad endpoints added",
        "A production bank",
        "A competitor's site",
        "No app"
      ],
      "correct": 0,
      "explanation": "Lab app."
    },
    {
      "section": "Capstone: performance engineering of a shop",
      "question": "Which runs must the capstone include?",
      "options": [
        "Only one smoke test",
        "Only spike",
        "Load, stress (step) and a 1-hour soak",
        "None"
      ],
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
      "options": [
        "A heap dump",
        "A JMeter plugin",
        "Lighthouse before and after one fix",
        "A database index"
      ],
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
      "options": [
        "Manual GUI run",
        "No CI",
        "A smoke test with an NFR gate",
        "Only a cron job"
      ],
      "correct": 2,
      "explanation": "CI."
    },
    {
      "section": "Capstone: performance engineering of a shop",
      "question": "What does the README include?",
      "options": [
        "Screenshots and explanations",
        "Passwords",
        "Nothing",
        "Only the license"
      ],
      "correct": 0,
      "explanation": "Readable portfolio."
    },
    {
      "section": "Final report outline",
      "question": "What comes first in the final report?",
      "options": [
        "The appendix",
        "Raw logs",
        "Source code",
        "An executive summary of 3 to 5 lines with pass/fail"
      ],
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
      "options": [
        "Bottlenecks and root causes, fixes and improvement, risks and recommendations",
        "Only thanks",
        "Only glossary",
        "Only contacts"
      ],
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
      "options": [
        "p95 checkout from 4.2 s to 900 ms after removing a synchronized cache",
        "Installed JMeter",
        "Used the GUI",
        "Read a blog"
      ],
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
      "options": [
        "Averages, because they're simpler",
        "Neither",
        "Only maximum",
        "Percentiles, because averages hide slow outliers"
      ],
      "correct": 3,
      "explanation": "Common question."
    },
    {
      "section": "Interview preparation",
      "question": "Thread dump vs heap dump: when do you take each?",
      "options": [
        "Same thing",
        "Heap for locks",
        "Thread for leaks",
        "Thread dump for stuck or slow threads; heap dump for memory growth"
      ],
      "correct": 3,
      "explanation": "Different tools."
    },
    {
      "section": "Interview preparation",
      "question": "How do you know the load generator isn't the bottleneck?",
      "options": [
        "Monitor its CPU, memory and network and keep CPU under about 70%",
        "Trust it",
        "Use GUI",
        "Add listeners"
      ],
      "correct": 0,
      "explanation": "Generator health."
    },
    {
      "section": "Interview preparation",
      "question": "Why practise answers out loud?",
      "options": [
        "It's required",
        "It builds fluency for real interviews",
        "To memorize scripts",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Delivery."
    },
    {
      "section": "Scenario questions",
      "question": "Production is slow but tests passed. Possible reasons?",
      "options": [
        "Tests are always right",
        "Users are wrong",
        "Data volume, workload mix, caching, environment differences, third parties, client side",
        "JMeter version only"
      ],
      "correct": 2,
      "explanation": "Gap analysis."
    },
    {
      "section": "Scenario questions",
      "question": "Error rate jumps to 30% at 200 users. First checks?",
      "options": [
        "Add more users",
        "Ignore errors",
        "Delete the test",
        "Error types and codes, test validity, server logs, pools and timeouts"
      ],
      "correct": 3,
      "explanation": "Diagnose."
    },
    {
      "section": "Scenario questions",
      "question": "Why can production data volume differ from test?",
      "options": [
        "They're identical always",
        "Test databases are often much smaller",
        "Production has no data",
        "Tests use more data"
      ],
      "correct": 1,
      "explanation": "Volume effect."
    },
    {
      "section": "Scenario questions",
      "question": "How can caching make tests look better than production?",
      "options": [
        "Repeated identical requests hit warm caches",
        "Caching slows tests",
        "Caches don't exist",
        "It has no effect"
      ],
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
      "options": [
        "Responsible for testing",
        "Used JMeter",
        "Worked on performance",
        "Identified lock contention via thread dumps, cutting checkout p95 by 78%"
      ],
      "correct": 3,
      "explanation": "Specific."
    },
    {
      "section": "Resume and job search",
      "question": "Example job title for the resume?",
      "options": [
        "Computer Person",
        "Performance Engineer (JMeter, JVM, AWS)",
        "Tester of Things",
        "IT"
      ],
      "correct": 1,
      "explanation": "Targeted title."
    },
    {
      "section": "Resume and job search",
      "question": "What should you link on the resume?",
      "options": [
        "Your capstone repo and a short write-up",
        "Your password",
        "Nothing",
        "Random repos"
      ],
      "correct": 0,
      "explanation": "Proof of skill."
    },
    {
      "section": "Resume and job search",
      "question": "Which credential is suggested?",
      "options": [
        "A driving licence",
        "ISTQB Performance Testing or BlazeMeter University",
        "None ever",
        "Cooking certificate"
      ],
      "correct": 1,
      "explanation": "Optional credential."
    },
    {
      "section": "Resume and job search",
      "question": "How should you apply?",
      "options": [
        "Mass apply with one resume",
        "Never tailor",
        "Only one job ever",
        "Small targeted batches, tailoring the top 3 bullets"
      ],
      "correct": 3,
      "explanation": "Targeted."
    },
    {
      "section": "Resume and job search",
      "question": "Which search terms are suggested?",
      "options": [
        "Performance tester, performance engineer, load testing, SRE (performance), JMeter",
        "Graphic designer",
        "Accountant",
        "Chef"
      ],
      "correct": 0,
      "explanation": "Job search."
    },
    {
      "section": "Resume and job search",
      "question": "Which skills belong in the skills block?",
      "options": [
        "Typing speed only",
        "JMeter, Groovy/JSR223, correlation, workload modelling, monitoring, JVM and dump analysis",
        "Microsoft Paint",
        "None"
      ],
      "correct": 1,
      "explanation": "Relevant skills."
    },
    {
      "section": "Command cheat sheet",
      "question": "Which command builds a report from existing results?",
      "options": [
        "jmeter -n out.jtl",
        "jcmd report",
        "jps -g",
        "jmeter -g out.jtl -o report2/"
      ],
      "correct": 3,
      "explanation": "Report generation."
    },
    {
      "section": "Command cheat sheet",
      "question": "Which command takes a heap dump?",
      "options": [
        "jcmd <pid> Thread.print",
        "jcmd <pid> GC.heap_dump /tmp/app.hprof",
        "jstat -gc",
        "vmstat 5"
      ],
      "correct": 1,
      "explanation": "Heap dump."
    },
    {
      "section": "Command cheat sheet",
      "question": "Which command shows GC stats every 5 s?",
      "options": [
        "jstat -gcutil <pid> 5000",
        "jps -l",
        "iostat -x 5",
        "free -m"
      ],
      "correct": 0,
      "explanation": "GC stats."
    },
    {
      "section": "Command cheat sheet",
      "question": "Which command runs Lighthouse on a local app?",
      "options": [
        "jmeter lighthouse",
        "jcmd lighthouse",
        "lighthouse.jmx",
        "npx lighthouse http://localhost:3000 --view"
      ],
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
      "options": [
        "The first request",
        "The load point where response time climbs and throughput flattens",
        "A JMeter plugin",
        "A GC type"
      ],
      "correct": 1,
      "explanation": "Capacity point."
    },
    {
      "section": "Glossary",
      "question": "What is pacing?",
      "options": [
        "Pause between actions",
        "Ramp-up time",
        "The interval between the starts of iterations",
        "Test duration"
      ],
      "correct": 2,
      "explanation": "Iteration rate."
    },
    {
      "section": "Glossary",
      "question": "What is parameterization?",
      "options": [
        "Feeding different data per user or iteration",
        "Capturing server values",
        "Adding timers",
        "Distributed testing"
      ],
      "correct": 0,
      "explanation": "Data variety."
    },
    {
      "section": "Glossary",
      "question": "What is the difference between open and closed models?",
      "options": [
        "Same",
        "Fixed arrival rate vs fixed number of looping users",
        "Open has no users",
        "Closed has no think time"
      ],
      "correct": 1,
      "explanation": "Workload models."
    },
    {
      "section": "Glossary",
      "question": "What are controller and worker?",
      "options": [
        "Two GC types",
        "Distributed JMeter roles, formerly master and slave",
        "Two listeners",
        "Two timers"
      ],
      "correct": 1,
      "explanation": "Roles."
    },
    {
      "section": "Recommended resources",
      "question": "Where are JMeter release notes?",
      "options": [
        "web.dev",
        "gceasy.io",
        "jmeter.apache.org/changes.html",
        "fastthread.io"
      ],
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
      "options": [
        "Only installing JMeter",
        "Only writing code",
        "NFRs, workload model, scripting, data, execution, monitoring, analysis, report, retest",
        "Only the report"
      ],
      "correct": 2,
      "explanation": "Life cycle."
    },
    {
      "section": "Capstone: performance engineering of a shop",
      "question": "Why does the capstone include both a UI-flow and an API script?",
      "options": [
        "One is a backup",
        "JMeter needs two",
        "To show both protocol flows and backend isolation",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Breadth."
    }
  ]
};
