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
    q(A, "A functional organisation groups people by?", ["Project", "Discipline (engineering, marketing, finance)", "Region only", "Customer"], 1, "Function."),
    q(A, "In a functional org, project managers typically have?", ["High authority", "Low authority", "Full budget control", "No role"], 1, "Coordinators."),
    q(A, "Strength of a functional structure?", ["Fast cross-team work", "Deep expertise and clear career paths", "PM authority", "No silos"], 1, "Specialisation."),
    q(A, "Weakness of a functional structure?", ["Expertise", "Slow cross-functional coordination and silos", "Career paths", "Clarity"], 1, "Silos."),
    q(A, "A projectized organisation?", ["Groups by function", "Organises teams around projects; the PM has high authority", "Has no PMs", "Is a matrix"], 1, "Project-centred."),
    q(A, "Weakness of projectized structures?", ["PM authority", "Resources may sit idle between projects; less functional depth", "Speed", "Focus"], 1, "Duplication."),
    q(A, "A divisional structure groups by?", ["Discipline", "Product, region or customer segment", "Seniority", "Tools"], 1, "Divisions."),
    q(A, "Flat organisations have?", ["Many layers", "Few management layers", "No employees", "Only managers"], 1, "Flat."),
    q(A, "Risk of very flat structures?", ["Slow decisions", "Blurred accountability and overloaded leaders", "Too many layers", "No communication"], 1, "Ambiguity."),
    q(A, "Spotify-style squads and tribes are an example of?", ["Functional silos", "Product-aligned, cross-functional teams", "Projectized only", "Hierarchical"], 1, "Product teams."),
    q(A, "Span of control means?", ["Budget", "Number of direct reports a manager has", "Office size", "Projects"], 1, "Reports."),
    q(B, "In a matrix organisation, people report to?", ["Only one boss", "Both a functional manager and a project/product leader", "Nobody", "HR"], 1, "Dual reporting."),
    q(B, "In a weak matrix, power sits mostly with?", ["Project manager", "Functional manager", "Customer", "HR"], 1, "PM coordinates."),
    q(B, "In a strong matrix, power sits mostly with?", ["Functional manager", "Project manager", "Nobody", "Vendor"], 1, "PM authority."),
    q(B, "In a balanced matrix?", ["PM has all power", "Power is shared between functional and project managers", "No managers", "Only HR"], 1, "Shared."),
    q(B, "Common matrix challenge?", ["Too few bosses", "Conflicting priorities from two managers", "No expertise", "No projects"], 1, "Dual pull."),
    q(B, "How to reduce matrix conflict?", ["Ignore functional managers", "Agree allocation and decision rights upfront and keep both managers informed", "Avoid escalation", "Hide work"], 1, "Clarity."),
    q(B, "An engineer on your project is pulled away by their functional manager. First step?", ["Complain to the CEO", "Talk to the functional manager about priorities and agree a plan", "Ignore it", "Replace them"], 1, "Negotiate."),
    q(B, "Matrix structures aim to combine?", ["Nothing", "Functional expertise with project focus", "Silos", "Hierarchy and chaos"], 1, "Best of both."),
    q(B, "In a matrix, a TPM mainly leads through?", ["Formal authority", "Influence and relationships", "Firing", "Budgets only"], 1, "Influence."),
    q(C, "Conway's Law states?", ["Teams should be small", "Systems mirror the communication structures of the organisations that build them", "Code expands to fill time", "Adding people slows projects"], 1, "Org → architecture."),
    q(C, "Three separate teams building one compiler likely produce?", ["One-pass compiler", "A three-part (three-pass) compiler", "No compiler", "A database"], 1, "Classic example."),
    q(C, "The Inverse Conway Manoeuvre?", ["Ignore structure", "Design team structure to produce the desired architecture", "Merge all teams", "Remove architects"], 1, "Deliberate design."),
    q(C, "Team Topologies' stream-aligned team?", ["Builds internal platforms", "Delivers end-to-end value for a flow of work", "Coaches others", "Handles one complex subsystem"], 1, "Value stream."),
    q(C, "A platform team?", ["Delivers customer features", "Provides internal services that other teams self-serve", "Coaches", "Tests only"], 1, "Platform."),
    q(C, "An enabling team?", ["Owns production", "Helps other teams adopt skills and practices", "Builds platforms", "Owns a subsystem"], 1, "Coaching."),
    q(C, "A complicated-subsystem team?", ["Generalists", "Owns a part requiring deep specialist knowledge", "Coaches", "Platform"], 1, "Specialism."),
    q(C, "Team Topologies interaction modes?", ["Command, control", "Collaboration, X-as-a-service, facilitating", "Hire, fire", "Plan, do"], 1, "Modes."),
    q(C, "Hand-offs keep breaking between two teams owning one customer journey. Explanation?", ["Bad luck", "Conway's Law — the split structure shows up in the system and process", "Too few meetings", "Code quality"], 1, "Structure."),
    q(C, "Cognitive load in team design means?", ["Salary", "How much a team must understand to do its work", "Office noise", "Meeting count"], 1, "Limit scope."),
    q(D, "RACI stands for?", ["Read, Act, Check, Improve", "Responsible, Accountable, Consulted, Informed", "Review, Approve, Comment, Inform", "None"], 1, "Roles."),
    q(D, "How many 'Accountable' people per task in RACI?", ["Any", "Exactly one", "Two", "None"], 1, "Single owner."),
    q(D, "DACI stands for?", ["Do, Act, Check, Improve", "Driver, Approver, Contributors, Informed", "Define, Analyse, Create, Implement", "None"], 1, "Decision roles."),
    q(D, "'Consulted' in RACI means?", ["Does the work", "Gives input before the decision (two-way)", "Is told after", "Approves"], 1, "Input."),
    q(D, "'Informed' in RACI means?", ["Approves", "Kept up to date (one-way)", "Does the work", "Consulted"], 1, "Notified."),
    q(D, "Influence without authority comes from?", ["Title", "Credibility, relationships and shared goals", "Threats", "Budget"], 1, "Earned."),
    q(D, "Informal networks matter because?", ["They don't", "Real influence often flows outside the org chart", "Legal", "Payroll"], 1, "Who matters."),
    q(D, "A reorg is announced. TPM should first?", ["Ignore it", "Re-map stakeholders, owners and decision rights", "Quit", "Pause all work"], 1, "Adapt."),
    q(D, "Making others successful builds?", ["Dependency", "Reciprocity and influence", "Conflict", "Nothing"], 1, "Trust."),
    q(D, "Knowing the details of the project helps influence because?", ["It doesn't", "It builds credibility", "Required", "Legal"], 1, "Expertise."),
    q(D, "Unclear decision rights lead to?", ["Speed", "Delays, duplicated work and conflict", "Clarity", "Nothing"], 1, "Confusion."),
    q(A, "Hierarchical structures provide?", ["No clarity", "Clear chains of command but can slow decisions", "No managers", "Flat speed"], 1, "Trade-off."),
    q(B, "A resource manager in a matrix typically controls?", ["Project scope", "People allocation and career development", "Customer contracts", "Code"], 1, "Functional role."),
    q(C, "Microservices boundaries ideally align with?", ["Random lines", "Team ownership boundaries", "Database tables", "Office floors"], 1, "Conway."),
    q(D, "A steering committee usually?", ["Writes code", "Provides governance and makes high-level decisions", "Tests", "Recruits"], 1, "Governance."),
    q(A, "Which structure gives a PM the most authority?", ["Functional", "Projectized", "Weak matrix", "Balanced matrix"], 1, "Projectized."),
    q(C, "Too many teams depending on one team creates?", ["Speed", "A bottleneck", "Autonomy", "Nothing"], 1, "Constraint."),
    q(D, "Cross-functional teams include?", ["One discipline", "Several disciplines needed to deliver end-to-end", "Only managers", "Only testers"], 1, "Mixed skills."),
    q(B, "Escalation paths in a matrix should be?", ["Unclear", "Agreed in advance", "Avoided", "Secret"], 1, "Predictable."),
    q(A, "Organisational structure affects project execution by shaping?", ["Nothing", "Authority, communication paths and resource access", "Code style", "Tool choice"], 1, "Impact."),
  ],
};
