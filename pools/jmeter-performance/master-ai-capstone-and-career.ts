import type { MasterPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "jmeter-performance",
  "domain": "ai-capstone-and-career",
  "idPrefix": "jm.m.ai",
  "questions": [
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Where AI helps, and what you must verify",
      "question": "Which task is AI good at in performance work?",
      "options": [
        "Guaranteeing correct numbers",
        "Replacing all testing",
        "Drafting scripts, summarising results and suggesting causes",
        "Signing off releases"
      ],
      "correct": 2,
      "explanation": "Assistant."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Where AI helps, and what you must verify",
      "question": "AI writes a JMeter script. What must you do?",
      "options": [
        "Trust it fully",
        "Deploy it",
        "Review it, run it with 1 user and check correlation and assertions",
        "Delete it"
      ],
      "correct": 2,
      "explanation": "Verify."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Where AI helps, and what you must verify",
      "question": "AI says p95 is 400 ms. What do you do?",
      "options": [
        "Check against the real report data",
        "Publish it",
        "Ignore data",
        "Trust it"
      ],
      "correct": 0,
      "explanation": "Verify numbers."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Where AI helps, and what you must verify",
      "question": "Biggest risk of AI analysis?",
      "options": [
        "Too slow",
        "Too cheap",
        "Too accurate",
        "Confident but wrong conclusions (hallucination)"
      ],
      "correct": 3,
      "explanation": "Hallucination."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Where AI helps, and what you must verify",
      "question": "Who is accountable for the final performance report?",
      "options": [
        "The AI",
        "Nobody",
        "The engineer, not the AI",
        "The vendor"
      ],
      "correct": 2,
      "explanation": "Accountability."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Where AI helps, and what you must verify",
      "question": "AI suggests increasing heap to fix rising memory. Your response?",
      "options": [
        "Check heap dumps for a leak before accepting",
        "Accept blindly",
        "Add heap now",
        "Ignore memory"
      ],
      "correct": 0,
      "explanation": "Verify cause."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Where AI helps, and what you must verify",
      "question": "Good AI use for reports?",
      "options": [
        "Turning findings into a clear summary for managers",
        "Inventing results",
        "Hiding failures",
        "Changing NFRs"
      ],
      "correct": 0,
      "explanation": "Summaries."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Where AI helps, and what you must verify",
      "question": "Good AI use for log analysis?",
      "options": [
        "Deleting logs",
        "Grouping errors and spotting patterns in large logs",
        "Writing fake logs",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Patterns."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Where AI helps, and what you must verify",
      "question": "AI-generated regex for correlation. Next step?",
      "options": [
        "Use directly in prod",
        "Skip testing",
        "Test it on real responses",
        "Delete"
      ],
      "correct": 2,
      "explanation": "Validate."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Where AI helps, and what you must verify",
      "question": "Should you paste customer data into public AI tools?",
      "options": [
        "Yes",
        "No",
        "Only on weekends",
        "Only small amounts"
      ],
      "correct": 1,
      "explanation": "Privacy."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "The ML ideas behind it",
      "question": "Anomaly detection learns what?",
      "options": [
        "Exact future values",
        "Passwords",
        "Normal patterns, then flags values that deviate",
        "Code style"
      ],
      "correct": 2,
      "explanation": "Baseline."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "The ML ideas behind it",
      "question": "Forecasting in performance work predicts what?",
      "options": [
        "Future load or resource usage trends",
        "Past errors",
        "Code bugs",
        "Team mood"
      ],
      "correct": 0,
      "explanation": "Capacity planning."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "The ML ideas behind it",
      "question": "Clustering helps with what?",
      "options": [
        "Grouping similar errors or user sessions",
        "Encrypting data",
        "Speeding servers",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Grouping."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "The ML ideas behind it",
      "question": "Seasonality means what?",
      "options": [
        "Random noise",
        "Server temperature",
        "Regular patterns like daily or weekly peaks",
        "Code releases only"
      ],
      "correct": 2,
      "explanation": "Patterns."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "The ML ideas behind it",
      "question": "Why does a model need training data?",
      "options": [
        "To slow it",
        "Required by law",
        "No reason",
        "To learn what normal looks like"
      ],
      "correct": 3,
      "explanation": "Learning."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "The ML ideas behind it",
      "question": "A model trained only on weekday traffic sees a weekend. Risk?",
      "options": [
        "Perfect accuracy",
        "No change",
        "False anomalies",
        "Faster"
      ],
      "correct": 2,
      "explanation": "Data coverage."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "The ML ideas behind it",
      "question": "Regression (ML) can estimate what for performance?",
      "options": [
        "Font size",
        "Response time as load grows",
        "Code style",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Modelling."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "The ML ideas behind it",
      "question": "LLMs are best described as?",
      "options": [
        "Databases of facts",
        "Models that predict text, useful for drafting and explaining",
        "Load generators",
        "Compilers"
      ],
      "correct": 1,
      "explanation": "LLMs."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Prompting well for performance work",
      "question": "Good prompt for analysis includes what?",
      "options": [
        "Just 'analyse'",
        "Nothing",
        "Context, NFRs, actual data and the format you want",
        "Only a greeting"
      ],
      "correct": 2,
      "explanation": "Context."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Prompting well for performance work",
      "question": "Ask AI to 'cite the numbers it used'. Why?",
      "options": [
        "To slow it",
        "To confuse it",
        "No reason",
        "So you can check its claims against the data"
      ],
      "correct": 3,
      "explanation": "Traceability."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Prompting well for performance work",
      "question": "Give AI a role like 'senior performance engineer'. Effect?",
      "options": [
        "Wrong answers",
        "Answers match the expected expertise and tone",
        "No effect ever",
        "Crashes"
      ],
      "correct": 1,
      "explanation": "Role prompting."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Prompting well for performance work",
      "question": "Large JTL file too big for a prompt. What do you send?",
      "options": [
        "Aggregated statistics, not raw rows",
        "The whole file",
        "Nothing",
        "Screenshots of raw rows"
      ],
      "correct": 0,
      "explanation": "Summarise first."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Prompting well for performance work",
      "question": "Why ask for step-by-step reasoning?",
      "options": [
        "Faster",
        "Required",
        "No reason",
        "Easier to check how the conclusion was reached"
      ],
      "correct": 3,
      "explanation": "Transparency."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Prompting well for performance work",
      "question": "Bad prompt example?",
      "options": [
        "Here is my JMX extractor, the response JSON, and the error; why does the token fail?",
        "Summarise these stats against these NFRs",
        "Draft a Groovy assertion for this JSON",
        "Fix my test"
      ],
      "correct": 3,
      "explanation": "Vague."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Prompting well for performance work",
      "question": "Ask for output as a table or JSON. Why?",
      "options": [
        "Required",
        "Slower",
        "Easier to read or parse in scripts",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Format."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Prompting well for performance work",
      "question": "Should prompts include secrets like API keys?",
      "options": [
        "Yes",
        "Only test keys",
        "No, remove or mask them",
        "Always"
      ],
      "correct": 2,
      "explanation": "Security."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "AI agents and guardrails",
      "question": "What is an AI agent?",
      "options": [
        "An AI that can take actions with tools, not just answer",
        "A browser",
        "A JMeter plugin",
        "A load generator only"
      ],
      "correct": 0,
      "explanation": "Agents."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "AI agents and guardrails",
      "question": "Which action should an AI agent never do without approval?",
      "options": [
        "Start a large load test against production",
        "Summarise a report",
        "Format a table",
        "Draft a script"
      ],
      "correct": 0,
      "explanation": "Guardrail."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "AI agents and guardrails",
      "question": "Guardrail for agents running tests?",
      "options": [
        "No limits",
        "Limits on users, duration and allowed targets",
        "Unlimited budget",
        "Production only"
      ],
      "correct": 1,
      "explanation": "Limits."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "AI agents and guardrails",
      "question": "Why log every agent action?",
      "options": [
        "Fill disk",
        "Auditing and debugging",
        "Required by Java",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Accountability."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "AI agents and guardrails",
      "question": "Human in the loop means what?",
      "options": [
        "No humans",
        "A person approves key decisions",
        "AI approves itself",
        "Random approval"
      ],
      "correct": 1,
      "explanation": "Oversight."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "AI agents and guardrails",
      "question": "Agent credentials should have what?",
      "options": [
        "Admin everywhere",
        "Shared root",
        "Least privilege",
        "None"
      ],
      "correct": 2,
      "explanation": "Security."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "AI agents and guardrails",
      "question": "Agent misreads results and declares pass. Prevention?",
      "options": [
        "Trust the agent",
        "Automated gate checks with real thresholds plus human review",
        "Remove gates",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Checks."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Groovy: call an LLM from a pipeline step",
      "question": "Groovy: which class can send an HTTP POST to an LLM API?",
      "options": [
        "vars",
        "props",
        "java.net.http.HttpClient (or HttpURLConnection)",
        "log"
      ],
      "correct": 2,
      "explanation": "HTTP client."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Groovy: call an LLM from a pipeline step",
      "question": "Where should the LLM API key come from?",
      "options": [
        "An environment variable or CI secret",
        "Hard-coded in the script",
        "Public repo",
        "Comments"
      ],
      "correct": 0,
      "explanation": "Secrets."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Groovy: call an LLM from a pipeline step",
      "question": "What do you send the LLM in a pipeline step?",
      "options": [
        "Raw customer data",
        "Aggregated statistics and NFRs",
        "Passwords",
        "Everything"
      ],
      "correct": 1,
      "explanation": "Minimal data."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Groovy: call an LLM from a pipeline step",
      "question": "Should the LLM's verdict fail the build alone?",
      "options": [
        "No, the threshold gate decides; the LLM summary is advice",
        "Yes always",
        "Only on Fridays",
        "Random"
      ],
      "correct": 0,
      "explanation": "Deterministic gate."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Groovy: call an LLM from a pipeline step",
      "question": "LLM API call fails in the pipeline. What should happen?",
      "options": [
        "Continue with the normal report and log a warning",
        "Fail all builds",
        "Delete results",
        "Retry forever"
      ],
      "correct": 0,
      "explanation": "Graceful."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Groovy: a simple anomaly flag without AI",
      "question": "Simple anomaly rule without AI?",
      "options": [
        "Flag everything",
        "Flag nothing",
        "Flag values more than 3 standard deviations from the mean",
        "Random flags"
      ],
      "correct": 2,
      "explanation": "Z-score."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Groovy: a simple anomaly flag without AI",
      "question": "Groovy: compute the mean of list xs?",
      "options": [
        "xs.mean()",
        "xs.sum() / xs.size()",
        "avg(xs)",
        "xs / 2"
      ],
      "correct": 1,
      "explanation": "Mean.",
      "code": "def mean = xs.sum() / xs.size()"
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Groovy: a simple anomaly flag without AI",
      "question": "Why use simple statistics before AI?",
      "options": [
        "AI is illegal",
        "Statistics are always wrong",
        "No reason",
        "Cheap, explainable and often enough"
      ],
      "correct": 3,
      "explanation": "Simplicity."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Groovy: a simple anomaly flag without AI",
      "question": "Compare today's p95 with the last 7 builds. Flag when?",
      "options": [
        "Never",
        "Always",
        "It exceeds the recent average by a set margin like 20%",
        "Randomly"
      ],
      "correct": 2,
      "explanation": "Regression flag."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Hands-on lab: AI-driven end-to-end mini project",
      "question": "Lab goal?",
      "options": [
        "Let AI do everything unchecked",
        "Skip testing",
        "Only write prompts",
        "Use AI to help script, run, analyse and report, verifying each step"
      ],
      "correct": 3,
      "explanation": "End to end."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Hands-on lab: AI-driven end-to-end mini project",
      "question": "Lab: AI drafts the JMX. First check?",
      "options": [
        "Run 1000 users",
        "Publish report",
        "Run with 1 user and view results",
        "Ignore"
      ],
      "correct": 2,
      "explanation": "Smoke."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Hands-on lab: AI-driven end-to-end mini project",
      "question": "Lab: AI summary claims 'no errors' but report shows 2%. What do you do?",
      "options": [
        "Publish AI's version",
        "Hide errors",
        "Correct the summary using the real data",
        "Delete the report"
      ],
      "correct": 2,
      "explanation": "Verify."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Hands-on lab: AI-driven end-to-end mini project",
      "question": "Lab deliverable?",
      "options": [
        "Script, results, AI-assisted report and notes on what you verified",
        "Only prompts",
        "Only screenshots",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Portfolio."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Interview questions",
      "question": "Interviewer: how do you use AI in performance testing?",
      "options": [
        "For drafting scripts, analysing logs and summarising, always verifying results",
        "It replaces testers",
        "I don't trust any tool",
        "It runs prod tests alone"
      ],
      "correct": 0,
      "explanation": "Balanced."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Interview questions",
      "question": "Interviewer: what are AI's limits in this field?",
      "options": [
        "None",
        "It's always right",
        "Only slow",
        "Can hallucinate, lacks your system context, needs verification"
      ],
      "correct": 3,
      "explanation": "Limits."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Interview questions",
      "question": "Interviewer: how do you keep data safe when using AI?",
      "options": [
        "Paste everything",
        "Mask sensitive data and use approved tools",
        "Share passwords",
        "Ignore policy"
      ],
      "correct": 1,
      "explanation": "Safety."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Interview questions",
      "question": "Interviewer: give an example of AI catching something useful.",
      "options": [
        "Inventing metrics",
        "Changing NFRs",
        "Grouping thousands of errors into a few root causes",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Example."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Interview questions",
      "question": "Interviewer: what is anomaly detection?",
      "options": [
        "Finding data points that don't match learned normal behaviour",
        "Load testing",
        "Correlation",
        "Unit testing"
      ],
      "correct": 0,
      "explanation": "Definition."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Where AI helps, and what you must verify",
      "question": "AI suggests a Groovy script that uses ${var} inside code. Concern?",
      "options": [
        "Breaks script caching; use vars.get",
        "Fine",
        "Faster",
        "Required"
      ],
      "correct": 0,
      "explanation": "Review AI code."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Where AI helps, and what you must verify",
      "question": "Can AI choose NFRs for you?",
      "options": [
        "It can suggest; stakeholders must agree them",
        "Yes alone",
        "No input ever",
        "Only AI"
      ],
      "correct": 0,
      "explanation": "Ownership."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "The ML ideas behind it",
      "question": "Precision vs recall in anomaly alerts?",
      "options": [
        "Precision: flagged ones are real; recall: real ones get flagged",
        "Same",
        "Recall is speed",
        "Precision is cost"
      ],
      "correct": 0,
      "explanation": "Trade-off."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Prompting well for performance work",
      "question": "Follow-up prompt after a vague answer?",
      "options": [
        "Ask for specific evidence and the data it relied on",
        "Accept it",
        "Give up",
        "Restart"
      ],
      "correct": 0,
      "explanation": "Iterate."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "AI agents and guardrails",
      "question": "Agent can scale infrastructure. Safe limit?",
      "options": [
        "Unlimited",
        "No logging",
        "Admin rights",
        "A max instance count and budget cap"
      ],
      "correct": 3,
      "explanation": "Cost guardrail."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Groovy: call an LLM from a pipeline step",
      "question": "Why set a timeout on the LLM HTTP call?",
      "options": [
        "Faster model",
        "Required by JSON",
        "So a slow API doesn't hang the pipeline",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Timeout."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Groovy: a simple anomaly flag without AI",
      "question": "Groovy: standard deviation needs what first?",
      "options": [
        "The mean of the values",
        "The max",
        "The median only",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Variance."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Hands-on lab: AI-driven end-to-end mini project",
      "question": "Why record which AI suggestions you rejected?",
      "options": [
        "Required",
        "Shows judgment and helps improve prompts",
        "No reason",
        "To hide work"
      ],
      "correct": 1,
      "explanation": "Learning."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Interview questions",
      "question": "Interviewer: would you let AI run tests against production?",
      "options": [
        "Only with approvals, strict limits and monitoring",
        "Yes freely",
        "Always",
        "No checks"
      ],
      "correct": 0,
      "explanation": "Guardrails."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Capstone: performance engineering of a shop",
      "question": "Capstone scope?",
      "options": [
        "Only record a script",
        "Only write a resume",
        "Only read docs",
        "Plan, script, run, monitor, analyse and report on a shop application"
      ],
      "correct": 3,
      "explanation": "End to end."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Capstone: performance engineering of a shop",
      "question": "Which test types should the capstone include?",
      "options": [
        "Load, stress and soak (plus a baseline)",
        "Only smoke",
        "Only unit",
        "None"
      ],
      "correct": 0,
      "explanation": "Coverage."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Capstone: performance engineering of a shop",
      "question": "Where should capstone work be published?",
      "options": [
        "Nowhere",
        "Private email",
        "USB stick",
        "GitHub with README and reports"
      ],
      "correct": 3,
      "explanation": "Portfolio."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Capstone: performance engineering of a shop",
      "question": "Capstone must show a bottleneck and what?",
      "options": [
        "Only the bottleneck",
        "Nothing else",
        "A new tool",
        "The fix and a rerun proving improvement"
      ],
      "correct": 3,
      "explanation": "Before/after."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Capstone: performance engineering of a shop",
      "question": "Why include monitoring screenshots?",
      "options": [
        "Decoration",
        "Required by Git",
        "No reason",
        "Evidence linking client results to server behaviour"
      ],
      "correct": 3,
      "explanation": "Evidence."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Capstone: performance engineering of a shop",
      "question": "Capstone CI part?",
      "options": [
        "A pipeline that runs a smoke test and enforces an NFR gate",
        "Manual runs only",
        "No CI",
        "Only deploy"
      ],
      "correct": 0,
      "explanation": "Automation."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Final report outline",
      "question": "First section of the final report?",
      "options": [
        "Raw JTL",
        "Appendix",
        "Executive summary",
        "Glossary"
      ],
      "correct": 2,
      "explanation": "Summary first."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Final report outline",
      "question": "What goes in the executive summary?",
      "options": [
        "All raw data",
        "Pass/fail vs NFRs, key risks and recommendations in plain language",
        "Code listings",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Audience."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Final report outline",
      "question": "Which section lists environment, tools and data?",
      "options": [
        "Executive summary",
        "Test setup / approach",
        "Glossary",
        "Cover page"
      ],
      "correct": 1,
      "explanation": "Setup."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Final report outline",
      "question": "Results section should compare what?",
      "options": [
        "Colours",
        "Team members",
        "Nothing",
        "Measured KPIs against NFRs"
      ],
      "correct": 3,
      "explanation": "Comparison."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Final report outline",
      "question": "Where do detailed charts and logs go?",
      "options": [
        "Executive summary",
        "Title",
        "Appendix",
        "Nowhere"
      ],
      "correct": 2,
      "explanation": "Detail."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Final report outline",
      "question": "Recommendations should be what?",
      "options": [
        "Vague",
        "Unrelated",
        "Hidden",
        "Specific, prioritised and linked to evidence"
      ],
      "correct": 3,
      "explanation": "Actionable."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Final report outline",
      "question": "Why state limitations in the report?",
      "options": [
        "To lengthen",
        "Required",
        "No reason",
        "Readers know how far results can be trusted"
      ],
      "correct": 3,
      "explanation": "Honesty."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Interview preparation",
      "question": "Best way to answer 'tell me about a performance issue you found'?",
      "options": [
        "Talk generally",
        "Blame others",
        "Say none",
        "STAR: situation, task, action, result with numbers"
      ],
      "correct": 3,
      "explanation": "STAR."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Interview preparation",
      "question": "Why bring numbers to interview stories?",
      "options": [
        "Required",
        "To confuse",
        "They show measurable impact (e.g. p95 from 3 s to 800 ms)",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Impact."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Interview preparation",
      "question": "Which tools should you be ready to discuss?",
      "options": [
        "Only Excel",
        "JMeter, monitoring/APM, CI and JVM analysis tools",
        "Only Paint",
        "None"
      ],
      "correct": 1,
      "explanation": "Toolkit."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Interview preparation",
      "question": "How to prepare for whiteboard questions?",
      "options": [
        "Memorise colours",
        "Skip",
        "Learn HTML only",
        "Practise Little's Law, workload models and bottleneck reasoning"
      ],
      "correct": 3,
      "explanation": "Practice."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Interview preparation",
      "question": "How should you explain a capstone in an interview?",
      "options": [
        "Read the README aloud",
        "Skip it",
        "Goal, approach, key finding, fix and measured result",
        "Only say 'it worked'"
      ],
      "correct": 2,
      "explanation": "Clear story."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Scenario questions",
      "question": "Scenario: response time doubles after a release. First step?",
      "options": [
        "Roll back blindly",
        "Compare against the baseline and check what changed in the release",
        "Add servers",
        "Ignore"
      ],
      "correct": 1,
      "explanation": "Investigate."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Scenario questions",
      "question": "Scenario: test passes in staging but production is slow. Possible reason?",
      "options": [
        "JMeter bug",
        "Different data volumes, configuration or traffic patterns",
        "Fonts",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Environment gap."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Scenario questions",
      "question": "Scenario: errors appear only above 300 users. What do you investigate?",
      "options": [
        "Pool limits, thread limits, locks and timeouts",
        "Script colours",
        "Report theme",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Limits."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Scenario questions",
      "question": "Scenario: manager wants results tomorrow but no NFRs exist. What do you do?",
      "options": [
        "Run with no targets",
        "Propose measurable targets from data and get quick agreement",
        "Refuse",
        "Invent pass"
      ],
      "correct": 1,
      "explanation": "Pragmatic."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Scenario questions",
      "question": "Scenario: soak test shows slow memory growth. Next?",
      "options": [
        "Heap dumps at intervals and MAT comparison",
        "Ignore",
        "Shorter test",
        "More users"
      ],
      "correct": 0,
      "explanation": "Leak hunt."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Scenario questions",
      "question": "Scenario: load generator CPU at 95%. What does it mean?",
      "options": [
        "Server is slow",
        "Perfect",
        "Nothing",
        "Results are unreliable; add workers or reduce client work"
      ],
      "correct": 3,
      "explanation": "Client bottleneck."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Scenario questions",
      "question": "Scenario: DB CPU 100% and slow queries. Recommendation?",
      "options": [
        "Analyse query plans, add indexes, cache hot reads",
        "Add app servers only",
        "More JMeter threads",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "DB tuning."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Scenario questions",
      "question": "Scenario: third-party payment API is slow in tests. Approach?",
      "options": [
        "Stub or virtualise it and test it separately with permission",
        "Hammer it",
        "Ignore",
        "Remove payments"
      ],
      "correct": 0,
      "explanation": "Service virtualisation."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Scenario questions",
      "question": "Scenario: results vary a lot between identical runs. Cause?",
      "options": [
        "Perfect setup",
        "Unstable environment or shared resources",
        "Good data",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Noise."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Scenario questions",
      "question": "Scenario: CDN added and static load disappears from servers. Test change?",
      "options": [
        "Exclude static assets or point them at the CDN in the test",
        "Keep hammering origin",
        "Ignore",
        "Delete test"
      ],
      "correct": 0,
      "explanation": "Realism."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Resume and job search",
      "question": "Strong resume bullet?",
      "options": [
        "Did performance testing",
        "Cut checkout p95 from 3.1 s to 900 ms by finding a DB lock under 500-user load",
        "Used JMeter sometimes",
        "Worked hard"
      ],
      "correct": 1,
      "explanation": "Impact."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Resume and job search",
      "question": "What should a performance resume highlight?",
      "options": [
        "Hobbies only",
        "Tools, results with numbers, and bottlenecks solved",
        "Only education",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Focus."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Resume and job search",
      "question": "Why link GitHub on the resume?",
      "options": [
        "Required",
        "To fill space",
        "No reason",
        "Shows real scripts and reports"
      ],
      "correct": 3,
      "explanation": "Proof."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Resume and job search",
      "question": "Which job titles fit this skill set?",
      "options": [
        "Graphic Designer",
        "Accountant",
        "Copywriter",
        "Performance Test Engineer, Performance Engineer, SRE"
      ],
      "correct": 3,
      "explanation": "Titles."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Resume and job search",
      "question": "How to tailor a resume per job?",
      "options": [
        "Never change it",
        "Add unrelated skills",
        "Match keywords and tools in the job description",
        "Remove numbers"
      ],
      "correct": 2,
      "explanation": "Tailoring."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Resume and job search",
      "question": "LinkedIn tip for job search?",
      "options": [
        "Stay inactive",
        "Post short write-ups of your capstone findings",
        "Hide skills",
        "Only like posts"
      ],
      "correct": 1,
      "explanation": "Visibility."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Command cheat sheet",
      "question": "Run a test headless and build the report in one command?",
      "options": [
        "jmeter -gui -r",
        "jmeter -t only",
        "jmeter -n -t plan.jmx -l res.jtl -e -o report",
        "jmeter -g plan"
      ],
      "correct": 2,
      "explanation": "One liner."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Command cheat sheet",
      "question": "Thread dump command?",
      "options": [
        "jmap -dump",
        "free -m",
        "iostat",
        "jstack <pid>"
      ],
      "correct": 3,
      "explanation": "Threads."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Command cheat sheet",
      "question": "Heap dump command?",
      "options": [
        "jstack <pid>",
        "top",
        "kill -3",
        "jmap -dump:live,format=b,file=h.hprof <pid>"
      ],
      "correct": 3,
      "explanation": "Heap."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Command cheat sheet",
      "question": "List Java processes?",
      "options": [
        "jps -l",
        "ls java",
        "java -ps",
        "ps-java"
      ],
      "correct": 0,
      "explanation": "PIDs."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Command cheat sheet",
      "question": "Start a JMeter worker?",
      "options": [
        "jmeter -gui",
        "jmeter-server",
        "jmeter -x",
        "java -server"
      ],
      "correct": 1,
      "explanation": "Worker."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Command cheat sheet",
      "question": "Linux CPU and memory overview?",
      "options": [
        "top",
        "cat",
        "mkdir",
        "touch"
      ],
      "correct": 0,
      "explanation": "Monitor."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Glossary",
      "question": "Throughput?",
      "options": [
        "Requests processed per unit of time",
        "Response size",
        "Users idle",
        "Heap size"
      ],
      "correct": 0,
      "explanation": "Term."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Glossary",
      "question": "Latency?",
      "options": [
        "Total download",
        "Time to first byte of a response",
        "Think time",
        "Ramp-up"
      ],
      "correct": 1,
      "explanation": "Term."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Glossary",
      "question": "Think time?",
      "options": [
        "Server CPU time",
        "Pause a user takes between actions",
        "GC time",
        "Network time"
      ],
      "correct": 1,
      "explanation": "Term."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Glossary",
      "question": "Ramp-up?",
      "options": [
        "Time to start all virtual users",
        "Test duration",
        "Think time",
        "Heap"
      ],
      "correct": 0,
      "explanation": "Term."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Glossary",
      "question": "NFR?",
      "options": [
        "Non-functional requirement such as a response time target",
        "New feature request",
        "Network fault report",
        "Null field rule"
      ],
      "correct": 0,
      "explanation": "Term."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Glossary",
      "question": "Baseline?",
      "options": [
        "Final report",
        "Peak test",
        "A reference result to compare future runs against",
        "Error log"
      ],
      "correct": 2,
      "explanation": "Term."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Glossary",
      "question": "Correlation?",
      "options": [
        "Comparing two charts",
        "Merging tests",
        "Sorting logs",
        "Capturing dynamic values and reusing them in later requests"
      ],
      "correct": 3,
      "explanation": "Term."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Glossary",
      "question": "Saturation?",
      "options": [
        "Idle system",
        "Empty heap",
        "A resource is fully used and extra load only queues",
        "No users"
      ],
      "correct": 2,
      "explanation": "Term."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Glossary",
      "question": "APDEX?",
      "options": [
        "A Java tool",
        "A GC type",
        "A protocol",
        "A satisfaction score based on response time thresholds"
      ],
      "correct": 3,
      "explanation": "Term."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Glossary",
      "question": "Soak test?",
      "options": [
        "A long test at steady load to find leaks and degradation",
        "A quick sanity check",
        "A spike",
        "A unit test"
      ],
      "correct": 0,
      "explanation": "Term."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Glossary",
      "question": "Percentile (p95)?",
      "options": [
        "The value below which 95% of measurements fall",
        "The average",
        "The maximum",
        "The error rate"
      ],
      "correct": 0,
      "explanation": "Term."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Recommended resources",
      "question": "Where are official JMeter changes listed?",
      "options": [
        "Wikipedia only",
        "jmeter.apache.org changes page",
        "Random blogs",
        "Nowhere"
      ],
      "correct": 1,
      "explanation": "Release notes."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Recommended resources",
      "question": "Where are JMeter plugins found?",
      "options": [
        "npm",
        "jmeter-plugins.org (Plugins Manager)",
        "PyPI",
        "App Store"
      ],
      "correct": 1,
      "explanation": "Plugins."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Recommended resources",
      "question": "Why follow the JMeter changes page?",
      "options": [
        "Required to run",
        "For pricing",
        "No reason",
        "To learn new features, fixes and removed items"
      ],
      "correct": 3,
      "explanation": "Stay current."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Recommended resources",
      "question": "Where can you practise JVM analysis tools?",
      "options": [
        "Only in production",
        "Nowhere",
        "Using sample apps and JDK tools on your own machine",
        "Only paid courses"
      ],
      "correct": 2,
      "explanation": "Practice."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Final report outline",
      "question": "Should the report include the test scripts?",
      "options": [
        "Yes, link or attach them for reproducibility",
        "No",
        "Only screenshots",
        "Never"
      ],
      "correct": 0,
      "explanation": "Reproducible."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Interview preparation",
      "question": "How do you answer a question you don't know?",
      "options": [
        "Make something up",
        "Change topic",
        "Stay silent",
        "Say so and explain how you'd find out"
      ],
      "correct": 3,
      "explanation": "Honesty."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Scenario questions",
      "question": "Scenario: product owner disputes your findings. What do you do?",
      "options": [
        "Walk through the evidence and reproduce together",
        "Change the numbers",
        "Give up",
        "Escalate angrily"
      ],
      "correct": 0,
      "explanation": "Evidence."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Capstone: performance engineering of a shop",
      "question": "Why repeat the capstone baseline after each fix?",
      "options": [
        "To waste time",
        "To measure the effect of each change",
        "Required",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Measurement."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Command cheat sheet",
      "question": "Generate a report from an old JTL?",
      "options": [
        "jmeter -g res.jtl -o report2",
        "jmeter -n res.jtl",
        "jmeter -r res",
        "jmeter report"
      ],
      "correct": 0,
      "explanation": "Report."
    }
  ]
};
