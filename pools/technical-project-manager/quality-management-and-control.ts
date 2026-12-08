import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Quality Planning, Assurance and Control";
const B = "Testing Strategy";
const C = "Code Reviews and Quality Gates";
const D = "Technical Debt";
const E = "Quality Metrics";

export const pool: TopicPool = {
  kind: "topic",
  subject: "technical-project-manager",
  topicSlug: "quality-management-and-control",
  idPrefix: "tpm.quality",
  questions: [
    q(A, "Quality assurance (QA) is?", ["Product-focused and detective", "Process-focused and preventive", "Only testing", "Only audits by customers"], 1, "Build quality in."),
    q(A, "Quality control (QC) is?", ["Process-focused", "Product-focused and detective — inspecting deliverables", "Hiring", "Budgeting"], 1, "Find defects."),
    q(A, "Testing a release candidate is mainly?", ["QA", "QC", "Planning", "Procurement"], 1, "Inspection."),
    q(A, "Defining coding standards and review processes is mainly?", ["QC", "QA", "Procurement", "Closure"], 1, "Prevention."),
    q(A, "Quality planning defines?", ["Salaries", "Quality standards and how they'll be met", "Budgets only", "Org charts"], 1, "Standards."),
    q(A, "Cost of conformance includes?", ["Warranty claims", "Prevention and appraisal (training, reviews, testing)", "Production outages", "Lost customers"], 1, "Good costs."),
    q(A, "Cost of non-conformance includes?", ["Training", "Internal and external failures (rework, outages, lost customers)", "Reviews", "Testing"], 1, "Failure costs."),
    q(A, "Generally, which is cheaper?", ["Fixing defects in production", "Preventing defects early", "Ignoring defects", "Equal"], 1, "Prevention."),
    q(A, "Non-functional requirements belong in quality planning because?", ["They don't", "Performance, security and reliability are quality attributes", "Legal only", "Optional"], 1, "Quality attributes."),
    q(A, "Who is responsible for quality?", ["Only QA", "The whole team", "Only managers", "Customers"], 1, "Shared."),
    q(B, "The test pyramid recommends?", ["Mostly UI tests", "Many unit tests, fewer integration, few end-to-end", "Only manual tests", "Equal numbers"], 1, "Pyramid."),
    q(B, "Shift-left testing means?", ["Testing later", "Testing earlier in the lifecycle", "Skipping tests", "Testing in production only"], 1, "Earlier."),
    q(B, "Squeezing all testing into the final sprint usually causes?", ["Early release", "Late discovery of defects and delays", "Better quality", "Nothing"], 1, "Late feedback."),
    q(B, "Automated tests in CI provide?", ["Slower feedback", "Fast feedback on every change", "No value", "More bugs"], 1, "Continuous."),
    q(B, "Non-functional testing includes?", ["Login tests", "Performance, security and accessibility testing", "Unit tests only", "Spelling"], 1, "Qualities."),
    q(B, "Release entry/exit criteria help?", ["Nothing", "Make release readiness objective", "Delay always", "Replace testing"], 1, "Gates."),
    q(B, "Involving QA in requirements discussions helps?", ["Nothing", "Catch ambiguity and testability issues early", "Slow down", "Replace developers"], 1, "Early QA."),
    q(B, "Exploratory testing complements automation by?", ["Replacing it", "Finding unexpected issues scripted tests miss", "Adding scripts", "Nothing"], 1, "Human insight."),
    q(B, "Testing in production techniques include?", ["Ignoring monitoring", "Canary releases, feature flags and monitoring", "Skipping staging always", "Manual only"], 1, "Safe validation."),
    q(B, "Regression testing ensures?", ["New features work", "Existing behaviour still works after changes", "Performance", "Security"], 1, "No breakage."),
    q(C, "Main purposes of code review?", ["Gatekeeping only", "Catch defects, share knowledge and maintain standards", "Slow delivery", "Blame"], 1, "Benefits."),
    q(C, "Code reviews work best with?", ["Huge pull requests", "Small pull requests reviewed promptly", "No comments", "Weekly batches"], 1, "Small and fast."),
    q(C, "Style nits in reviews should be?", ["The focus", "Automated with linters/formatters", "Ignored entirely", "Escalated"], 1, "Automate."),
    q(C, "Reviews should focus on?", ["Formatting", "Correctness, design and readability", "Author's personality", "Speed only"], 1, "Substance."),
    q(C, "A quality gate in CI/CD?", ["A door", "Automated checks that block changes failing criteria", "A meeting", "A manager"], 1, "Automated."),
    q(C, "Typical quality gate checks?", ["Salaries", "Tests passing, coverage, static analysis, security scans", "Meeting attendance", "Story points"], 1, "Checks."),
    q(C, "Definition of Done makes?", ["Scope", "Quality expectations explicit for every story", "Budgets", "Schedules"], 1, "DoD."),
    q(C, "A release fails a security scan gate. Correct action?", ["Bypass it", "Fix or formally risk-accept the finding before release", "Delete the gate", "Ignore"], 1, "Respect gates."),
    q(C, "Pull requests open for a week waiting for review indicate?", ["Healthy process", "A review bottleneck", "High quality", "Nothing"], 1, "Flow issue."),
    q(C, "Static analysis tools find?", ["UX issues", "Code smells, bugs and vulnerabilities without running code", "Salaries", "Business requirements"], 1, "Static."),
    q(D, "Technical debt is?", ["Money owed", "The future cost of shortcuts in code and design", "Hardware cost", "Licences"], 1, "Debt."),
    q(D, "Deliberate technical debt example?", ["Accidental bug", "'Ship now, refactor next sprint' with a recorded decision", "Unknown issue", "Hardware failure"], 1, "Intentional."),
    q(D, "The 'interest' on technical debt is?", ["Bank fees", "Slower delivery and more defects over time", "Salaries", "Taxes"], 1, "Compounding cost."),
    q(D, "How to make tech debt visible?", ["Hide it", "A debt register or tagged backlog items with impact", "Ignore it", "Only discuss verbally"], 1, "Visibility."),
    q(D, "A common capacity reserve for tech debt?", ["0%", "About 15–20% per sprint", "100%", "50% always"], 1, "Ongoing paydown."),
    q(D, "Which debt should be prioritised?", ["Rarely touched code", "Debt in areas that change frequently", "Oldest code", "Random"], 1, "High interest."),
    q(D, "Making the business case for paying debt uses?", ["Feelings", "Quantified impact: time lost, incident rates, slower delivery", "Jargon", "Nothing"], 1, "Data."),
    q(D, "Ignoring tech debt indefinitely leads to?", ["Speed", "Ever-slower delivery and fragile systems", "Nothing", "Better quality"], 1, "Compounding."),
    q(D, "Refactoring is?", ["Adding features", "Improving code structure without changing behaviour", "Deleting tests", "Rewriting everything"], 1, "Paydown."),
    q(D, "A full rewrite to remove debt is?", ["Always best", "Risky; incremental refactoring is usually safer", "Free", "Required"], 1, "Strangler pattern."),
    q(E, "Defect escape rate measures?", ["Tests written", "Defects found after release relative to total", "Velocity", "Budget"], 1, "Escapes."),
    q(E, "Test coverage should be treated as?", ["The goal", "A signal, not a target", "Irrelevant", "100% required"], 1, "Goodhart."),
    q(E, "SLO compliance measures?", ["Salaries", "Whether services meet their reliability/performance objectives", "Story points", "Hiring"], 1, "Reliability."),
    q(E, "Control charts show?", ["Org charts", "Whether a process is stable within control limits over time", "Budgets", "Salaries"], 1, "SPC."),
    q(E, "Customer-reported issues are a ___ quality metric.", ["Leading", "Lagging", "Irrelevant", "Input"], 1, "After the fact."),
    q(E, "Root cause analysis on escaped defects aims to?", ["Blame", "Improve the process so similar defects are caught earlier", "Close tickets", "Nothing"], 1, "Prevention."),
    q(E, "Defect density is defects per?", ["Tester", "Unit of size (KLOC, feature)", "Day", "Sprint"], 1, "Normalised."),
    q(E, "Mean time to restore (MTTR) reflects?", ["Hiring speed", "How quickly the team recovers from failures", "Build speed", "Code size"], 1, "Resilience."),
    q(A, "Gold-plating relates to quality how?", ["It's quality", "Adding unrequested features isn't quality — quality is meeting requirements and fitness for use", "Required", "Same"], 1, "Conformance."),
    q(B, "Accessibility testing ensures?", ["Speed", "People with disabilities can use the product", "Security", "Cost"], 1, "Inclusion."),
  ],
};
