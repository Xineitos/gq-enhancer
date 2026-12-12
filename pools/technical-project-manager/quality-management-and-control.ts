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
    q(A, "Quality control (QC) is?", ["Process-focused and preventive across the project", "Product-focused and detective — inspecting deliverables", "Hiring and training the staff who build the product", "Budgeting and tracking the cost of the testing effort"], 1, "Find defects."),
    q(A, "Testing a release candidate is mainly?", ["QA", "QC", "Planning", "Procurement"], 1, "Inspection."),
    q(A, "Defining coding standards and review processes is mainly?", ["QC", "QA", "Procurement", "Closure"], 1, "Prevention."),
    q(A, "Quality planning defines?", ["Salaries for the quality team", "Quality standards and how they'll be met", "Budgets for testing, and nothing else", "The org chart for the QA function"], 1, "Standards."),
    q(A, "Cost of conformance includes?", ["Warranty claims and customer refunds", "Prevention and appraisal (training, reviews, testing)", "Production outages and their recovery costs", "Customers lost after poor releases"], 1, "Good costs."),
    q(A, "Cost of non-conformance includes?", ["Training staff on quality practices and standards each quarter", "Internal and external failures (rework, outages, lost customers)", "Running peer reviews and inspections on every single deliverable", "Testing that's done before each release goes out to customers"], 1, "Failure costs."),
    q(A, "Generally, which is cheaper?", ["Fixing defects in production", "Preventing defects early", "Ignoring defects", "Equal"], 1, "Prevention."),
    q(A, "Non-functional requirements belong in quality planning because?", ["They don't belong in quality planning at all, only in design", "Performance, security and reliability are quality attributes", "They're only included there for legal and audit reasons", "They're optional extras that most plans can safely leave out"], 1, "Quality attributes."),
    q(A, "Who is responsible for quality?", ["Only QA", "The whole team", "Only managers", "Customers"], 1, "Shared."),
    q(B, "The test pyramid recommends?", ["Mostly UI tests, since they mirror users", "Many unit, fewer integration, few end-to-end", "Only manual tests, run before each release", "Equal numbers of tests at every level"], 1, "Pyramid."),
    q(B, "Shift-left testing means?", ["Testing later", "Testing earlier in the lifecycle", "Skipping tests", "Testing in production only"], 1, "Earlier."),
    q(B, "Squeezing all testing into the final sprint usually causes?", ["An earlier, smoother release", "Late discovery of defects and delays", "Better quality, as focus is higher", "Nothing noticeable in practice"], 1, "Late feedback."),
    q(B, "Automated tests in CI provide?", ["Slower feedback for each developer", "Fast feedback on every change", "No real value beyond reports", "More bugs reaching production"], 1, "Continuous."),
    q(B, "Non-functional testing includes?", ["Login and logout functional tests across browsers", "Performance, security and accessibility testing", "Unit tests for each module, and nothing else", "Spelling and grammar checks on every page"], 1, "Qualities."),
    q(B, "Release entry/exit criteria help?", ["Nothing beyond paperwork", "Make release readiness objective", "Delay every release on purpose", "Replace the need for testing"], 1, "Gates."),
    q(B, "Involving QA in requirements discussions helps?", ["Nothing beyond more meetings", "Catch ambiguity and testability issues early", "It mostly slows requirements down", "It replaces the need for developers"], 1, "Early QA."),
    q(B, "Exploratory testing complements automation by?", ["Replacing automation entirely", "Finding unexpected issues scripts miss", "Adding more scripted test cases", "Nothing beyond what automation does"], 1, "Human insight."),
    q(B, "Testing in production techniques include?", ["Turning off monitoring in production", "Canary releases, feature flags and monitoring", "Always skipping the staging environment", "Manual checks in production, only"], 1, "Safe validation."),
    q(B, "Regression testing ensures?", ["New features work as specified", "Existing behaviour still works after changes", "Performance meets the agreed targets", "Security holes have been closed"], 1, "No breakage."),
    q(C, "Main purposes of code review?", ["Gatekeeping who can merge, and only that", "Catch defects, share knowledge, keep standards", "Slowing delivery to reduce change volume", "Finding someone to blame for bugs"], 1, "Benefits."),
    q(C, "Code reviews work best with?", ["Huge pull requests reviewed at the end", "Small pull requests, reviewed promptly", "No comments, just a quick approval", "Weekly batches reviewed all at once"], 1, "Small and fast."),
    q(C, "Style nits in reviews should be?", ["The main focus of every review", "Automated with linters/formatters", "Ignored entirely, whatever they are", "Escalated to the tech lead"], 1, "Automate."),
    q(C, "Reviews should focus on?", ["Formatting, whitespace and naming nits", "Correctness, design and readability", "The author's personality and habits", "How fast the change was written"], 1, "Substance."),
    q(C, "A quality gate in CI/CD?", ["A physical door to the release room", "Automated checks blocking changes that fail criteria", "A meeting where managers approve releases", "A manager who signs off every change"], 1, "Automated."),
    q(C, "Typical quality gate checks?", ["Salaries and grades across the delivery team", "Tests, coverage, static analysis, security scans", "Meeting attendance across the whole sprint", "Story points completed during the sprint"], 1, "Checks."),
    q(C, "Definition of Done makes?", ["The scope of each story explicit", "Quality expectations explicit for every story", "The budget for each story explicit", "The schedule for each story explicit"], 1, "DoD."),
    q(C, "A release fails a security scan gate. Correct action?", ["Bypass the gate to hit the release date", "Fix or formally risk-accept it before release", "Delete the gate so it stops blocking releases", "Ignore it, since scans often raise false alarms"], 1, "Respect gates."),
    q(C, "Pull requests open for a week waiting for review indicate?", ["Healthy process", "A review bottleneck", "High quality", "Nothing"], 1, "Flow issue."),
    q(C, "Static analysis tools find?", ["User experience issues on the screens", "Code smells, bugs, vulnerabilities, without running", "Salaries that are out of line with the market", "Business requirements that are missing"], 1, "Static."),
    q(D, "Technical debt is?", ["Money the company owes its vendors", "The future cost of shortcuts in code and design", "The cost of replacing old hardware", "The cost of renewing software licences"], 1, "Debt."),
    q(D, "Deliberate technical debt example?", ["An accidental bug introduced in a rush", "'Ship now, refactor next sprint', recorded", "An unknown issue nobody has spotted yet", "A hardware failure in the data centre"], 1, "Intentional."),
    q(D, "The 'interest' on technical debt is?", ["Bank fees on the project budget", "Slower delivery and more defects", "Salaries paid to fix the code", "Taxes on the software spend"], 1, "Compounding cost."),
    q(D, "How to make tech debt visible?", ["Hide it so the business stays calm and confident", "A debt register or tagged backlog items with impact", "Ignore it until something in production breaks badly", "Only talk about it verbally during retrospectives"], 1, "Visibility."),
    q(D, "A common capacity reserve for tech debt?", ["0% — debt work is never planned", "About 15–20% per sprint", "100% for one sprint a year", "50%, in every sprint"], 1, "Ongoing paydown."),
    q(D, "Which debt should be prioritised?", ["Code that's rarely touched", "Debt in frequently changed areas", "The oldest code in the system", "A random selection of items"], 1, "High interest."),
    q(D, "Making the business case for paying debt uses?", ["Feelings and gut instinct from senior engineers", "Quantified impact: time lost, incidents, slowdown", "Technical jargon to sound credible to leadership", "Nothing — the team simply decides on its own"], 1, "Data."),
    q(D, "Ignoring tech debt indefinitely leads to?", ["Faster delivery in the short and long term", "Ever-slower delivery and fragile systems", "Nothing noticeable in practice", "Better quality over time"], 1, "Compounding."),
    q(D, "Refactoring is?", ["Adding new features to the existing code", "Improving structure without changing behaviour", "Deleting tests that keep failing in the pipeline", "Rewriting the whole system from scratch"], 1, "Paydown."),
    q(D, "A full rewrite to remove debt is?", ["Always the best option available", "Risky; incremental refactoring is usually safer", "Free, once the team has the time", "Required once debt passes a threshold"], 1, "Strangler pattern."),
    q(E, "Defect escape rate measures?", ["The number of tests written per sprint", "Defects found after release, vs total", "The team's velocity across sprints", "The budget spent on testing"], 1, "Escapes."),
    q(E, "Test coverage should be treated as?", ["The main goal to hit", "A signal, not a target", "Irrelevant to quality", "Required at 100%"], 1, "Goodhart."),
    q(E, "SLO compliance measures?", ["Salaries and overtime for the operations team", "Whether services meet reliability/performance objectives", "Story points completed per sprint by each team", "How quickly the engineering team is hiring"], 1, "Reliability."),
    q(E, "Control charts show?", ["The reporting structure of the organisation", "Whether a process is stable within control limits", "Budgets planned against the actual spend", "Salaries across the team over time"], 1, "SPC."),
    q(E, "Customer-reported issues are a ___ quality metric.", ["Leading", "Lagging", "Irrelevant", "Input"], 1, "After the fact."),
    q(E, "Root cause analysis on escaped defects aims to?", ["Find someone to blame for the escape", "Improve the process to catch them earlier", "Close the tickets faster", "Nothing in particular"], 1, "Prevention."),
    q(E, "Defect density is defects per?", ["Tester assigned to the module", "Unit of size (KLOC, feature)", "Day spent testing the module", "Sprint completed by the team"], 1, "Normalised."),
    q(E, "Mean time to restore (MTTR) reflects?", ["How quickly the team hires new people", "How fast the team recovers from failures", "How fast the CI build runs on average", "How big the codebase has grown"], 1, "Resilience."),
    q(A, "Gold-plating relates to quality how?", ["It's a form of high quality that users value", "Unrequested features aren't quality — meeting needs is", "It's required for a product to count as quality", "It's the same thing as quality, by definition"], 1, "Conformance."),
    q(B, "Accessibility testing ensures?", ["Pages load quickly for everyone", "People with disabilities can use it", "The product is secure against attacks", "The product is cheap to run"], 1, "Inclusion."),
  ],
};
