import type { MasterPool, MasterSeedQuestion } from "../types";

// 2026-12-12: all 120 original questions retired (kept so ids keep their positions) and replaced by
// harder, lesson-only questions — two thirds code snippets, verified by running them.
const retireFirst = (n: number) => (q: MasterSeedQuestion, i: number): MasterSeedQuestion =>
  i < n ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "jmeter-performance",
  "domain": "ai-capstone-and-career",
  "idPrefix": "jm.m.ai",
  "questions": ([
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Where AI helps, and what you must verify",
      "question": "Which task is AI good at in performance work?",
      "options": ["Guaranteeing the numbers it reports", "Replacing the whole testing effort", "Drafting scripts, summaries and possible causes", "Signing off releases on the team's behalf"],
      "correct": 2,
      "explanation": "Assistant."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Where AI helps, and what you must verify",
      "question": "AI writes a JMeter script. What must you do?",
      "options": ["Trust it — AI scripts are tested", "Deploy it straight to the pipeline", "Review it, run 1 user, check correlation", "Delete it and record by hand instead"],
      "correct": 2,
      "explanation": "Verify."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Where AI helps, and what you must verify",
      "question": "AI says p95 is 400 ms. What do you do?",
      "options": ["Check it against the real report", "Publish it in the summary", "Round it and move on", "Trust it if it sounds right"],
      "correct": 0,
      "explanation": "Verify numbers."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Where AI helps, and what you must verify",
      "question": "Biggest risk of AI analysis?",
      "options": ["It's too slow for big result files", "It's too cheap to be trusted", "It's too accurate for real data", "Confident but wrong conclusions"],
      "correct": 3,
      "explanation": "Hallucination."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Where AI helps, and what you must verify",
      "question": "Who is accountable for the final performance report?",
      "options": ["The AI tool that drafted it", "Nobody, if AI wrote it", "The engineer, not the AI", "The AI tool's vendor"],
      "correct": 2,
      "explanation": "Accountability."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Where AI helps, and what you must verify",
      "question": "AI suggests increasing heap to fix rising memory. Your response?",
      "options": ["Check heap dumps for a leak first", "Accept it — more heap always helps", "Double the heap now, then test", "Ignore memory and watch CPU"],
      "correct": 0,
      "explanation": "Verify cause."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Where AI helps, and what you must verify",
      "question": "Good AI use for reports?",
      "options": ["Turning findings into a clear manager summary", "Filling gaps where results are missing", "Softening failures so they read better", "Adjusting NFRs to match the results"],
      "correct": 0,
      "explanation": "Summaries."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Where AI helps, and what you must verify",
      "question": "Good AI use for log analysis?",
      "options": ["Deleting noisy log lines", "Grouping errors and spotting patterns", "Writing sample logs for tests", "Rotating logs on the servers"],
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
      "options": ["Exact future values, down to the ms", "The credentials the app uses to log in", "Normal patterns, then flags deviations", "The team's coding style and conventions"],
      "correct": 2,
      "explanation": "Baseline."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "The ML ideas behind it",
      "question": "Forecasting in performance work predicts what?",
      "options": ["Future load or resource trends", "The errors seen in past runs", "Bugs hidden in the code", "How busy the team will be"],
      "correct": 0,
      "explanation": "Capacity planning."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "The ML ideas behind it",
      "question": "Clustering helps with what?",
      "options": ["Grouping similar errors or sessions", "Encrypting sensitive test data", "Making the servers run faster", "Ordering requests by time"],
      "correct": 0,
      "explanation": "Grouping."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "The ML ideas behind it",
      "question": "Seasonality means what?",
      "options": ["Random noise in the metrics", "Server room temperature changes", "Regular daily or weekly peaks", "Spikes caused by code releases"],
      "correct": 2,
      "explanation": "Patterns."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "The ML ideas behind it",
      "question": "Why does a model need training data?",
      "options": ["To slow down its predictions", "Because regulations require it", "There's no real reason to", "To learn what normal looks like"],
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
      "options": ["The UI font size per page", "Response time as load grows", "The team's code style", "The test's start time"],
      "correct": 1,
      "explanation": "Modelling."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "The ML ideas behind it",
      "question": "LLMs are best described as?",
      "options": ["Databases of verified facts", "Text predictors, good for drafts", "Load generators for APIs", "Compilers for test scripts"],
      "correct": 1,
      "explanation": "LLMs."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Prompting well for performance work",
      "question": "Good prompt for analysis includes what?",
      "options": ["Just the word \"analyse\" and the file", "Nothing — let the model decide context", "Context, NFRs, data, output format", "A friendly greeting and a thank-you"],
      "correct": 2,
      "explanation": "Context."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Prompting well for performance work",
      "question": "Ask AI to 'cite the numbers it used'. Why?",
      "options": ["To slow its answer down", "To test whether it gets confused", "It makes the answer shorter", "So you can check its claims"],
      "correct": 3,
      "explanation": "Traceability."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Prompting well for performance work",
      "question": "Give AI a role like 'senior performance engineer'. Effect?",
      "options": ["It gives less accurate answers", "Answers match that expertise and tone", "It has no effect on any model", "It makes the model crash"],
      "correct": 1,
      "explanation": "Role prompting."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Prompting well for performance work",
      "question": "Large JTL file too big for a prompt. What do you send?",
      "options": ["Aggregated stats, not raw rows", "The whole raw file, split up", "Nothing — describe it instead", "Screenshots of the raw rows"],
      "correct": 0,
      "explanation": "Summarise first."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Prompting well for performance work",
      "question": "Why ask for step-by-step reasoning?",
      "options": ["It makes the answer come faster", "The model requires it to answer", "It has no real benefit", "You can check how it concluded"],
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
      "options": ["The API requires that format", "It slows the model down usefully", "Easier to read or parse in scripts", "It has no real benefit"],
      "correct": 2,
      "explanation": "Format."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Prompting well for performance work",
      "question": "Should prompts include secrets like API keys?",
      "options": ["Yes, so it can call the APIs", "Only test or sandbox keys", "No — remove or mask them", "Yes, if the tool is private"],
      "correct": 2,
      "explanation": "Security."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "AI agents and guardrails",
      "question": "What is an AI agent?",
      "options": ["An AI that acts with tools, not just answers", "A headless browser driven by scripts", "A JMeter plugin for running tests", "A load generator with an AI name"],
      "correct": 0,
      "explanation": "Agents."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "AI agents and guardrails",
      "question": "Which action should an AI agent never do without approval?",
      "options": ["Start a big load test on production", "Summarise a finished report", "Format a results table", "Draft a new test script"],
      "correct": 0,
      "explanation": "Guardrail."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "AI agents and guardrails",
      "question": "Guardrail for agents running tests?",
      "options": ["No limits, so it can explore", "Limits on users, time and targets", "An unlimited cloud budget", "Allow production targets only"],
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
      "options": ["No humans are involved", "A person approves key decisions", "The AI approves its own work", "Approvals are given at random"],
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
      "options": ["Trust the agent's verdict", "Real threshold gates plus human review", "Remove the gates to avoid conflict", "Nothing — it'll learn over time"],
      "correct": 1,
      "explanation": "Checks."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Groovy: call an LLM from a pipeline step",
      "question": "Groovy: which class can send an HTTP POST to an LLM API?",
      "options": ["JMeterVariables, via the vars object", "JMeterProperties, via the props object", "java.net.http.HttpClient (or HttpURLConnection)", "groovy.json.JsonSlurper with a POST method"],
      "correct": 2,
      "explanation": "HTTP client."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Groovy: call an LLM from a pipeline step",
      "question": "Where should the LLM API key come from?",
      "options": ["An env variable or CI secret", "Hard-coded in the script", "A public repository file", "A comment in the test plan"],
      "correct": 0,
      "explanation": "Secrets."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Groovy: call an LLM from a pipeline step",
      "question": "What do you send the LLM in a pipeline step?",
      "options": ["Raw customer records", "Aggregated stats and NFRs", "Database passwords", "Everything it can read"],
      "correct": 1,
      "explanation": "Minimal data."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Groovy: call an LLM from a pipeline step",
      "question": "Should the LLM's verdict fail the build alone?",
      "options": ["No — the gate decides; the LLM summary advises", "Yes — its verdict should always be final", "Only on release days, as a second check", "Only when the gate itself is unavailable"],
      "correct": 0,
      "explanation": "Deterministic gate."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Groovy: call an LLM from a pipeline step",
      "question": "LLM API call fails in the pipeline. What should happen?",
      "options": ["Carry on with the normal report and warn", "Fail every build until it's fixed", "Delete that run's results to be safe", "Retry the call forever until it works"],
      "correct": 0,
      "explanation": "Graceful."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Groovy: a simple anomaly flag without AI",
      "question": "Simple anomaly rule without AI?",
      "options": ["Flag every value above the mean", "Flag nothing until users complain", "Flag values > 3 std devs from mean", "Flag a random sample for review"],
      "correct": 2,
      "explanation": "Z-score."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Groovy: a simple anomaly flag without AI",
      "question": "Groovy: compute the mean of list xs?",
      "options": ["xs.mean() on the list", "xs.sum() / xs.size()", "avg(xs) from Math", "xs.average() / 2"],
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
      "options": ["Never — build-to-build trends are noise", "Always, on every single build", "It beats the recent average by ~20%", "Only when the build itself fails"],
      "correct": 2,
      "explanation": "Regression flag."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Hands-on lab: AI-driven end-to-end mini project",
      "question": "Lab goal?",
      "options": ["Let AI do everything unchecked", "Skip the testing steps entirely", "Only practise writing prompts", "Use AI at each step, verifying it"],
      "correct": 3,
      "explanation": "End to end."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Hands-on lab: AI-driven end-to-end mini project",
      "question": "Lab: AI drafts the JMX. First check?",
      "options": ["Run it at 1,000 users", "Publish the report", "Run 1 user, view results", "Ignore the draft"],
      "correct": 2,
      "explanation": "Smoke."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Hands-on lab: AI-driven end-to-end mini project",
      "question": "Lab: AI summary claims 'no errors' but report shows 2%. What do you do?",
      "options": ["Publish the AI's version", "Hide the errors", "Fix it from the real data", "Delete the report"],
      "correct": 2,
      "explanation": "Verify."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Hands-on lab: AI-driven end-to-end mini project",
      "question": "Lab deliverable?",
      "options": ["Script, results, AI-assisted report, verification notes", "Only the prompts that were used along the way", "Only screenshots of the AI conversations", "Nothing — the lab is ungraded practice"],
      "correct": 0,
      "explanation": "Portfolio."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Interview questions",
      "question": "Interviewer: how do you use AI in performance testing?",
      "options": ["Drafting, log analysis and summaries — always verified", "It mostly replaces manual testers on the team", "I avoid it — I don't trust any of these tools", "It can run production tests for me on its own"],
      "correct": 0,
      "explanation": "Balanced."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Interview questions",
      "question": "Interviewer: what are AI's limits in this field?",
      "options": ["None — it's reliable now", "It's always right with data", "It's only a bit slow", "It hallucinates and lacks context"],
      "correct": 3,
      "explanation": "Limits."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Interview questions",
      "question": "Interviewer: how do you keep data safe when using AI?",
      "options": ["Paste everything for context", "Mask data; use approved tools", "Share passwords when needed", "Ignore policy for speed"],
      "correct": 1,
      "explanation": "Safety."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Interview questions",
      "question": "Interviewer: give an example of AI catching something useful.",
      "options": ["Filling in metrics that were missing", "Proposing NFRs that results would pass", "Grouping thousands of errors into a few causes", "Rewriting the report in a friendlier tone"],
      "correct": 2,
      "explanation": "Example."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Interview questions",
      "question": "Interviewer: what is anomaly detection?",
      "options": ["Finding points that break learned normal behaviour", "Running a load test at a fixed rate", "Capturing dynamic values from responses", "Testing a single function in isolation"],
      "correct": 0,
      "explanation": "Definition."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Where AI helps, and what you must verify",
      "question": "AI suggests a Groovy script that uses ${var} inside code. Concern?",
      "options": ["It breaks caching — use vars.get", "It's fine — it works as written", "It makes the script run faster", "JMeter requires that syntax"],
      "correct": 0,
      "explanation": "Review AI code."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Where AI helps, and what you must verify",
      "question": "Can AI choose NFRs for you?",
      "options": ["It can suggest; stakeholders agree them", "Yes — it can set them by itself", "No — it can't offer any input", "Only AI should set them"],
      "correct": 0,
      "explanation": "Ownership."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "The ML ideas behind it",
      "question": "Precision vs recall in anomaly alerts?",
      "options": ["Precision: flags are real; recall: real ones are flagged", "They mean exactly the same thing for alerting", "Recall measures alert speed; precision its cost", "Precision is the cost; recall is the accuracy"],
      "correct": 0,
      "explanation": "Trade-off."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Prompting well for performance work",
      "question": "Follow-up prompt after a vague answer?",
      "options": ["Ask for evidence and the data it used", "Accept it and move on to the next step", "Give up on AI for this kind of question", "Restart in a new chat with the same prompt"],
      "correct": 0,
      "explanation": "Iterate."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "AI agents and guardrails",
      "question": "Agent can scale infrastructure. Safe limit?",
      "options": ["No limit, to handle any load", "No logging, to save cost", "Admin rights on the account", "A max instance count and budget"],
      "correct": 3,
      "explanation": "Cost guardrail."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Groovy: call an LLM from a pipeline step",
      "question": "Why set a timeout on the LLM HTTP call?",
      "options": ["It makes the model respond faster", "The JSON body requires a timeout", "A slow API can't hang the pipeline", "There's no real reason to set one"],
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
      "options": ["Reviewers require a full list of them", "It shows judgment; improves prompts", "There's no real reason to record them", "It hides how much AI did the work"],
      "correct": 1,
      "explanation": "Learning."
    },
    {
      "topic": "ai-in-performance-testing-and-engineering",
      "section": "Interview questions",
      "question": "Interviewer: would you let AI run tests against production?",
      "options": ["Only with approvals, strict limits, monitoring", "Yes, freely — it's faster and it's tested", "Always, as long as it runs during off-peak", "Yes, with no checks once it's been piloted"],
      "correct": 0,
      "explanation": "Guardrails."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Capstone: performance engineering of a shop",
      "question": "Capstone scope?",
      "options": ["Only record a single checkout script", "Only write the resume and cover letter", "Only read the docs and summarise them", "Plan, script, run, monitor, analyse, report"],
      "correct": 3,
      "explanation": "End to end."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Capstone: performance engineering of a shop",
      "question": "Which test types should the capstone include?",
      "options": ["Load, stress and soak, plus a baseline", "Only a smoke test at 1 user", "Only unit tests for the scripts", "None — scripting is enough"],
      "correct": 0,
      "explanation": "Coverage."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Capstone: performance engineering of a shop",
      "question": "Where should capstone work be published?",
      "options": ["Nowhere — keep it private", "Sent by private email", "On a USB stick", "GitHub with README and reports"],
      "correct": 3,
      "explanation": "Portfolio."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Capstone: performance engineering of a shop",
      "question": "Capstone must show a bottleneck and what?",
      "options": ["Only the bottleneck itself", "Nothing else is needed", "A new tool to replace JMeter", "The fix and a rerun proving it"],
      "correct": 3,
      "explanation": "Before/after."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Capstone: performance engineering of a shop",
      "question": "Why include monitoring screenshots?",
      "options": ["Decoration for the report", "Git requires images", "There's no real reason", "Evidence tying results to servers"],
      "correct": 3,
      "explanation": "Evidence."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Capstone: performance engineering of a shop",
      "question": "Capstone CI part?",
      "options": ["A pipeline with a smoke test and an NFR gate", "Manual runs from the GUI before each release", "No CI — the capstone is run locally only", "A deploy step with no test or gate in it"],
      "correct": 0,
      "explanation": "Automation."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Final report outline",
      "question": "First section of the final report?",
      "options": ["Raw JTL data", "Appendix", "Executive summary", "Glossary"],
      "correct": 2,
      "explanation": "Summary first."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Final report outline",
      "question": "What goes in the executive summary?",
      "options": ["All the raw data, unfiltered", "Pass/fail vs NFRs, risks and advice, plainly", "Full code listings for each script", "Nothing — it's optional"],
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
      "options": ["Colours on the graphs", "Team member effort", "Nothing in particular", "Measured KPIs vs NFRs"],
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
      "options": ["Vague, so they stay flexible", "Unrelated to the findings", "Hidden in the appendix", "Specific, prioritised, evidenced"],
      "correct": 3,
      "explanation": "Actionable."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Final report outline",
      "question": "Why state limitations in the report?",
      "options": ["To make the report look more thorough", "Because the client contract requires it", "To excuse any failed NFRs in advance", "So readers know how far to trust it"],
      "correct": 3,
      "explanation": "Honesty."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Interview preparation",
      "question": "Best way to answer 'tell me about a performance issue you found'?",
      "options": ["Talk in general terms", "Blame other teams", "Say you found none", "STAR, with real numbers"],
      "correct": 3,
      "explanation": "STAR."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Interview preparation",
      "question": "Why bring numbers to interview stories?",
      "options": ["Interviewers ask for numbers on every answer", "They make the story harder to challenge", "They show measurable impact, e.g. p95 3 s → 800 ms", "They make the answer sound more technical"],
      "correct": 2,
      "explanation": "Impact."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Interview preparation",
      "question": "Which tools should you be ready to discuss?",
      "options": ["Only Excel and charts", "JMeter, APM, CI and JVM tools", "Only Selenium and UI tools", "None — tools don't matter"],
      "correct": 1,
      "explanation": "Toolkit."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Interview preparation",
      "question": "How to prepare for whiteboard questions?",
      "options": ["Memorise the report colour schemes", "Skip them and hope they don't come up", "Learn HTML and CSS layout rules", "Practise Little's Law, models, bottlenecks"],
      "correct": 3,
      "explanation": "Practice."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Interview preparation",
      "question": "How should you explain a capstone in an interview?",
      "options": ["Read the README out loud, top to bottom", "Skip it — it's already on the resume", "Goal, approach, finding, fix, measured result", "Only say that it worked and passed"],
      "correct": 2,
      "explanation": "Clear story."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Scenario questions",
      "question": "Scenario: response time doubles after a release. First step?",
      "options": ["Roll back without checking", "Compare to baseline; check the changes", "Add more servers right away", "Ignore it until users complain"],
      "correct": 1,
      "explanation": "Investigate."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Scenario questions",
      "question": "Scenario: test passes in staging but production is slow. Possible reason?",
      "options": ["A bug in the JMeter version", "Different data, config or traffic", "Different fonts on the pages", "Nothing — it's random"],
      "correct": 1,
      "explanation": "Environment gap."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Scenario questions",
      "question": "Scenario: errors appear only above 300 users. What do you investigate?",
      "options": ["Pool and thread limits, locks, timeouts", "The script's sampler naming labels", "The HTML report's colour theme", "Nothing — errors are normal there"],
      "correct": 0,
      "explanation": "Limits."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Scenario questions",
      "question": "Scenario: manager wants results tomorrow but no NFRs exist. What do you do?",
      "options": ["Run it anyway with no targets at all", "Propose data-based targets and agree fast", "Refuse to run any test without NFRs", "Declare a pass and fill in targets later"],
      "correct": 1,
      "explanation": "Pragmatic."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Scenario questions",
      "question": "Scenario: soak test shows slow memory growth. Next?",
      "options": ["Heap dumps over time, compared in MAT", "Ignore it — slow growth is expected", "Run a shorter test to avoid it", "Add more users to speed up growth"],
      "correct": 0,
      "explanation": "Leak hunt."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Scenario questions",
      "question": "Scenario: load generator CPU at 95%. What does it mean?",
      "options": ["The server is slow under load", "It's perfect — fully utilised", "Nothing to worry about", "Unreliable results — add workers"],
      "correct": 3,
      "explanation": "Client bottleneck."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Scenario questions",
      "question": "Scenario: DB CPU 100% and slow queries. Recommendation?",
      "options": ["Query plans, indexes, cache hot reads", "Add app servers, and nothing else", "Add more JMeter threads", "Nothing — it's expected"],
      "correct": 0,
      "explanation": "DB tuning."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Scenario questions",
      "question": "Scenario: third-party payment API is slow in tests. Approach?",
      "options": ["Stub/virtualise it; test it separately with permission", "Hammer it at full load to prove it's the bottleneck", "Ignore it and report the slow results as they are", "Remove payments from every test flow permanently"],
      "correct": 0,
      "explanation": "Service virtualisation."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Scenario questions",
      "question": "Scenario: results vary a lot between identical runs. Cause?",
      "options": ["A perfectly stable setup", "Unstable env or shared resources", "Good, varied test data", "Nothing — it's normal"],
      "correct": 1,
      "explanation": "Noise."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Scenario questions",
      "question": "Scenario: CDN added and static load disappears from servers. Test change?",
      "options": ["Exclude static files or point them at the CDN", "Keep hitting the origin for static files", "Ignore the CDN — results won't change", "Delete the test and record a new one"],
      "correct": 0,
      "explanation": "Realism."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Resume and job search",
      "question": "Strong resume bullet?",
      "options": ["Did performance testing on several projects", "Cut checkout p95 3.1 s → 900 ms by finding a DB lock", "Used JMeter regularly for load tests", "Worked hard on improving app speed"],
      "correct": 1,
      "explanation": "Impact."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Resume and job search",
      "question": "What should a performance resume highlight?",
      "options": ["Hobbies and interests outside work", "Tools, numbers and bottlenecks solved", "Only education and certifications", "A long list of every tool ever used"],
      "correct": 1,
      "explanation": "Focus."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Resume and job search",
      "question": "Why link GitHub on the resume?",
      "options": ["Recruiters require a GitHub link", "To fill space on a one-page resume", "It shows you can use Git commands", "It shows real scripts and reports"],
      "correct": 3,
      "explanation": "Proof."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Resume and job search",
      "question": "Which job titles fit this skill set?",
      "options": ["QA Analyst (Manual Testing)", "Front-end Developer (React)", "Data Analyst (Power BI)", "Performance Test Engineer / SRE"],
      "correct": 3,
      "explanation": "Titles."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Resume and job search",
      "question": "How to tailor a resume per job?",
      "options": ["Never change it per job", "Add every skill you know", "Match the job's keywords and tools", "Remove the numbers to keep it short"],
      "correct": 2,
      "explanation": "Tailoring."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Resume and job search",
      "question": "LinkedIn tip for job search?",
      "options": ["Stay inactive until hired", "Post short capstone write-ups", "Hide your skills section", "Only like other posts"],
      "correct": 1,
      "explanation": "Visibility."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Command cheat sheet",
      "question": "Run a test headless and build the report in one command?",
      "options": ["jmeter -gui -t plan.jmx -l res.jtl -e", "jmeter -t plan.jmx -o report", "jmeter -n -t plan.jmx -l res.jtl -e -o report", "jmeter -g plan.jmx -l res.jtl -o report"],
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
      "options": ["jmap -histo:live,file=h.hprof <pid>", "jcmd <pid> Thread.print -l > h.hprof", "jstat -gc -dump:file=h.hprof <pid>", "jmap -dump:live,format=b,file=h.hprof <pid>"],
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
      "options": ["Requests per unit of time", "Size of each response", "Users sitting idle", "Heap memory used"],
      "correct": 0,
      "explanation": "Term."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Glossary",
      "question": "Latency?",
      "options": ["Total download time", "Time to first byte", "User think time", "Ramp-up time"],
      "correct": 1,
      "explanation": "Term."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Glossary",
      "question": "Think time?",
      "options": ["Server CPU time per request", "A user's pause between actions", "GC pause time in the JVM", "Network transfer time"],
      "correct": 1,
      "explanation": "Term."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Glossary",
      "question": "Ramp-up?",
      "options": ["Time to start all users", "Total test duration", "Pause between steps", "Heap allocated"],
      "correct": 0,
      "explanation": "Term."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Glossary",
      "question": "NFR?",
      "options": ["Non-functional requirement, e.g. a time target", "New feature request from the business", "Network fault report from operations", "Null-field validation rule for data"],
      "correct": 0,
      "explanation": "Term."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Glossary",
      "question": "Baseline?",
      "options": ["The final signed-off report", "A peak load test at max users", "A reference to compare runs against", "The error log from the first run"],
      "correct": 2,
      "explanation": "Term."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Glossary",
      "question": "Correlation?",
      "options": ["Comparing two charts side by side", "Merging two tests into one", "Sorting log files by time", "Capturing values to reuse later"],
      "correct": 3,
      "explanation": "Term."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Glossary",
      "question": "Saturation?",
      "options": ["The system is mostly idle", "The heap is nearly empty", "A resource is maxed; more load queues", "There are no users active at all"],
      "correct": 2,
      "explanation": "Term."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Glossary",
      "question": "APDEX?",
      "options": ["A Java profiling tool for CPU", "A type of garbage collector", "A network protocol for metrics", "A satisfaction score from response time"],
      "correct": 3,
      "explanation": "Term."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Glossary",
      "question": "Soak test?",
      "options": ["A long steady test for leaks and decline", "A quick sanity check with just 1 user", "A sudden burst of extra users at once", "A step-by-step climb to the breaking point"],
      "correct": 0,
      "explanation": "Term."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Glossary",
      "question": "Percentile (p95)?",
      "options": ["The value 95% of results fall under", "The average of the slowest 5%", "The maximum result seen in a run", "The error rate for 95% of users"],
      "correct": 0,
      "explanation": "Term."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Recommended resources",
      "question": "Where are official JMeter changes listed?",
      "options": ["Wikipedia's JMeter article", "The jmeter.apache.org changes page", "The JMeter GitHub wiki homepage", "Stack Overflow's jmeter tag"],
      "correct": 1,
      "explanation": "Release notes."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Recommended resources",
      "question": "Where are JMeter plugins found?",
      "options": ["npm, as jmeter-* packages", "jmeter-plugins.org (Plugins Manager)", "Maven Central, added by hand only", "Bundled inside the JMeter download"],
      "correct": 1,
      "explanation": "Plugins."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Recommended resources",
      "question": "Why follow the JMeter changes page?",
      "options": ["It's required to run", "For pricing changes", "There's no real reason", "New features, fixes, removals"],
      "correct": 3,
      "explanation": "Stay current."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Recommended resources",
      "question": "Where can you practise JVM analysis tools?",
      "options": ["Only in production, under real load", "Nowhere — it's too risky to try", "Sample apps and JDK tools locally", "Only on a paid training platform"],
      "correct": 2,
      "explanation": "Practice."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Final report outline",
      "question": "Should the report include the test scripts?",
      "options": ["Yes — link or attach them so it's reproducible", "No — scripts stay internal to the test team", "Only screenshots of the scripts in the GUI", "Never — scripts reveal too much about the app"],
      "correct": 0,
      "explanation": "Reproducible."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Interview preparation",
      "question": "How do you answer a question you don't know?",
      "options": ["Make up a confident answer", "Change the topic quickly", "Stay silent and wait", "Admit it; say how you'd find out"],
      "correct": 3,
      "explanation": "Honesty."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Scenario questions",
      "question": "Scenario: product owner disputes your findings. What do you do?",
      "options": ["Walk through the evidence and reproduce it together", "Adjust the numbers until both sides can agree", "Drop the finding to keep the release moving", "Escalate it to management straight away"],
      "correct": 0,
      "explanation": "Evidence."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Capstone: performance engineering of a shop",
      "question": "Why repeat the capstone baseline after each fix?",
      "options": ["To fill time between fixes", "To measure each change's effect", "It's required by JMeter", "There's no real reason"],
      "correct": 1,
      "explanation": "Measurement."
    },
    {
      "topic": "capstone-project-interviews-and-career",
      "section": "Command cheat sheet",
      "question": "Generate a report from an old JTL?",
      "options": ["jmeter -g res.jtl -o report2", "jmeter -n -t res.jtl -o report2", "jmeter -r res.jtl -o report2", "jmeter -l res.jtl -e report2"],
      "correct": 0,
      "explanation": "Report."
    },

    // 2026-12-12: replacement set.
    {"topic":"ai-in-performance-testing-and-engineering","section":"Where AI helps, and what you must verify","question":"An assistant summarised the peak-hour access log. Which figure in its summary is wrong?","options":["Concurrent users: 3,600 x 5 / 60 is 300, not 250","Mix total: the four flows add up to 105%, not 100%","Busiest flow: search has the largest share, not browse","Session length: 5 minutes cannot be turned into users"],"correct":0,"explanation":"3,600 x 5 / 60 = 300 concurrent users, so the suggested 250-user test is undersized; the mix (55+25+12+8) does add to 100%. Checking two numbers yourself is the lesson's rule for AI workload models.","code":"AI summary of access log, Friday 18:00-19:00\nSessions in peak hour: 3,600\nAverage session length: 5 minutes\nConcurrent users: 3,600 x 5 / 60 = 250\nFlow mix: browse 55%, search 25%, cart 12%, checkout 8%\nMix total: 100%\nBusiest flow: browse\nSuggested test: 250 users, 60 minute hold"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Where AI helps, and what you must verify","question":"Before you build a test on this AI draft, what does a check against the raw log need to fix first?","options":["The concurrency is wrong: 2,400 x 6 / 60 gives 200 users","The mix adds up to 105%, so recount the flows from the log","Think time can never be estimated from an access log","Nothing: the concurrency maths shows the draft is sound"],"correct":1,"explanation":"2,400 x 6 / 60 = 240 is right, but 50 + 30 + 15 + 10 = 105%, so at least one share is invented or miscounted. One correct number does not make the rest of an AI draft correct.","code":"Prompt: \"Build a workload model from the attached log extract.\"\nAI reply (draft):\nPeak hour: 2,400 sessions, average 6 minutes each\nConcurrent users at peak: 240\nMix: browse 50%, search 30%, add to cart 15%, checkout 10%\nThink time between steps: 5 s\nCheckout share is high, so weight the test towards it.\nReady for scripting."},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Where AI helps, and what you must verify","question":"An AI summary of this statistics.json says \"every transaction meets p95 < 1500 ms and errors < 1%\". What does checking the figures show?","options":["The claim holds, because the Total row is under both limits","Only Search fails, because 1,320 ms is close to the limit","Checkout breaks both NFRs: p95 1,710 ms and 3.0% errors","Checkout fails on errors only; its p95 is within the limit"],"correct":2,"explanation":"pct2ResTime is the 95th percentile: Checkout's 1,710 ms is over 1,500 and its 3.0% errors are over 1%. The Total row hides it, which is why every figure an AI quotes must be checked against the data.","code":"{\n  \"01_Home\":     { \"sampleCount\": 4100, \"errorPct\": 0.0, \"meanResTime\": 310, \"pct2ResTime\": 640 },\n  \"02_Search\":   { \"sampleCount\": 2000, \"errorPct\": 0.4, \"meanResTime\": 540, \"pct2ResTime\": 1320 },\n  \"03_Product\":  { \"sampleCount\": 1500, \"errorPct\": 0.2, \"meanResTime\": 420, \"pct2ResTime\": 980 },\n  \"04_Checkout\": { \"sampleCount\": 400,  \"errorPct\": 3.0, \"meanResTime\": 760, \"pct2ResTime\": 1710 },\n  \"05_Logout\":   { \"sampleCount\": 400,  \"errorPct\": 0.0, \"meanResTime\": 120, \"pct2ResTime\": 210 },\n  \"Total\":       { \"sampleCount\": 8400, \"errorPct\": 0.27, \"meanResTime\": 397, \"pct2ResTime\": 1290 }\n}"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Where AI helps, and what you must verify","question":"What should a verified analysis of this step test say instead of the AI's line?","options":["The knee is at 200 users, because p95 peaks at that step","There is no knee, because the average stays under 3.5 s","The knee is at 50 users, where p95 first goes up","The knee is near 100 users and 40 TPS, where TPS stops rising"],"correct":3,"explanation":"The knee is where throughput flattens and response time starts to climb: TPS stops at 40 from 100 users on, and every extra user only adds waiting (150 / 40 - 2 = 1.75 s). The worst step is not the knee.","code":"Step load, think time 2 s (statistics per step)\nUsers   TPS    avg resp (s)   p95 (s)\n25      10.0   0.50           0.8\n50      20.0   0.50           0.9\n100     40.0   0.50           1.0\n150     40.0   1.75           3.9\n200     40.0   3.00           6.2\nAI analysis: \"The knee is at 200 users, where p95 is worst.\""},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Where AI helps, and what you must verify","question":"Which line of this AI forecast must you correct before it goes into the report?","options":["300 users: 300 / 40 - 2 is 5.5 s, not 4.5 s","150 users: 150 / 40 - 2 is 2.25 s, not 1.75 s","400 users: 400 / 40 - 2 is 10 s, not 8.0 s","100 users: R cannot be found under a closed model"],"correct":0,"explanation":"With X capped, R = N / X - Z: 300 / 40 = 7.5, minus 2 = 5.5 s. The other lines are right (3.75 - 2 = 1.75 and 10 - 2 = 8), so only the 300-user figure is a confident wrong number.","code":"Context: closed model, think time 2 s, TPS flat at 40 from 100 users up\nAI forecast drafted from the step results:\n100 users -> R = 100 / 40 - 2 = 0.5 s\n150 users -> R = 150 / 40 - 2 = 1.75 s\n200 users -> R = 200 / 40 - 2 = 3.0 s\n300 users -> R = 300 / 40 - 2 = 4.5 s\n400 users -> R = 400 / 40 - 2 = 8.0 s\nAdvice: the knee is near 100 users; find the resource that saturates there"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Where AI helps, and what you must verify","question":"An assistant converted a HAR file into JMeter steps. What must you do before trusting \"ready for 100 users\"?","options":["Nothing, because values in a HAR come from a real browser","Correlate csrf, basket, order id and session, then run 1 user","Raise the users gradually from 10 to 100 to find the break","Add a Constant Throughput Timer so the ids stay valid longer"],"correct":1,"explanation":"The token, basket id, order id and session cookie are recorded values with no extractors, so the script will fail for other users. The lesson's check for AI scripts is complete correlation and a clean 1-user run.","code":"AI: \"Converted checkout.har into these JMeter steps. Ready for 100 users.\"\n01_Home        GET  /\n02_Login       POST /login     body: user=ana&pass=Secret1&csrf=9f3c2a71e0\n03_Basket      POST /basket    body: productId=17&qty=1\n04_Checkout    POST /checkout  body: basketId=B-55821&csrf=9f3c2a71e0\n05_Confirm     GET  /orders/ORD-77310\nExtractors added: none\nHeaders: Cookie: JSESSIONID=4A1F0C9E (copied from HAR)"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Where AI helps, and what you must verify","question":"An assistant generated users.csv for the checkout test. Which check from the lesson fails?","options":["Privacy: the email domain shows these are real customers","Format: the passwords are too alike to be used for logins","Format: user 003 has month 13 in its date of birth","Privacy: a card_last4 of 0000 is real payment data"],"correct":2,"explanation":"For AI test data you verify there is no real personal data and that formats are valid; the rows use a test domain and dummy cards, but 1992-13-05 is not a valid date.","code":"username,email,password,dob,card_last4\nload_user_001,load001@test.example,Pw!x82kq,1990-04-12,0000\nload_user_002,load002@test.example,Pw!m31zt,1985-11-30,0000\nload_user_003,load003@test.example,Pw!q77nd,1992-13-05,0000\nload_user_004,load004@test.example,Pw!c09rv,1978-02-28,0000\nload_user_005,load005@test.example,Pw!h64ws,2001-07-19,0000\nload_user_006,load006@test.example,Pw!b25ye,1996-09-03,0000\nload_user_007,load007@test.example,Pw!t58pa,1983-06-21,0000"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Where AI helps, and what you must verify","question":"An assistant offers to build users.csv from last month's production customer export, \"keeping real names and emails for realism\". What do you do?","options":["Accept it, as long as the file stays on the load generator","Accept it, but shuffle the rows so no user is recognisable","Accept it, since production data gives the most realistic mix","Decline and generate synthetic data with valid formats"],"correct":3,"explanation":"The check for AI-generated test data is that it contains no real personal data and its formats are valid. Real customers' names and emails fail the first check wherever the file is stored."},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Where AI helps, and what you must verify","question":"The AI drafted this auto-stop rule for an anomaly watcher. What does reviewing it show?","options":["The 150 ms stop threshold is ten times stricter than the NFR","The 1% error limit is too strict for a 250-user load test","Stopping a runaway test is never a job for an AI watcher","Waiting 30 seconds is too long before stopping any test"],"correct":0,"explanation":"In execution, AI may watch metrics and stop runaway tests, but you verify its thresholds are sensible. A 150 ms limit against a 1,500 ms NFR would stop a healthy test within seconds.","code":"watcher:\n  test: checkout-load-250-users\n  nfr_p95_ms: 1500\n  stop_if:\n    p95_ms_above: 150\n    error_pct_above: 1\n    for_seconds: 30\n  action_on_stop: stop JMeter and alert the channel\n  drafted_by: AI assistant, not reviewed yet"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Where AI helps, and what you must verify","question":"What should happen to this AI root-cause draft?","options":["Accept it: the database is the usual cause of a slow checkout","Accept it, and add app CPU on the app host as a second cause","Reject it: the evidence points to lock contention in PriceCache","Reject it: the pool of 20 connections is clearly exhausted"],"correct":2,"explanation":"The database is idle (22% CPU, no slow queries, 4 of 20 connections), while three dumps show 88 threads BLOCKED on one PriceCache monitor. An AI cause must be backed by evidence before it is accepted.","code":"AI RCA draft: \"Root cause: the database is too slow. Add read replicas.\"\nEvidence collected during the 100-user step:\nDB host CPU            22%\nDB slow query log      0 queries over 200 ms\nHikari active/max      4 / 20\nApp CPU                31%\nThread dumps (3)       88 of 200 http-nio threads BLOCKED\n                       all waiting to lock <0x7f1a2c40> PriceCache.get\np95 at the step        4.1 s (NFR 1.5 s)"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Where AI helps, and what you must verify","question":"The AI suggests lock contention on PriceCache, and your thread dumps agree. What must still happen before the RCA is final?","options":["Ask the AI to confirm the cause a second time in a new chat","Take a heap dump, since only a heap dump can prove a cause","Nothing; two sources agreeing is enough to close the RCA","Fix that one thing and retest to show the numbers improve"],"correct":3,"explanation":"The lesson's check for AI root causes is evidence plus a retest: change one thing, rerun the same load and show the before and after numbers."},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Where AI helps, and what you must verify","question":"Which sentence of the AI's executive summary must you remove or fix?","options":["\"FAIL.\" because a summary should never open with a verdict","\"Errors stayed at 0.4%\" because errors belong in a graph","\"Cause: lock contention\" because causes go in the appendix","\"Tested to 500 users with a 1-hour soak\" as neither happened"],"correct":3,"explanation":"The test log shows a 150-user step load and no soak, so that sentence is an invented fact. For AI reports you verify tone, accuracy and that nothing is made up.","code":"Test log facts (verified):\nPeak tested: 150 users, step load 25/50/100/150, 3 min per step\nCheckout p95 at 150 users: 3.9 s (NFR 1.5 s); errors 0.4%\nKnee: about 100 users / 40 TPS; cause: lock on PriceCache\nAI draft of the executive summary:\n\"FAIL. Checkout misses its p95 target above about 100 users.\nTested to 500 users with a 1-hour soak. Errors stayed at 0.4%.\nCause: lock contention in PriceCache; fix and retest recommended.\""},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Prompting well for performance work","question":"Which problem in this prompt to a public AI tool is the most serious?","options":["It pastes a live token and real customer emails","It sends a screenshot rather than statistics.json","It gives no app type, stack, NFRs or load profile","It never asks for a structured table of results"],"correct":0,"explanation":"All four are weaknesses, but the lesson's hard rule is never to paste secrets, tokens or customer data into public AI tools; the rest only make the answer worse, while this leaks data.","code":"Hi! Our site is slow. Here is a screenshot of the Grafana board.\n[grafana-board.png]\nAlso our token for the metrics API so you can look yourself:\nAuthorization: Bearer eyJhbGciOiJIUzI1NiJ9.prod-metrics-key\nCan you tell us what is wrong and how to fix it?\nCustomer emails from the error log are below in case they help:\nana.silva@gmail.com, j.okafor@outlook.com, m.chen@yahoo.com\nPlease be quick."},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Prompting well for performance work","question":"Compared with the lesson's advice, what is this prompt still missing?","options":["The test type and the load profile used for the run","To show its working and say what the data cannot tell","The NFR thresholds the results are compared against","A structured format for the failing transactions"],"correct":1,"explanation":"Context, NFRs, data and a structured task are all there; the lesson also asks you to make the AI show its working and say what it is unsure about, as in the lesson prompt's last task.","code":"You are a senior performance engineer.\nContext: Node.js shop API, 4 pods, Postgres, pool of 10 per pod.\nNFRs: p95 < 800 ms per transaction, errors < 1%, CPU < 70%.\nTest: step load 50/100/200/300 users, 5 min per step.\nData: statistics.json per step plus CPU and pool usage per step.\nTasks for you:\n1. Table of transactions breaking NFRs at each step, with p95 and error %.\n2. Where is the knee (users, TPS)?\n3. Top 3 bottleneck hypotheses with the next check for each."},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Prompting well for performance work","question":"You want an assistant to find the knee of yesterday's step test. What should you give it?","options":["A screenshot of the Grafana board covering the whole test","The full heap dump, so it can see the memory at every step","Only the question, so its answer is not biased by your data","statistics.json per step plus the CPU numbers per step"],"correct":3,"explanation":"Give data, not screenshots: pasted statistics.json and the per-step server numbers let it compute and let you check. Heap dumps must never go into public tools."},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Prompting well for performance work","question":"A teammate wants to upload the 4 GB heap dump from the soak test to a public chatbot to \"find the leak faster\". What is the right response?","options":["Don't: dumps can hold personal data; analyse it in MAT and share masked findings","Do it, but rename the file so the company name is not visible","Do it, since a heap dump holds only objects and no real data","Don't: the file is too big; split it into 4 parts and upload them"],"correct":0,"explanation":"The lesson says never paste full heap dumps into public AI tools; a heap dump may contain passwords or personal data. Analyse it locally and follow the company's AI policy for anything you share."},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Prompting well for performance work","question":"Before pasting this log extract into your company's approved AI assistant, what should you do?","options":["Paste it as it is, since an approved tool may see customer data","Mask the emails, card numbers and token; keep timings and pools","Remove the pool and GC lines, since they are the sensitive part","Send a screenshot instead, so the text cannot be stored anywhere"],"correct":1,"explanation":"Mask first: emails, card numbers and the bearer token are sensitive, while the timings and pool lines are the useful evidence. Then follow your company's AI policy.","code":"2026-11-30 14:02:11 WARN  checkout slow: 3120 ms user=ana.silva@gmail.com\n2026-11-30 14:02:12 ERROR payment 502 from gateway, card=4111111111111111\n2026-11-30 14:02:12 INFO  header Authorization: Bearer eyJhbGciOi.live-token\n2026-11-30 14:02:13 WARN  pool wait 2800 ms HikariPool-1 active=20 idle=0\n2026-11-30 14:02:14 WARN  checkout slow: 2950 ms user=j.okafor@outlook.com\n2026-11-30 14:02:15 INFO  GC pause 180 ms (G1 Young)\n2026-11-30 14:02:16 WARN  pool wait 3010 ms HikariPool-1 active=20 idle=0\n2026-11-30 14:02:17 ERROR payment 502 from gateway, card=5500000000000004"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Prompting well for performance work","question":"Which addition to this prompt would most likely have stopped the overconfident answer?","options":["Ask it to reply in fewer words and skip the explanation","Ask it to give its answer as a single number of users","Ask it to show its working and state what the data cannot tell","Ask it to assume the pool is the bottleneck and size it"],"correct":2,"explanation":"There was no 120-user step and no pool data, so both claims are guesses. Asking for its working and for what the data cannot tell is the lesson's guard against confident invention.","code":"Prompt (short): \"Here is statistics.json for steps 25/50/100/150. Where is the knee?\"\nAI reply:\n\"The knee is at exactly 120 users and 47.5 TPS. Response time is flat\nbefore it and climbs after it. Add 20% more threads to the pool.\"\nData actually supplied:\n25 users 10 TPS | 50 users 20 TPS | 100 users 40 TPS | 150 users 41 TPS\nSteps were 3 minutes each\nNo server metrics, no pool or thread data were attached"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Prompting well for performance work","question":"An assistant answers \"add caching and scale up\" to every result you paste. Which part of the lesson's prompting advice is most likely missing?","options":["Asking for a table of transactions that fail the NFRs","Context: app type, stack, NFRs, test type and load profile","Asking it to never mention caching in its suggestions","Pasting a screenshot so it can see the graphs as well"],"correct":1,"explanation":"Without context the model can only give generic advice. The lesson's first rule is to give the app type, stack, NFRs, test type and load profile."},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Prompting well for performance work","question":"Your company bans pasting logs into public chatbots but provides an approved internal assistant. A thread dump section would help your RCA. What fits the lesson?","options":["Use a public chatbot from a personal laptop instead","Paste the whole dump into the public chatbot, unmasked","Skip AI entirely, since thread dumps are always private","Mask it, then use the approved assistant per the policy"],"correct":3,"explanation":"The lesson says to mask data first and follow the company's AI policy; a trimmed, masked thread dump section in an approved tool does both."},
    {"topic":"ai-in-performance-testing-and-engineering","section":"AI agents and guardrails","question":"Which guardrails from the lesson does this draft agent loop break?","options":["It logs each step, which leaks results into jmeter.log","It asks the LLM every round, which agents must never do","It starts at 10 users, but agents must start at the top","maxUsers is never applied, and it restarts a server unasked"],"correct":3,"explanation":"maxUsers is declared but never checked and the loop has no step limit, so the users can grow without bound; restarting the app server is a system change that needs human approval. Logging every action is a guardrail, not a problem.","code":"// Draft agent loop written with an AI assistant\ndef maxUsers = 50\ndef users = 10\nwhile (true) {\n    def stats = runJMeter(users)            // starts a test, waits for statistics.json\n    def advice = askLlm(stats)              // returns e.g. [next: \"increase\", by: 20]\n    if (advice.next == \"increase\") users += advice.by\n    if (advice.next == \"stop\") break\n    restartAppServer()                      // \"clears caches between runs\"\n    log.info(\"users=${users} p95=${stats.Total.pct2ResTime}\")\n}"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Hands-on lab: AI-driven end-to-end mini project","question":"The lab's agent must never run above 50 users. What does this helper print for the request of 80?","options":["\"agent runs 80\", because == compares instead of setting","\"agent runs 50\", because the if clamps the request","\"agent runs 50\" for all three requests in the plan","Nothing, because the script fails to compile"],"correct":0,"explanation":"users == 50 is a comparison whose result is thrown away, so 80 passes straight through and the hard limit is never enforced; it needs users = 50 (or Math.min). Guardrails must be tested, not assumed.","code":"// Agent rule from the lab: never run above 50 users\ndef capUsers(int requested) {\n    int users = requested\n    if (users > 50) users == 50\n    return users\n}\ndef plan = [20, 45, 80]\nplan.each { r ->\n    println \"LLM asked for ${r}, agent runs ${capUsers(r)}\"\n}"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"AI agents and guardrails","question":"Which of these is NOT one of the building blocks of a performance agent named in the lesson?","options":["An LLM API the agent calls to decide its next step","Tool definitions such as run JMeter and query metrics","A loop with limits, plus logs of every action it takes","A model fine-tuned on your own JTL files before use"],"correct":3,"explanation":"The lesson lists an LLM API, tool definitions, a loop with limits and logs of every action. Fine-tuning a model is not required."},
    {"topic":"ai-in-performance-testing-and-engineering","section":"AI agents and guardrails","question":"Your assistant should read Grafana dashboards and GitHub pull requests directly instead of you pasting them. What does the lesson name for this?","options":["The Backend Listener, which streams data to any assistant","A JSR223 Sampler that copies dashboards into the prompt","A protocol such as MCP that plugs assistants into tools","A Throughput Controller that shares data with the LLM"],"correct":2,"explanation":"MCP (Model Context Protocol) lets assistants connect to tools such as Grafana, GitHub or cloud consoles; the guardrails still apply to anything it can change."},
    {"topic":"ai-in-performance-testing-and-engineering","section":"AI agents and guardrails","question":"Which two items in this agent design review break the lesson's guardrails?","options":["query_prometheus is read-only, and post_report waits for a human","scale_deployment runs unapproved, and staging tests start unasked","run_jmeter has hard limits, and the audit log keeps every reply","take_thread_dump is logged, and run_jmeter stops at 20 minutes"],"correct":1,"explanation":"Changes to systems and tests against shared environments both need human approval, and an admin token breaks the read-only rule. Hard limits, read-only tokens and audit logs are the guardrails done right.","code":"Agent design review, perf-agent v0.3\nTools exposed to the LLM:\n  run_jmeter(users, minutes)       hard limit 50 users, 20 minutes\n  query_prometheus(promql)         read-only token\n  take_thread_dump(pod)            read-only, logged\n  scale_deployment(name, replicas) admin token, runs at once\n  post_report(channel)             draft only, human publishes\nAudit: every tool call and LLM reply written to agent-audit.log\nTarget: shared staging, tests start on their own every night"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"AI agents and guardrails","question":"Reading this agent's audit log, which action breaks the lesson's guardrails?","options":["09:10:41 restart_pod, a system change with no human approval","09:10:16 take_thread_dump, as agents may only read metrics","09:10:40 llm reply, as an agent must not suggest any causes","09:00:02 run_jmeter, as 40 users is over the 50-user limit"],"correct":0,"explanation":"Taking a dump and drafting an RCA are exactly what the lesson's agent does, and 40 users is under 50. Restarting a pod changes the system, which needs human approval first.","code":"agent-audit.log (perf-agent, run 2026-11-30, target=local-lab)\n09:00:02 tool=run_jmeter users=40 minutes=15\n09:05:10 tool=query_prometheus query=p95_checkout -> 650 ms\n09:10:15 tool=query_prometheus query=p95_checkout -> 2,900 ms\n09:10:16 tool=take_thread_dump pod=shop-2 -> td_0910.txt\n09:10:40 llm: \"62 threads BLOCKED on PriceCache; likely lock contention\"\n09:10:41 tool=restart_pod pod=shop-2 approved_by=none\n09:11:30 tool=draft_rca -> rca_draft.md"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"AI agents and guardrails","question":"Which script is an agent in the lesson's sense?","options":["A, because calling an LLM API is what makes it an agent","B, because the reply picks the next tool call, in a capped loop","Both, because any script that sends results to an LLM counts","Neither, because an agent must also change the tested system"],"correct":1,"explanation":"An agent is an LLM calling tools in a loop: run, read the output, decide the next step. B does that with a step limit and a 50-user cap; A is a one-shot summary.","code":"// Script A\nrunJMeter(50)\ndef stats = readStats(\"report/statistics.json\")\nprintln askLlm(\"Summarize: \" + stats)\n\n// Script B\ndef users = 10\nfor (step in 1..5) {\n    def stats = runJMeter(users)\n    def next = askLlm(\"Stats: ${stats}. Reply STOP or a user count up to 50\")\n    if (next == \"STOP\") break\n    users = Math.min(next as int, 50)\n}"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"AI agents and guardrails","question":"An agent's run_jmeter tool takes users and minutes straight from the LLM. Overnight the model asks for 2,000 users for 600 minutes against shared staging. Which guardrails would have stopped this?","options":["Hard limits on users and duration, and approval for shared tests","A longer prompt telling the model to be careful with load","Writing the LLM's reply to the audit log after the run ends","Giving the agent admin credentials so it can stop tests itself"],"correct":0,"explanation":"The lesson's guardrails include hard limits on users and duration and human approval before any test against shared environments; a prompt is not a limit and logs only record the damage."},
    {"topic":"ai-in-performance-testing-and-engineering","section":"AI agents and guardrails","question":"Which statement about AI agents in performance work is false?","options":["An agent can take a thread dump when p95 jumps and draft an RCA","Read-only credentials should be used wherever they are possible","Once the guardrails are set, the agent's RCA can be sent as final","Every action the agent takes should be written to an audit log"],"correct":2,"explanation":"Even with guardrails, agent output is a junior teammate's draft: you verify the RCA with evidence and a retest before it goes anywhere."},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Groovy: call an LLM from a pipeline step","question":"This pipeline step was adapted from the lesson. What must a reviewer flag?","options":["The request uses POST, but a summary needs a GET request","The API key is hard-coded instead of read from the environment","statistics.json must never be sent to any LLM, even approved","A max_tokens of 800 is far too small for a useful summary"],"correct":1,"explanation":"The lesson's script reads LLM_API_KEY (and the URL and model) from environment variables, and the key is never hard-coded; a key in the script ends up in Git and logs.","code":"import groovy.json.JsonOutput\ndef stats = new File(\"report/statistics.json\").text\ndef payload = JsonOutput.toJson([\n    model: \"perf-model-1\",\n    max_tokens: 800,\n    messages: [[role: \"user\", content: \"Summarize against p95<1500ms:\\n\" + stats]]\n])\ndef conn = new URL(\"https://llm.example.com/v1/chat\").openConnection()\nconn.setRequestMethod(\"POST\")\nconn.setDoOutput(true)\nconn.setRequestProperty(\"Content-Type\", \"application/json\")\nconn.setRequestProperty(\"Authorization\", \"Bearer sk-live-4f9a2c81d7\")\nconn.outputStream.withWriter { it << payload }"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Groovy: call an LLM from a pipeline step","question":"The LLM replies \"there are no results to summarize\". Why?","options":["JsonOutput drops any string that holds < or % signs","A max_tokens of 800 cuts the statistics off before sending","The role must be \"system\" for the model to read data","The content holds only the NFR text; stats is never added"],"correct":3,"explanation":"stats is read but never concatenated into content, so the model only sees the NFRs (and the println shows false). The lesson's version appends the statistics.json text to the message.","code":"import groovy.json.JsonOutput\ndef nfr = \"p95<1500ms, errors<1%\"\ndef stats = new File(\"report/statistics.json\").text\ndef payload = JsonOutput.toJson([\n    model: System.getenv(\"LLM_MODEL\"),\n    max_tokens: 800,\n    messages: [[role: \"user\", content: \"Summarize against these NFRs: \" + nfr]]\n])\nprintln payload.contains(\"Total\")"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Groovy: call an LLM from a pipeline step","question":"summarize.sh runs the lesson's Groovy LLM step. What should change in this workflow?","options":["The key is written into the YAML in Git; take it from a CI secret","if: always() is wrong, as a summary only helps when the gate passes","The model name should be hard-coded inside the Groovy script","The summary step must run before the gate, never after it"],"correct":0,"explanation":"The script reads the key from an environment variable, but here the value itself is committed in the workflow file, which is the same as hard-coding it. The environment variable should be filled from a secret store.","code":"      - name: Gate on NFRs\n        run: ./gate.sh report/statistics.json\n      - name: AI summary of the run\n        if: always()\n        env:\n          LLM_MODEL: perf-model-1\n          LLM_API_URL: https://llm.internal.example/v1/messages\n          LLM_API_KEY: sk-live-4f9a2c81d7\n        run: ./summarize.sh report/statistics.json"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Groovy: call an LLM from a pipeline step","question":"You switch the lesson's LLM step to another provider and get HTTP 400 \"unknown field: messages\". What does the lesson tell you to do?","options":["Hard-code the key, since environment variables break other providers","Switch the request from POST to GET for the new provider","Adjust the header names and body shape to the provider's API docs","Remove max_tokens, since only the first provider accepts it"],"correct":2,"explanation":"The lesson notes that header names and the body shape must be adjusted to your provider's API docs; the key still comes from an environment variable."},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Groovy: a simple anomaly flag without AI","question":"Using the lesson's rolling mean and standard deviation, what does the last call print?","options":["Anomaly: 400.0 ms (mean 110 ms)","Anomaly: 400.0 ms (mean 100 ms)","ok 400.0 ms","Nothing at all is printed"],"correct":0,"explanation":"The 31st sample is included before the check: mean = 100 + 300/31 = 109.7 (rounds to 110) and sd = sqrt(87,097 / 30) = 53.9, so the limit is about 271 ms and 400 is flagged.","code":"def s = [n: 0, mean: 0d, m2: 0d]\ndef check = { double x ->\n    s.n++; double d = x - s.mean; s.mean += d / s.n; s.m2 += d * (x - s.mean)\n    if (s.n > 30) {\n        double sd = Math.sqrt(s.m2 / (s.n - 1))\n        if (x > s.mean + 3 * sd) println \"Anomaly: ${x} ms (mean ${s.mean.round()} ms)\"\n        else println \"ok ${x} ms\"\n    }\n}\n30.times { check(100) }\ncheck(400)"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Groovy: a simple anomaly flag without AI","question":"A label has had eleven samples of 200 ms. Its 12th sample takes 9,000 ms. What does this listener log?","options":["An anomaly warning with a mean of 200 ms","An anomaly warning with a mean of about 917 ms","Nothing, because the check only starts after 30 samples","An error, because the standard deviation is still zero"],"correct":2,"explanation":"n is 12, so the if (s.n > 30) block never runs; the listener only builds its baseline for the first 30 samples of each label.","code":"// Rolling mean and std dev of response time per label; flag > 3 sigma\ndef key = \"stats_\" + prev.getSampleLabel()\ndef s = props.get(key) ?: [n: 0, mean: 0d, m2: 0d]\ndouble x = prev.getTime()\ns.n++; double d = x - s.mean; s.mean += d / s.n; s.m2 += d * (x - s.mean)\nprops.put(key, s)\nif (s.n > 30) {\n    double sd = Math.sqrt(s.m2 / (s.n - 1))\n    if (x > s.mean + 3 * sd) log.warn(\"Anomaly: ${prev.getSampleLabel()} ${x} ms (mean ${s.mean.round()} ms)\")\n}"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Groovy: a simple anomaly flag without AI","question":"A teammate swaps props for vars \"so each user has its own baseline\". Each of 100 threads runs every label 20 times. What changes?","options":["Flags fire sooner, because each user has a tighter baseline","Nothing is ever flagged: each thread's own count stops at 20","The script fails, because vars cannot hold a map object","It behaves the same, because vars and props are both shared"],"correct":1,"explanation":"vars belong to one thread, so each thread keeps its own count and never passes 30; props are shared by all threads, which is why the lesson's listener uses them.","code":"// Rolling mean and std dev of response time per label; flag > 3 sigma\ndef key = \"stats_\" + prev.getSampleLabel()\ndef s = vars.getObject(key) ?: [n: 0, mean: 0d, m2: 0d]\ndouble x = prev.getTime()\ns.n++; double d = x - s.mean; s.mean += d / s.n; s.m2 += d * (x - s.mean)\nvars.putObject(key, s)\nif (s.n > 30) {\n    double sd = Math.sqrt(s.m2 / (s.n - 1))\n    if (x > s.mean + 3 * sd) log.warn(\"Anomaly: ${prev.getSampleLabel()} ${x} ms\")\n}"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Groovy: a simple anomaly flag without AI","question":"The same rolling check is run with a key per label and with one shared key. What do the last two lines print?","options":["per label: false and one key: true","per label: true and one key: true","per label: true and one key: false","per label: false and one key: false"],"correct":2,"explanation":"Search alone has a tight baseline (mean 915, limit about 1,196 ms), so 1,500 is flagged; mixing 100 and 900 ms samples gives an sd of about 415 and a limit near 1,758 ms, so the same spike hides. That is why the key includes the label.","code":"def stats = [:]\ndef check = { String key, double x ->\n    def s = stats.get(key) ?: [n: 0, mean: 0d, m2: 0d]\n    s.n++; double d = x - s.mean; s.mean += d / s.n; s.m2 += d * (x - s.mean)\n    stats.put(key, s)\n    s.n > 30 && x > s.mean + 3 * Math.sqrt(s.m2 / (s.n - 1))\n}\n40.times { check(\"stats_Home\", 100); check(\"stats_Search\", 900) }\n40.times { check(\"stats_all\", 100); check(\"stats_all\", 900) }\nprintln \"per label: \" + check(\"stats_Search\", 1500)\nprintln \"one key:   \" + check(\"stats_all\", 1500)"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Groovy: a simple anomaly flag without AI","question":"An AI anomaly service flags 40 \"anomalies\" in a run where your 3-sigma listener flags 3. What role does the simple listener play here?","options":["None; once an AI service exists the simple flag is obsolete","It replaces the AI service, since rules are always right","It should be tuned until it also reports 40 anomalies","It is a baseline to compare the AI against before trusting it"],"correct":3,"explanation":"The lesson calls the rolling 3-sigma flag a useful baseline to compare AI against; a big gap means you check the samples behind both before trusting either."},
    {"topic":"ai-in-performance-testing-and-engineering","section":"The ML ideas behind it","question":"Which ML idea from the lesson produced this alert?","options":["Anomaly detection: a baseline plus deviation on a time series","Forecasting: a capacity trend projected into the coming weeks","Clustering: grouping log lines to find a new error pattern","Little's Law: concurrency derived from throughput and time"],"correct":0,"explanation":"A learned baseline with a normal band, and points flagged when they deviate from it, is anomaly detection on a time series, the idea behind tools such as Datadog Watchdog and Dynatrace Davis.","code":"Watchdog-style alert, checkout p95 (ms), 5-minute buckets\nBaseline for Tuesday 14:00-15:00 (last 4 weeks): 620 ms, normal band 540-700\n14:00  610\n14:05  640\n14:10  655\n14:15  1480   <- flagged\n14:20  1510   <- flagged\n14:25  690"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"The ML ideas behind it","question":"Which ML idea is at work here, and what does it point to?","options":["Forecasting; cluster A will exhaust the pool within a week","Anomaly detection; cluster B doubled after the release","Log clustering; a brand-new error pattern, E, came with 4.18","Log clustering; cluster A got much worse after the release"],"correct":2,"explanation":"Clustering groups similar log lines so a new pattern stands out: E did not exist before 4.18. A (120 to 118) and B (35 to 33) barely moved.","code":"Log clusters, errors per hour, checkout service, before release 4.18\nCluster A  \"Timeout waiting for connection from pool\"   120  (seen for weeks)\nCluster B  \"Order not found: ORD-*\"                      35  (seen for weeks)\nCluster C  \"Price mismatch for SKU-* in basket\"           0\nCluster D  \"TLS handshake failed to payments host\"        0\nAfter release 4.18:\nCluster A 118, Cluster B 33, Cluster C 0, Cluster D 0\nCluster E (first seen) \"NullPointerException in TaxRule.apply\"  240"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"The ML ideas behind it","question":"A forecasting feature projects this trend forward. In which month is the NFR first broken?","options":["July, when CPU reaches 74%","June, when CPU reaches 68%","August, when CPU reaches 80%","May, which is already over the limit"],"correct":0,"explanation":"Following the trend, June is 62 + 6 = 68% (still under 70) and July is 74%, the first month over. Forecasting capacity from trends is one of the lesson's ML ideas.","code":"Monthly peak-hour orders and DB CPU at that peak (same hardware all year)\nJan   12,000 orders   38% CPU\nFeb   14,000 orders   44% CPU\nMar   16,000 orders   50% CPU\nApr   18,000 orders   56% CPU\nMay   20,000 orders   62% CPU\nNFR: DB CPU < 70% at peak\nThe trend adds 2,000 orders and 6 points of CPU each month"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"The ML ideas behind it","question":"Which statement about the ML ideas behind AI performance tools is false?","options":["Anomaly detection compares a time series against a baseline","Forecasting projects capacity needs from past trends","Forecasting is how tools find new error patterns in logs","APM tools such as Datadog Watchdog already use these ideas"],"correct":2,"explanation":"New error patterns in logs are found by clustering, not forecasting; forecasting projects capacity from trends."},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Hands-on lab: AI-driven end-to-end mini project","question":"The AI's draft says /home is 50% of peak traffic and /checkout 12.5%. What does your own count show?","options":["home 4, search 2, checkout 1, product 1: the AI is right","home 3, search 2, checkout 1, product 2: only checkout is off","One /search line of 8, as the awk keeps the query strings","home 3, search 2, checkout 2, product 1: both shares are wrong"],"correct":3,"explanation":"Of 8 requests, /home is 3 (37.5%) and /checkout is 2 (25%), so both AI figures are wrong; cut strips the query strings so both searches count together. The lab asks you to check two AI numbers yourself this way.","code":"$ cat peak.log\n18:02 GET /home\n18:03 GET /search?q=tent\n18:05 POST /checkout\n18:07 GET /home\n18:09 GET /search?q=stove\n18:12 GET /product/17\n18:15 POST /checkout\n18:20 GET /home\n$ awk '{print $3}' peak.log | cut -d'?' -f1 | sort | uniq -c | sort -rn"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Hands-on lab: AI-driven end-to-end mini project","question":"You review this AI-written JSR223 Assertion line by line. What is the real bug?","options":["setFailure(false) means a missing field never fails the sample","findAll returns a boolean, so missing is always true","containsKey cannot be used on what JsonSlurper returns","The import must move above the comment line to work"],"correct":0,"explanation":"findAll returns the list of missing names and an empty list is false, so the logic is right, but setFailure(false) never fails the sample; it must be setFailure(true). The lab asks you to review, run and fix AI scripts.","code":"// AI-written JSR223 Assertion: \"validates the order schema\"\nimport groovy.json.JsonSlurper\ndef json = new JsonSlurper().parseText(prev.getResponseDataAsString())\ndef required = [\"orderId\", \"status\", \"total\"]\ndef missing = required.findAll { !json.containsKey(it) }\nif (missing) {\n    AssertionResult.setFailure(false)\n    AssertionResult.setFailureMessage(\"Missing fields: ${missing}\")\n}\nlog.info(\"Checked order ${json.orderId}\")"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Hands-on lab: AI-driven end-to-end mini project","question":"How do you grade the AI's diagnosis against your own RCA of the /lock test?","options":["Right: 49 BLOCKED threads in three dumps always means a deadlock","Wrong: it is contention on one lock held during a 200 ms sleep","Wrong: the cause is a slow downstream call on the HTTP client","Right, but the restart should come before the HTTP timeout"],"correct":1,"explanation":"One monitor, one holder and 49 waiters, with no deadlock line in the dump, is lock contention; 200 ms inside the lock caps throughput at 1 / 0.2 = 5 TPS. Comparing the AI's RCA with your own is lab step 5.","code":"Trimmed dumps from the /lock test, 5 s apart (50 users)\ntd1: 49 threads BLOCKED waiting to lock <0x6c1e9a10>, 1 holder in Thread.sleep\ntd2: 49 threads BLOCKED waiting to lock <0x6c1e9a10>, 1 holder in Thread.sleep\ntd3: 49 threads BLOCKED waiting to lock <0x6c1e9a10>, 1 holder in Thread.sleep\nMeasured: about 5 TPS whatever the user count\nAI diagnosis: \"Deadlock between two request threads. Restart the app\nand add a timeout to the HTTP client.\"\nYour check: no \"Found one Java-level deadlock\" line in any dump"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Hands-on lab: AI-driven end-to-end mini project","question":"Before running it, what does your Little's Law check predict for Run B?","options":["About 5 TPS and an average response of about 20 s","About 10 TPS and an average response of about 10 s","About 5 TPS and an average response of about 10 s","About 10 TPS and an average response of about 20 s"],"correct":0,"explanation":"The lock caps X at 5 TPS whatever the users, so R = 100 / 5 = 20 s. Run A fits the same law (50 / 5 = 10 s); the AI forecast ignores the cap.","code":"/lock endpoint: every request sleeps 200 ms inside one shared lock\nRun A: 50 users, no think time, throughput 5.0 TPS, avg response 10.0 s\nAI forecast for Run B (100 users, no think time):\n\"Throughput will double to 10 TPS and response time will stay near 10 s.\"\nYour Little's Law check:\nN = X x (R + Z), with Z = 0\nX stays at most 1 / 0.2 s = 5 TPS while one lock serialises every request\nR = N / X = ?"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Hands-on lab: AI-driven end-to-end mini project","question":"The LLM replies with users: 120. What actually happens when this agent step runs?","options":["JMeter runs 120 users, then the output claims 50","JMeter runs 50 users, because the if clamps users first","JMeter refuses to start, as -J needs a number literal","Nothing runs, because the warning stops the script"],"correct":0,"explanation":"The command is built and executed with 120 before the cap is checked, so the 50-user rule is applied too late and the final line misreports the run. A hard limit must be enforced before the tool call.","code":"def reply = askLlm(summary)                    // e.g. [users: 120, minutes: 10]\ndef users = reply.users as int\ndef cmd = [\"jmeter\", \"-n\", \"-t\", \"shop.jmx\", \"-Jusers=${users}\", \"-l\", \"run.jtl\"]\ndef proc = cmd.execute()\nproc.waitFor()\nif (users > 50) {\n    log.warn(\"LLM asked for ${users} users; capping at 50\")\n    users = 50\n}\nprintln \"Run finished with ${users} users\""},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Hands-on lab: AI-driven end-to-end mini project","question":"In lab step 4 an assistant says the knee is at 100 users and blames the database. What does the lab ask you to do next?","options":["Accept it and move on to writing the report section","Ask the same question again until two answers agree","Verify the knee and the cause against the Grafana graphs","Rerun the test with twice the users to see if it holds"],"correct":2,"explanation":"Step 4 pastes statistics.json and the Grafana numbers, asks for the knee and likely bottleneck, and then verifies against the graphs; an AI analysis is a draft until you check it."},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Hands-on lab: AI-driven end-to-end mini project","question":"For lab step 6 (report), what should the AI draft the executive summary from?","options":["The raw JTL file, so it can pick the most useful numbers","Your verified numbers, and then you edit the draft yourself","Its own memory of similar tests, to save pasting any data","The Grafana screenshots, since they show the whole run"],"correct":1,"explanation":"Step 6 asks AI to draft the summary from your verified numbers, then you edit it; this keeps invented or unchecked figures out of the report."},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Where AI helps, and what you must verify","question":"What does verifying this AI draft against business data reveal?","options":["The NFRs fail the format: each one still needs a metric","An error limit of 1% is too loose for checkout traffic","Nothing; the AI asked questions, so the targets are checked","The 1,200-user level is far above the data (180 x 1.2 = 216)"],"correct":3,"explanation":"The drafts are well formed (metric, threshold, load, limit), but the load level must match business data: 180 users plus 20% is 216, not 1,200. That is the lesson's check for AI requirements.","code":"Business ask: \"Make sure checkout is fast for Black Friday.\"\nAI draft NFRs:\n1. Checkout p95 < 2 s at 1,200 concurrent users, errors < 1%, CPU < 70%\n2. Search p95 < 1 s at 1,200 concurrent users, errors < 1%\n3. Login p95 < 1.5 s at 1,200 concurrent users, errors < 1%\nQuestions the AI asked: expected peak orders per hour? device split?\nAnalytics, last Black Friday: 180 peak concurrent users, 9% on mobile\nMarketing forecast for this year: +20% traffic"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Where AI helps, and what you must verify","question":"What does your check of the AI's two percentages show?","options":["Both are right: 54% and 25% match the table","p95 54% is right; throughput rose about 33%, not 25%","p95 improved 46%, and throughput rose 25%","Both are wrong: 46% and 33% are the real values"],"correct":1,"explanation":"1,300 / 2,400 = 54%, but 6 / 18 = 33%; the AI divided by the new value (6 / 24 = 25%). Comparing runs is a strength of AI, and checking each figure is your job.","code":"AI comparison of two runs (same script, 100 users, 30 min)\n                 Run 41 (before fix)   Run 42 (after fix)\nCheckout p95     2,400 ms              1,100 ms\nCheckout TPS     18.0                  24.0\nError %          0.2                   0.3\nAI summary: \"p95 improved by 54% and throughput rose by 25%.\"\nYour check of the two percentages:\np95: (2,400 - 1,100) / 2,400 = ?    TPS: (24 - 18) / 18 = ?"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Where AI helps, and what you must verify","question":"Which pairing of AI task and required check is false according to the lesson?","options":["Test data: no real personal data, and the formats are valid","RCA: prove the suggested cause with evidence and a retest","Workload model: compare its numbers against the raw logs","Execution: AI may stop tests, so its thresholds need no review"],"correct":3,"explanation":"For execution the lesson says to verify that the thresholds are sensible; the other pairings are the lesson's checks word for word."},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Where AI helps, and what you must verify","question":"What should a correct summary of this run say?","options":["Error rate 1.8%, so the run fails the errors NFR","Error rate 0.18%, so the run passes as the AI says","Error rate 18%, so the test itself is invalid","Error rate 0.54%, so it passes with a warning"],"correct":0,"explanation":"54 / 3,000 = 0.018 = 1.8%, over the 1% limit, so the run fails even though p95 (1,180 ms) passes. The AI slipped a decimal place and stated it with confidence.","code":"Results extract (Total row from statistics.json, 20-minute load run)\nsampleCount   3000\nerrorCount    54\nerrorPct      ?\npct2ResTime   1180\nNFR           errors < 1%\nNFR           p95 < 1500 ms\nAI summary: \"Error rate 0.18%, well inside the 1% NFR. PASS.\""},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Where AI helps, and what you must verify","question":"What does the data say about the AI's leak verdict?","options":["A leak: reaching 900 MB between collections proves it","A leak: GC throughput under 99% is the leak signature","No leak: heap after full GC stays flat near 310 MB","No leak, but the 140 ms pause makes GC the bottleneck"],"correct":2,"explanation":"The leak signature is heap after full GC rising in a staircase; here it is flat, GC throughput is over 95% and there is no OOM. Heap rising between collections is normal, so the AI's RCA fails the evidence check.","code":"Heap after each full GC during the 4-hour soak (MB), -Xmx1024m\nhour 0.5  310\nhour 1.0  305\nhour 1.5  312\nhour 2.0  308\nhour 2.5  311\nhour 3.0  306\nGC throughput 98.7%, max pause 140 ms, no OutOfMemoryError\nAI RCA: \"Classic leak: heap usage climbs to 900 MB between collections.\""},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Where AI helps, and what you must verify","question":"You check the AI-suggested extractor before using it. What will it capture, and what else needs fixing?","options":["a81f, so it is fine as written and needs no default value","a81f, but Match No. should be -1 to collect every token","Nothing, because $1$ is not a valid template in JMeter","a81f\"><input name=\"cart\" value=\"c-22; use (.+?) and a default"],"correct":3,"explanation":"Greedy (.+) runs to the last quote on the line, so the capture swallows the cart input; the lazy (.+?) stops at the first quote. A default such as TOKEN_NOT_FOUND makes failures obvious. Checking AI regex is part of verifying AI scripts.","code":"Response body (HTML):\n<form><input name=\"csrf\" value=\"a81f\"><input name=\"cart\" value=\"c-22\"></form>\nAI-suggested Regular Expression Extractor:\nReference name:  csrf\nRegular expression:  name=\"csrf\" value=\"(.+)\"\nTemplate:  $1$\nMatch No.:  1\nDefault value:  (empty)"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Where AI helps, and what you must verify","question":"Which two items in this AI-drafted Recommendations section must you rewrite?","options":["2 for quoting the slow log and 3 for asking for a retest","1 for its blaming tone and 3 for asking for a retest","1 for its blaming tone and 4 for an unsupported claim","Only 4, since tone is not something you need to check"],"correct":2,"explanation":"For AI reports you verify tone, accuracy and that no facts are invented: item 1 blames a team and item 4 claims 10x capacity from a test that stopped at 150 users. Items 2 and 3 are evidence-based.","code":"AI draft, \"Recommendations\" section of the report\n1. The database team clearly ignored indexing basics; fire-fighting is\n   their fault and must stop.\n2. Add an index on orders(customer_id): the slow log shows 2,300 ms\n   full scans on that query at 100 users.\n3. Retest at 150 users after the index to confirm p95 < 1.5 s.\n4. Results prove the system will handle 10x Black Friday traffic.\nVerified facts: tested up to 150 users; slow log shows the 2,300 ms scan"},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Interview questions","question":"Asked \"How do you use AI in performance testing?\", which answer matches the lesson's model answer best?","options":["For sign-off, because it reads results faster than people","For drafts and speed, checking every number against raw data","Not at all, because its numbers are sometimes wrong","For NFRs, so the business does not need to be asked"],"correct":1,"explanation":"The model answer: AI for drafts and speed (workload models, scripts, summaries, RCA hypotheses, report drafts), verifying every number against raw data and proving causes with a retest."},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Interview questions","question":"Which of these is NOT among the risks of AI in performance work given in the lesson?","options":["Wrong numbers stated with confidence","Data leaking into tools outside the company","Over-trusting its suggestions without checks","It runs load tests too slowly to be of use"],"correct":3,"explanation":"The lesson's risks are confident wrong numbers, data leakage and over-trust; the answers are masking data, approved tools and humans approving any action."},
    {"topic":"ai-in-performance-testing-and-engineering","section":"Interview questions","question":"An interviewer asks you to describe an AI agent for performance engineering. Which answer fits the lesson best?","options":["A chatbot that answers questions about JMeter settings","An LLM with tools to run tests and read metrics, looping with limits","A model that runs tests alone, with no approvals or logs","A script that emails the HTML report to the team each night"],"correct":1,"explanation":"The model answer: an LLM with tools to run tests and read metrics and dumps, in a loop with hard limits and approvals, producing a draft RCA and logging every step."},
    {"topic":"ai-in-performance-testing-and-engineering","section":"AI agents and guardrails","question":"This tool wrapper sits between the LLM and JMeter. What does it print?","options":["80x5, then 30x90, then 2","50x5, then 30x20, then 0","50x20, then 50x20, then 2","50x5, then 30x20, then 2"],"correct":3,"explanation":"Each request is clamped separately (80 users to 50, 90 minutes to 20) before the run, and both calls are logged. Hard limits enforced in the tool, plus an audit log, are the lesson's guardrails.","code":"def LIMITS = [users: 50, minutes: 20]\ndef audit = []\ndef runJMeterTool = { Map req ->\n    int users = Math.min(req.users as int, LIMITS.users)\n    int minutes = Math.min(req.minutes as int, LIMITS.minutes)\n    audit << \"run_jmeter users=${users} minutes=${minutes} asked=${req}\"\n    return \"${users}x${minutes}\"\n}\nprintln runJMeterTool([users: 80, minutes: 5])\nprintln runJMeterTool([users: 30, minutes: 90])\nprintln audit.size()"},
    {"topic":"capstone-project-interviews-and-career","section":"Capstone: performance engineering of a shop","question":"Which capstone requirement does this checklist not meet?","options":["The second RCA must come from a heap dump or GC log","The distributed run must use AWS workers, not containers","The soak test must run for 4 to 24 hours, not 1 hour","Lighthouse must be run under load, not before and after"],"correct":0,"explanation":"Item 6 asks for two RCAs: one from thread dumps and one from a heap dump or GC log. Docker containers are allowed if you skip the cloud, and the capstone soak is 1 hour.","code":"README.md, capstone checklist (shop app)\n[x] Test strategy: NFRs, workload model with Little's Law sizing, test types\n[x] JMeter suite: modular, correlated, parameterized; UI-flow and API scripts\n[x] CI: smoke test with an NFR gate on every push\n[x] Runs: load, step stress, 1-hour soak with InfluxDB/Grafana and vmstat\n[x] Distributed run on 2 Docker containers as workers\n[x] RCA 1: /lock contention from thread dumps, before 4.2 s, after 0.9 s\n[x] RCA 2: /db pool waits from thread dumps, before 3.1 s, after 1.0 s\n[x] Lighthouse before and after lazy-loading images\n[x] AI-assisted analysis with a note on what was verified"},
    {"topic":"capstone-project-interviews-and-career","section":"Capstone: performance engineering of a shop","question":"Which part of this capstone repo falls short of the brief?","options":["The report is 3 pages, and the brief asks for 5 or more","The soak lasted 20 minutes, and the brief asks for 1 hour","There are two JMeter scripts, and the brief asks for one","Lighthouse was run twice, and the brief asks for one run"],"correct":1,"explanation":"The test runs must include a 1-hour soak. A 2 to 4 page report, a UI-flow script plus an API script, and Lighthouse before and after a fix are all what the brief asks for.","code":"Capstone repo tree\nstrategy/test-strategy.md        NFRs, workload model, test types\njmeter/shop-ui.jmx  jmeter/shop-api.jmx  jmeter/data/*.csv\n.github/workflows/perf-smoke.yml  gate.groovy\nresults/load-30min/  results/step-stress/  results/soak-20min/\nresults/distributed-2-workers/\nrca/01-lock-threaddumps.md  rca/02-leak-heapdump.md\nclient/lighthouse-before.html  client/lighthouse-after.html\nai/ai-analysis-and-what-i-verified.md\nreport/final-report.pdf (3 pages)  README.md with screenshots"},
    {"topic":"capstone-project-interviews-and-career","section":"Capstone: performance engineering of a shop","question":"The reviewer wrote \"check the sizing formula\". What is the right number of virtual users?","options":["135, because think time alone sets the concurrency","165, because N = 30 x (0.5 + 4.5 + 0.5)","150, because N = 30 x (0.5 + 4.5)","6, because N = 30 / (0.5 + 4.5)"],"correct":2,"explanation":"Little's Law is N = X x (R + Z) = 30 x (0.5 + 4.5) = 150; the draft left out the response time.","code":"Capstone test strategy, section 3: sizing\nTarget throughput (peak hour):  30 TPS across all flows\nAverage response time (NFR):     0.5 s\nThink time between steps:        4.5 s\nVirtual users = 30 x 4.5 = 135\nRamp-up: 135 users over 135 s (1 user per second)\nHold: 60 minutes at peak\nReviewer note: \"check the sizing formula\""},
    {"topic":"capstone-project-interviews-and-career","section":"Capstone: performance engineering of a shop","question":"Which concurrency belongs in the workload model, and about how many of those users are checking out at once?","options":["80 concurrent, of whom about 4 are checking out","480 concurrent, of whom about 240 are checking out","28,800 concurrent, of whom about 1,440 are checking out","480 concurrent, of whom about 24 are checking out"],"correct":3,"explanation":"Sessions x minutes / 60 = 4,800 x 6 / 60 = 480 concurrent users, and 5% of them is 24; 240 is checkout sessions per hour, not concurrent users.","code":"Analytics for the capstone shop, busiest hour last month\nSessions started in the hour:   4,800\nAverage session length:          6 minutes\nMix: browse 60%, search 25%, add to basket 10%, checkout 5%\nCheckout sessions in that hour = 4,800 x 5% = 240\nDraft A: concurrent users = 4,800 / 60 = 80\nDraft B: concurrent users = 4,800 x 6 / 60 = 480\nDraft C: concurrent users = 4,800 x 6 = 28,800"},
    {"topic":"capstone-project-interviews-and-career","section":"Final report outline","question":"This results table was filled in quickly. What is wrong with it?","options":["04_AddToBasket should be FAIL, as 1,560 ms breaks p95 < 1500","05_Checkout should be PASS, as its p95 is under 1,500 ms","02_Search should be FAIL, as 1,180 ms is close to the limit","The whole run should be PASS, as app CPU stayed under 70%"],"correct":0,"explanation":"Each row must meet every NFR: AddToBasket fails on p95 (1,560 > 1,500) and Checkout fails on errors (1.4% > 1%). Results vs NFRs as a table is a core part of the report outline.","code":"Results vs NFRs, load test at 250 users, 60-minute hold\nNFRs: p95 < 1500 ms, errors < 1%, app CPU < 70%\nTransaction     p95 (ms)   errors %   result\n01_Home          420        0.0        PASS\n02_Search        1,180      0.3        PASS\n03_Product       890        0.1        PASS\n04_AddToBasket   1,560      0.2        PASS\n05_Checkout      1,420      1.4        FAIL\nApp CPU at peak: 64%"},
    {"topic":"capstone-project-interviews-and-career","section":"Resume and job search","question":"Which bullet should go on the resume, and why?","options":["C, because the cut is 750 / 3,000 = 25%","B, because it leads with an action and 75% is right","A, because it lists more of the tools used","D, because it names the area of the work"],"correct":1,"explanation":"(3,000 - 750) / 3,000 = 75%; 25% is what remains, not the cut. The lesson asks for every bullet to lead with an action and a number.","code":"RCA 1, /lock contention (from thread dumps)\nBefore fix: checkout p95 3,000 ms, 5 TPS cap\nAfter fix:  checkout p95 750 ms, 38 TPS at the same 50 users\nResume bullet drafts:\nA \"Worked on JMeter, Grafana, thread dumps and Java.\"\nB \"Identified lock contention via thread dumps, cutting checkout p95 by 75%.\"\nC \"Identified lock contention via thread dumps, cutting checkout p95 by 25%.\"\nD \"Responsible for performance testing of the checkout.\""},
    {"topic":"capstone-project-interviews-and-career","section":"Capstone: performance engineering of a shop","question":"What average response time does Little's Law give here, and is the draft right?","options":["10 s; the draft forgot to add the think time","5.5 s; the draft is right","5 s; the draft's 5.5 s is wrong","0.2 s; the lock work time is the response time"],"correct":2,"explanation":"50 / 5 = 10 = R + 5, so R = 5 s. The 200 ms of work is the service time; the rest is queueing for the lock.","code":"Capstone run on /lock (one shared lock, 200 ms of work inside it)\nUsers: 50   Think time: 5 s   Duration: 10 min\nMeasured throughput: 5.0 TPS (flat from 25 users up)\nLittle's Law check: N = X x (R + Z)\n50 = 5 x (R + 5)\nR = ?\nReport draft says \"average response 5.5 s\"\nRetest after removing the lock: same 50 users, 5 s think time"},
    {"topic":"capstone-project-interviews-and-career","section":"Capstone: performance engineering of a shop","question":"After the lock fix, what throughput does Little's Law give, and is the report claim right?","options":["About 50 TPS, so the 10x claim is right","About 250 TPS, so the claim is far too modest","About 5 TPS, so the fix did not change throughput","About 9.6 TPS, so the rise is about 1.9x, not 10x"],"correct":3,"explanation":"X = N / (R + Z) = 50 / (0.2 + 5) = 9.6 TPS, about 1.9 times 5 TPS. With 5 s of think time, the users, not the server, now limit throughput.","code":"Retest after removing the lock (same plan)\nUsers: 50   Think time: 5 s   Duration: 10 min\nAverage response time: 0.2 s, p95 0.35 s, errors 0%\nThroughput before the fix: 5.0 TPS\nThroughput after the fix: ?  (from N = X x (R + Z))\nDraft claim for the report: \"throughput rose 10x\"\nNFR: p95 < 1.5 s, errors < 1%\nSame app host, same data, same build apart from the fix"},
    {"topic":"capstone-project-interviews-and-career","section":"Capstone: performance engineering of a shop","question":"What is the average response time now, and what does the course say about the teammate's fix?","options":["About 0.5 s; the pool size is the only real fix","About 3 s; fix the slow query first, then size the pool","About 3 s; raising the pool to 50 is the whole fix","About 6 s; raise the pool to 30 to match the users"],"correct":1,"explanation":"5 connections / 0.5 s = 10 TPS, so R = 30 / 10 = 3 s. For pool exhaustion the course says fix slow queries first, then the pool size; a bigger pool just moves the queue to the database.","code":"Capstone run on /db\nHikari maximumPoolSize=5, each request holds a connection for 500 ms\nUsers: 30, no think time, 5-minute run\nThread dump: 25 threads WAITING in HikariPool.getConnection\nMeasured: throughput flat at about 10 TPS\nPostgres slow log: the same query at 480-520 ms every time\nTeammate: \"Raise the pool to 50 and we are done.\"\nLittle's Law: 30 = X x R"},
    {"topic":"capstone-project-interviews-and-career","section":"Command cheat sheet","question":"Why did only 20 users run in this distributed capstone test?","options":["-J sets the property on the controller only; use -Gusers=100","Each worker splits the users, so use -Jusers=200 instead","The workers had no CSV files, so most threads never started","-R limits each worker to 10 threads unless -n is removed"],"correct":0,"explanation":"-J only sets properties locally, so each worker used the default of 10 (2 x 10 = 20). -G sends them to the workers, and each worker runs the full count: 2 x 100 = 200.","code":"# plan: Thread Group users = ${__P(users,10)}\n# controller command used for the capstone distributed run\njmeter -n -t shop.jmx -R 10.0.1.11,10.0.1.12 -Jusers=100 -Jduration=600 -l dist.jtl -e -o report\n# report after the run\n#   Active threads (max): 20\n#   Expected by the plan in the README: 200\n#   Workers: 2, CSV files present on both: yes\n#   Controller and workers: JMeter 5.6.3, Java 17"},
    {"topic":"capstone-project-interviews-and-career","section":"Capstone: performance engineering of a shop","question":"What is the most likely cause of the login errors, and the fix?","options":["The workers are overloaded; add a third worker to share load","The controller sends CSV files, so delete them on the workers","Both workers read the same rows; give each its own split file","All threads mode must change to Current thread on the controller"],"correct":2,"explanation":"Each worker reads its own copy of the file from the top, so user001 logs in twice at once. Split the data per worker (users_w1.csv, users_w2.csv); generator CPU is healthy.","code":"Distributed capstone run, 2 workers x 100 users\nworker1:/opt/jmeter/data/users.csv   rows: user001 .. user200\nworker2:/opt/jmeter/data/users.csv   rows: user001 .. user200 (same file)\nCSV Data Set Config: All threads, recycle on EOF\nErrors: 409 \"session already active\" on 46% of logins\nSingle-machine run with 200 users and the same file: 0% errors\nGenerator CPU: worker1 41%, worker2 39%\nController CPU: 12%"},
    {"topic":"capstone-project-interviews-and-career","section":"Command cheat sheet","question":"Which thread is burning the CPU?","options":["\"http-nio-8080-exec-3\", because 4131 is 0x105c in hex","Neither, because nid values in a dump are decimal","\"pool-2-thread-7\", because the busiest thread is listed first","\"pool-2-thread-7\", because 4188 is 0x105c in hex"],"correct":3,"explanation":"printf turns 4188 into 105c (4,096 + 92), which matches nid=0x105c; 4131 is 0x1023, the idle http thread. That is the top -H, printf and nid routine from the cheat sheet.","code":"$ top -H -p 4127\n  PID USER      PR  NI    VIRT    RES   %CPU  COMMAND\n 4188 app       20   0    3.1g   812m   97.3  java\n 4131 app       20   0    3.1g   812m    2.1  java\n 4155 app       20   0    3.1g   812m    0.7  java\n$ printf '%x\\n' 4188\n$ grep 'nid=0x10' td.txt\n\"pool-2-thread-7\" #41 prio=5 os_prio=0 tid=0x7f2a nid=0x105c runnable\n\"http-nio-8080-exec-3\" #38 prio=5 os_prio=0 tid=0x7f1b nid=0x1023 runnable"},
    {"topic":"capstone-project-interviews-and-career","section":"Command cheat sheet","question":"These lines came 5 s apart during the capstone soak. What do they most suggest?","options":["Healthy GC: young collections are fast and frequent","Old gen keeps rising across full GCs, a leak warning sign","A thread deadlock, since full GCs stop all threads","Metaspace is full, since M stays at 95% the whole time"],"correct":1,"explanation":"Old gen grows from 71% to 94% even though a full GC runs in every 5 s interval, and full GC time rises about 1.8 s per 5 s. Old gen climbing after each full GC is the leak warning sign from the monitoring week.","code":"$ jstat -gcutil 4127 5000\n# taken during the 1-hour capstone soak, 20 users\n# O = old generation % used, FGC = full GC count, FGCT = full GC seconds\n  S0     S1     E      O      M     CCS    YGC   YGCT    FGC    FGCT     GCT\n  0.00  98.1   42.7   71.2   95.1   91.0   812   9.40    14    21.30   30.70\n  0.00  97.9   88.3   78.9   95.1   91.0   815   9.44    15    23.10   32.54\n  0.00  98.4   12.1   86.4   95.1   91.0   818   9.48    16    24.95   34.43\n  0.00  98.0   61.9   93.7   95.1   91.0   820   9.51    17    26.80   36.31"},
    {"topic":"capstone-project-interviews-and-career","section":"Command cheat sheet","question":"A cleanup job deleted report/ after the nightly run. Which option rebuilds the dashboard without rerunning the test?","options":["1, because -e -o always rebuilds the last report","3, because -R replays the results on a worker","2, because -g builds a report from existing results","4, because Lighthouse reads the JTL file too"],"correct":2,"explanation":"jmeter -g out.jtl -o report2/ builds the HTML report from an existing results file; options 1 and 3 run the whole test again.","code":"# Nightly capstone run finished, but report/ was deleted by a cleanup job\n$ ls results/\nout.jtl   jmeter.log   plan.jmx\n# Options the team proposed:\n# 1) jmeter -n -t plan.jmx -l out.jtl -e -o report/\n# 2) jmeter -g out.jtl -o report2/\n# 3) jmeter -n -t plan.jmx -R 10.0.1.11 -l out.jtl\n# 4) npx lighthouse http://localhost:3000 --view"},
    {"topic":"capstone-project-interviews-and-career","section":"Command cheat sheet","question":"The RCA 2 plan needs a file MAT can open for Leak Suspects. Which command comes next?","options":["jcmd 4127 GC.heap_dump /tmp/app.hprof","jcmd 4127 Thread.print > td3.txt","jstat -gcutil 4127 1000 > heap.hprof","top -H -p 4127"],"correct":0,"explanation":"MAT opens heap dumps (.hprof), made with jcmd <pid> GC.heap_dump; Thread.print gives thread dumps and jstat only prints GC statistics.","code":"RCA 2 plan (soak test, heap climbing), commands typed so far:\njps -l\n   4127 com.shop.ShopApplication\n   4090 jdk.jcmd/sun.tools.jps.Jps\njcmd 4127 Thread.print > td1.txt\njcmd 4127 Thread.print > td2.txt\njstat -gcutil 4127 5000\nNext step needed: a file MAT can open for Leak Suspects"},
    {"topic":"capstone-project-interviews-and-career","section":"Final report outline","question":"Which part of the lesson's report outline is missing from this table of contents?","options":["Results vs NFRs as a table","Risks and recommendations","An appendix with graphs","The workload model"],"correct":3,"explanation":"The outline is: executive summary, scope and environment, workload model, results vs NFRs, bottlenecks and root causes, fixes and improvement, risks and recommendations, appendix. Only the workload model is missing.","code":"Final report, shop capstone (draft table of contents)\n1. Executive summary (4 lines, verdict: FAIL at 250 users)\n2. Scope and environment\n3. Results vs NFRs (table)\n4. Bottlenecks and root causes\n5. Fixes and the improvement achieved\n6. Risks and recommendations\n7. Appendix: graphs"},
    {"topic":"capstone-project-interviews-and-career","section":"Final report outline","question":"What does the lesson's outline say this summary needs instead?","options":["A list of every tool used in the project","3 to 5 lines with a pass/fail verdict","The full table of results for every run","A longer story of how the weeks went"],"correct":1,"explanation":"The outline asks for an executive summary of 3 to 5 lines with pass/fail; this draft is 7 vague lines with no verdict and no numbers.","code":"Executive summary, draft 1\nThe team spent three weeks on this project and learned a lot about JMeter,\nGroovy, Grafana and the JVM. Many graphs were produced and are attached.\nSeveral runs were done in the evenings. Some transactions looked slow at\ntimes, and there were a few errors here and there. The database seemed\nbusy. More testing could be useful. Thanks to everyone who helped with the\nenvironment, the scripts and the dashboards. See the appendix for details.\nPages: 1 of 4"},
    {"topic":"capstone-project-interviews-and-career","section":"Interview preparation","question":"Which story fits the STAR format the lesson asks for?","options":["D, because it ends on a result, which is what STAR is about","A, because it names the tools used in the investigation","C, because a skills list shows more than any one story","B, with situation, task, action and a result with a number"],"correct":3,"explanation":"STAR is Situation, Task, Action and a Result with a number; only B has all four, including 4.2 s to 900 ms.","code":"Interview story drafts for \"the hardest issue you solved\"\nA: \"Our checkout was slow. I used JMeter and thread dumps a lot. It was hard.\"\nB: \"Checkout p95 was 4.2 s at 100 users (S). I had to find why before the\n   sale (T). Three thread dumps showed 60 threads BLOCKED on a synchronized\n   cache; I swapped it for a concurrent map (A). p95 fell to 900 ms (R).\"\nC: \"I am skilled in JMeter, Groovy, Grafana, MAT and AWS.\"\nD: \"We had a slow page, so the team fixed it and it got better (R).\"\nInterviewer: \"Tell me about the hardest performance issue you solved.\""},
    {"topic":"capstone-project-interviews-and-career","section":"Interview preparation","question":"What is the best answer to the interviewer?","options":["Run 1 is closed: slower responses cut its load, hiding queueing","Run 2 is closed: its fixed arrival rate let the load drop","Run 1 is open: its users stopped arriving once it slowed","Both use the same model, so the gap is random noise"],"correct":0,"explanation":"In a closed model the load drops when the server slows (100 / 5 = 20 TPS); the open Arrivals model keeps 40 arrivals per second coming, which exposes the queueing real traffic would hit.","code":"Two capstone runs against the same slow build of /checkout\nRun 1: Standard Thread Group, 100 users looping, think time 2 s\n  Response time rose from 0.5 s to 3.0 s; throughput fell from 40 to 20 TPS\nRun 2: Arrivals Thread Group, 40 arrivals per second\n  Response time rose from 0.5 s to 9.0 s and kept climbing; threads grew\nInterviewer: \"Why did Run 1 look calmer than Run 2?\"\nLittle's Law for Run 1 after the slowdown: 100 = X x (3.0 + 2)\nX = ?"},
    {"topic":"capstone-project-interviews-and-career","section":"Interview preparation","question":"What is p95 here, and what is the verdict?","options":["About 260 ms: 18 of 20 are at or below it, so PASS","About 4,800 ms: 19 of 20 are at or below it, so FAIL","About 707 ms: the mean is the p95 for 20 samples, so PASS","About 180 ms: the middle of the sorted list, so PASS"],"correct":1,"explanation":"p95 is the time that 95% of requests (19 of 20) are at or below: 4,800 ms, far over 1,500. The mean of 707 ms hides the slow tail, which is the averages vs percentiles point.","code":"Checkout response times from one minute of the capstone soak (ms), sorted\n120 130 135 140 150 150 160 165 170 180\n185 190 200 210 220 230 250 260 4800 6100\nCount: 20\nMean: 707 ms\nNFR: p95 < 1500 ms\nA teammate reports: \"average 707 ms, comfortably under 1.5 s, PASS\"\nThe two slowest requests came during a full GC pause"},
    {"topic":"capstone-project-interviews-and-career","section":"Interview preparation","question":"What should the finding say?","options":["The app saturates at 200 users, as the draft says","The database is the bottleneck, because TPS is flat","The run is invalid: the generator was saturated","The Tomcat pool is the bottleneck, at 61 of 200"],"correct":2,"explanation":"The app, pool and database are mostly idle while JMeter is at 97% CPU with GC pauses and a GUI listener; its own delays were measured as response time. Rerun in CLI mode, without View Results Tree, with more heap or more generators.","code":"Capstone step test, step 4 (200 users), one load generator\nApp host:   CPU 34%, Tomcat busy threads 61 / 200, Hikari 6 / 20\nJMeter box: CPU 97%, GC pauses of 1.2 s every 20 s, -Xmx1g\nResults:    p95 jumped from 0.8 s to 4.6 s; TPS flat at 55\nView Results Tree: enabled during the run (GUI mode)\nDraft finding: \"The app saturates at 200 users.\"\nTarget TPS for this step: 80\nDatabase: 18% CPU, no slow queries"},
    {"topic":"capstone-project-interviews-and-career","section":"Interview preparation","question":"What is the best answer to the interviewer?","options":["Raise -Xmx to 2 GB; if the OOM goes away there was no leak","The staircase shows it; compare two heap dumps in MAT","Take three thread dumps; BLOCKED threads prove a leak","Lower the users; an OOM at 20 users means bad test data"],"correct":1,"explanation":"Heap after full GC rising in a staircase, more frequent GC, slower responses and an OOM is the leak signature; heap dumps compared in MAT (Leak Suspects, Dominator Tree, path to GC roots) show what grew.","code":"Soak test, 1 hour, 20 users on the capstone shop, -Xmx512m\nHeap after each full GC (MB):\nmin 10: 150    min 20: 210    min 30: 265\nmin 40: 330    min 50: 390    min 55: 455\nmin 58: 505 -> java.lang.OutOfMemoryError: Java heap space\nGC frequency: every 60 s at min 10, every 4 s at min 55\np95: 300 ms at min 10, 2,900 ms at min 55\nInterviewer: \"How do you prove it is a leak and find it?\""},
    {"topic":"capstone-project-interviews-and-career","section":"Capstone: performance engineering of a shop","question":"Which Core Web Vital still misses its good threshold, making the claim wrong?","options":["INP, since 310 ms is above the 200 ms good limit","LCP, since 2.3 s is above a 2.0 s good limit","CLS, since 0.03 got worse and so now fails","TBT, since 780 ms is a Core Web Vital over its limit"],"correct":0,"explanation":"Good is LCP under 2.5 s, INP under 200 ms and CLS under 0.1, so only INP fails. TBT is worth watching but is not one of the three Core Web Vitals.","code":"Lighthouse, home page, before and after the client-side fix\n                 Before     After\nLCP              4.1 s      2.3 s\nINP              340 ms     310 ms\nCLS              0.02       0.03\nTBT              900 ms     780 ms\nFix applied: compressed and resized hero images, lazy-loaded the rest\nReport claim: \"All Core Web Vitals now in the good range.\""},
    {"topic":"capstone-project-interviews-and-career","section":"Capstone: performance engineering of a shop","question":"The capstone CI gate is the lesson's logic run on these figures. What does it print?","options":["FAIL 1, for Checkout's 2.5% errors","FAIL 2, for Checkout and Search","FAIL 1, for Total's p95 of 1,900 ms","All NFRs passed"],"correct":3,"explanation":"Errors are only checked on Total (0.6% is under 1), p95 only on transactions and only when over 1,500 (1,490 and 1,500 are not), and Total's p95 is never checked. Checkout's 2.5% errors slip through this gate.","code":"def stats = [\n    \"01_Home\":     [errorPct: 0.0, pct2ResTime: 640],\n    \"04_Checkout\": [errorPct: 2.5, pct2ResTime: 1490],\n    \"05_Search\":   [errorPct: 0.0, pct2ResTime: 1500],\n    \"Total\":       [errorPct: 0.6, pct2ResTime: 1900]\n]\ndef failures = []\nstats.each { name, s ->\n    if (name == \"Total\") {\n        if (s.errorPct > 1.0) failures << \"Error rate ${s.errorPct}% > 1%\"\n    } else if (s.pct2ResTime > 1500) {\n        failures << \"${name} p95 ${s.pct2ResTime} ms > 1500 ms\"\n    }\n}\nprintln failures ? \"FAIL ${failures.size()}\" : \"All NFRs passed\""},
    {"topic":"capstone-project-interviews-and-career","section":"Capstone: performance engineering of a shop","question":"The gate fails on a push. Why is there no report to look at?","options":["The gate must run before the test, or statistics.json is empty","The upload has no if: always(), so it is skipped after a failure","upload-artifact cannot upload folders, only single files","-e -o only builds the report when the gate passes"],"correct":1,"explanation":"Once a step fails, later steps are skipped unless they have if: always(); the lesson adds it so the report is saved exactly when the gate fails.","code":"    steps:\n      - uses: actions/checkout@v4\n      # (the setup-java and Install JMeter steps go here)\n      - name: Run smoke test\n        run: apache-jmeter-5.6.3/bin/jmeter -n -t api.jmx -Jusers=10 -Jduration=120 -l out.jtl -e -o report\n      - name: Gate on NFRs\n        run: ./gate.sh report/statistics.json    # runs the lesson's gate.groovy\n      - uses: actions/upload-artifact@v4\n        with: { name: jmeter-report, path: report }"},
    {"topic":"capstone-project-interviews-and-career","section":"Scenario questions","question":"Which of the lesson's reasons best explains the search gap?","options":["Data volume: the test database is tiny next to production","Workload mix: the test hit different flows from real users","Third parties: payment calls are stubbed in the test","Client side: the browser renders search results slowly"],"correct":0,"explanation":"Users, mix, hardware and client side match; the catalogue is 2,400 times bigger in production. Data volume is the first reason on the lesson's list for \"tests passed, production is slow\".","code":"Why was production slow when the capstone load test passed?\n                       Test environment     Production\nProducts in catalogue  1,000                2,400,000\nOrders table rows      5,000                38,000,000\nUsers and mix          250, from the logs   240, same mix\nSearch p95             620 ms               5,900 ms\nApp and DB hardware    same size            same size\nClient side            LCP 2.1 s            LCP 2.1 s"},
    {"topic":"capstone-project-interviews-and-career","section":"Scenario questions","question":"Production is slow but the test passed. What is the best explanation?","options":["Data volume: the catalogue is larger in production","Client side: browsers render search results slowly","Caching: one search term let the test run from cache","Environment: production hardware is much smaller"],"correct":2,"explanation":"With one term every search after the first is a cache hit (99%); real users send 40,000 terms and mostly miss (23%). Caching is one of the lesson's reasons, and it is why parameterization matters.","code":"Search step in the capstone script vs real traffic\nScript: search.csv has 1 row, \"tent\"; recycle on EOF\nScript: 250 users, every search sends q=tent\nTest result: search p95 180 ms, DB CPU 12%, cache hit ratio 99%\nProduction: 40,000 distinct search terms per hour\nProduction: search p95 2,700 ms, DB CPU 81%, cache hit ratio 23%\nSame build, same hardware, same user count\nInterview question: production is slow but the test passed. Why?"},
    {"topic":"capstone-project-interviews-and-career","section":"Scenario questions","question":"The error rate jumped at 200 users. Where should the investigation go first?","options":["The load generator, since 30% errors means JMeter is overloaded","Token expiry, since the 401s explain most of the failures","Nothing, since a 30% error rate is normal for a stress step","The DB connection pool: it is full and requests time out waiting"],"correct":3,"explanation":"The lesson says to check the error types and codes, test validity, logs, pools and timeouts: 71% are pool timeouts with 20 of 20 connections busy, and the generator is healthy at 45% CPU.","code":"Step test: errors 0.2% at 150 users, 30% at 200 users\nTop 5 errors at the 200-user step (HTML report):\n1. 500 \"Connection is not available, request timed out after 30000ms\"  71%\n2. 504 Gateway Timeout                                                  18%\n3. 401 Unauthorized                                                      6%\n4. 503 Service Unavailable                                               4%\n5. Non HTTP response code: java.net.SocketTimeoutException                1%\nJMeter box CPU 45%; Hikari pool: 20 of 20 active, 140 threads waiting"},
    {"topic":"capstone-project-interviews-and-career","section":"Resume and job search","question":"Applying for a Performance Engineer role, which set of changes matches the lesson?","options":["Retitle for the role, lead bullets with action and number, link the repo","Add more soft skills to the summary and drop the skills list","Keep the bullets general so they fit every job ad unchanged","List every tool ever used and remove the links section"],"correct":0,"explanation":"The lesson: title it for the job you want, lead every bullet with an action and a number, and link your capstone repo and a short write-up.","code":"JANE DOE, QA Analyst\nSummary: Motivated tester who loves quality and teamwork.\nSkills: JMeter, Groovy/JSR223, correlation, workload modelling, Grafana\nExperience\n  Responsible for performance testing tasks on several projects.\n  Used thread dumps sometimes.\n  Helped the team with JMeter scripts and reports.\nLinks: none"},
    {"topic":"capstone-project-interviews-and-career","section":"Glossary","question":"Who is right, and about how many requests per second reach the server?","options":["A: 15 iterations per second, about 45 requests per second","B: 5 iterations per second, about 15 requests per second","B: 5 iterations per second, about 5 requests per second","A: 15 iterations per second, about 15 requests per second"],"correct":1,"explanation":"Pacing is the interval between iteration starts, so each user starts one every 12 s: 60 / 12 = 5 iterations per second, times 3 requests = 15 requests per second. The 4 s of work only fills part of each 12 s slot.","code":"Capstone soak design (closed model)\nUsers: 60\nPacing: one iteration starts every 12 s per user\nEach iteration: 3 requests, about 4 s of work and think time in total\nDuration: 60 minutes\nReview question: how many iterations per second does this produce?\nTeammate A: 60 / 4 = 15 per second\nTeammate B: 60 / 12 = 5 per second"},
    {"topic":"capstone-project-interviews-and-career","section":"Glossary","question":"Which object should you chase, and why?","options":["The static CACHE list, as its retained heap is 402 MB","The byte[], as its 1.2 MB shallow heap is the largest","The SessionManager, as its 96 B shallow heap is bigger","None, as a 24 B shallow heap means the list is tiny"],"correct":0,"explanation":"Retained heap is the memory freed if the object were collected, and that is what matters for leaks; the 24 B list keeps 402 MB alive through a static field.","code":"Eclipse MAT, Dominator Tree (top 4), heap dump from the capstone soak\nClass                                   Shallow heap   Retained heap\njava.util.ArrayList (static CACHE)      24 B           402 MB\norg.apache.catalina.SessionManager      96 B           38 MB\nbyte[] (single largest array)           1.2 MB         1.2 MB\nLeak Suspects: \"1 instance of java.util.ArrayList loaded by app loader\noccupies 402 MB (81%)\"\nPath to GC Roots for CACHE: static field of LeakController"},
    {"topic":"capstone-project-interviews-and-career","section":"Capstone: performance engineering of a shop","question":"Why is this a good answer to capstone deliverable 8?","options":["It shows the AI was right, so no checking was needed","It proves AI can replace thread dump analysis","It keeps the AI's cause, since AI is usually right","It shows what was checked and where the AI was wrong"],"correct":3,"explanation":"Deliverable 8 is an AI-assisted analysis with a short note on what you verified: here the knee was confirmed from the data and the AI's cause was disproved with pool numbers, dumps and a retest.","code":"ai/ai-analysis.md (capstone deliverable 8)\nPrompt: step-load statistics.json + Grafana CPU per step, asked for the knee\nAI said: knee at 100 users / 40 TPS; cause \"DB connection pool\"\nI checked: TPS 40 at 100 and 150 users (statistics.json), matches\nI checked: Hikari 7 of 20 active at the knee, so the pool is NOT the cause\nI found: 3 thread dumps, 80 threads BLOCKED on PriceCache\nRetest after the fix: 150 users, TPS 58, p95 0.9 s\nVerdict: AI right on the knee, wrong on the cause"},
    {"topic":"capstone-project-interviews-and-career","section":"Final report outline","question":"Which figure in the draft text is wrong?","options":["p95 fell 20%, not 80% (4,000 to 800 ms)","LCP fell 4.0 to 2.0 s, which is not half","p95 fell 3,200%, so 80% understates it","TPS rose 50% (40 to 60), not 55%"],"correct":3,"explanation":"(4,000 - 800) / 4,000 = 80% and 4.0 to 2.0 s is half, but (60 - 40) / 40 = 50%. Fixes and the improvement achieved belong in the report with numbers that match the data.","code":"Fixes and improvement achieved (report section 6)\nFix                      Before p95   After p95   Before TPS   After TPS\nRemove PriceCache lock   4,000 ms     800 ms      40           60\nFix /leak cache          OOM at 58m   stable 60m  n/a          n/a\nImage compression        LCP 4.0 s    LCP 2.0 s   n/a          n/a\nDraft text: \"The lock fix cut checkout p95 by 80% and raised TPS by 55%.\nImage work halved LCP.\"\nVerified by: retest runs 51, 52 and 53"},
    {"topic":"capstone-project-interviews-and-career","section":"Interview preparation","question":"What is the right explanation for the missing throughput?","options":["The timer is broken, since 1,200 per minute is 12 per second","Timers only add delay; 10 threads cap at 10/s, so add threads","Response time must drop to 0.1 s before the timer acts","Pacing must be set first, or the timer has no effect"],"correct":1,"explanation":"1,200 per minute is 20 per second, but 10 threads at 1 s each can do at most 10 / 1 = 10 per second. The Constant Throughput Timer can only slow users down, so you need at least 20 threads.","code":"Capstone API script, Constant Throughput Timer set to 1,200 samples/minute\nThreads: 10, no other timers\nAverage response time at this load: 1.0 s\nMeasured throughput: 10 samples/second\nTeammate: \"The timer is broken. It should give 20 per second.\"\nLittle's Law: N = X x (R + Z) with Z = 0\nMaximum X with 10 threads = ?\nPlan: fix the timer or change the thread count"},
    {"topic":"capstone-project-interviews-and-career","section":"Command cheat sheet","question":"What does this vmstat output during the 150-user step show?","options":["CPU saturation: about 97% busy and a run queue far above 4","Swapping: memory is used up and pages move to disk","Disk I/O: a high wait time is stalling every request","Nothing: an idle value of 2% is normal under load"],"correct":0,"explanation":"us + sy is 96 to 97%, idle is 2 to 3% and 14 to 16 threads wait to run on 4 vCPUs, far above the 70 to 80% warning level; swap in/out is 0 and I/O wait is 1%.","code":"$ vmstat 5\n# r = run queue, us/sy = user/system CPU %, id = idle %, wa = I/O wait %, si/so = swap in/out\nprocs -----------memory---------- ---swap-- -----io---- -system-- ------cpu-----\n r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st\n14  0      0 412000  52000 910000    0    0     4    20 9800 21000 82 14  3  1  0\n16  0      0 409000  52000 910100    0    0     2    18 9900 22500 84 13  2  1  0\n15  0      0 405000  52000 910300    0    0     6    24 9750 21800 83 14  2  1  0\nApp host: 4 vCPUs; p95 rising from 0.9 s to 3.2 s"},
    {"topic":"capstone-project-interviews-and-career","section":"Command cheat sheet","question":"Which two fixes does this 3,000-user plan need?","options":["-Jusers=3000 instead of -G, and one shared users.csv","Nothing in the command; only the region should change","-Gusers=750 (4 x 750 = 3,000) and a split CSV per worker","12 workers at 250 users each, and no CSV data at all"],"correct":2,"explanation":"Every worker runs the full thread count, so -Gusers=3000 on 4 workers would start 12,000 users; 750 each gives 3,000. Each worker also needs its own slice of the user data.","code":"Interview task: plan a 3,000-user test with JMeter on AWS\nMeasured: one tuned c6i.large handles about 750 threads under 70% CPU\nPlan draft:\njmeter -n -t shop.jmx -R ip1,ip2,ip3,ip4 -Gusers=3000 -l out.jtl -e -o report\nCSV: users.csv copied unchanged to all workers\nRegion: workers in the target's VPC, private IPs\nCost: stop instances after the test\nCheck: confirm total active threads in the report"},
    {"topic":"capstone-project-interviews-and-career","section":"Capstone: performance engineering of a shop","question":"Where is the knee, and which resource limit lines up with it?","options":["About 200 users, where errors first pass 1%","About 100 users and 71 TPS, where app CPU saturates","About 50 users, the last step with CPU under 50%","About 150 users, because p95 is still under 2.5 s"],"correct":1,"explanation":"TPS stops rising after 100 users (71 to 72) while p95 jumps from 610 to 2,400 ms, and app CPU goes from 79% to 97%: throughput flattening and response time climbing is the knee.","code":"Capstone step stress, Concurrency Thread Group, 3 min per step\nUsers   TPS    p95 (ms)   app CPU   errors\n10      8      310        9%        0.0%\n25      20     330        22%       0.0%\n50      40     360        45%       0.0%\n100     71     610        79%       0.1%\n150     72     2,400      97%       0.4%\n200     70     5,900      98%       6.8%"},
    {"topic":"capstone-project-interviews-and-career","section":"Capstone: performance engineering of a shop","question":"What does the reviewer flag in this RCA?","options":["The evidence should come from thread dumps, not a heap dump","The root cause must name a person, not a code path","MAT cannot show a static list, so the evidence is invalid","No retest numbers, so the fix is not proven"],"correct":3,"explanation":"Capstone item 6 asks for each RCA with before and after numbers; \"should be much better\" is not a result. Rerun the soak and report heap after GC and p95.","code":"rca/02-leak.md\nSymptom: p95 grew from 300 ms to 2.9 s over the soak; OOM at minute 58\nEvidence: heap after full GC rose in a staircase (150 -> 505 MB)\nEvidence: MAT Leak Suspects, static CACHE ArrayList retains 402 MB\nRoot cause: /leak adds 100 KB per request to a list that is never cleared\nFix: bounded cache with eviction (max 1,000 entries)\nResult after the fix: \"should be much better now\"\nReviewer note: capstone item 6"},
    {"topic":"capstone-project-interviews-and-career","section":"Interview preparation","question":"An interviewer asks when you take a thread dump and when a heap dump. Which answer is right?","options":["Thread dumps for memory growth; heap dumps for a TPS cap","Either one, since both show the same objects and threads","Thread dumps for stuck or slow threads; heap dumps for leaks","Heap dumps always, since they include every thread stack"],"correct":2,"explanation":"A thread dump is a snapshot of all threads and their stacks (locks, pools, hot loops); a heap dump is a snapshot of all objects in memory, used to prove and locate a leak."},
    {"topic":"capstone-project-interviews-and-career","section":"Capstone: performance engineering of a shop","question":"Lighthouse shows an LCP of 4.6 s, and the largest element is a 3 MB hero image. Which client-side fix should the capstone try first?","options":["Compress and resize the hero image","Raise Tomcat maxThreads on the server","Add a WebDriver Sampler to the test plan","Run Lighthouse again during the soak test"],"correct":0,"explanation":"The lesson's common fixes start with compressing and resizing images; the other options do not change what the browser has to download."},
    {"topic":"capstone-project-interviews-and-career","section":"Scenario questions","question":"Errors jump to 30% at 200 users, and every failed request is a 401 starting at minute 61 of the run. What is the most likely explanation?","options":["The server's thread pool is exhausted at 200 users","The load generator ran out of heap after an hour","The database locked the users' accounts at 200 users","The token expired and the script never refreshes it"],"correct":3,"explanation":"A wall of 401s after a fixed time points at test validity: the token expired. Refresh it on 401 or before expiry, as the API week shows."},
    {"topic":"capstone-project-interviews-and-career","section":"Resume and job search","question":"Which job-search approach matches the lesson?","options":["Send one general resume to as many ads as possible in one day","Apply in small, targeted batches and tailor the top 3 bullets","Wait until you hold three certificates before applying","Apply only to roles with \"JMeter\" in the job title"],"correct":1,"explanation":"The lesson says to apply in small, targeted batches and tailor the top 3 bullets to each job ad; it also suggests searching broader titles such as performance engineer and SRE (performance)."},
    {"topic":"capstone-project-interviews-and-career","section":"Resume and job search","question":"Which statement about the resume and job search is false according to the lesson?","options":["A quick credential such as the ISTQB Performance Testing certificate can help","Link your capstone repo and a short write-up on the resume","A list of tools on its own gets more calls than a bullet with a number","Searches can include SRE (performance) and load testing roles"],"correct":2,"explanation":"The lesson's point is the opposite: a bullet with a number (\"cut checkout p95 by 78%\") gets the call where a list of tools does not."},
    {"topic":"capstone-project-interviews-and-career","section":"Recommended resources","question":"Which pairing of artefact and recommended tool is wrong?","options":["gc.log from the soak, uploaded to GCeasy","A .hprof heap dump, opened in Eclipse MAT","A heap dump, uploaded to web.dev for Leak Suspects","Thread dumps from the /lock test, sent to fastThread"],"correct":2,"explanation":"web.dev is for Core Web Vitals; Leak Suspects is an Eclipse MAT report. fastThread and GCeasy cover dumps and GC logs."},
    {"topic":"capstone-project-interviews-and-career","section":"Interview preparation","question":"Asked for your end-to-end process, which order is right?","options":["Scripting, execution, NFRs, analysis, workload model, retest","NFRs, workload model, scripting, execution, analysis, retest","Workload model, execution, NFRs, scripting, retest, analysis","Execution, analysis, NFRs, workload model, scripting, retest"],"correct":1,"explanation":"The life cycle runs requirements and NFRs, workload model, environment, scripting, test data, execution, monitoring, analysis, report and tuning, then retest to prove the fix."},
    {"topic":"capstone-project-interviews-and-career","section":"Interview preparation","question":"In an interview you describe an old script whose BeanShell elements made JMeter's CPU climb at 50 users. Which fix should your story end with?","options":["Raise JMeter's heap and keep the BeanShell elements","Paste ${var} values straight into the script bodies","Move every script into a View Results Tree listener","JSR223 with Groovy and \"Cache compiled script\" ticked"],"correct":3,"explanation":"BeanShell is interpreted on every call; JSR223 Groovy is compiled and cached. Pasting ${var} into the body would break the caching again."},
    {"topic":"capstone-project-interviews-and-career","section":"Interview preparation","question":"An interviewer asks why your capstone runs only a 2-minute smoke test on each push, not the 1-hour load test. Which answer fits the course?","options":["The full test cannot be scripted for a CI tool at all","A smoke test finds the same problems as a full load test","CI needs fast, cheap feedback; full tests need time","The 1-hour test would show too many errors to gate on"],"correct":2,"explanation":"CI runs a short smoke with an NFR gate on every build; the full load test runs nightly or before release because it needs a production-like environment and time."},
    {"topic":"capstone-project-interviews-and-career","section":"Interview preparation","question":"Your capstone script passes with 1 user but fails for 10 with \"invalid CSRF token\". How should you explain the cause in an interview?","options":["Dynamic values were hard-coded from the recording; they need correlation","10 users is above what one load generator can handle","The CSV Data Set Config must use the Current thread mode","The Cookie Manager must be removed for more than 1 user"],"correct":0,"explanation":"A recording replays old tokens; correlation extracts each dynamic value where it first appears and sends it back as a variable."},
    {"topic":"capstone-project-interviews-and-career","section":"Capstone: performance engineering of a shop","question":"Why does the capstone ask for InfluxDB/Grafana and server monitoring during the load, stress and soak runs?","options":["To line up response times with server metrics on one timeline","So the HTML report is not needed after each run","Because JMeter cannot record response times on its own","So View Results Tree can stay enabled during the runs"],"correct":0,"explanation":"The Backend Listener streams results to InfluxDB so Grafana shows response times, throughput and errors next to server graphs; matching the knee to a resource is how you find the bottleneck."},
    {"topic":"capstone-project-interviews-and-career","section":"Scenario questions","question":"JMeter shows 300 ms for the product page, but users say it takes 4 seconds to appear. Which reason from the scenario list fits?","options":["Data volume, because production has more products","Workload mix, because the test used the wrong flows","Client side, because JMeter does not render pages or run JS","Environment, because the test servers are faster"],"correct":2,"explanation":"JMeter works at the protocol level and does not render pages or run JavaScript, so browser time is invisible to it; Lighthouse and a few WebDriver users measure it."},
    {"topic":"capstone-project-interviews-and-career","section":"Scenario questions","question":"At 200 users errors reach 30%, and every error is \"account locked\". All 200 threads log in with the same test user. What does checking test validity show?","options":["The test is invalid: each user needs its own account from a CSV","The server's thread pool is exhausted at 200 users","The load generator is overloaded and must be split up","The lock is a real bug that must be fixed before release"],"correct":0,"explanation":"Sharing one account makes the server lock it, so the test measures lockouts rather than performance; a CSV Data Set Config with one row per user fixes it."},
    {"topic":"capstone-project-interviews-and-career","section":"Capstone: performance engineering of a shop","question":"For RCA 1 you raised the pool size, added a database index and changed the GC settings in one go, and p95 fell from 3.0 s to 1.2 s. What is wrong with this result?","options":["Nothing; a faster p95 proves all three changes helped","p95 must be under 1 s before any RCA can be written","An RCA must use a heap dump, not response times","With three changes at once, the cause cannot be proven"],"correct":3,"explanation":"The analysis method is to state one hypothesis, change one thing and retest; with three changes you cannot say which one fixed the problem."},
    {"topic":"capstone-project-interviews-and-career","section":"Glossary","question":"A teammate wants to run the capstone soak at twice the expected peak \"to find leaks faster\". Why is that not a soak test?","options":["A soak test must use the Arrivals Thread Group only","A soak test runs for 3 minutes per step at rising load","A soak test is a long run at normal load to find degradation","A soak test pushes load past peak until the system fails"],"correct":2,"explanation":"The glossary defines a soak test as a long test at normal load to find degradation and leaks; pushing past peak is a stress test."},
    {"topic":"capstone-project-interviews-and-career","section":"Resume and job search","question":"A hiring manager likes your numbered bullets but wants to see the work behind them. What does the lesson tell you to add?","options":["A longer skills list covering every tool you have tried","A photo and a personal summary at the top of the page","A link to your capstone repo and a short write-up","The full 4-page report pasted into the resume itself"],"correct":2,"explanation":"The lesson says to link your capstone repo and a short write-up, so the correlated suite, CI gate and RCAs can be seen."},
    {"topic":"capstone-project-interviews-and-career","section":"Interview preparation","question":"An interviewer asks how you decided on 250 virtual users for the capstone. Which answer is right?","options":["It was the most one laptop could run without errors","It was a round number that looked realistic for a shop","It was the number of user accounts in users.csv","From the workload model and Little's Law, not a guess"],"correct":3,"explanation":"Users come from peak-hour volume, response time and think time (for example 3,000 sessions x 5 / 60 = 250), as the workload modelling week shows."},
    {"topic":"capstone-project-interviews-and-career","section":"Final report outline","question":"The capstone results are mixed: browse and search pass, checkout fails p95 above 180 users. How should the executive summary open?","options":["With a list of the tools used and the weeks spent testing","With the full results table, then the verdict on page 3","With the verdict: FAIL for checkout above 180 users, others pass","With the graphs, so readers can decide on the verdict"],"correct":2,"explanation":"The executive summary is 3 to 5 lines with pass/fail; the table and graphs come later in the report and the appendix."},
    {"topic":"capstone-project-interviews-and-career","section":"Interview preparation","question":"Which answer to \"averages vs percentiles\" fits the course?","options":["The average is better, because it uses every sample","Percentiles, because the average hides the slow tail","Either, because they are the same in a normal test","The maximum, because it is the worst case users see"],"correct":1,"explanation":"The average hides problems: a few very slow requests vanish in the mean, so report p90, p95 and p99."},
    {"topic":"capstone-project-interviews-and-career","section":"Interview preparation","question":"You diff two recordings of checkout. Which values need correlation, and with which extractors?","options":["qty and currency, since they appear in both recordings","basketId with a JSON Extractor, csrf with a Regular Expression","Only csrf, since basket ids are fixed for each product","None, since the recorded values work for every user"],"correct":1,"explanation":"Values that differ between recordings are dynamic: basketId first appears in a JSON response ($.basketId) and csrf in HTML (name=\"csrf\" value=\"(.+?)\"). qty and currency are the same in both.","code":"Recording 1, POST /checkout body:\nbasketId=B-1042&csrf=77ad01&qty=2&currency=EUR\nRecording 2 (another user), POST /checkout body:\nbasketId=B-1187&csrf=e93b5c&qty=2&currency=EUR\nEarlier responses in recording 1:\nGET /basket          -> {\"basketId\":\"B-1042\",\"items\":2}\nGET /checkout-form   -> <input name=\"csrf\" value=\"77ad01\">\nValues that match in both recordings can stay as they are"},
    {"topic":"capstone-project-interviews-and-career","section":"Capstone: performance engineering of a shop","question":"The capstone strategy uses the Groovy warm-up check. What happens when it runs?","options":["It prints 150.0 users, the 4 flows and \"Strategy OK\"","It prints 135 users, then the assert fails before the flows","The assert fails first, so nothing at all is printed","It prints 150.0 users and the 4 flows, then the assert fails"],"correct":3,"explanation":"30 x (0.5 + 4.5) = 150.0, and each flow line prints, but the mix adds up to 105, so the assert stops the script before \"Strategy OK\". That check is why the warm-up sums the mix.","code":"// Capstone strategy check, from the Groovy warm-up\ndef tps = 30\ndef responseTime = 0.5\ndef thinkTime = 4.5\nprintln \"Users needed: ${tps * (responseTime + thinkTime)}\"\ndef flows = [browse: 60, search: 25, cart: 10, checkout: 10]\nflows.each { name, pct -> println \"${name} -> ${pct}%\" }\nassert flows.values().sum() == 100\nprintln \"Strategy OK\""},
    {"topic":"capstone-project-interviews-and-career","section":"Capstone: performance engineering of a shop","question":"What peak concurrency should the capstone load test use?","options":["400 concurrent users, not 48,000 daily visitors","48,000, since every visitor must be simulated","6,000, since each peak-hour session is a user","100, since 6,000 sessions spread over 60 minutes"],"correct":0,"explanation":"6,000 x 4 / 60 = 400 users active at once; daily visitors are total users, which is not the same as concurrency.","code":"Business brief for the capstone shop\nDaily visitors: 48,000\nPeak hour: 6,000 sessions, average session 4 minutes\nThink time per step: 5 s\nTest type: load test at the expected peak\nProduct owner: \"So we test with 48,000 users.\"\nCheck: concurrency = users active at the same moment\nPeak concurrency = 6,000 x 4 / 60 = ?"},
  ] as MasterSeedQuestion[]).map(retireFirst(120)),
};
