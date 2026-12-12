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
    q(A, "In a manual scenario you define?", ["A target throughput, and nothing else", "The number of Vusers and the schedule", "Only the transaction SLAs to meet", "Only the scripts to run, no load"], 1, "Explicit load."),
    q(A, "In a goal-oriented scenario?", ["You set exact Vuser counts per group", "You set a target; the Controller adjusts load", "No scripts run until it's reached", "Only one Vuser runs at a time"], 1, "Target-driven."),
    q(A, "Which can be a goal in a goal-oriented scenario?", ["Code coverage reached by the scripts", "TPS, hits per second or response time", "Number of defects found during the run", "Lines of code executed per transaction"], 1, "Performance goals."),
    q(A, "Percentage mode lets you?", ["Set the CPU % per generator", "Split Vusers by script, e.g. 60/30/10", "Set the pass rate for each script", "Skip scripts that fail early"], 1, "Workload mix."),
    q(A, "Why model a realistic workload mix?", ["It makes the test finish a lot faster", "Real traffic mixes processes in known ratios", "The LoadRunner licence requires a mix", "It reduces the number of Vusers needed"], 1, "Realism."),
    q(A, "A Vuser group is?", ["The team of testers running the scenario", "Vusers sharing one script and settings", "A cluster of servers behind a balancer", "A section of the final Analysis report"], 1, "Grouping in the Controller."),
    q(A, "Where does the workload model usually come from?", ["Educated guesses from the test team", "Production analytics, business forecasts", "The developers' local unit test runs", "An even split across every script"], 1, "Data-driven."),
    q(A, "Which scenario type fits 'find how many users reach 200 TPS'?", ["Manual", "Goal-oriented", "Neither", "Unit"], 1, "Target throughput."),
    q(B, "What is ramp-up?", ["Removing users over time", "Adding Vusers gradually", "Holding load steady", "Restarting the servers"], 1, "Gradual increase."),
    q(B, "Why ramp up gradually?", ["It saves licence hours on the Controller", "To see where performance starts to degrade", "The Controller requires a ramp to start", "It makes the overall test finish faster"], 1, "Find the knee."),
    q(B, "What is the steady state?", ["The ramp-down at the end of the run", "Holding target load while measuring", "The period spent recording scripts", "The time spent analysing the results"], 1, "Measure here."),
    q(B, "A load test targets?", ["The breaking point", "Expected peak load", "A single user", "Zero load"], 1, "Expected load."),
    q(B, "A stress test targets?", ["Normal daily load for the business", "Past capacity, to find the break and recovery", "Expected peak load held for an hour", "A sudden burst at the start of the day"], 1, "Limits."),
    q(B, "A spike test applies?", ["Gradual load", "Sudden large increases in load", "No load", "Constant load for days"], 1, "Bursts."),
    q(B, "An endurance (soak) test runs?", ["Minutes", "Normal load for many hours", "Peak load for seconds", "One iteration"], 1, "Find leaks."),
    q(B, "Memory usage climbs steadily during a 12-hour test. Likely issue?", ["Fast code", "A memory leak", "Too few users", "Good caching"], 1, "Soak finding."),
    q(B, "What does lr_rendezvous do?", ["Ends the current transaction timer", "Holds Vusers, then releases them together", "Captures dynamic values from responses", "Adds think time between the steps"], 1, "Concurrency peak."),
    q(B, "A rendezvous point is useful for testing?", ["Average daily load across the day", "Truly simultaneous actions, e.g. 100 submits", "Serving static content from a CDN", "How much logging each Vuser writes"], 1, "Concurrency."),
    q(B, "Ramp-down is?", ["Adding users over time", "Stopping Vusers gradually", "Recording scripts", "Correlating values"], 1, "Controlled finish."),
    q(B, "Capacity testing answers?", ["Whether the UI looks right under load", "How many users it supports within SLAs", "Whether the code is clean and tested", "Which team wrote each slow module"], 1, "Capacity limit."),
    q(C, "Why monitor load generator resources?", ["It isn't needed for valid results", "An overloaded generator skews results", "It's required for licensing", "To slow the test down"], 1, "Keep CPU below ~70–80%."),
    q(C, "Which server metrics should you monitor?", ["Disk space, and nothing else", "CPU, memory, disk I/O, network, DB", "Screen resolution of clients", "Font sizes on pages"], 1, "Find bottlenecks."),
    q(C, "What does 'running Vusers' graph show?", ["Errors over time", "Active Vusers over time", "CPU usage", "Throughput"], 1, "Load applied."),
    q(C, "Hits per second measures?", ["Errors per second", "HTTP requests sent per second", "Active users", "Transactions completed"], 1, "Request rate."),
    q(C, "Throughput (in LoadRunner) usually measures?", ["Active users", "Bytes returned per second", "Errors per second", "Think time"], 1, "Bytes/s."),
    q(C, "Where should load be generated from?", ["Any spare laptop", "A location like real users'", "The database server", "The app server itself"], 1, "Realistic network path."),
    q(C, "Running load generators on the application server causes?", ["Better, more realistic results", "Contention that invalidates results", "Nothing noticeable", "Faster test runs"], 1, "Separate machines."),
    q(C, "APM tools (Dynatrace, AppDynamics, New Relic) help by?", ["Writing the Vuser scripts automatically", "Server-side traces that pinpoint slow parts", "Replacing the need for load tests altogether", "Generating the load from the cloud"], 1, "Root cause."),
    q(C, "Error rate rises sharply at 300 Vusers. What should you check?", ["The fonts and layout of the pages", "Logs, resources and limits at that point", "The names given to the scripts", "Nothing — some errors are normal"], 1, "Correlate."),
    q(D, "Why use the 90th percentile instead of the average?", ["It's smaller, so the SLAs pass more often", "Averages hide slow outliers that p90 shows", "LoadRunner Analysis requires percentiles", "It's easier to calculate than the mean"], 1, "Percentiles."),
    q(D, "Response times jump exactly when CPU hits 95%. Conclusion?", ["A network issue between the tiers", "CPU saturation is the likely bottleneck", "No real problem — it's coincidence", "A script error triggered at that load"], 1, "Correlated graphs."),
    q(D, "Hits per second rise but throughput plateaus. Suggests?", ["A healthy system scaling as expected", "A bottleneck limiting the responses", "No load being applied to the server", "A script error in the transactions"], 1, "Plateau."),
    q(D, "What is a baseline?", ["The maximum load the system reached", "A reference run to compare against", "The script used for the main run", "A defect logged from the first run"], 1, "Comparison point."),
    q(D, "Analysis 'merge graphs' feature helps?", ["Delete unwanted data from the results", "Overlay metrics to spot correlations", "Record new scripts from the graphs", "Add more Vusers to the next run"], 1, "Visual correlation."),
    q(D, "Transactions per second (TPS) measures?", ["CPU usage on the application server", "Completed transactions per second", "Active Vusers at each moment", "Errors raised per second"], 1, "Business throughput."),
    q(D, "A test meets average SLA but 95th percentile is 3× worse. Verdict?", ["Pass — the average met the SLA", "Investigate — many users get poor times", "Ignore the percentile results", "Remove the slow outliers"], 1, "Tail latency matters."),
    q(D, "The summary report shows failed transactions. First step?", ["Rerun the scenario immediately", "Check per-transaction errors and logs", "Ignore them if there are only a few", "Add more Vusers and see what happens"], 1, "Diagnose."),
    q(D, "Comparing results across runs requires?", ["Different environments each time", "Consistent env, data and workload", "Different scripts per run", "Random settings per run"], 1, "Like for like."),
    q(D, "Which metric shows the system's capacity limit?", ["Think time", "Maximum throughput sustained within SLA", "Script length", "Number of transactions defined"], 1, "Capacity."),
    q(E, "What should be agreed before a performance test?", ["Fonts, colours and report formatting for results", "Measurable NFRs, e.g. 95% of searches < 2 s at 500 users", "Nothing — targets can be set after the first run", "Only the date and the time window for the test"], 1, "Clear targets."),
    q(E, "Why use a production-like environment?", ["It's cheaper to run tests there", "Results elsewhere don't translate reliably", "The LoadRunner licence requires it", "There's no real reason to bother"], 1, "Representative results."),
    q(E, "Why use production-like data volumes?", ["It isn't needed for valid results", "Query speed depends on data size", "Tests run faster with more data", "Logs stay smaller with more data"], 1, "Realistic DB behaviour."),
    q(E, "Why change one thing at a time between runs?", ["It's just a habit testers have", "So you know which change mattered", "The Controller requires it", "It makes each run faster"], 1, "Controlled experiments."),
    q(E, "Why run a single-user and small-load test first?", ["It mostly wastes time before the real run", "To check scripts and get a baseline first", "The Controller requires a warm-up run", "It's needed for licensing reasons"], 1, "Shakedown."),
    q(E, "Why repeat a test?", ["Out of habit, as teams always do", "To confirm results repeat, not one-offs", "It's needed to renew the licence", "It isn't really needed"], 1, "Reliability."),
    q(E, "Who should be informed before a large load test on shared infrastructure?", ["Nobody — it's only a test environment", "Ops/infra teams and other stakeholders", "Only the other testers on the team", "The customers using production"], 1, "Avoid surprises."),
    q(E, "Should performance testing happen only right before release?", ["Yes — that's when it matters", "No — test early and continuously", "Only after release", "Never"], 1, "Shift left."),
    q(E, "A test result report should include?", ["Only the graphs exported from LoadRunner Analysis", "Objectives, workload, results vs SLAs, bottlenecks, advice", "Only the raw data exported from the Controller run", "The script source code and its parameter files"], 1, "Actionable report."),
    q(A, "A scenario's schedule 'by scenario' vs 'by group' controls?", ["The colours used in each graph", "One shared schedule vs one per group", "The scripting language for each group", "The logging level for each Vuser"], 1, "Schedule scope."),
  ],
};
