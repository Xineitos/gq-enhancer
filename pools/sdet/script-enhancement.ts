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
    q(A, "What is parameterisation?", ["Capturing dynamic server values", "Replacing hard-coded values with data", "Adding think time between steps", "Measuring each step's response time"], 1, "Varying test data."),
    q(A, "How is a parameter written in a VuGen script?", ["$Param", "{ParamName}", "%Param%", "<Param>"], 1, "Curly braces."),
    q(A, "Why parameterise usernames?", ["It's just a scripting style convention", "So Vusers don't all log in as one user", "The C compiler requires parameters", "It makes the replay run faster"], 1, "Realistic, avoids session conflicts."),
    q(A, "Where do parameter values usually come from?", ["Random memory", "Data files (e.g. .dat/CSV)", "The Controller only", "Analysis"], 1, "File parameters."),
    q(A, "Which 'select next row' option ensures no two Vusers share a value?", ["Sequential", "Unique", "Random", "Same line as"], 1, "No reuse."),
    q(A, "'Update value on: Each iteration' means?", ["Once for the whole test", "A new value every iteration", "On every occurrence", "Never"], 1, "Per iteration."),
    q(A, "'Update value on: Once' means?", ["Every iteration", "The same value for the whole run", "On every occurrence", "A random value each time"], 1, "Fixed per Vuser."),
    q(A, "Why parameterise search terms?", ["There's no real reason to bother", "Identical searches hit caches; results look unrealistic", "VuGen requires every input to be parameterised", "It keeps the replay logs smaller and readable"], 1, "Avoid cache effects."),
    q(A, "Besides files, which parameter types exist?", ["File-based parameters, and only those", "Date/time, random, unique, Vuser ID and more", "Random numbers, and nothing else", "None — every parameter needs a file"], 1, "Built-in types."),
    q(A, "Unique selection with too few rows for the Vusers and iterations?", ["It's fine — values simply wrap around and repeat", "Vusers run out of values — configure it or add data", "It makes the test finish faster with fewer rows", "No impact at all on the results or the Vusers"], 1, "Plan data volume."),
    q(B, "What is correlation?", ["Adding parameters to each request", "Capturing server values to reuse in later requests", "Comparing graphs side by side in Analysis", "Adding think time between the business steps"], 1, "Dynamic data."),
    q(B, "Which values typically need correlation?", ["Usernames and passwords read from the data file", "Session IDs, CSRF tokens, view states, order IDs", "Static URLs and paths recorded in the script", "Image and stylesheet file names on each page"], 1, "Server-generated."),
    q(B, "What happens without correlation?", ["It works perfectly anyway", "It resends stale values and fails", "It runs faster", "Nothing changes"], 1, "Invalid tokens."),
    q(B, "Which function captures a value from a response?", ["lr_think_time", "web_reg_save_param_ex", "lr_start_transaction", "web_url"], 1, "Registration function."),
    q(B, "When must web_reg_save_param_ex be placed?", ["Straight after the request", "Before the request that returns it", "Inside the vuser_end action", "Anywhere in the Action section"], 1, "Registered beforehand."),
    q(B, "LB and RB in correlation mean?", ["Load balancer settings", "Left and right boundaries", "Line break characters", "Log buffer sizes"], 1, "Text delimiters."),
    q(B, "Automatic correlation in VuGen uses?", ["Guessing at the likely dynamic values", "Rules, or diffing recording against replay", "Graphs from LoadRunner Analysis", "Settings in the Controller scenario"], 1, "Design Studio / scan."),
    q(B, "Manual correlation means?", ["Skipping correlation for that value", "Finding the value and writing the capture yourself", "Recording the whole script again from scratch", "Deleting the requests that contain the value"], 1, "Hand-crafted."),
    q(B, "How do you use a captured value named CsrfToken?", ["CsrfToken", "{CsrfToken}", "$CsrfToken", "@CsrfToken"], 1, "Same syntax as parameters."),
    q(B, "Correlation vs parameterisation?", ["They're the same thing with two names", "Correlation: server values; parameterisation: your data", "Correlation reads data files; parameterisation doesn't", "Parameterisation captures values from responses"], 1, "Source of the value."),
    q(B, "A value appears differently in two recordings of the same flow. It probably needs?", ["Deleting", "Correlation", "Think time", "A transaction"], 1, "Dynamic."),
    q(B, "Scope=Body in a correlation means?", ["Search the headers", "Search the body", "Search the URLs", "Search the cookies"], 1, "Search scope."),
    q(C, "What does a transaction measure?", ["CPU usage on the server", "Response time of a business step", "The number of Vusers running", "Throughput, and nothing else"], 1, "Timing."),
    q(C, "Which functions define a transaction?", ["lr_begin and lr_stop around the step", "lr_start_transaction / lr_end_transaction", "web_start and web_end around the step", "tx_open and tx_close around the step"], 1, "Start/end pair."),
    q(C, "What does LR_AUTO in lr_end_transaction do?", ["Always marks it as passed", "Sets status from any errors", "Always marks it as failed", "Ignores the transaction"], 1, "Automatic status."),
    q(C, "Why avoid think time inside a transaction?", ["VuGen doesn't allow it", "It inflates the measured time", "It makes the step faster", "The Controller requires it"], 1, "Exclude user pauses."),
    q(C, "Must transaction names match in start and end?", ["No", "Yes — exactly", "Only case-insensitive", "Only in TruClient"], 1, "Paired by name."),
    q(C, "Which statistic matters most for SLAs?", ["The minimum value", "p90/p95 response time", "The first value", "The count"], 1, "Most users' experience."),
    q(C, "Why prefix names like 01_Login, 02_Search?", ["It's required by the tool", "Keeps them ordered and readable", "It makes them faster", "Licensing reasons"], 1, "Readability."),
    q(C, "Can transactions be nested?", ["No", "Yes", "Only two levels", "Only in vuser_init"], 1, "Supported."),
    q(D, "What does lr_think_time(5) do?", ["Times out after 5 seconds", "Pauses the Vuser ~5 s like a user", "Repeats the step 5 times", "Measures 5 transactions"], 1, "User pause."),
    q(D, "Without think time, what happens?", ["The test becomes more realistic", "A few Vusers hit unrealistic request rates", "Nothing changes in the results", "The scripts fail to replay at all"], 1, "Unrealistic load."),
    q(D, "With realistic think time, to hit the same throughput you need?", ["Fewer Vusers", "More Vusers", "The same", "None"], 1, "Each Vuser sends less."),
    q(D, "Pacing controls?", ["Pause inside steps", "Time between iterations", "Ramp-up", "Logging"], 1, "Iteration rate."),
    q(D, "Fixed pacing of 60 seconds means?", ["Iterations run back to back", "Each iteration starts every 60 s", "60 Vusers run", "60 transactions run"], 1, "Controls rate."),
    q(D, "Random think time (e.g. 50–150%) helps?", ["Synchronise all the users", "Avoid lock-step behaviour", "Speed up the test", "Disable think time"], 1, "Natural variation."),
    q(D, "Little's Law relates?", ["CPU usage and RAM usage", "Users, throughput, response + think", "Disk space and network speed", "Test cases and defects found"], 1, "N = X × (R + Z)."),
    q(E, "Why add text checks?", ["They're decoration in the log", "A 200 can still carry an error page", "They make the script faster", "They're needed for licensing"], 1, "Content validation."),
    q(E, "Which function registers a text check?", ["web_find_text", "web_reg_find", "lr_check", "web_assert"], 1, "Registration function."),
    q(E, "web_reg_find must be placed?", ["Straight after the request", "Before the request it checks", "Inside vuser_end", "Only in Analysis"], 1, "Registered beforehand."),
    q(E, "SaveCount in web_reg_find does what?", ["Counts the running Vusers", "Stores how often the text was found", "Saves the page to disk", "Counts completed transactions"], 1, "Conditional logic."),
    q(E, "lr_error_message is used to?", ["Measure time", "Log an error message", "Capture values", "Pause"], 1, "Error output."),
    q(E, "lr_eval_string(\"{Username}\") returns?", ["The literal text \"{Username}\"", "The parameter's current value", "A transaction name", "Always null"], 1, "Evaluate parameter."),
    q(E, "What can lr_exit do?", ["Pause the Vuser for a while", "Stop the iteration or Vuser on an error", "Start a new transaction timer", "Correlate the last value found"], 1, "Flow control."),
    q(E, "Why add error handling in scripts?", ["It isn't needed if the scripts replay", "Failures are caught, logged, and don't skew results", "It makes the scripts run noticeably faster", "The C language requires handling every error"], 1, "Robust scripts."),
    q(A, "A data file has 100 users and 200 Vusers use 'Unique'. Problem?", ["None — values are reused", "Not enough unique values", "Too many values in the file", "It just runs faster"], 1, "Need more rows."),
    q(B, "A login fails only on replay with 'invalid token'. Likely fix?", ["Add think time", "Correlate the token", "Parameterise password", "Add a transaction"], 1, "Dynamic token."),
    q(C, "A transaction shows 20 seconds but users report 2. Likely cause?", ["A slow server under load", "Think time inside the transaction", "Too many Vusers running", "Logging overhead per step"], 1, "Exclude pauses."),
    q(D, "Think time 'Ignore' is useful when?", ["Load testing realistic users", "Debugging a script quickly in VuGen", "Endurance tests", "Never"], 1, "Faster debugging."),
    q(E, "A checkout returns 200 but shows 'Out of stock'. Which enhancement catches it?", ["Pacing between iterations", "A text check (web_reg_find)", "Parameterising the product", "A slower ramp-up"], 1, "Validate content."),
  ],
};
