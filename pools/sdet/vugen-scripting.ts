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
    q(A, "What is VuGen used for?", ["Running and scheduling load scenarios", "Creating and debugging Vuser scripts", "Analysing and graphing test results", "Monitoring servers during the test"], 1, "Virtual User Generator."),
    q(A, "Which component designs and runs load scenarios?", ["VuGen", "Controller", "Analysis", "Agent"], 1, "Scenario management."),
    q(A, "What do Load Generators do?", ["Write the Vuser scripts", "Run the Vusers and generate load", "Create the Analysis reports", "Store the scenario results"], 1, "Execution hosts."),
    q(A, "Which component produces graphs and reports after a run?", ["VuGen", "Analysis", "Controller", "Load Generator"], 1, "Post-run analysis."),
    q(A, "What is a Vuser?", ["A real person using the system", "A virtual user emulating a real one", "A server in the test environment", "A tester running the scenario"], 1, "Emulated user."),
    q(A, "Which order reflects a typical LoadRunner workflow?", ["Analysis → VuGen → Controller", "VuGen → Controller → Analysis", "Controller → VuGen → Analysis", "Analysis → Controller"], 1, "Script, run, analyse."),
    q(A, "Who currently develops LoadRunner?", ["Microsoft (Visual Studio)", "OpenText (formerly Micro Focus/HP)", "Google Cloud Platform team", "Oracle Enterprise Manager"], 1, "Product lineage."),
    q(A, "LoadRunner Enterprise is mainly for?", ["Unit testing run by individual developers", "Team-wide, centrally managed performance testing", "Code review and static analysis of scripts", "Functional UI test automation for web apps"], 1, "Formerly Performance Center."),
    q(A, "Does a Vuser script drive the GUI with mouse clicks (for Web HTTP)?", ["Yes — it replays mouse clicks", "No — it sends protocol-level requests", "Sometimes, depending on the page", "Only when running on Linux"], 1, "Network level."),
    q(B, "Which protocol suits most web applications and REST APIs?", ["SAP GUI", "Web - HTTP/HTML", "Citrix ICA", "ODBC"], 1, "Most common."),
    q(B, "TruClient is best for?", ["Database protocol testing at scale", "Browser-level scripting of JS-heavy apps", "Mainframe terminal session testing", "FTP and file transfer load testing"], 1, "Runs a real browser engine."),
    q(B, "SOAP web services are typically scripted with?", ["Citrix", "Web Services protocol", "SAP", "TruClient only"], 1, "Service protocol."),
    q(B, "Why does protocol choice matter?", ["It doesn't — any protocol works", "The wrong protocol records nothing useful", "It only affects the report format", "It only affects licensing costs"], 1, "Must match client–server traffic."),
    q(B, "Can a script use multiple protocols?", ["No — one protocol per script", "Yes — multi-protocol scripts work", "Only two protocols at most", "Only for SAP applications"], 1, "Mixed traffic."),
    q(B, "Protocol Advisor helps?", ["Write the Analysis report sections", "Suggest which protocols the app uses", "Run scenarios automatically on a schedule", "Generate data for parameter files"], 1, "Discovery tool."),
    q(B, "TruClient scripts compared to HTTP scripts typically use?", ["Fewer resources per Vuser than HTTP", "More generator resources per Vuser", "No browser at all on the generator", "No CPU at all on the generator"], 1, "Browser overhead."),
    q(B, "Which protocol would you choose for a Citrix-delivered app?", ["Web HTTP", "Citrix ICA", "ODBC", "SMTP"], 1, "Match delivery."),
    q(C, "Which language are Web HTTP VuGen scripts written in by default?", ["Python", "C", "Java", "Ruby"], 1, "ANSI C based."),
    q(C, "What runs once per Vuser at the start?", ["Action", "vuser_init", "vuser_end", "main"], 1, "Setup like login."),
    q(C, "What runs repeatedly for each iteration?", ["vuser_init", "Action", "vuser_end", "globals"], 1, "Business process."),
    q(C, "What runs once per Vuser at the end?", ["Action", "vuser_end", "vuser_init", "cleanup"], 1, "Logout."),
    q(C, "Where should login typically go if each Vuser logs in once?", ["Action", "vuser_init", "vuser_end", "Anywhere"], 1, "Once per Vuser."),
    q(C, "Can you add more Action sections?", ["No — there's only one Action", "Yes, ordered in Run-time Settings", "Only one extra is allowed", "Only in TruClient scripts"], 1, "Multiple actions."),
    q(C, "What does web_url do?", ["Submits a form", "Requests a URL (GET)", "Saves a parameter", "Starts a transaction"], 1, "URL step."),
    q(C, "What does web_submit_data do?", ["Loads a page by URL", "Submits form data (e.g. POST)", "Correlates a dynamic value", "Logs a debug message"], 1, "Form submission."),
    q(C, "web_custom_request is used for?", ["GET requests to static pages only", "Any HTTP request, custom bodies (e.g. JSON)", "Writing messages to the output log", "Adding think time between steps"], 1, "Flexible requests."),
    q(C, "What ends the argument list of web functions?", ["END", "LAST", "STOP", "DONE"], 1, "LAST marker."),
    q(C, "What does Action() return on success?", ["1", "0", "-1", "void"], 1, "Return 0."),
    q(D, "What does recording capture?", ["Screen pixels and clicks", "Client–server traffic", "The app's source code", "Database tables"], 1, "Requests and responses."),
    q(D, "HTML-based recording mode generates?", ["One step per resource on the page", "One step per page; resources fetched automatically", "One step per user action, with no resources", "Only the image requests from each page"], 1, "Page-level."),
    q(D, "URL-based recording generates?", ["One step per page visited", "A step per resource request", "One step per form submitted", "Only the POST requests made"], 1, "Granular."),
    q(D, "Why replay a script in VuGen after recording?", ["To create the reports", "To check it works for one user", "To run the load test", "To delete the recording"], 1, "Debugging."),
    q(D, "Which view compares recorded vs replayed pages?", ["Analysis", "Snapshot view", "Controller", "Gantt"], 1, "Visual comparison."),
    q(D, "A script replays once successfully. Is it ready for load?", ["Yes — one clean pass means it's ready", "Not necessarily — it usually needs correlation/parameters", "Always, as long as it was recorded in HTML mode", "Only if the replay was run on a Linux generator"], 1, "One user ≠ many."),
    q(D, "Where do you look first when replay fails?", ["The Analysis graphs", "The replay log (Output window)", "The Controller's scenario view", "The load generator's BIOS"], 1, "Error messages."),
    q(D, "Recording options include?", ["Colour schemes for the editor", "Mode, protocols, ports, correlation rules", "Fonts used in the generated code", "Screen size and resolution only"], 1, "Configure recording."),
    q(D, "Should you clean up recorded third-party requests (analytics, ads)?", ["No — keep everything that was recorded", "Yes — usually exclude them to test your own system", "Always keep them, since they add realism", "Only remove the image requests, keep the rest"], 1, "Avoid testing others' servers."),
    q(D, "Region-based or think-time pauses during recording become?", ["Nothing", "lr_think_time calls", "Errors", "Transactions"], 1, "Recorded think time."),
    q(E, "What do run-time settings control?", ["The scripting language and compiler options", "Iterations, pacing, think time, logging and more", "The licence count and Vuser limits for the run", "The recording mode and protocol for the script"], 1, "Replay behaviour."),
    q(E, "What is pacing?", ["Typing speed", "Delay between iterations", "Think time inside steps", "Ramp-up"], 1, "Iteration timing."),
    q(E, "Think time options include?", ["Ignore think time, and only that", "As recorded, ignore, multiply, or random %", "Double the recorded value, and only that", "There are no think time options"], 1, "Configurable."),
    q(E, "Why disable extended logging during load tests?", ["It isn't allowed under load", "It eats generator resources and disk", "It's required for Analysis", "It hides errors from the log"], 1, "Overhead."),
    q(E, "When is extended logging useful?", ["Under full production load", "While debugging in VuGen", "Never — it's deprecated", "Only in Analysis"], 1, "Detail for debugging."),
    q(E, "Browser emulation settings affect?", ["The scripting language used", "User agent, caching, connections", "The licence count for Vusers", "Recording settings only"], 1, "Realism."),
    q(E, "Network speed simulation emulates?", ["CPU speed on the client", "Users on slower connections", "Disk speed on the generator", "Memory size on the client"], 1, "Bandwidth limits."),
    q(E, "Can the Controller override VuGen's run-time settings?", ["No — VuGen's settings always apply", "Yes — per Vuser group in the scenario", "Only the think time can be overridden", "Only the logging level can be changed"], 1, "Scenario-level settings."),
    q(E, "Number of iterations controls?", ["The number of Vusers to run", "How often Action repeats per Vuser", "The ramp-up time for the group", "The logging level per iteration"], 1, "Repetitions."),
    q(E, "Caching emulation helps by?", ["Hiding cache-related errors from the log", "Avoiding unrealistic re-downloads of static files", "Always increasing the load on the server", "Disabling the HTTP caching headers entirely"], 1, "Real browser behaviour."),
    q(C, "lr_output_message is used for?", ["Starting a new transaction", "Writing debug messages to the log", "Correlating dynamic values", "Setting the pacing interval"], 1, "Logging."),
    q(A, "LoadRunner Cloud is?", ["A desktop scripting tool for VuGen", "A SaaS performance testing service", "A database for storing test results", "A browser plugin for recording flows"], 1, "Cloud-based."),
  ],
};
