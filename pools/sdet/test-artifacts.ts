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
    q(A, "What's the difference between a test strategy and a test plan?", ["None — they're two names for one document", "Strategy is broad; the plan is release-specific", "The plan is broad; the strategy is per release", "A strategy is just one big test case"], 1, "Scope of the document."),
    q(A, "Which belongs in a test plan?", ["Source code for the features under test", "Scope, approach, schedule, resources, risks, criteria", "Screenshots of defects found last release", "Unit test code written by the developers"], 1, "Planning content."),
    q(A, "Why list what's out of scope in a test plan?", ["It's filler that makes the plan look complete", "To set expectations about what's not covered", "The law requires an out-of-scope section", "So testers can skip anything they choose"], 1, "Clarity."),
    q(A, "Which standard is a classic template for test documentation?", ["ISO 9001", "IEEE 829", "PCI DSS", "RFC 2616"], 1, "Test documentation standard."),
    q(A, "Risks and mitigations in a test plan cover?", ["Only bugs found in the product itself", "What could derail testing, plus responses", "Salaries and budget for the test team", "Marketing risks for the launch"], 1, "Project risks too."),
    q(A, "Who typically owns the test plan?", ["The end users of the product", "The test lead or QA manager", "The CEO of the company", "The database administrator"], 1, "QA leadership."),
    q(A, "A test strategy might define?", ["A single detailed test case for login", "Levels, types, tools, standards across projects", "The defects found in the last release", "The exact steps for each regression test"], 1, "Organisation-wide approach."),
    q(A, "Is a test plan a living document?", ["No — it's frozen once it's approved", "Yes — update it as scope or dates change", "Only on waterfall-style projects", "Only when an auditor asks to see it"], 1, "Keep it current."),
    q(A, "Roles and responsibilities in a test plan define?", ["Salaries for each tester", "Who does what in testing", "The release dates", "Who owns each module's code"], 1, "Accountability."),
    q(A, "Which document says which environments testing uses?", ["Defect report", "Test plan", "Test case", "Release notes"], 1, "Environment needs."),
    q(B, "What is a test scenario?", ["Detailed step-by-step instructions", "A high-level description of what to test", "A defect raised during testing", "An automated test script"], 1, "e.g. 'Verify login'."),
    q(B, "What is a test case?", ["A requirement written up by the business", "Detailed steps and expected result for one condition", "A bug that was found during exploratory testing", "The plan describing the whole test cycle"], 1, "Executable."),
    q(B, "Which field is essential in a test case?", ["Developer's name", "Expected result", "Release date", "Budget"], 1, "Defines pass/fail."),
    q(B, "What are preconditions?", ["The steps to execute", "State needed before it runs", "The expected results", "Defects found earlier"], 1, "Setup."),
    q(B, "Why give each test case a unique ID?", ["It's purely decoration in the test tool", "For traceability, reporting and defect references", "Java requires every test to have a unique ID", "So the cases can be sorted alphabetically"], 1, "Linkable."),
    q(B, "A good test case should?", ["Test many unrelated things at once", "Test one condition, independently", "Depend on earlier cases running first", "Leave the expected result open"], 1, "Atomic."),
    q(B, "When is 'actual result' filled in?", ["During design", "During execution", "During planning", "Never"], 1, "After running."),
    q(B, "'Verify checkout' broken into 'pay by card', 'pay by PayPal', 'invalid card' are?", ["Separate high-level scenarios", "Test cases from the scenario", "Defects logged against checkout", "New requirements for payments"], 1, "Detail level."),
    q(B, "A step says 'Check it works'. Problem?", ["None — testers know what \"works\" means", "It's vague — results must be specific", "It's far too detailed for a step", "It's too short to be useful"], 1, "Unambiguous."),
    q(B, "Why should test cases be independent?", ["They're shorter to write that way", "So failures don't cascade; any order works", "The law requires independent cases", "To reduce the number of IDs needed"], 1, "Isolation."),
    q(B, "Negative test cases check?", ["Happy-path behaviour only", "Behaviour with invalid input or odd conditions", "Performance under load, and nothing else", "Only the UI's colours and layout"], 1, "Error handling."),
    q(B, "Who should be able to execute a well-written test case?", ["Only its author", "Any tester with access", "Only developers", "Nobody"], 1, "Clear enough for anyone."),
    q(B, "Postconditions describe?", ["The setup needed before the test", "State after the test, or cleanup needed", "Defects found while running it", "The priority of the test case"], 1, "End state."),
    q(C, "What is a test script?", ["A requirement from the business side", "An automated (or very detailed) form of test cases", "A defect raised by the tester during a run", "The overall plan for the test cycle"], 1, "Executable code."),
    q(C, "Where should automated test scripts be stored?", ["Shared by email with the whole team", "Version control, alongside the app code", "Saved on each tester's own desktop", "In a shared spreadsheet on a drive"], 1, "Versioned with the app."),
    q(C, "What is test data?", ["Logs of the defects found so far", "Inputs and data states needed to run tests", "The test plans written for each release", "Metrics gathered after each test run"], 1, "Inputs."),
    q(C, "Why avoid real customer data in tests?", ["It's too slow to load into test runs", "Privacy and compliance — mask or synthesise it", "Real data sets are too small to be useful", "Java can't connect to real customer data"], 1, "PII risk."),
    q(C, "Tests sharing the same mutable test data cause?", ["Faster test runs overall", "Flaky, order-dependent failures", "Better test coverage", "Nothing noticeable"], 1, "Isolate data."),
    q(C, "What should test data include besides valid values?", ["Nothing else — valid values are enough", "Invalid, boundary and edge values", "Only full copies of production data", "Only randomly generated strings"], 1, "Full coverage."),
    q(C, "Generating test data via API or builders before each test gives?", ["Slower tests always", "Isolated, repeatable state", "Flaky tests", "No benefit"], 1, "Repeatability."),
    q(C, "A Selenium class implementing TC-LOGIN-001 is a?", ["Test plan", "Test script", "Test strategy", "Defect"], 1, "Automation."),
    q(C, "Test fixtures refer to?", ["Bugs logged against a module", "Fixed setup state/data for a test", "Summary reports after a cycle", "The plans for each test level"], 1, "Setup."),
    q(D, "What does a test status report show during a cycle?", ["The source code changed during the cycle", "Executed vs planned, pass/fail, defects, blockers", "Salaries and overtime for the test team", "The full text of every requirement in scope"], 1, "Ongoing status."),
    q(D, "What does a test summary report add?", ["Nothing beyond the status report", "Overall results, risks and a release recommendation", "Code coverage percentages, and nothing else", "The raw build logs from the pipeline"], 1, "End-of-cycle."),
    q(D, "An executive asks for a test report. Best content?", ["A full list of all 500 test case IDs", "Readiness, key risks, critical open defects", "Raw logs from every single test run", "Source code for each failing area"], 1, "Audience-appropriate."),
    q(D, "Why include what wasn't tested in a report?", ["To make the team look busy and thorough", "So stakeholders see the residual risk", "Because Java requires the section", "It isn't really needed in a report"], 1, "Transparency."),
    q(D, "Which chart suits test progress?", ["A pie chart of hours per tester", "Burn-down, or executed/passed over time", "An org chart of the whole test team", "A Gantt chart of the hiring plan"], 1, "Progress visual."),
    q(D, "A go/no-go recommendation belongs in?", ["Test case", "Test summary report", "Defect report", "Test data"], 1, "Closure."),
    q(D, "Blockers in a status report are?", ["Tests that have passed", "Issues stopping testing progress", "Requirements to be tested", "Tools in use"], 1, "Escalate them."),
    q(D, "Automated test reports in CI typically come from?", ["Emails sent by the testers after each run", "Framework outputs like JUnit XML, Allure, Extent", "Spreadsheets filled in by hand after the run", "Screenshots of the console, and nothing else"], 1, "Generated reports."),
    q(D, "How often are status reports shared?", ["Never — only at the very end", "Regularly, daily or weekly as agreed", "Once a year in a review", "Only when the release ships"], 1, "Agreed cadence."),
    q(E, "Why do test artifacts 'rot'?", ["Disk errors corrupt them over time", "Requirements change but artifacts don't", "Too many testers edit them at once", "They don't — artifacts stay accurate"], 1, "Keep in sync."),
    q(E, "Which tools manage test cases?", ["Photoshop, Figma and other design tools", "TestRail, Jira + Xray/Zephyr, Azure Test Plans", "Excel workbooks, and only Excel workbooks", "Slack channels and other team chat tools"], 1, "Test management tools."),
    q(E, "A story's acceptance criteria change. What should happen to linked test cases?", ["Nothing", "Review and update them", "Delete them", "Duplicate them"], 1, "Maintain traceability."),
    q(E, "What should happen to obsolete test cases?", ["Keep running them", "Retire/archive them", "Hide failures", "Copy them"], 1, "Reduce noise."),
    q(E, "Why link test cases to requirements in a tool?", ["It's only decoration in the tool", "Traceability, impact analysis, coverage", "Git requires the links", "To slow the team down"], 1, "Connected artifacts."),
    q(E, "Reviewing test cases periodically helps?", ["Nothing useful in day-to-day practice", "Remove duplicates, fix old steps, clarify", "Increase the total number of test cases", "Avoid the need for test automation"], 1, "Quality."),
    q(E, "Who benefits from well-maintained artifacts?", ["Only the original author of each case", "New starters, auditors and the whole team", "Nobody in particular, once it's written", "Only managers reviewing test progress"], 1, "Shared knowledge."),
    q(E, "Keeping automated scripts in the same repo as app code helps?", ["Nothing in particular, it's just tidier", "Versions stay aligned; changes reviewed together", "It slows the application builds down", "It breaks the CI pipeline for the app"], 1, "Same lifecycle."),
    q(E, "A regression suite has 30% duplicate cases. Action?", ["Ignore it — duplicates are harmless", "Consolidate to cut upkeep and run time", "Add even more cases for safety", "Run the suite twice to be sure"], 1, "Lean suite."),
  ],
};
