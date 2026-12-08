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
    q(A, "What is an RTM?", ["A test tool", "A table mapping requirements to test cases, status and defects", "A defect report", "A test plan"], 1, "Requirements Traceability Matrix."),
    q(A, "When is the RTM started?", ["After release", "During requirement analysis", "During closure", "Never"], 1, "Early."),
    q(A, "Which columns does an RTM usually have?", ["Salary, role", "Requirement ID, test case IDs, status, defect IDs", "Build number only", "Code lines"], 1, "Mapping columns."),
    q(A, "An RTM row has a requirement with no test cases. What does that show?", ["Full coverage", "A coverage gap", "A defect", "A duplicate"], 1, "Untested requirement."),
    q(A, "Is the RTM updated during execution?", ["No", "Yes — status and defects are added as tests run", "Only at planning", "Only by developers"], 1, "Living document."),
    q(A, "What questions does an RTM answer?", ["Who's on holiday", "Is every requirement covered, what's failing, and what's affected by a change", "Server uptime", "Budget"], 1, "Coverage and impact."),
    q(A, "Can one requirement map to several test cases?", ["No", "Yes — usually several", "Only one", "Only in Agile"], 1, "One-to-many."),
    q(A, "Can one test case cover several requirements?", ["Never", "Yes, it can", "Only if automated", "Only in waterfall"], 1, "Many-to-many is possible."),
    q(A, "R-102 has test TC-003 (Failed) and defect BUG-217. What's R-102's status?", ["Passed", "Failing — not ready", "Untested", "Out of scope"], 1, "Requirement-level status."),
    q(A, "A spreadsheet RTM gets out of date quickly. Better option?", ["Stop tracking", "Use a test management tool that links items automatically", "Print it", "Email it"], 1, "Tool-supported traceability."),
    q(A, "Who mainly uses the RTM?", ["Only customers", "QA leads, testers, BAs, PMs and auditors", "Only DBAs", "Nobody"], 1, "Shared visibility."),
    q(A, "What does a requirement ID in the RTM come from?", ["Random", "The requirements specification or backlog", "The defect tracker only", "Test data"], 1, "Source of truth."),
    q(B, "Forward traceability maps?", ["Tests → requirements", "Requirements → test cases", "Defects → developers", "Builds → releases"], 1, "Proves coverage."),
    q(B, "Backward traceability maps?", ["Requirements → tests", "Test cases → requirements", "Testers → managers", "Code → tests"], 1, "Proves tests have a purpose."),
    q(B, "What does bidirectional traceability provide?", ["Only forward", "Both forward and backward links", "Only backward", "Nothing"], 1, "Both directions."),
    q(B, "Which direction finds untested requirements?", ["Backward", "Forward", "Neither", "Sideways"], 1, "Requirement → tests."),
    q(B, "Which direction finds orphan tests not linked to any requirement?", ["Forward", "Backward", "Neither", "Both never"], 1, "Test → requirement."),
    q(B, "Why care about orphan tests?", ["They're fine", "They may test removed features or gold-plating and waste effort", "They improve coverage", "Required"], 1, "Justify each test."),
    q(B, "Extending traceability to defects lets you?", ["Ignore defects", "Trace a defect to its test and the affected requirement", "Delete tests", "Skip triage"], 1, "Full chain."),
    q(B, "Gold-plating means?", ["Encrypting data", "Adding features or tests no requirement asked for", "Faster builds", "Better docs"], 1, "Scope creep."),
    q(B, "Coverage proof for an audit mainly needs?", ["Backward only", "Forward traceability", "No traceability", "Code coverage only"], 1, "Every requirement tested."),
    q(B, "Traceability from requirement to design to code to test is called?", ["Partial", "End-to-end (vertical) traceability", "Random", "Horizontal only"], 1, "Full lifecycle."),
    q(C, "A requirement changes. How does traceability help?", ["It doesn't", "It shows which test cases must be updated and re-run", "It deletes tests", "It closes defects"], 1, "Impact analysis."),
    q(C, "What is coverage analysis?", ["Code formatting", "Finding requirements with no or insufficient tests", "Load testing", "Code review"], 1, "Gaps."),
    q(C, "How does traceability help release decisions?", ["It doesn't", "Status per requirement shows which business features are ready", "It sets dates", "It writes notes"], 1, "Feature readiness."),
    q(C, "A defect linked to a high-priority requirement should?", ["Be ignored", "Get more attention in triage", "Be closed", "Be deferred automatically"], 1, "Business impact."),
    q(C, "Which industries often mandate traceability?", ["Gaming only", "Regulated ones — finance, healthcare, aviation", "None", "Social media"], 1, "Compliance."),
    q(C, "Which tools maintain traceability links?", ["Notepad", "Jira with Xray/Zephyr, Azure DevOps, TestRail", "Paint", "Calculator"], 1, "Link tracking."),
    q(C, "Before release, two requirements show 'Not run'. Action?", ["Release anyway silently", "Execute their tests or report the risk to stakeholders", "Mark them passed", "Delete them"], 1, "Transparency."),
    q(C, "Traceability helps scope regression after a change by?", ["Running everything always", "Identifying tests linked to affected requirements", "Running nothing", "Random selection"], 1, "Targeted regression."),
    q(C, "What's a sign of good traceability?", ["Tests with no links", "Every requirement has tests and every test links to a requirement", "Many orphan tests", "No defects linked"], 1, "Complete mapping."),
    q(C, "Traceability supports change impact estimation by?", ["Guessing", "Counting linked tests and components affected", "Ignoring tests", "Asking users"], 1, "Data-driven estimates."),
    q(C, "Requirement coverage of 100% guarantees?", ["No bugs", "Every requirement has at least one test — not that the product is defect-free", "Perfect quality", "No regressions"], 1, "Coverage ≠ quality."),
    q(C, "Linking a defect to a test case helps?", ["Nothing", "Retest the right test once fixed", "Hide the defect", "Delete the test"], 1, "Retest targeting."),
    q(C, "Traceability reporting by requirement helps which audience most?", ["Compilers", "Business stakeholders", "Network admins", "End users only"], 1, "Business view."),
    q(D, "In Agile, what are the requirements?", ["Test cases", "User stories and their acceptance criteria", "Defects", "Builds"], 1, "Backlog items."),
    q(D, "Each acceptance criterion should map to?", ["Nothing", "At least one test", "A developer", "A release"], 1, "Coverage."),
    q(D, "How can BDD scenarios support traceability?", ["They can't", "Tag scenarios with the story ID, e.g. @JIRA-123", "By deleting stories", "By skipping tags"], 1, "Tags link scenarios."),
    q(D, "Does Agile remove the need for traceability?", ["Yes", "No — it's lighter, often via tool links instead of spreadsheets", "Only in Scrum", "Only for UI"], 1, "Still valuable."),
    q(D, "Linking automated tests to stories in the tracker gives?", ["Nothing", "Live coverage per story without a separate RTM", "Slower builds", "More bugs"], 1, "Lightweight RTM."),
    q(D, "A story is 'done' but one acceptance criterion has no test. Issue?", ["None", "The criterion is unverified — add a test", "Close it", "Skip it"], 1, "Definition of done."),
    q(D, "Epic → story → test → defect links represent?", ["Random links", "Hierarchical traceability in Agile tools", "Code coverage", "A pipeline"], 1, "Tool hierarchy."),
    q(D, "Where do acceptance criteria usually live?", ["Test plan only", "On the user story", "In code comments", "In emails"], 1, "Story card."),
    q(D, "Given/When/Then acceptance criteria convert naturally into?", ["Load scripts", "BDD scenarios", "SQL queries", "Defects"], 1, "Executable specs."),
    q(D, "A sprint review shows a story's tests failed. With traceability you can?", ["Hide it", "Show exactly which criteria aren't met", "Close the story", "Ignore it"], 1, "Precise status."),
    q(A, "Which RTM status suggests the requirement is blocked?", ["Passed", "Blocked / Not run due to a blocker", "Closed", "Done"], 1, "Can't execute."),
    q(B, "Mapping a requirement to its design element is?", ["Test traceability", "Design traceability", "Defect traceability", "No traceability"], 1, "Requirement to design."),
    q(C, "Which metric comes straight from the RTM?", ["Velocity", "Requirement coverage %", "Uptime", "Lead time"], 1, "Covered ÷ total."),
    q(D, "Why include story IDs in automated test names or tags?", ["Style", "To link results back to requirements automatically", "Required by JUnit", "Faster runs"], 1, "Auto traceability."),
    q(A, "An RTM shows 48 of 50 requirements covered. Coverage?", ["50%", "96%", "48%", "100%"], 1, "48 / 50."),
  ],
};
