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
    q(A, "What is risk-based testing?", ["Testing randomly", "Prioritising test effort by the risk of features failing", "Testing only risky code", "Skipping testing"], 1, "Focus where it matters."),
    q(A, "How is risk level usually calculated?", ["Cost + time", "Likelihood × impact", "Tests ÷ defects", "Severity − priority"], 1, "Probability and consequence."),
    q(A, "What is a product (quality) risk?", ["Staff leaving", "The software failing in some way, e.g. wrong calculations", "Budget cuts", "Late hardware"], 1, "About the product."),
    q(A, "What is a project risk?", ["A calculation bug", "A threat to the project itself, e.g. late environments", "A UI typo", "A slow query"], 1, "About delivery."),
    q(A, "'Test environment may not be ready on time' is?", ["Product risk", "Project risk", "Not a risk", "Defect"], 1, "Delivery threat."),
    q(A, "'Interest may be calculated incorrectly' is?", ["Project risk", "Product risk", "Not a risk", "Issue"], 1, "Quality threat."),
    q(A, "What's the difference between a risk and an issue?", ["None", "A risk might happen; an issue has already happened", "Issues are smaller", "Risks are bugs"], 1, "Future vs present."),
    q(A, "Why do risk-based testing?", ["Fun", "There's never time to test everything equally", "Required by law", "To avoid automation"], 1, "Limited resources."),
    q(A, "Likelihood 4, impact 5 (1–5 scales). Score?", ["9", "20", "1", "25"], 1, "4 × 5."),
    q(A, "Likelihood 2, impact 1. Score?", ["3", "2", "1", "4"], 1, "2 × 1."),
    q(A, "Which feature likely has the highest risk score?", ["About page", "Payment capture", "Footer links", "Avatar upload"], 1, "High impact, often complex."),
    q(B, "Which factor increases failure likelihood?", ["Simple, stable code", "Complexity, frequent changes and new technology", "Many unit tests", "Old unchanged code"], 1, "Technical risk drivers."),
    q(B, "Which factor increases impact?", ["Few users", "Financial loss, legal exposure, safety or many affected users", "Internal-only tools", "Cosmetic issues"], 1, "Business consequences."),
    q(B, "A module with a history of many defects has?", ["Lower likelihood", "Higher likelihood of more defects", "No risk", "Lower impact"], 1, "Defect clustering."),
    q(B, "Who should take part in risk assessment?", ["Testers alone", "Business, development and QA together", "Only managers", "Only customers"], 1, "Different perspectives."),
    q(B, "Why include business stakeholders?", ["Politics", "Testers often underestimate business impact", "Required by tools", "No reason"], 1, "They know impact."),
    q(B, "Why include developers?", ["They write tests", "They know technical complexity and fragile areas (likelihood)", "Required by law", "No reason"], 1, "Likelihood insight."),
    q(B, "Many third-party integrations increase?", ["Impact only", "Likelihood of failure", "Nothing", "Test speed"], 1, "More moving parts."),
    q(B, "A regulatory reporting feature has high?", ["Likelihood only", "Impact — legal/regulatory exposure", "Nothing", "Speed"], 1, "Compliance."),
    q(B, "An inexperienced team on a new framework raises?", ["Impact", "Likelihood", "Nothing", "Budget only"], 1, "Skill risk."),
    q(B, "Risk assessment uses which common visual?", ["Pie chart", "Risk matrix / heat map (likelihood vs impact)", "Gantt chart", "Org chart"], 1, "Grid view."),
    q(B, "A feature used by 2 admins once a year with low financial impact is?", ["High risk", "Low risk", "Critical", "Blocker"], 1, "Low impact."),
    q(C, "High-risk areas should be tested?", ["Last", "Earliest and most thoroughly", "Never", "Randomly"], 1, "Priority order."),
    q(C, "Why test high-risk items first?", ["Easier", "If time runs out, the most important testing is done", "Required by law", "They're fun"], 1, "Protects the release."),
    q(C, "Low-risk areas typically get?", ["Exhaustive testing", "Lighter coverage, e.g. smoke tests", "No testing ever", "Load testing"], 1, "Proportionate effort."),
    q(C, "Risk affects which test planning choices?", ["Only tools", "Depth, techniques, order, people and automation", "Only dates", "Nothing"], 1, "Everything."),
    q(C, "Release is in two days; regression takes five. What does RBT suggest?", ["Run everything", "Run the highest-risk subset first", "Run nothing", "Delay forever"], 1, "Prioritise."),
    q(C, "Who should test the highest-risk features?", ["Newest staff", "More experienced testers", "Nobody", "Customers"], 1, "Skill to risk."),
    q(C, "How can risk inform exit criteria?", ["It can't", "e.g. 'All high-risk items tested and passed'", "By removing them", "By lowering severity"], 1, "Risk-based done."),
    q(C, "A risk-based go/no-go statement looks like?", ["'Looks fine'", "'All high risks tested; two medium risks accepted by the PO'", "'We ran 900 tests'", "'No idea'"], 1, "Explicit residual risk."),
    q(C, "Which risk score should get automation priority?", ["Lowest", "Highest, especially if tested often", "Random", "None"], 1, "Value from automation."),
    q(C, "Payment (score 20) vs avatar upload (score 2). Test effort?", ["Equal", "Much more on payment", "More on avatar", "None on either"], 1, "Proportional."),
    q(C, "Mapping tests to risks gives?", ["Nothing", "Traceability showing which risks have been addressed", "More bugs", "Slower runs"], 1, "Risk coverage."),
    q(D, "How does testing mitigate product risk?", ["It removes all risk", "It reduces uncertainty by finding defects before release", "It shifts risk to users", "It doesn't"], 1, "Information."),
    q(D, "What is a risk register?", ["A defect list", "A maintained list of risks with scores, owners and mitigations", "A cash register", "A test plan"], 1, "Tracking risks."),
    q(D, "When should risks be reassessed?", ["Never", "As the project changes — new features, defect trends, scope changes", "Only at kickoff", "Only after release"], 1, "Living assessment."),
    q(D, "What is residual risk?", ["Risk already resolved", "Risk remaining after mitigation", "Zero risk", "A defect"], 1, "What's left."),
    q(D, "Why report residual risk?", ["To scare people", "So stakeholders make informed release decisions", "Required by Java", "No reason"], 1, "Transparency."),
    q(D, "Mitigation for 'environment may be late'?", ["Ignore it", "Book environments early or use containers/mocks", "Test in production", "Skip testing"], 1, "Project risk response."),
    q(D, "Risk responses include?", ["Only ignore", "Avoid, mitigate, transfer, accept", "Only transfer", "Only accept"], 1, "Standard responses."),
    q(D, "Accepting a risk means?", ["Fixing it", "Knowingly proceeding without further mitigation", "Transferring it", "Avoiding it"], 1, "Documented decision."),
    q(D, "A sudden spike in defects in one module should?", ["Be ignored", "Raise its likelihood score and test focus", "Lower its score", "Close the module"], 1, "Update risk."),
    q(D, "Who owns a risk?", ["Nobody", "A named person responsible for monitoring and responding", "The tool", "The customer"], 1, "Accountability."),
    q(D, "Contingency plans are for?", ["Likely successes", "When a risk actually occurs", "Every test", "Code style"], 1, "Plan B."),
    q(A, "Risk-based testing is mentioned in which standard?", ["HTML5", "ISTQB syllabus / ISO 29119", "SQL-92", "HTTP/2"], 1, "Testing standards."),
    q(B, "Impact 5, likelihood 1 vs impact 1, likelihood 5. Scores?", ["Different", "Both 5 — but you may still weigh impact more", "Both 25", "Both 1"], 1, "Equal score, consider context."),
    q(C, "RBT helps answer which stakeholder question?", ["What's for lunch?", "Why wasn't feature X tested as deeply?", "Who wrote the code?", "What's the CPU?"], 1, "Documented rationale."),
    q(D, "After mitigation testing passes, a risk's likelihood?", ["Increases", "Is reduced", "Stays the same always", "Becomes impact"], 1, "Less uncertainty."),
    q(A, "Is risk-based testing compatible with Agile?", ["No", "Yes — prioritise stories and test depth by risk each sprint", "Only waterfall", "Only for UI"], 1, "Works in any model."),
    q(C, "Which test types might high-risk payment features also need?", ["None", "Security and performance testing as well as functional", "Only UI", "Only unit"], 1, "Multiple quality risks."),
  ],
};
