import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Scenario Types";
const B = "Load Profiles and Test Types";
const C = "Execution and Monitoring";
const D = "Analysing Results";
const E = "Good Practice";

export const pool: TopicPool = {
  kind: "topic",
  subject: "sdet",
  topicSlug: "scenario-design-and-execution",
  idPrefix: "sdet.scenario",
  questions: [
    q(A, "What are the two main LoadRunner scenario types?", ["Static and dynamic", "Manual and goal-oriented", "Unit and system", "Fast and slow"], 1, "Controller scenario types."),
    q(A, "In a manual scenario you define?", ["A target throughput only", "The number of Vusers and the schedule", "Nothing", "Only scripts"], 1, "Explicit load."),
    q(A, "In a goal-oriented scenario?", ["You set exact Vusers", "You set a target and the Controller adjusts load to reach it", "No scripts run", "Only one Vuser"], 1, "Target-driven."),
    q(A, "Which can be a goal in a goal-oriented scenario?", ["Code coverage", "Transactions per second, hits per second, or response time", "Defect count", "Lines of code"], 1, "Performance goals."),
    q(A, "Percentage mode lets you?", ["Set CPU %", "Split Vusers across scripts, e.g. 60% browse, 30% search, 10% checkout", "Set pass rate", "Skip scripts"], 1, "Workload mix."),
    q(A, "Why model a realistic workload mix?", ["Faster test", "Real traffic combines many business processes in known proportions", "Required by license", "To reduce Vusers"], 1, "Realism."),
    q(A, "A Vuser group is?", ["A team of testers", "A set of Vusers running the same script with shared settings", "A server cluster", "A report"], 1, "Grouping in the Controller."),
    q(A, "Where does the workload model usually come from?", ["Guessing", "Production analytics and business forecasts", "The developer's laptop", "Random"], 1, "Data-driven."),
    q(A, "Which scenario type fits 'find how many users reach 200 TPS'?", ["Manual", "Goal-oriented", "Neither", "Unit"], 1, "Target throughput."),
    q(B, "What is ramp-up?", ["Removing users", "Adding Vusers gradually over time", "Holding load", "Restarting servers"], 1, "Gradual increase."),
    q(B, "Why ramp up gradually?", ["Saves licenses", "To see at what load performance starts degrading", "Required", "Faster test"], 1, "Find the knee."),
    q(B, "What is the steady state?", ["Ramp-down", "Period holding the target load where measurements are taken", "Script recording", "Analysis"], 1, "Measure here."),
    q(B, "A load test targets?", ["Breaking point", "Expected peak production load", "One user", "Zero load"], 1, "Expected load."),
    q(B, "A stress test targets?", ["Normal load", "Beyond expected capacity to find the breaking point and recovery", "One user", "Static checks"], 1, "Limits."),
    q(B, "A spike test applies?", ["Gradual load", "Sudden large increases in load", "No load", "Constant load for days"], 1, "Bursts."),
    q(B, "An endurance (soak) test runs?", ["Minutes", "Normal load for many hours", "Peak load for seconds", "One iteration"], 1, "Find leaks."),
    q(B, "Memory usage climbs steadily during a 12-hour test. Likely issue?", ["Fast code", "A memory leak", "Too few users", "Good caching"], 1, "Soak finding."),
    q(B, "What does lr_rendezvous do?", ["Ends a transaction", "Makes Vusers wait and then hit a step simultaneously", "Captures values", "Adds think time"], 1, "Concurrency peak."),
    q(B, "A rendezvous point is useful for testing?", ["Average load", "Truly simultaneous actions, e.g. 100 users submitting at once", "Static content", "Logging"], 1, "Concurrency."),
    q(B, "Ramp-down is?", ["Adding users", "Gradually stopping Vusers at the end", "Recording", "Correlation"], 1, "Controlled finish."),
    q(B, "Capacity testing answers?", ["Is the UI pretty?", "How many users/transactions the system can support within SLAs", "Is the code clean?", "Who wrote it?"], 1, "Capacity limit."),
    q(C, "Why monitor load generator resources?", ["Not needed", "An overloaded generator becomes the bottleneck and skews results", "For licensing", "To slow down"], 1, "Keep CPU below ~70–80%."),
    q(C, "Which server metrics should you monitor?", ["Only disk", "CPU, memory, disk I/O, network and DB metrics", "Screen resolution", "Font size"], 1, "Find bottlenecks."),
    q(C, "What does 'running Vusers' graph show?", ["Errors", "How many Vusers were active over time", "CPU", "Throughput"], 1, "Load applied."),
    q(C, "Hits per second measures?", ["Errors", "HTTP requests sent to the server per second", "Users", "Transactions"], 1, "Request rate."),
    q(C, "Throughput (in LoadRunner) usually measures?", ["Users", "Data (bytes) returned by the server per second", "Errors", "Think time"], 1, "Bytes/s."),
    q(C, "Where should load be generated from?", ["Any laptop", "A network location representative of real users", "The database server", "The app server itself"], 1, "Realistic network path."),
    q(C, "Running load generators on the application server causes?", ["Better results", "Resource contention that invalidates results", "Nothing", "Faster tests"], 1, "Separate machines."),
    q(C, "APM tools (Dynatrace, AppDynamics, New Relic) help by?", ["Writing scripts", "Showing server-side traces to pinpoint slow components", "Replacing tests", "Generating load"], 1, "Root cause."),
    q(C, "Error rate rises sharply at 300 Vusers. What should you check?", ["Fonts", "Server logs, resources and connection limits around that point", "Script names", "Nothing"], 1, "Correlate."),
    q(D, "Why use the 90th percentile instead of the average?", ["It's smaller", "Averages hide slow outliers; 90th shows what most users experience at worst", "Required", "Easier"], 1, "Percentiles."),
    q(D, "Response times jump exactly when CPU hits 95%. Conclusion?", ["Network issue", "CPU saturation is a likely bottleneck", "No problem", "Script error"], 1, "Correlated graphs."),
    q(D, "Hits per second rise but throughput plateaus. Suggests?", ["Healthy", "A bottleneck (e.g. bandwidth or server) limiting responses", "No load", "Script error"], 1, "Plateau."),
    q(D, "What is a baseline?", ["Maximum load", "A reference result (single user or known load) to compare runs against", "A script", "A defect"], 1, "Comparison point."),
    q(D, "Analysis 'merge graphs' feature helps?", ["Delete data", "Overlay metrics to see correlations", "Record scripts", "Add Vusers"], 1, "Visual correlation."),
    q(D, "Transactions per second (TPS) measures?", ["CPU", "Completed transactions each second", "Users", "Errors"], 1, "Business throughput."),
    q(D, "A test meets average SLA but 95th percentile is 3× worse. Verdict?", ["Pass", "Investigate — many users get poor performance", "Ignore", "Delete outliers"], 1, "Tail latency matters."),
    q(D, "The summary report shows failed transactions. First step?", ["Rerun immediately", "Check errors per transaction and the logs to find causes", "Ignore", "Add Vusers"], 1, "Diagnose."),
    q(D, "Comparing results across runs requires?", ["Different environments", "Consistent environment, data and workload", "Different scripts", "Random settings"], 1, "Like for like."),
    q(D, "Which metric shows the system's capacity limit?", ["Think time", "Maximum throughput sustained within SLA", "Script length", "Number of transactions defined"], 1, "Capacity."),
    q(E, "What should be agreed before a performance test?", ["Fonts", "Measurable non-functional requirements (e.g. 95% of searches < 2 s at 500 users)", "Nothing", "Only the date"], 1, "Clear targets."),
    q(E, "Why use a production-like environment?", ["Cheaper", "Results on smaller or different environments don't translate reliably", "Required by license", "No reason"], 1, "Representative results."),
    q(E, "Why use production-like data volumes?", ["Not needed", "Query performance depends heavily on data size", "Faster tests", "Smaller logs"], 1, "Realistic DB behaviour."),
    q(E, "Why change one thing at a time between runs?", ["Habit", "So you know which change caused the difference", "Required", "Faster"], 1, "Controlled experiments."),
    q(E, "Why run a single-user and small-load test first?", ["Waste of time", "Verify scripts and get a baseline before the big run", "Required", "Licensing"], 1, "Shakedown."),
    q(E, "Why repeat a test?", ["Boredom", "Confirm results are repeatable and not a one-off", "Licensing", "Not needed"], 1, "Reliability."),
    q(E, "Who should be informed before a large load test on shared infrastructure?", ["Nobody", "Ops/infrastructure teams and other stakeholders", "Only testers", "Customers"], 1, "Avoid surprises."),
    q(E, "Should performance testing happen only right before release?", ["Yes", "No — test early and continuously where possible", "Only after release", "Never"], 1, "Shift left."),
    q(E, "A test result report should include?", ["Only graphs", "Objectives, workload, results vs SLAs, bottlenecks and recommendations", "Only raw data", "Script code"], 1, "Actionable report."),
    q(A, "A scenario's schedule 'by scenario' vs 'by group' controls?", ["Colours", "Whether all groups share one schedule or each has its own", "Script language", "Logging"], 1, "Schedule scope."),
  ],
};
