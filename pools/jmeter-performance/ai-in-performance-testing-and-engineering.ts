import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "ai-in-performance-testing-and-engineering",
  "idPrefix": "jm.ai",
  "questions": [
    {
      "section": "Where AI helps, and what you must verify",
      "question": "Where does AI save the most time in performance work?",
      "options": [
        "Signing contracts",
        "Buying servers",
        "Writing NFRs without data",
        "Scripting, analysis and reporting (also workload modelling)"
      ],
      "correct": 3,
      "explanation": "Speed-ups."
    },
    {
      "section": "Where AI helps, and what you must verify",
      "question": "What must you verify when AI drafts NFRs?",
      "options": [
        "Spelling only",
        "Nothing",
        "Targets match business data",
        "Font size"
      ],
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
      "options": [
        "Only file name",
        "Correlation is complete and the script runs 1 user clean",
        "Nothing",
        "That it has comments"
      ],
      "correct": 1,
      "explanation": "Script validity."
    },
    {
      "section": "Where AI helps, and what you must verify",
      "question": "What must you verify for AI-generated test data?",
      "options": [
        "That it's long",
        "Nothing",
        "That it's random",
        "No real personal data and formats are valid"
      ],
      "correct": 3,
      "explanation": "Privacy and validity."
    },
    {
      "section": "Where AI helps, and what you must verify",
      "question": "What must you verify in AI analysis summaries?",
      "options": [
        "Only the tone",
        "Nothing",
        "Word count",
        "Every figure quoted matches the data"
      ],
      "correct": 3,
      "explanation": "No invented numbers."
    },
    {
      "section": "Where AI helps, and what you must verify",
      "question": "How do you confirm an AI-suggested root cause?",
      "options": [
        "Evidence plus a fix and retest",
        "Trust it",
        "Ask another AI",
        "Ignore it"
      ],
      "correct": 0,
      "explanation": "Proof."
    },
    {
      "section": "Where AI helps, and what you must verify",
      "question": "What must you check in AI-drafted reports?",
      "options": [
        "Nothing",
        "Only length",
        "Only headings",
        "Tone, accuracy and no invented facts"
      ],
      "correct": 3,
      "explanation": "Editorial check."
    },
    {
      "section": "Where AI helps, and what you must verify",
      "question": "During execution, what can AI do?",
      "options": [
        "Rewrite the app",
        "Buy servers",
        "Watch metrics, flag anomalies and stop runaway tests",
        "Approve releases alone"
      ],
      "correct": 2,
      "explanation": "Monitoring assist."
    },
    {
      "section": "Where AI helps, and what you must verify",
      "question": "AI says the bottleneck is the database. What next?",
      "options": [
        "Rewrite the database",
        "Check DB metrics, slow query log and APM traces, then prove it with a fix and retest",
        "Accept it",
        "Add users"
      ],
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
      "options": [
        "JMeter Summary Report",
        "Dynatrace Davis and Datadog Watchdog",
        "VisualVM only",
        "Lighthouse"
      ],
      "correct": 1,
      "explanation": "Built-in AI."
    },
    {
      "section": "Prompting well for performance work",
      "question": "What context should you give an AI for analysis?",
      "options": [
        "App type, stack, NFRs, test type and load profile",
        "Only 'analyze this'",
        "Nothing",
        "Your password"
      ],
      "correct": 0,
      "explanation": "Context matters."
    },
    {
      "section": "Prompting well for performance work",
      "question": "What should you paste: data or screenshots?",
      "options": [
        "Data, such as statistics.json",
        "Only screenshots",
        "Nothing",
        "Video"
      ],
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
      "options": [
        "So you can check reasoning and spot guesses",
        "To waste time",
        "Required by law",
        "To get shorter answers"
      ],
      "correct": 0,
      "explanation": "Transparency."
    },
    {
      "section": "Prompting well for performance work",
      "question": "What must never be pasted into public AI tools?",
      "options": [
        "Anonymized metrics",
        "Public docs",
        "Secrets, tokens, customer data or full heap dumps",
        "Your question"
      ],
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
      "options": [
        "Write the code",
        "Say clearly what the data cannot tell us",
        "Buy servers",
        "Delete outliers"
      ],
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
      "options": [
        "Delete the database",
        "Approve a release",
        "Shut down monitoring",
        "Take a thread dump and draft an RCA"
      ],
      "correct": 3,
      "explanation": "Example action."
    },
    {
      "section": "AI agents and guardrails",
      "question": "Building blocks of an agent?",
      "options": [
        "Only a UI",
        "Only a database",
        "An LLM API, tool definitions, a loop with limits and action logs",
        "Only JMeter"
      ],
      "correct": 2,
      "explanation": "Components."
    },
    {
      "section": "AI agents and guardrails",
      "question": "What is MCP?",
      "options": [
        "Model Context Protocol, letting assistants plug into tools",
        "A JMeter plugin",
        "A GC algorithm",
        "A CSS framework"
      ],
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
      "options": [
        "Limits damage if the agent misbehaves",
        "Faster queries",
        "Required by JMeter",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Least privilege."
    },
    {
      "section": "AI agents and guardrails",
      "question": "Which hard limits should an agent that starts tests have?",
      "options": [
        "Minimum heap",
        "Maximum font size",
        "Maximum users and duration",
        "No limits"
      ],
      "correct": 2,
      "explanation": "Safety caps."
    },
    {
      "section": "AI agents and guardrails",
      "question": "Why keep full audit logs of agent actions?",
      "options": [
        "To fill disk",
        "To speed it up",
        "Required by HTTP",
        "To review and trace everything it did"
      ],
      "correct": 3,
      "explanation": "Accountability."
    },
    {
      "section": "AI agents and guardrails",
      "question": "How should AI output be treated?",
      "options": [
        "As final truth",
        "As a junior teammate's draft",
        "As useless",
        "As a legal document"
      ],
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
      "options": [
        "jmeter.log",
        "gc.log",
        "users.csv",
        "report/statistics.json"
      ],
      "correct": 3,
      "explanation": "Results stats."
    },
    {
      "section": "Groovy: call an LLM from a pipeline step",
      "question": "Why might you need to adjust headers and body shape?",
      "options": [
        "Each LLM provider's API differs",
        "JMeter changes them",
        "Groovy requires it",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Provider docs."
    },
    {
      "section": "Groovy: a simple anomaly flag without AI",
      "question": "What threshold flags an anomaly in the snippet?",
      "options": [
        "Any response over 1 ms",
        "Below the mean",
        "Exactly the mean",
        "More than 3 standard deviations above the mean"
      ],
      "correct": 3,
      "explanation": "3 sigma."
    },
    {
      "section": "Groovy: a simple anomaly flag without AI",
      "question": "Why wait for more than 30 samples?",
      "options": [
        "To save memory",
        "JMeter limit",
        "No reason",
        "So the mean and deviation are meaningful"
      ],
      "correct": 3,
      "explanation": "Warm-up."
    },
    {
      "section": "Groovy: a simple anomaly flag without AI",
      "question": "Why build a non-AI anomaly baseline?",
      "options": [
        "AI can't detect anomalies",
        "It's required",
        "To compare AI suggestions against a simple, explainable method",
        "To slow tests"
      ],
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
      "options": [
        "A heap dump",
        "A HAR file from Chrome DevTools",
        "A GC log",
        "An HTML report"
      ],
      "correct": 1,
      "explanation": "Browser traffic."
    },
    {
      "section": "Hands-on lab: AI-driven end-to-end mini project",
      "question": "What limit does the stretch agent have?",
      "options": [
        "Unlimited users",
        "Exactly 1,000 users",
        "No JMeter",
        "It never runs above 50 users"
      ],
      "correct": 3,
      "explanation": "Hard limit."
    },
    {
      "section": "Hands-on lab: AI-driven end-to-end mini project",
      "question": "What does the reflection cover?",
      "options": [
        "Where AI saved time, where it was wrong and which checks caught it",
        "Only the cost",
        "Only screenshots",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Learning."
    },
    {
      "section": "Hands-on lab: AI-driven end-to-end mini project",
      "question": "For the RCA step, what do you paste?",
      "options": [
        "The full heap dump",
        "Three trimmed thread dumps from the /lock test",
        "Passwords",
        "Customer data"
      ],
      "correct": 1,
      "explanation": "Trimmed data."
    },
    {
      "section": "Interview questions",
      "question": "How do you use AI in performance testing?",
      "options": [
        "To replace engineers",
        "For drafts and speed, verifying every number and proving causes with retests",
        "Never",
        "Only for emails"
      ],
      "correct": 1,
      "explanation": "Balanced answer."
    },
    {
      "section": "Interview questions",
      "question": "Risks of AI in this field?",
      "options": [
        "Wrong numbers stated confidently, data leakage and over-trusting",
        "None",
        "Too slow",
        "Too cheap"
      ],
      "correct": 0,
      "explanation": "Risks."
    },
    {
      "section": "Interview questions",
      "question": "Describe an AI agent for performance engineering.",
      "options": [
        "An LLM with tools to run tests and read metrics, in a loop with limits and approvals, logging every step",
        "A chat window only",
        "A JMeter listener",
        "A database trigger"
      ],
      "correct": 0,
      "explanation": "Agent design."
    },
    {
      "section": "Where AI helps, and what you must verify",
      "question": "Can AI convert OpenAPI specs into JMeter steps?",
      "options": [
        "No",
        "Yes, perfectly with no checks",
        "Only for SOAP",
        "Yes, but you must verify correlation and run it clean"
      ],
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
      "options": [
        "It's required syntax",
        "Sets the role and expected depth",
        "It makes AI faster",
        "No effect at all"
      ],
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
    }
  ]
};
