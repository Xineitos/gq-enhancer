import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "What Is Risk?";
const B = "Assessing Likelihood and Impact";
const C = "Using Risk to Plan Testing";
const D = "Mitigation and Monitoring";

export const pool: TopicPool = {
  kind: "topic",
  subject: "sdet",
  topicSlug: "risk-based-testing",
  idPrefix: "sdet.risk",
  questions: [
    q(A, "What is risk-based testing?", ["Testing areas at random", "Prioritising effort by risk of failure", "Testing only the riskiest code", "Skipping testing where possible"], 1, "Focus where it matters."),
    q(A, "How is risk level usually calculated?", ["Cost + time", "Likelihood × impact", "Tests ÷ defects", "Severity − priority"], 1, "Probability and consequence."),
    q(A, "What is a product (quality) risk?", ["Key staff leaving the project early", "The software failing, e.g. wrong totals", "The project budget being cut mid-way", "Test hardware arriving later than planned"], 1, "About the product."),
    q(A, "What is a project risk?", ["A calculation bug in the product", "A threat to the project, e.g. late envs", "A typo in the user interface", "A slow database query"], 1, "About delivery."),
    q(A, "'Test environment may not be ready on time' is?", ["Product risk", "Project risk", "Not a risk", "Defect"], 1, "Delivery threat."),
    q(A, "'Interest may be calculated incorrectly' is?", ["Project risk", "Product risk", "Not a risk", "Issue"], 1, "Quality threat."),
    q(A, "What's the difference between a risk and an issue?", ["None — they mean the same thing", "A risk may happen; an issue already has", "Issues are always smaller than risks", "Risks are just bugs nobody has found"], 1, "Future vs present."),
    q(A, "Why do risk-based testing?", ["It's more enjoyable for testers", "There's never time to test all equally", "The law requires it", "To avoid having to automate"], 1, "Limited resources."),
    q(A, "Likelihood 4, impact 5 (1–5 scales). Score?", ["9", "20", "1", "25"], 1, "4 × 5."),
    q(A, "Likelihood 2, impact 1. Score?", ["3", "2", "1", "4"], 1, "2 × 1."),
    q(A, "Which feature likely has the highest risk score?", ["About page", "Payment capture", "Footer links", "Avatar upload"], 1, "High impact, often complex."),
    q(B, "Which factor increases failure likelihood?", ["Simple, stable code that rarely changes", "Complexity, churn and new technology", "Lots of unit tests around the module", "Old code that hasn't changed in years"], 1, "Technical risk drivers."),
    q(B, "Which factor increases impact?", ["Only a handful of internal users", "Money, legal, safety, or many users hit", "It's an internal-only admin tool", "The problems are cosmetic only"], 1, "Business consequences."),
    q(B, "A module with a history of many defects has?", ["Lower likelihood of new defects", "A higher likelihood of more defects", "No risk at all now", "Lower impact if it fails"], 1, "Defect clustering."),
    q(B, "Who should take part in risk assessment?", ["Testers working on their own", "Business, development and QA together", "Project managers, and only them", "The customers, and only them"], 1, "Different perspectives."),
    q(B, "Why include business stakeholders?", ["For political reasons, mainly", "Testers often underestimate business impact", "The risk tools require their input", "There's no real reason to involve them"], 1, "They know impact."),
    q(B, "Why include developers?", ["They write most of the tests", "They know the fragile areas (likelihood)", "The law requires their sign-off", "There's no real reason to involve them"], 1, "Likelihood insight."),
    q(B, "Many third-party integrations increase?", ["Impact only", "Likelihood of failure", "Nothing at all", "Test speed"], 1, "More moving parts."),
    q(B, "A regulatory reporting feature has high?", ["Likelihood only", "Impact — legal exposure", "Nothing in particular", "Speed"], 1, "Compliance."),
    q(B, "An inexperienced team on a new framework raises?", ["Impact", "Likelihood", "Nothing", "Budget only"], 1, "Skill risk."),
    q(B, "Risk assessment uses which common visual?", ["A pie chart of risks", "A risk matrix / heat map", "A Gantt chart of tests", "An org chart of owners"], 1, "Grid view."),
    q(B, "A feature used by 2 admins once a year with low financial impact is?", ["High risk", "Low risk", "Critical", "Blocker"], 1, "Low impact."),
    q(C, "High-risk areas should be tested?", ["Last, if time allows", "Earliest and most thoroughly", "Never", "Randomly"], 1, "Priority order."),
    q(C, "Why test high-risk items first?", ["They're usually easier to test", "If time runs out, the key testing is done", "The law requires that order", "Testers find them more interesting"], 1, "Protects the release."),
    q(C, "Low-risk areas typically get?", ["Exhaustive, detailed testing", "Lighter coverage, e.g. smoke tests", "No testing of any kind, ever", "Load testing at peak volumes"], 1, "Proportionate effort."),
    q(C, "Risk affects which test planning choices?", ["Only which test tools get used", "Depth, techniques, order, people, automation", "Only the dates in the test schedule", "Nothing — risk is only for reporting"], 1, "Everything."),
    q(C, "Release is in two days; regression takes five. What does RBT suggest?", ["Run everything anyway and slip the date", "Run the highest-risk subset first", "Run nothing and release on trust", "Delay the release indefinitely"], 1, "Prioritise."),
    q(C, "Who should test the highest-risk features?", ["The newest staff", "More experienced testers", "Nobody", "Customers"], 1, "Skill to risk."),
    q(C, "How can risk inform exit criteria?", ["It can't — exit criteria are fixed", "'All high-risk items tested and passed'", "By removing the high-risk items", "By lowering the risks' severity"], 1, "Risk-based done."),
    q(C, "A risk-based go/no-go statement looks like?", ["'Looks fine to us, so let's ship it on Friday'", "'All high risks tested; two medium risks accepted by the PO'", "'We ran 900 tests across the whole system this week'", "'No idea yet — we're still running the regression'"], 1, "Explicit residual risk."),
    q(C, "Which risk score should get automation priority?", ["The lowest scores, as they're easy", "Highest, especially if tested often", "A random selection of the scores", "None — risk shouldn't guide it"], 1, "Value from automation."),
    q(C, "Payment (score 20) vs avatar upload (score 2). Test effort?", ["Equal", "Much more on payment", "More on avatar", "None on either"], 1, "Proportional."),
    q(C, "Mapping tests to risks gives?", ["Nothing particularly useful for release", "Traceability of which risks are covered", "More bugs found during system testing", "Slower test runs across the whole suite"], 1, "Risk coverage."),
    q(D, "How does testing mitigate product risk?", ["It removes all risk from the release", "It cuts uncertainty by finding defects early", "It shifts the risk onto the users", "It doesn't mitigate risk at all"], 1, "Information."),
    q(D, "What is a risk register?", ["A list of every logged defect", "Risks with scores, owners, mitigations", "A register of the test cases run", "The test plan for the next release"], 1, "Tracking risks."),
    q(D, "When should risks be reassessed?", ["Never, once they've been scored at the start", "As the project changes: features, defects, scope", "Only at the project kickoff workshop", "Only after the release has gone live"], 1, "Living assessment."),
    q(D, "What is residual risk?", ["Risk already resolved", "Risk left after mitigation", "Zero risk", "A logged defect"], 1, "What's left."),
    q(D, "Why report residual risk?", ["To make stakeholders worry", "So release decisions are informed", "Because Java requires it", "There's no real reason"], 1, "Transparency."),
    q(D, "Mitigation for 'environment may be late'?", ["Ignore it and wait for the env", "Book envs early or use containers/mocks", "Test directly in production instead", "Skip the testing that needs it"], 1, "Project risk response."),
    q(D, "Risk responses include?", ["Ignore, and nothing else", "Avoid, mitigate, transfer, accept", "Transfer, and nothing else", "Accept, and nothing else"], 1, "Standard responses."),
    q(D, "Accepting a risk means?", ["Fixing the cause of the risk", "Knowingly going ahead without more mitigation", "Transferring it to a third party", "Avoiding the risky feature entirely"], 1, "Documented decision."),
    q(D, "A sudden spike in defects in one module should?", ["Be ignored as random noise", "Raise its likelihood and test focus", "Lower its risk score for now", "Close the module to new changes"], 1, "Update risk."),
    q(D, "Who owns a risk?", ["Nobody in particular on the team", "A named person who monitors and responds", "The risk-tracking tool, automatically", "The customer who first raised the risk"], 1, "Accountability."),
    q(D, "Contingency plans are for?", ["Celebrating likely successes", "When a risk actually occurs", "Running every single test", "Enforcing code style"], 1, "Plan B."),
    q(A, "Risk-based testing is mentioned in which standard?", ["The HTML5 specification", "ISTQB / ISO 29119", "The SQL-92 standard", "The HTTP/2 RFC"], 1, "Testing standards."),
    q(B, "Impact 5, likelihood 1 vs impact 1, likelihood 5. Scores?", ["Different scores for each", "Both 5 — though impact may weigh more", "Both 25, as they're multiplied", "Both 1, as they cancel out"], 1, "Equal score, consider context."),
    q(C, "RBT helps answer which stakeholder question?", ["What's the planned release date?", "Why wasn't feature X tested as deeply?", "Who wrote the code for feature X?", "What's the CPU usage under load?"], 1, "Documented rationale."),
    q(D, "After mitigation testing passes, a risk's likelihood?", ["Increases", "Is reduced", "Stays the same always", "Becomes impact"], 1, "Less uncertainty."),
    q(A, "Is risk-based testing compatible with Agile?", ["No — it only fits waterfall plans", "Yes — prioritise by risk each sprint", "Only on large waterfall projects", "Only for user interface stories"], 1, "Works in any model."),
    q(C, "Which test types might high-risk payment features also need?", ["None beyond normal functional tests", "Security and performance, plus functional", "Only UI testing of the payment page", "Only unit testing of the payment code"], 1, "Multiple quality risks."),
  ],
};
