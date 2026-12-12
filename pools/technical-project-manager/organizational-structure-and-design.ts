import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Structure Types";
const B = "Matrix Organisations";
const C = "Conway's Law and Team Design";
const D = "Working Across Functions";

export const pool: TopicPool = {
  kind: "topic",
  subject: "technical-project-manager",
  topicSlug: "organizational-structure-and-design",
  idPrefix: "tpm.org",
  questions: [
    q(A, "A functional organisation groups people by?", ["The project they're currently assigned to", "Discipline (engineering, marketing, finance)", "The region or office they're based in", "The customer segment they serve"], 1, "Function."),
    q(A, "In a functional org, project managers typically have?", ["High authority", "Low authority", "Full budget control", "No role"], 1, "Coordinators."),
    q(A, "Strength of a functional structure?", ["Fast cross-team collaboration", "Deep expertise and clear career paths", "High authority for project managers", "No silos between departments"], 1, "Specialisation."),
    q(A, "Weakness of a functional structure?", ["Too much deep expertise in one place", "Slow cross-functional work and silos", "Unclear career paths for specialists", "Too much clarity about who decides"], 1, "Silos."),
    q(A, "A projectized organisation?", ["Groups people by their function or discipline", "Teams built around projects; the PM has high authority", "Has no project managers at all, only functional leads", "Is just another name for a strong matrix structure"], 1, "Project-centred."),
    q(A, "Weakness of projectized structures?", ["Too little authority for the project manager", "Idle staff between projects; less functional depth", "Slower delivery on each individual project", "Less focus on each individual project"], 1, "Duplication."),
    q(A, "A divisional structure groups by?", ["Discipline or professional skill set", "Product, region or customer segment", "Seniority, grade and tenure", "Tools and technologies used"], 1, "Divisions."),
    q(A, "Flat organisations have?", ["Many layers", "Few management layers", "No employees", "Only managers"], 1, "Flat."),
    q(A, "Risk of very flat structures?", ["Slow, layered decisions on everything", "Blurred accountability; overloaded leaders", "Too many layers of management", "No communication between teams at all"], 1, "Ambiguity."),
    q(A, "Spotify-style squads and tribes are an example of?", ["Functional silos by discipline", "Product-aligned, cross-functional teams", "A purely projectized structure", "A strict hierarchy"], 1, "Product teams."),
    q(A, "Span of control means?", ["The size of a manager's budget", "How many direct reports a manager has", "The size of the manager's office", "The number of projects they run"], 1, "Reports."),
    q(B, "In a matrix organisation, people report to?", ["Only one boss, as in most other structures", "A functional manager and a project/product lead", "Nobody — the teams are fully self-managing", "HR, directly, for all of their day-to-day work"], 1, "Dual reporting."),
    q(B, "In a weak matrix, power sits mostly with?", ["Project manager", "Functional manager", "Customer", "HR"], 1, "PM coordinates."),
    q(B, "In a strong matrix, power sits mostly with?", ["Functional manager", "Project manager", "Nobody", "Vendor"], 1, "PM authority."),
    q(B, "In a balanced matrix?", ["The project manager holds all of the power", "Power is shared between functional and project managers", "There are no managers at all in a balanced matrix", "HR holds all of the power over staff and projects"], 1, "Shared."),
    q(B, "Common matrix challenge?", ["Too few bosses to go to for help", "Conflicting priorities from two managers", "No specialist expertise on the team", "No projects to work on between assignments"], 1, "Dual pull."),
    q(B, "How to reduce matrix conflict?", ["Ignore the functional managers and go direct to staff", "Agree allocation and decision rights upfront; keep both informed", "Avoid escalating anything so relationships stay good", "Keep the work hidden from one of the two managers"], 1, "Clarity."),
    q(B, "An engineer on your project is pulled away by their functional manager. First step?", ["Complain to the CEO about the functional manager", "Agree priorities and a plan with their manager", "Ignore it and carry on as if nothing changed", "Replace them on the project with someone else"], 1, "Negotiate."),
    q(B, "Matrix structures aim to combine?", ["Nothing in particular beyond reporting lines", "Functional expertise with project focus", "Silos and departments with separate goals", "Hierarchy and chaos in equal measure"], 1, "Best of both."),
    q(B, "In a matrix, a TPM mainly leads through?", ["Formal authority over the team", "Influence and relationships", "The power to fire people", "Budget control only"], 1, "Influence."),
    q(C, "Conway's Law states?", ["Teams should always be kept small to work well", "Systems mirror the communication structures that build them", "Work expands to fill whatever time is available", "Adding people to a late project makes it later"], 1, "Org → architecture."),
    q(C, "Three separate teams building one compiler likely produce?", ["A single-pass compiler", "A three-part (three-pass) compiler", "No working compiler at all", "A database instead of a compiler"], 1, "Classic example."),
    q(C, "The Inverse Conway Manoeuvre?", ["Ignore team structure when designing systems", "Shape teams to get the desired architecture", "Merge all the teams into one big team", "Remove the architects from the teams"], 1, "Deliberate design."),
    q(C, "Team Topologies' stream-aligned team?", ["Builds internal platforms for others", "Delivers end-to-end value for a flow of work", "Coaches other teams on practices", "Owns one complex subsystem"], 1, "Value stream."),
    q(C, "A platform team?", ["Delivers customer-facing features end to end", "Provides internal services others self-serve", "Coaches other teams on new practices", "Does the testing for other teams"], 1, "Platform."),
    q(C, "An enabling team?", ["Owns production support for the product", "Helps teams adopt skills and practices", "Builds and runs the internal platforms", "Owns a complex, specialist subsystem"], 1, "Coaching."),
    q(C, "A complicated-subsystem team?", ["A team of generalists who do everything", "Owns a part needing deep specialist knowledge", "Coaches other teams on new techniques", "Runs the internal platform for others"], 1, "Specialism."),
    q(C, "Team Topologies interaction modes?", ["Command, control and formal escalation", "Collaboration, X-as-a-service, facilitating", "Delegation, review and formal sign-off", "Plan, do, check and act improvement cycles"], 1, "Modes."),
    q(C, "Hand-offs keep breaking between two teams owning one customer journey. Explanation?", ["Just bad luck between the two teams involved", "Conway's Law — the split shows up in system and process", "Too few meetings between the two teams each week", "Poor code quality in one of the two teams"], 1, "Structure."),
    q(C, "Cognitive load in team design means?", ["The total salary cost attached to the team", "How much a team must understand to do its work", "The noise level in the team's office space", "The number of meetings the team has per week"], 1, "Limit scope."),
    q(D, "RACI stands for?", ["Read, Act, Check, Improve", "Responsible, Accountable, Consulted, Informed", "Responsible, Approver, Contributor, Informed", "Request, Assign, Complete, Inspect"], 1, "Roles."),
    q(D, "How many 'Accountable' people per task in RACI?", ["Any", "Exactly one", "Two", "None"], 1, "Single owner."),
    q(D, "DACI stands for?", ["Do, Act, Check, Improve", "Driver, Approver, Contributors, Informed", "Define, Analyse, Create, Implement", "None"], 1, "Decision roles."),
    q(D, "'Consulted' in RACI means?", ["Does the actual work", "Gives input before the decision (two-way)", "Is told after the decision is made", "Approves the final outcome"], 1, "Input."),
    q(D, "'Informed' in RACI means?", ["Approves the final outcome", "Kept up to date (one-way)", "Does the actual work", "Gives input beforehand"], 1, "Notified."),
    q(D, "Influence without authority comes from?", ["Your job title and grade in the company", "Credibility, relationships, shared goals", "Threats and sustained pressure on people", "Control of the project budget and spend"], 1, "Earned."),
    q(D, "Informal networks matter because?", ["They don't really matter in large companies", "Real influence often flows outside the org chart", "They're a legal requirement in some countries", "They affect payroll and benefits decisions"], 1, "Who matters."),
    q(D, "A reorg is announced. TPM should first?", ["Ignore it and carry on as before", "Re-map stakeholders, owners and decision rights", "Resign from the programme until it settles", "Pause all of the work until it's clear"], 1, "Adapt."),
    q(D, "Making others successful builds?", ["Dependency on you", "Reciprocity and influence", "More conflict", "Nothing in particular"], 1, "Trust."),
    q(D, "Knowing the details of the project helps influence because?", ["It doesn't really help", "It builds credibility", "It's required by the role", "It's a legal requirement"], 1, "Expertise."),
    q(D, "Unclear decision rights lead to?", ["Faster decisions across the board", "Delays, duplicated work and conflict", "More clarity for everyone involved", "Nothing in particular in practice"], 1, "Confusion."),
    q(A, "Hierarchical structures provide?", ["No clarity at all about who decides", "Clear chains of command, but slower decisions", "No managers at all, only peers", "Flat, fast decisions by everyone"], 1, "Trade-off."),
    q(B, "A resource manager in a matrix typically controls?", ["The project's scope and deliverables", "People allocation and career development", "Customer contracts and renewals", "The codebase and its architecture"], 1, "Functional role."),
    q(C, "Microservices boundaries ideally align with?", ["Random lines in the code", "Team ownership boundaries", "Database tables", "Office floors"], 1, "Conway."),
    q(D, "A steering committee usually?", ["Writes and reviews the code", "Provides governance and high-level decisions", "Runs the testing for each release", "Handles recruitment for the projects"], 1, "Governance."),
    q(A, "Which structure gives a PM the most authority?", ["Functional", "Projectized", "Weak matrix", "Balanced matrix"], 1, "Projectized."),
    q(C, "Too many teams depending on one team creates?", ["Speed", "A bottleneck", "Autonomy", "Nothing"], 1, "Constraint."),
    q(D, "Cross-functional teams include?", ["A single discipline working alone", "Several disciplines needed end to end", "Only managers from each function", "Only testers from the QA team"], 1, "Mixed skills."),
    q(B, "Escalation paths in a matrix should be?", ["Left unclear on purpose", "Agreed in advance", "Avoided where possible", "Kept secret"], 1, "Predictable."),
    q(A, "Organisational structure affects project execution by shaping?", ["Nothing much in practice for delivery", "Authority, communication paths, resource access", "The code style the engineers use", "The choice of tools for each team"], 1, "Impact."),
  ],
};
