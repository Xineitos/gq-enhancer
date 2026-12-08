import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Parameterisation";
const B = "Correlation";
const C = "Transactions";
const D = "Think Time and Pacing";
const E = "Checkpoints and Error Handling";

export const pool: TopicPool = {
  kind: "topic",
  subject: "sdet",
  topicSlug: "script-enhancement",
  idPrefix: "sdet.enhance",
  questions: [
    q(A, "What is parameterisation?", ["Capturing server values", "Replacing hard-coded values with parameters fed from data", "Adding think time", "Measuring response time"], 1, "Varying test data."),
    q(A, "How is a parameter written in a VuGen script?", ["$Param", "{ParamName}", "%Param%", "<Param>"], 1, "Curly braces."),
    q(A, "Why parameterise usernames?", ["Style", "So Vusers don't all log in as the same user", "Required by C", "Faster replay"], 1, "Realistic, avoids session conflicts."),
    q(A, "Where do parameter values usually come from?", ["Random memory", "Data files (e.g. .dat/CSV)", "The Controller only", "Analysis"], 1, "File parameters."),
    q(A, "Which 'select next row' option ensures no two Vusers share a value?", ["Sequential", "Unique", "Random", "Same line as"], 1, "No reuse."),
    q(A, "'Update value on: Each iteration' means?", ["Once per test", "A new value is picked every iteration", "Every occurrence", "Never"], 1, "Per iteration."),
    q(A, "'Update value on: Once' means?", ["Every iteration", "The same value for the whole Vuser run", "Every occurrence", "Random"], 1, "Fixed per Vuser."),
    q(A, "Why parameterise search terms?", ["No reason", "Repeated identical searches hit caches and give unrealistic results", "Required", "Smaller logs"], 1, "Avoid cache effects."),
    q(A, "Besides files, which parameter types exist?", ["Only file", "Date/time, random number, unique number, Vuser ID and more", "Only random", "None"], 1, "Built-in types."),
    q(A, "Unique selection with too few rows for the Vusers and iterations?", ["Fine", "Vusers run out of values — configure what happens or add data", "Faster", "No impact"], 1, "Plan data volume."),
    q(B, "What is correlation?", ["Adding parameters", "Capturing dynamic server-generated values and reusing them in later requests", "Comparing graphs", "Adding think time"], 1, "Dynamic data."),
    q(B, "Which values typically need correlation?", ["Usernames", "Session IDs, CSRF tokens, view states, order IDs", "Static URLs", "Images"], 1, "Server-generated."),
    q(B, "What happens without correlation?", ["Works perfectly", "The script resends stale recorded values and fails", "Faster", "Nothing"], 1, "Invalid tokens."),
    q(B, "Which function captures a value from a response?", ["lr_think_time", "web_reg_save_param_ex", "lr_start_transaction", "web_url"], 1, "Registration function."),
    q(B, "When must web_reg_save_param_ex be placed?", ["After the request", "Before the request whose response contains the value", "In vuser_end", "Anywhere"], 1, "Registered beforehand."),
    q(B, "LB and RB in correlation mean?", ["Load balancer", "Left and right boundaries around the value", "Line breaks", "Log buffers"], 1, "Text delimiters."),
    q(B, "Automatic correlation in VuGen uses?", ["Guessing", "Rules or scanning differences between recording and replay", "Analysis", "Controller"], 1, "Design Studio / scan."),
    q(B, "Manual correlation means?", ["No correlation", "Finding the dynamic value and writing the capture function yourself", "Recording again", "Deleting requests"], 1, "Hand-crafted."),
    q(B, "How do you use a captured value named CsrfToken?", ["CsrfToken", "{CsrfToken}", "$CsrfToken", "@CsrfToken"], 1, "Same syntax as parameters."),
    q(B, "Correlation vs parameterisation?", ["Same thing", "Correlation uses server-generated values; parameterisation uses data you provide", "Correlation uses files", "Parameterisation captures responses"], 1, "Source of the value."),
    q(B, "A value appears differently in two recordings of the same flow. It probably needs?", ["Deleting", "Correlation", "Think time", "A transaction"], 1, "Dynamic."),
    q(B, "Scope=Body in a correlation means?", ["Search headers", "Search the response body", "Search URLs", "Search cookies"], 1, "Search scope."),
    q(C, "What does a transaction measure?", ["CPU usage", "Response time of a business step", "Vuser count", "Throughput only"], 1, "Timing."),
    q(C, "Which functions define a transaction?", ["lr_begin/lr_stop", "lr_start_transaction and lr_end_transaction", "web_start/web_end", "tx_open/tx_close"], 1, "Start/end pair."),
    q(C, "What does LR_AUTO in lr_end_transaction do?", ["Always pass", "Sets status automatically based on errors", "Always fail", "Ignores the transaction"], 1, "Automatic status."),
    q(C, "Why avoid think time inside a transaction?", ["Not allowed", "It inflates the measured response time", "Faster", "Required"], 1, "Exclude user pauses."),
    q(C, "Must transaction names match in start and end?", ["No", "Yes — exactly", "Only case-insensitive", "Only in TruClient"], 1, "Paired by name."),
    q(C, "Which statistic matters most for SLAs?", ["Minimum", "90th/95th percentile response time", "First value", "Count"], 1, "Most users' experience."),
    q(C, "Why prefix names like 01_Login, 02_Search?", ["Required", "Keeps transactions ordered and readable in Analysis", "Faster", "Licensing"], 1, "Readability."),
    q(C, "Can transactions be nested?", ["No", "Yes", "Only two levels", "Only in vuser_init"], 1, "Supported."),
    q(D, "What does lr_think_time(5) do?", ["Times out after 5s", "Pauses the Vuser for about 5 seconds to simulate a user", "Repeats 5 times", "Measures 5 transactions"], 1, "User pause."),
    q(D, "Without think time, what happens?", ["More realistic", "A few Vusers generate unrealistically high request rates", "Nothing", "Scripts fail"], 1, "Unrealistic load."),
    q(D, "With realistic think time, to hit the same throughput you need?", ["Fewer Vusers", "More Vusers", "The same", "None"], 1, "Each Vuser sends less."),
    q(D, "Pacing controls?", ["Pause inside steps", "Time between iterations", "Ramp-up", "Logging"], 1, "Iteration rate."),
    q(D, "Fixed pacing of 60 seconds means?", ["Iterations run back-to-back", "Each iteration starts every 60 seconds", "60 Vusers", "60 transactions"], 1, "Controls rate."),
    q(D, "Random think time (e.g. 50–150%) helps?", ["Synchronise users", "Avoid unrealistic lock-step behaviour", "Speed up tests", "Disable think time"], 1, "Natural variation."),
    q(D, "Little's Law relates?", ["CPU and RAM", "Users, throughput and response + think time", "Disk and network", "Tests and defects"], 1, "N = X × (R + Z)."),
    q(E, "Why add text checks?", ["Decoration", "A page can return HTTP 200 with an error message", "Speed", "Licensing"], 1, "Content validation."),
    q(E, "Which function registers a text check?", ["web_find_text", "web_reg_find", "lr_check", "web_assert"], 1, "Registration function."),
    q(E, "web_reg_find must be placed?", ["After the request", "Before the request it checks", "In vuser_end", "In Analysis"], 1, "Registered beforehand."),
    q(E, "SaveCount in web_reg_find does what?", ["Counts Vusers", "Stores how many times the text was found", "Saves the page", "Counts transactions"], 1, "Conditional logic."),
    q(E, "lr_error_message is used to?", ["Measure time", "Log an error message", "Capture values", "Pause"], 1, "Error output."),
    q(E, "lr_eval_string(\"{Username}\") returns?", ["The literal text", "The current value of the parameter", "A transaction", "null always"], 1, "Evaluate parameter."),
    q(E, "What can lr_exit do?", ["Pause", "Stop the iteration or Vuser on an error condition", "Start a transaction", "Correlate"], 1, "Flow control."),
    q(E, "Why add error handling in scripts?", ["Not needed", "So failures are detected, logged and don't cascade into misleading results", "Faster", "Required by C"], 1, "Robust scripts."),
    q(A, "A data file has 100 users and 200 Vusers use 'Unique'. Problem?", ["None", "Not enough unique values", "Too many values", "Faster"], 1, "Need more rows."),
    q(B, "A login fails only on replay with 'invalid token'. Likely fix?", ["Add think time", "Correlate the token", "Parameterise password", "Add a transaction"], 1, "Dynamic token."),
    q(C, "A transaction shows 20 seconds but users report 2. Likely cause?", ["Slow server", "Think time included inside the transaction", "Too many Vusers", "Logging"], 1, "Exclude pauses."),
    q(D, "Think time 'Ignore' is useful when?", ["Load testing realistic users", "Debugging a script quickly in VuGen", "Endurance tests", "Never"], 1, "Faster debugging."),
    q(E, "A checkout returns 200 but shows 'Out of stock'. Which enhancement catches it?", ["Pacing", "A text check (web_reg_find)", "Parameterisation", "Ramp-up"], 1, "Validate content."),
  ],
};
