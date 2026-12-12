import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "The Six Phases";
const B = "Entry and Exit Criteria";
const C = "STLC vs SDLC";
const D = "Key Metrics at Closure";

export const pool: TopicPool = {
  kind: "topic",
  subject: "sdet",
  topicSlug: "software-testing-life-cycle",
  idPrefix: "sdet.stlc",
  questions: [
    q(A, "What is the first STLC phase?", ["Test execution", "Requirement analysis", "Test closure", "Environment setup"], 1, "Understand what to test."),
    q(A, "What is the last STLC phase?", ["Test planning", "Test cycle closure", "Test execution", "Test design"], 1, "Wrap-up and lessons learned."),
    q(A, "Which order is correct?", ["Planning → Analysis → Case development → Env setup → Execution → Closure", "Analysis → Planning → Case development → Env setup → Execution → Closure", "Analysis → Case development → Planning → Execution → Env setup → Closure", "Planning → Env setup → Analysis → Execution → Case development → Closure"], 1, "Standard sequence."),
    q(A, "Which phase produces the test plan?", ["Requirement analysis", "Test planning", "Test execution", "Closure"], 1, "Scope, approach, schedule."),
    q(A, "Which phase identifies testable requirements and drafts the RTM?", ["Test execution", "Requirement analysis", "Test closure", "Environment setup"], 1, "Start of traceability."),
    q(A, "When are test cases and test data written?", ["Test planning", "Test case development", "Test closure", "Test execution"], 1, "Design phase."),
    q(A, "Which phase can run in parallel with test case development?", ["Closure", "Test environment setup", "Requirement analysis", "None"], 1, "Often handled by another team."),
    q(A, "What confirms the test environment is ready?", ["The test closure report", "A smoke test on the environment", "Sign-off of the test plan", "A defect raised against it"], 1, "Readiness check."),
    q(A, "Defects are logged mainly during?", ["Planning", "Test execution", "Analysis", "Closure"], 1, "Running tests."),
    q(A, "Lessons learned are captured in?", ["Planning", "Test cycle closure", "Execution", "Case development"], 1, "Retrospective."),
    q(A, "Effort estimation is part of?", ["Closure", "Test planning", "Execution", "Env setup"], 1, "Resources and schedule."),
    q(A, "Retesting fixes and running regression happen in?", ["Planning", "Test execution", "Analysis", "Closure"], 1, "Execution cycle."),
    q(A, "Archiving testware for reuse happens in?", ["Analysis", "Closure", "Execution", "Planning"], 1, "Keep assets."),
    q(A, "Asking stakeholders to clarify ambiguous requirements happens in?", ["Test closure", "Requirement analysis", "Test execution", "Environment setup"], 1, "Early questions."),
    q(A, "Test case reviews happen in?", ["Test closure", "Test case development", "Test execution", "Requirement analysis"], 1, "Before execution."),
    q(A, "Tool selection for testing is decided in?", ["Execution", "Test planning", "Closure", "Env setup"], 1, "Part of approach."),
    q(B, "What are entry criteria?", ["Conditions that mark a phase complete", "Conditions to meet before a phase starts", "The statuses a defect moves through", "The data needed for each test"], 1, "Preconditions."),
    q(B, "What are exit criteria?", ["Conditions to meet before a phase starts", "Conditions that mark a phase complete", "The severity levels for defects", "The requirements in scope"], 1, "Definition of done."),
    q(B, "Which is a typical entry criterion for test execution?", ["The closure report has been signed off", "A stable build deployed; cases approved", "Every defect has been closed", "The release has gone out"], 1, "Ready to execute."),
    q(B, "Which is a typical exit criterion for execution?", ["The test environment has been ordered", "No open critical defects; planned tests run", "The requirements have been drafted", "The test tools have been installed"], 1, "Objective completion."),
    q(B, "Why define exit criteria?", ["It's bureaucracy required by managers", "To make 'done' objective, not a feeling", "To delay the release until it's perfect", "To stop any defects being found late"], 1, "Clear stopping point."),
    q(B, "Execution starts but the build is unstable. Which criterion was ignored?", ["Exit", "Entry", "Closure", "None"], 1, "Entry not met."),
    q(B, "Where are entry and exit criteria documented?", ["Defect report", "Test plan", "Release notes", "Code comments"], 1, "Plan defines them."),
    q(B, "If exit criteria aren't met by the deadline, what should happen?", ["Ignore them and release on schedule", "Report the risk so stakeholders can decide", "Delete the failing tests so they pass", "Lower the severity of the open defects"], 1, "Informed decision."),
    q(B, "'95% of test cases passed' is likely a?", ["Entry criterion", "Exit criterion", "Defect status", "Test type"], 1, "Completion measure."),
    q(B, "'Test environment available' is likely a?", ["Exit criterion", "Entry criterion", "Metric", "Defect"], 1, "Precondition."),
    q(B, "Suspension criteria define?", ["When the release should happen", "When to pause testing, e.g. a blocker", "When to hire more testers", "When to start planning"], 1, "Stop and resume rules."),
    q(B, "Resumption criteria define?", ["When to start planning the tests", "When paused testing can restart", "When to close the test cycle", "When to archive the testware"], 1, "Restart conditions."),
    q(C, "What is the SDLC?", ["A process covering only the testing work", "The whole software development lifecycle", "A test management tool used by QA teams", "The workflow a defect moves through"], 1, "Requirements to maintenance."),
    q(C, "How does the STLC relate to the SDLC?", ["They're unrelated processes", "The STLC is testing within the SDLC", "The SDLC is part of the STLC", "They're the same thing"], 1, "Subset."),
    q(C, "In Agile, how do STLC phases happen?", ["They don't happen in Agile", "Compressed and repeated each sprint", "Only once a year, at release", "Only after release, as a phase"], 1, "Iterative."),
    q(C, "When should testers get involved in an Agile story?", ["After the code is written", "In refinement, before development", "After the release goes out", "Never — devs test their own"], 1, "Early involvement."),
    q(C, "Can testing start before code exists?", ["No — testing needs working code", "Yes — analysis and design start early", "Only on waterfall projects", "Only for UI stories"], 1, "Static and design work."),
    q(C, "In waterfall, the STLC typically?", ["Runs inside each sprint, repeated", "Follows development, mostly sequentially", "Doesn't exist as a separate process", "Happens before any design work starts"], 1, "Sequential."),
    q(C, "Which SDLC phase does test execution mainly align with?", ["Requirements gathering", "The testing phase, after build", "Maintenance, and only that", "Architecture and design"], 1, "Dynamic testing."),
    q(D, "What is defect density?", ["Defects found per tester per cycle", "Defects per unit of size, e.g. per KLOC", "Defects found per day of testing", "The average severity of the defects"], 1, "Normalised count."),
    q(D, "What does defect leakage measure?", ["Defects found in reviews", "Escaped defects vs the total found", "Defects found per build", "The number of retests needed"], 1, "Escapes."),
    q(D, "40 defects in testing, 10 in production. Defect leakage?", ["10%", "20%", "25%", "40%"], 1, "10 / (40 + 10) = 20%."),
    q(D, "200 executed, 180 passed. Pass rate?", ["80%", "90%", "95%", "100%"], 1, "180 / 200."),
    q(D, "What does the test summary (closure) report include?", ["The source code that was covered by tests", "What was tested, metrics, open risks, recommendation", "HR details and hours logged by the test team", "Only the list of tests that passed in the cycle"], 1, "Cycle summary."),
    q(D, "Requirement coverage measures?", ["Lines of code executed by the tests", "Share of requirements with executed tests", "The average age of the open defects", "The size of the test team per release"], 1, "Traceability-based."),
    q(D, "A high reopen rate suggests?", ["Great product quality", "Poor fixes or unclear defect reports", "Faster delivery overall", "Too many testers on the team"], 1, "Quality of fixes."),
    q(D, "Defect removal efficiency (DRE) is?", ["Defects in production ÷ total defects", "Found before release ÷ total defects", "Fixes completed per day", "Testers per defect found"], 1, "Higher is better."),
    q(D, "Which metric best helps a go/no-go decision?", ["Lines of test code written in the cycle", "Open critical/high defects and coverage", "The number of status meetings held", "Tester hours booked, and only those"], 1, "Risk-focused."),
    q(D, "Planned vs executed test cases shows?", ["Defect severity", "Execution progress", "Code quality", "Velocity"], 1, "Progress tracking."),
    q(D, "Why record lessons learned at closure?", ["The law requires it", "To improve the next cycle", "To blame people for misses", "There's no real reason"], 1, "Continuous improvement."),
    q(D, "Who is the closure report mainly for?", ["The build and CI tools", "Stakeholders deciding on release", "The end users of the product", "Only the testers on the team"], 1, "Decision-makers."),
    q(D, "Mean time to fix measures?", ["Time taken to write the tests", "Average time from report to fix", "Average build time", "Time between releases"], 1, "Responsiveness."),
    q(D, "Leakage of 2% versus 15% indicates?", ["The same quality in either case", "The 2% process caught more before release", "The 15% process is the better one", "Nothing useful about the process"], 1, "Lower leakage is better."),
    q(D, "What goes into test cycle closure besides metrics?", ["Nothing beyond the metrics", "Archiving testware; recording lessons learned", "Writing the next release's requirements", "Hiring testers for the next cycle"], 1, "Wrap-up activities."),
  ],
};
