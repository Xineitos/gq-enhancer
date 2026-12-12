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
    }
  ]
};
