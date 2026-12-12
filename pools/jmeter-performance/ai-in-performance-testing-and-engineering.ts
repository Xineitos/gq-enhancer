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
    }
  ]
};
