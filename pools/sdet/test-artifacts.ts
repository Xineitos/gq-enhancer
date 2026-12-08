import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Test Plan and Test Strategy";
const B = "Test Scenarios and Test Cases";
const C = "Test Scripts and Test Data";
const D = "Test Reports";
const E = "Maintaining Artifacts";

export const pool: TopicPool = {
  kind: "topic",
  subject: "sdet",
  topicSlug: "test-artifacts",
  idPrefix: "sdet.artifacts",
  questions: [
    q(A, "What's the difference between a test strategy and a test plan?", ["None", "Strategy is high-level and broad; the plan is specific to a project or release", "Plan is broader", "Strategy is a test case"], 1, "Scope of the document."),
    q(A, "Which belongs in a test plan?", ["Source code", "Scope, approach, schedule, resources, risks and entry/exit criteria", "Defect screenshots", "Unit test code"], 1, "Planning content."),
    q(A, "Why list what's out of scope in a test plan?", ["Filler", "To set expectations and avoid assumptions about coverage", "Required by law", "To skip testing"], 1, "Clarity."),
    q(A, "Which standard is a classic template for test documentation?", ["ISO 9001", "IEEE 829", "PCI DSS", "RFC 2616"], 1, "Test documentation standard."),
    q(A, "Risks and mitigations in a test plan cover?", ["Only product bugs", "Things that could derail testing, e.g. late environments, plus responses", "Salaries", "Marketing"], 1, "Project risks too."),
    q(A, "Who typically owns the test plan?", ["End users", "The test lead or QA manager", "The CEO", "The DBA"], 1, "QA leadership."),
    q(A, "A test strategy might define?", ["One test case", "Test levels, types, tools and standards across projects", "A single defect", "Login steps"], 1, "Organisation-wide approach."),
    q(A, "Is a test plan a living document?", ["No, never changes", "Yes — update it as scope or schedule changes", "Only in waterfall", "Only for audits"], 1, "Keep it current."),
    q(A, "Roles and responsibilities in a test plan define?", ["Salaries", "Who does what in testing", "Release dates", "Code owners"], 1, "Accountability."),
    q(A, "Which document says which environments testing uses?", ["Defect report", "Test plan", "Test case", "Release notes"], 1, "Environment needs."),
    q(B, "What is a test scenario?", ["Detailed steps", "A high-level description of what to test", "A defect", "A script"], 1, "e.g. 'Verify login'."),
    q(B, "What is a test case?", ["A requirement", "A detailed, executable set of steps and expected result for one condition", "A bug", "A plan"], 1, "Executable."),
    q(B, "Which field is essential in a test case?", ["Developer's name", "Expected result", "Release date", "Budget"], 1, "Defines pass/fail."),
    q(B, "What are preconditions?", ["Steps to run", "State that must exist before the test runs", "Expected results", "Defects"], 1, "Setup."),
    q(B, "Why give each test case a unique ID?", ["Decoration", "For traceability, reporting and referencing in defects", "Required by Java", "To sort alphabetically"], 1, "Linkable."),
    q(B, "A good test case should?", ["Test many unrelated things", "Test one condition and be independent", "Depend on other cases", "Have no expected result"], 1, "Atomic."),
    q(B, "When is 'actual result' filled in?", ["During design", "During execution", "During planning", "Never"], 1, "After running."),
    q(B, "'Verify checkout' broken into 'pay by card', 'pay by PayPal', 'invalid card' are?", ["Scenarios", "Test cases derived from the scenario", "Defects", "Requirements"], 1, "Detail level."),
    q(B, "A step says 'Check it works'. Problem?", ["None", "It's vague — expected results must be specific and measurable", "Too detailed", "Too short"], 1, "Unambiguous."),
    q(B, "Why should test cases be independent?", ["They're shorter", "So failures don't cascade and cases can run in any order", "Required by law", "To reduce IDs"], 1, "Isolation."),
    q(B, "Negative test cases check?", ["Happy paths", "Behaviour with invalid input or unexpected conditions", "Only performance", "Only UI colour"], 1, "Error handling."),
    q(B, "Who should be able to execute a well-written test case?", ["Only its author", "Any tester with access", "Only developers", "Nobody"], 1, "Clear enough for anyone."),
    q(B, "Postconditions describe?", ["Setup", "Expected state after the test, or cleanup needed", "Defects", "Priority"], 1, "End state."),
    q(C, "What is a test script?", ["A requirement", "An automated (or very detailed manual) implementation of test cases", "A defect", "A plan"], 1, "Executable code."),
    q(C, "Where should automated test scripts be stored?", ["Email", "Version control, alongside the application code", "Desktop", "Spreadsheets"], 1, "Versioned with the app."),
    q(C, "What is test data?", ["Defect logs", "Inputs and data states needed to run tests", "Test plans", "Metrics"], 1, "Inputs."),
    q(C, "Why avoid real customer data in tests?", ["Too slow", "Privacy and compliance — use masked or synthetic data", "Too small", "Not allowed in Java"], 1, "PII risk."),
    q(C, "Tests sharing the same mutable test data cause?", ["Faster runs", "Flaky, order-dependent failures", "Better coverage", "Nothing"], 1, "Isolate data."),
    q(C, "What should test data include besides valid values?", ["Nothing else", "Invalid, boundary and edge-case values", "Only production copies", "Random strings only"], 1, "Full coverage."),
    q(C, "Generating test data via API or builders before each test gives?", ["Slower tests always", "Isolated, repeatable state", "Flaky tests", "No benefit"], 1, "Repeatability."),
    q(C, "A Selenium class implementing TC-LOGIN-001 is a?", ["Test plan", "Test script", "Test strategy", "Defect"], 1, "Automation."),
    q(C, "Test fixtures refer to?", ["Bugs", "Fixed setup state/data a test runs against", "Reports", "Plans"], 1, "Setup."),
    q(D, "What does a test status report show during a cycle?", ["Source code", "Progress: executed vs planned, pass/fail, open defects, blockers", "Salaries", "Requirements text"], 1, "Ongoing status."),
    q(D, "What does a test summary report add?", ["Nothing", "Overall results, risks and a release recommendation", "Code coverage only", "Build logs"], 1, "End-of-cycle."),
    q(D, "An executive asks for a test report. Best content?", ["500 test IDs", "Readiness, key risks and critical open defects", "Raw logs", "Source code"], 1, "Audience-appropriate."),
    q(D, "Why include what wasn't tested in a report?", ["To look busy", "So stakeholders understand residual risk", "Required by Java", "Not needed"], 1, "Transparency."),
    q(D, "Which chart suits test progress?", ["Pie of salaries", "Burn-down or executed/passed over time", "Org chart", "Gantt of hiring"], 1, "Progress visual."),
    q(D, "A go/no-go recommendation belongs in?", ["Test case", "Test summary report", "Defect report", "Test data"], 1, "Closure."),
    q(D, "Blockers in a status report are?", ["Passed tests", "Issues preventing testing progress", "Requirements", "Tools"], 1, "Escalate them."),
    q(D, "Automated test reports in CI typically come from?", ["Emails", "Framework outputs like JUnit XML, Allure or Extent reports", "Spreadsheets", "Screenshots only"], 1, "Generated reports."),
    q(D, "How often are status reports shared?", ["Never", "Regularly during the cycle — daily or weekly as agreed", "Once a year", "Only at release"], 1, "Agreed cadence."),
    q(E, "Why do test artifacts 'rot'?", ["Disk errors", "Requirements change and artifacts aren't updated", "Too many testers", "They don't"], 1, "Keep in sync."),
    q(E, "Which tools manage test cases?", ["Photoshop", "TestRail, Jira with Xray/Zephyr, Azure Test Plans", "Excel only", "Slack"], 1, "Test management tools."),
    q(E, "A story's acceptance criteria change. What should happen to linked test cases?", ["Nothing", "Review and update them", "Delete them", "Duplicate them"], 1, "Maintain traceability."),
    q(E, "What should happen to obsolete test cases?", ["Keep running them", "Retire/archive them", "Hide failures", "Copy them"], 1, "Reduce noise."),
    q(E, "Why link test cases to requirements in a tool?", ["Decoration", "Traceability, impact analysis and coverage reporting", "Required by Git", "To slow down"], 1, "Connected artifacts."),
    q(E, "Reviewing test cases periodically helps?", ["Nothing", "Remove duplicates, fix outdated steps, improve clarity", "Increase count", "Avoid automation"], 1, "Quality."),
    q(E, "Who benefits from well-maintained artifacts?", ["Only the author", "New team members, auditors and the whole team", "Nobody", "Only managers"], 1, "Shared knowledge."),
    q(E, "Keeping automated scripts in the same repo as app code helps?", ["Nothing", "Versions stay aligned and changes can be reviewed together", "Slows builds", "Breaks CI"], 1, "Same lifecycle."),
    q(E, "A regression suite has 30% duplicate cases. Action?", ["Ignore", "Consolidate them to cut maintenance and run time", "Add more", "Run twice"], 1, "Lean suite."),
  ],
};
