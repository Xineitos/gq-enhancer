import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "The Requirements Traceability Matrix (RTM)";
const B = "Forward, Backward and Bidirectional";
const C = "Using Traceability";
const D = "Traceability in Agile";

export const pool: TopicPool = {
  kind: "topic",
  subject: "sdet",
  topicSlug: "requirements-traceability",
  idPrefix: "sdet.rtm",
  questions: [
    q(A, "What is an RTM?", ["A test management tool used by QA teams", "A table of requirements to tests, status and defects", "A report of the defects found in a test cycle", "The overall plan for the system test phase"], 1, "Requirements Traceability Matrix."),
    q(A, "When is the RTM started?", ["After the release", "During requirement analysis", "During test closure", "Never"], 1, "Early."),
    q(A, "Which columns does an RTM usually have?", ["The salary, role and manager of each tester", "Requirement ID, test case IDs, status, defect IDs", "The build number and release date, nothing else", "The lines of code written for each requirement"], 1, "Mapping columns."),
    q(A, "An RTM row has a requirement with no test cases. What does that show?", ["Full coverage", "A coverage gap", "A defect", "A duplicate"], 1, "Untested requirement."),
    q(A, "Is the RTM updated during execution?", ["No — it's frozen once planning is complete", "Yes — status and defects are added as tests run", "Only during the planning phase, not later", "Only by developers when they fix defects"], 1, "Living document."),
    q(A, "What questions does an RTM answer?", ["Who on the team is on holiday this week", "Coverage, what's failing, and what a change affects", "How much uptime the servers have had this month", "How much of the test budget remains to spend"], 1, "Coverage and impact."),
    q(A, "Can one requirement map to several test cases?", ["No", "Yes — usually several", "Only one", "Only in Agile"], 1, "One-to-many."),
    q(A, "Can one test case cover several requirements?", ["Never", "Yes, it can", "Only if automated", "Only in waterfall"], 1, "Many-to-many is possible."),
    q(A, "R-102 has test TC-003 (Failed) and defect BUG-217. What's R-102's status?", ["Passed", "Failing — not ready", "Untested", "Out of scope"], 1, "Requirement-level status."),
    q(A, "A spreadsheet RTM gets out of date quickly. Better option?", ["Stop tracking traceability altogether", "A test tool that links items automatically", "Print it out so it's always to hand", "Email the spreadsheet round weekly"], 1, "Tool-supported traceability."),
    q(A, "Who mainly uses the RTM?", ["Only the customers using the product", "QA leads, testers, BAs, PMs, auditors", "Only the DBAs managing test data", "Nobody in practice once it's built"], 1, "Shared visibility."),
    q(A, "What does a requirement ID in the RTM come from?", ["A random number assigned per row", "The requirements spec or backlog", "The defect tracker, and nothing else", "The test data files for each test"], 1, "Source of truth."),
    q(B, "Forward traceability maps?", ["Tests → requirements", "Requirements → test cases", "Defects → developers", "Builds → releases"], 1, "Proves coverage."),
    q(B, "Backward traceability maps?", ["Requirements → tests", "Test cases → requirements", "Testers → managers", "Code → tests"], 1, "Proves tests have a purpose."),
    q(B, "What does bidirectional traceability provide?", ["Forward links, from requirement to test", "Links both forward and backward", "Backward links, from test to requirement", "No links — just a flat list of tests"], 1, "Both directions."),
    q(B, "Which direction finds untested requirements?", ["Backward", "Forward", "Neither", "Sideways"], 1, "Requirement → tests."),
    q(B, "Which direction finds orphan tests not linked to any requirement?", ["Forward", "Backward", "Neither", "Both never"], 1, "Test → requirement."),
    q(B, "Why care about orphan tests?", ["They're fine — more tests are always better", "They may cover removed features and waste effort", "They always improve requirement coverage", "They're required for compliance audits"], 1, "Justify each test."),
    q(B, "Extending traceability to defects lets you?", ["Ignore defects that are lower priority", "Trace a defect to its test and requirement", "Delete the tests that keep finding defects", "Skip the triage meeting for linked defects"], 1, "Full chain."),
    q(B, "Gold-plating means?", ["Encrypting test data at rest", "Adding features or tests nobody asked for", "Making the builds run faster", "Writing more polished documentation"], 1, "Scope creep."),
    q(B, "Coverage proof for an audit mainly needs?", ["Backward only", "Forward traceability", "No traceability", "Code coverage only"], 1, "Every requirement tested."),
    q(B, "Traceability from requirement to design to code to test is called?", ["Partial traceability", "End-to-end (vertical) traceability", "Random traceability", "Horizontal traceability only"], 1, "Full lifecycle."),
    q(C, "A requirement changes. How does traceability help?", ["It doesn't help when requirements change", "It shows which tests to update and re-run", "It deletes the tests affected by the change", "It closes the defects linked to the requirement"], 1, "Impact analysis."),
    q(C, "What is coverage analysis?", ["Checking code formatting rules", "Finding requirements with too few tests", "Running load tests at peak", "Reviewing code for defects"], 1, "Gaps."),
    q(C, "How does traceability help release decisions?", ["It doesn't really affect release decisions", "Per-requirement status shows which features are ready", "It sets the release dates automatically from status", "It writes the release notes for the product team"], 1, "Feature readiness."),
    q(C, "A defect linked to a high-priority requirement should?", ["Be ignored", "Get more attention in triage", "Be closed", "Be deferred automatically"], 1, "Business impact."),
    q(C, "Which industries often mandate traceability?", ["Gaming and entertainment companies only", "Regulated ones — finance, healthcare, aviation", "None — traceability is never mandated", "Social media and advertising platforms"], 1, "Compliance."),
    q(C, "Which tools maintain traceability links?", ["Notepad and plain text files", "Jira + Xray/Zephyr, Azure DevOps, TestRail", "Paint and other image editing tools", "A spreadsheet calculator, nothing more"], 1, "Link tracking."),
    q(C, "Before release, two requirements show 'Not run'. Action?", ["Release anyway without telling anyone", "Run their tests or report the risk", "Mark them as passed", "Delete the requirements"], 1, "Transparency."),
    q(C, "Traceability helps scope regression after a change by?", ["Running every test after every change", "Finding tests linked to affected requirements", "Running no tests after small changes", "Picking a random sample of the tests"], 1, "Targeted regression."),
    q(C, "What's a sign of good traceability?", ["Lots of tests that have no requirement links", "Every requirement has tests, every test a requirement", "Many orphan tests sitting unused in the suite", "No defects linked to any of the requirements"], 1, "Complete mapping."),
    q(C, "Traceability supports change impact estimation by?", ["Guessing based on past experience", "Counting the linked tests and components", "Ignoring the tests that already exist", "Asking the users to estimate the impact"], 1, "Data-driven estimates."),
    q(C, "Requirement coverage of 100% guarantees?", ["No bugs remain anywhere in the product", "Every requirement has a test — not that it's bug-free", "Perfect quality across every part of the release", "No regressions can occur once it's released"], 1, "Coverage ≠ quality."),
    q(C, "Linking a defect to a test case helps?", ["Nothing useful", "Retesting the right test once it's fixed", "Hiding the defect from reports", "Deleting the test that found it"], 1, "Retest targeting."),
    q(C, "Traceability reporting by requirement helps which audience most?", ["Compilers", "Business stakeholders", "Network admins", "End users only"], 1, "Business view."),
    q(D, "In Agile, what are the requirements?", ["The test cases written for each sprint", "User stories and acceptance criteria", "The defects raised against each story", "The builds released at the end of each sprint"], 1, "Backlog items."),
    q(D, "Each acceptance criterion should map to?", ["Nothing", "At least one test", "A developer", "A release"], 1, "Coverage."),
    q(D, "How can BDD scenarios support traceability?", ["They can't support it at all", "Tag scenarios with the story ID, e.g. @JIRA-123", "By deleting stories once scenarios pass", "By leaving tags off the scenarios"], 1, "Tags link scenarios."),
    q(D, "Does Agile remove the need for traceability?", ["Yes — it's not needed in Agile", "No — it's lighter, often via tool links", "Only in Scrum teams", "Only for UI stories"], 1, "Still valuable."),
    q(D, "Linking automated tests to stories in the tracker gives?", ["Nothing useful beyond the test report", "Live coverage per story, no separate RTM", "Slower builds because of the extra links", "More bugs reported against the stories"], 1, "Lightweight RTM."),
    q(D, "A story is 'done' but one acceptance criterion has no test. Issue?", ["None — the story is already done", "That criterion is unverified — add a test", "Close the story anyway and move on", "Skip that criterion for this sprint"], 1, "Definition of done."),
    q(D, "Epic → story → test → defect links represent?", ["Random links between unrelated items", "Hierarchical traceability in Agile tools", "Code coverage across the whole epic", "A deployment pipeline for the epic"], 1, "Tool hierarchy."),
    q(D, "Where do acceptance criteria usually live?", ["Test plan only", "On the user story", "In code comments", "In emails"], 1, "Story card."),
    q(D, "Given/When/Then acceptance criteria convert naturally into?", ["Load scripts", "BDD scenarios", "SQL queries", "Defects"], 1, "Executable specs."),
    q(D, "A sprint review shows a story's tests failed. With traceability you can?", ["Hide the failure from the stakeholders", "Show exactly which criteria aren't met", "Close the story regardless of the result", "Ignore it until the following sprint"], 1, "Precise status."),
    q(A, "Which RTM status suggests the requirement is blocked?", ["Passed with notes", "Blocked / not run (blocker)", "Closed as deferred", "Done, pending sign-off"], 1, "Can't execute."),
    q(B, "Mapping a requirement to its design element is?", ["Test traceability", "Design traceability", "Defect traceability", "No traceability"], 1, "Requirement to design."),
    q(C, "Which metric comes straight from the RTM?", ["Team velocity per sprint", "Requirement coverage %", "System uptime per month", "Lead time per story"], 1, "Covered ÷ total."),
    q(D, "Why include story IDs in automated test names or tags?", ["It's just a naming style the team likes", "To link results back to requirements automatically", "JUnit requires story IDs in the test names", "It makes the test runs noticeably faster"], 1, "Auto traceability."),
    q(A, "An RTM shows 48 of 50 requirements covered. Coverage?", ["50%", "96%", "48%", "100%"], 1, "48 / 50."),
  ],
};
