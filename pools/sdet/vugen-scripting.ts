import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "LoadRunner Components";
const B = "Protocols";
const C = "Script Structure";
const D = "Recording and Replay";
const E = "Run-time Settings";

export const pool: TopicPool = {
  kind: "topic",
  subject: "sdet",
  topicSlug: "vugen-scripting",
  idPrefix: "sdet.vugen",
  questions: [
    q(A, "What is VuGen used for?", ["Running scenarios", "Creating and debugging Vuser scripts", "Analysing results", "Monitoring servers"], 1, "Virtual User Generator."),
    q(A, "Which component designs and runs load scenarios?", ["VuGen", "Controller", "Analysis", "Agent"], 1, "Scenario management."),
    q(A, "What do Load Generators do?", ["Write scripts", "Run the virtual users and generate load", "Create reports", "Store results"], 1, "Execution hosts."),
    q(A, "Which component produces graphs and reports after a run?", ["VuGen", "Analysis", "Controller", "Load Generator"], 1, "Post-run analysis."),
    q(A, "What is a Vuser?", ["A real user", "A virtual user emulating a real user's actions", "A server", "A tester"], 1, "Emulated user."),
    q(A, "Which order reflects a typical LoadRunner workflow?", ["Analysis → VuGen → Controller", "VuGen → Controller → Analysis", "Controller → VuGen → Analysis", "Analysis → Controller"], 1, "Script, run, analyse."),
    q(A, "Who currently develops LoadRunner?", ["Microsoft", "OpenText (formerly Micro Focus/HP)", "Google", "Oracle"], 1, "Product lineage."),
    q(A, "LoadRunner Enterprise is mainly for?", ["Unit testing", "Team-wide, centrally managed performance testing", "Code review", "Static analysis"], 1, "Formerly Performance Center."),
    q(A, "Does a Vuser script drive the GUI with mouse clicks (for Web HTTP)?", ["Yes", "No — it sends protocol-level requests", "Sometimes", "Only on Linux"], 1, "Network level."),
    q(B, "Which protocol suits most web applications and REST APIs?", ["SAP GUI", "Web - HTTP/HTML", "Citrix ICA", "ODBC"], 1, "Most common."),
    q(B, "TruClient is best for?", ["Databases", "Browser-level scripting of JavaScript-heavy apps", "Mainframes", "FTP"], 1, "Runs a real browser engine."),
    q(B, "SOAP web services are typically scripted with?", ["Citrix", "Web Services protocol", "SAP", "TruClient only"], 1, "Service protocol."),
    q(B, "Why does protocol choice matter?", ["It doesn't", "The wrong protocol records nothing useful", "Only for reports", "Only for licensing"], 1, "Must match client–server traffic."),
    q(B, "Can a script use multiple protocols?", ["No", "Yes — multi-protocol scripts are possible", "Only two", "Only for SAP"], 1, "Mixed traffic."),
    q(B, "Protocol Advisor helps?", ["Write reports", "Suggest which protocols the application uses", "Run scenarios", "Generate data"], 1, "Discovery tool."),
    q(B, "TruClient scripts compared to HTTP scripts typically use?", ["Fewer resources", "More load-generator resources per Vuser", "No browser", "No CPU"], 1, "Browser overhead."),
    q(B, "Which protocol would you choose for a Citrix-delivered app?", ["Web HTTP", "Citrix ICA", "ODBC", "SMTP"], 1, "Match delivery."),
    q(C, "Which language are Web HTTP VuGen scripts written in by default?", ["Python", "C", "Java", "Ruby"], 1, "ANSI C based."),
    q(C, "What runs once per Vuser at the start?", ["Action", "vuser_init", "vuser_end", "main"], 1, "Setup like login."),
    q(C, "What runs repeatedly for each iteration?", ["vuser_init", "Action", "vuser_end", "globals"], 1, "Business process."),
    q(C, "What runs once per Vuser at the end?", ["Action", "vuser_end", "vuser_init", "cleanup"], 1, "Logout."),
    q(C, "Where should login typically go if each Vuser logs in once?", ["Action", "vuser_init", "vuser_end", "Anywhere"], 1, "Once per Vuser."),
    q(C, "Can you add more Action sections?", ["No", "Yes, and control their order in Run-time Settings", "Only one allowed", "Only in TruClient"], 1, "Multiple actions."),
    q(C, "What does web_url do?", ["Submits a form", "Requests a URL (GET)", "Saves a parameter", "Starts a transaction"], 1, "URL step."),
    q(C, "What does web_submit_data do?", ["Loads a page", "Submits form data (e.g. POST)", "Correlates", "Logs a message"], 1, "Form submission."),
    q(C, "web_custom_request is used for?", ["Only GET", "Arbitrary HTTP requests with custom bodies, e.g. JSON", "Logging", "Think time"], 1, "Flexible requests."),
    q(C, "What ends the argument list of web functions?", ["END", "LAST", "STOP", "DONE"], 1, "LAST marker."),
    q(C, "What does Action() return on success?", ["1", "0", "-1", "void"], 1, "Return 0."),
    q(D, "What does recording capture?", ["Screen pixels", "Traffic between client and server", "Source code", "Database tables"], 1, "Requests and responses."),
    q(D, "HTML-based recording mode generates?", ["One step per resource", "One step per page, with resources fetched automatically", "Nothing", "Only images"], 1, "Page-level."),
    q(D, "URL-based recording generates?", ["One step per page", "A step for each resource request", "No steps", "Only POSTs"], 1, "Granular."),
    q(D, "Why replay a script in VuGen after recording?", ["To create reports", "To verify it works for a single user", "To run load", "To delete it"], 1, "Debugging."),
    q(D, "Which view compares recorded vs replayed pages?", ["Analysis", "Snapshot view", "Controller", "Gantt"], 1, "Visual comparison."),
    q(D, "A script replays once successfully. Is it ready for load?", ["Yes", "Not necessarily — it usually needs correlation and parameterisation", "Always", "Only on Linux"], 1, "One user ≠ many."),
    q(D, "Where do you look first when replay fails?", ["Analysis graphs", "The replay log (Output window)", "Controller", "Load generator BIOS"], 1, "Error messages."),
    q(D, "Recording options include?", ["Colours", "Recording mode, protocols, ports and correlation rules", "Fonts", "Screen size only"], 1, "Configure recording."),
    q(D, "Should you clean up recorded third-party requests (analytics, ads)?", ["No", "Yes — usually exclude them so you load-test your own system", "Always keep", "Only images"], 1, "Avoid testing others' servers."),
    q(D, "Region-based or think-time pauses during recording become?", ["Nothing", "lr_think_time calls", "Errors", "Transactions"], 1, "Recorded think time."),
    q(E, "What do run-time settings control?", ["Script language", "Iterations, pacing, think time, logging and more", "License count", "Recording mode"], 1, "Replay behaviour."),
    q(E, "What is pacing?", ["Typing speed", "Delay between iterations", "Think time inside steps", "Ramp-up"], 1, "Iteration timing."),
    q(E, "Think time options include?", ["Only ignore", "Replay as recorded, ignore, multiply, or random percentage", "Only double", "None"], 1, "Configurable."),
    q(E, "Why disable extended logging during load tests?", ["Not allowed", "It consumes load-generator resources and disk", "It's required", "It hides errors"], 1, "Overhead."),
    q(E, "When is extended logging useful?", ["Under full load", "While debugging in VuGen", "Never", "In Analysis"], 1, "Detail for debugging."),
    q(E, "Browser emulation settings affect?", ["Script language", "User agent, caching and connection behaviour", "License", "Recording only"], 1, "Realism."),
    q(E, "Network speed simulation emulates?", ["CPU speed", "Users on slower connections", "Disk speed", "Memory"], 1, "Bandwidth limits."),
    q(E, "Can the Controller override VuGen's run-time settings?", ["No", "Yes — per Vuser group in the scenario", "Only think time", "Only logging"], 1, "Scenario-level settings."),
    q(E, "Number of iterations controls?", ["Vuser count", "How many times the Action section repeats per Vuser", "Ramp-up", "Logging"], 1, "Repetitions."),
    q(E, "Caching emulation helps by?", ["Hiding errors", "Avoiding unrealistic re-downloads of static resources", "Increasing load always", "Disabling HTTP"], 1, "Real browser behaviour."),
    q(C, "lr_output_message is used for?", ["Transactions", "Writing debug messages to the output log", "Correlation", "Pacing"], 1, "Logging."),
    q(A, "LoadRunner Cloud is?", ["A desktop tool", "A SaaS performance testing offering", "A database", "A browser"], 1, "Cloud-based."),
  ],
};
