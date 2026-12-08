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
    q(A, "Which order is correct?", ["Planning → Analysis → Execution", "Analysis → Planning → Case development → Env setup → Execution → Closure", "Execution → Planning → Closure", "Closure → Analysis"], 1, "Standard sequence."),
    q(A, "Which phase produces the test plan?", ["Requirement analysis", "Test planning", "Test execution", "Closure"], 1, "Scope, approach, schedule."),
    q(A, "Which phase identifies testable requirements and drafts the RTM?", ["Execution", "Requirement analysis", "Closure", "Env setup"], 1, "Start of traceability."),
    q(A, "When are test cases and test data written?", ["Planning", "Test case development", "Closure", "Execution"], 1, "Design phase."),
    q(A, "Which phase can run in parallel with test case development?", ["Closure", "Test environment setup", "Requirement analysis", "None"], 1, "Often handled by another team."),
    q(A, "What confirms the test environment is ready?", ["A closure report", "A smoke test on the environment", "The test plan", "A defect"], 1, "Readiness check."),
    q(A, "Defects are logged mainly during?", ["Planning", "Test execution", "Analysis", "Closure"], 1, "Running tests."),
    q(A, "Lessons learned are captured in?", ["Planning", "Test cycle closure", "Execution", "Case development"], 1, "Retrospective."),
    q(A, "Effort estimation is part of?", ["Closure", "Test planning", "Execution", "Env setup"], 1, "Resources and schedule."),
    q(A, "Retesting fixes and running regression happen in?", ["Planning", "Test execution", "Analysis", "Closure"], 1, "Execution cycle."),
    q(A, "Archiving testware for reuse happens in?", ["Analysis", "Closure", "Execution", "Planning"], 1, "Keep assets."),
    q(A, "Asking stakeholders to clarify ambiguous requirements happens in?", ["Closure", "Requirement analysis", "Execution", "Env setup"], 1, "Early questions."),
    q(A, "Test case reviews happen in?", ["Closure", "Test case development", "Execution", "Analysis"], 1, "Before execution."),
    q(A, "Tool selection for testing is decided in?", ["Execution", "Test planning", "Closure", "Env setup"], 1, "Part of approach."),
    q(B, "What are entry criteria?", ["Conditions that end a phase", "Conditions that must be met before a phase starts", "Defect statuses", "Test data"], 1, "Preconditions."),
    q(B, "What are exit criteria?", ["Conditions to start a phase", "Conditions that mark a phase complete", "Bug severity levels", "Requirements"], 1, "Definition of done."),
    q(B, "Which is a typical entry criterion for test execution?", ["Closure report signed", "Stable build deployed and test cases approved", "All defects closed", "Release done"], 1, "Ready to execute."),
    q(B, "Which is a typical exit criterion for execution?", ["Environment ordered", "No open critical defects and planned tests executed", "Requirements drafted", "Tools installed"], 1, "Objective completion."),
    q(B, "Why define exit criteria?", ["Bureaucracy", "To make 'done testing' objective instead of a feeling", "To delay release", "To avoid defects"], 1, "Clear stopping point."),
    q(B, "Execution starts but the build is unstable. Which criterion was ignored?", ["Exit", "Entry", "Closure", "None"], 1, "Entry not met."),
    q(B, "Where are entry and exit criteria documented?", ["Defect report", "Test plan", "Release notes", "Code comments"], 1, "Plan defines them."),
    q(B, "If exit criteria aren't met by the deadline, what should happen?", ["Ignore them", "Report the risk so stakeholders decide whether to release", "Delete failing tests", "Lower severities"], 1, "Informed decision."),
    q(B, "'95% of test cases passed' is likely a?", ["Entry criterion", "Exit criterion", "Defect status", "Test type"], 1, "Completion measure."),
    q(B, "'Test environment available' is likely a?", ["Exit criterion", "Entry criterion", "Metric", "Defect"], 1, "Precondition."),
    q(B, "Suspension criteria define?", ["When to release", "When to pause testing, e.g. a blocking defect", "When to hire", "When to plan"], 1, "Stop and resume rules."),
    q(B, "Resumption criteria define?", ["When to start planning", "When paused testing can restart", "When to close", "When to archive"], 1, "Restart conditions."),
    q(C, "What is the SDLC?", ["A testing process only", "The whole software development lifecycle", "A test tool", "A defect workflow"], 1, "Requirements to maintenance."),
    q(C, "How does the STLC relate to the SDLC?", ["They're unrelated", "STLC is the testing process within the SDLC", "SDLC is part of STLC", "Same thing"], 1, "Subset."),
    q(C, "In Agile, how do STLC phases happen?", ["Not at all", "Compressed and repeated within each sprint", "Only once per year", "Only after release"], 1, "Iterative."),
    q(C, "When should testers get involved in an Agile story?", ["After coding", "During refinement, before development starts", "After release", "Never"], 1, "Early involvement."),
    q(C, "Can testing start before code exists?", ["No", "Yes — requirement analysis and test design start early", "Only in waterfall", "Only for UI"], 1, "Static and design work."),
    q(C, "In waterfall, the STLC typically?", ["Runs per sprint", "Follows development in a mostly sequential way", "Doesn't exist", "Happens first"], 1, "Sequential."),
    q(C, "Which SDLC phase does test execution mainly align with?", ["Requirements", "Testing phase (after build)", "Maintenance only", "Design"], 1, "Dynamic testing."),
    q(D, "What is defect density?", ["Defects per tester", "Defects per unit of size, e.g. per KLOC or feature", "Defects per day", "Severity"], 1, "Normalised count."),
    q(D, "What does defect leakage measure?", ["Defects found in reviews", "Defects that escaped to production compared to the total found", "Defects per build", "Retests"], 1, "Escapes."),
    q(D, "40 defects in testing, 10 in production. Defect leakage?", ["10%", "20%", "25%", "40%"], 1, "10 / (40 + 10) = 20%."),
    q(D, "200 executed, 180 passed. Pass rate?", ["80%", "90%", "95%", "100%"], 1, "180 / 200."),
    q(D, "What does the test summary (closure) report include?", ["Source code", "What was tested, metrics, open risks and a recommendation", "HR info", "Only passed tests"], 1, "Cycle summary."),
    q(D, "Requirement coverage measures?", ["Code lines", "Share of requirements with executed tests", "Defect age", "Team size"], 1, "Traceability-based."),
    q(D, "A high reopen rate suggests?", ["Great quality", "Poor fixes or unclear defect reports", "Fast delivery", "Too many testers"], 1, "Quality of fixes."),
    q(D, "Defect removal efficiency (DRE) is?", ["Defects in production ÷ total", "Defects found before release ÷ total defects", "Fixes per day", "Testers per defect"], 1, "Higher is better."),
    q(D, "Which metric best helps a go/no-go decision?", ["Lines of test code", "Open critical/high defects and requirement coverage", "Number of meetings", "Tester hours only"], 1, "Risk-focused."),
    q(D, "Planned vs executed test cases shows?", ["Defect severity", "Execution progress", "Code quality", "Velocity"], 1, "Progress tracking."),
    q(D, "Why record lessons learned at closure?", ["Required by law", "To improve the next cycle's process", "To blame people", "No reason"], 1, "Continuous improvement."),
    q(D, "Who is the closure report mainly for?", ["Compilers", "Stakeholders deciding on release", "End users", "Only testers"], 1, "Decision-makers."),
    q(D, "Mean time to fix measures?", ["Time to write tests", "Average time from defect reported to fixed", "Build time", "Release time"], 1, "Responsiveness."),
    q(D, "Leakage of 2% versus 15% indicates?", ["The same quality", "The 2% process caught more defects before release", "The 15% is better", "Nothing"], 1, "Lower leakage is better."),
    q(D, "What goes into test cycle closure besides metrics?", ["Nothing", "Archiving testware and documenting lessons learned", "Writing new requirements", "Hiring"], 1, "Wrap-up activities."),
  ],
};
