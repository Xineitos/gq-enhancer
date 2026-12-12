import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Types of Dependencies";
const B = "Mapping Dependencies";
const C = "Coordinating Handoffs";
const D = "Sequencing Interdependent Work";

export const pool: TopicPool = {
  kind: "topic",
  subject: "technical-project-manager",
  topicSlug: "dependency-coordination-and-sequencing",
  idPrefix: "tpm.dep",
  questions: [
    q(A, "An internal dependency is?", ["On an outside vendor", "Within your team or project", "On a regulator's approval", "On another company"], 1, "Inside."),
    q(A, "An external dependency is?", ["Within your own team or squad", "On other teams, vendors or regulators", "On yourself, as the project manager", "Within a single sprint's work"], 1, "Outside control."),
    q(A, "'You can't test code before it's written' is a?", ["A discretionary (soft) dependency", "A mandatory (hard logic) dependency", "An external dependency on a vendor", "An optional, best-practice dependency"], 1, "Inherent."),
    q(A, "A dependency chosen by preference or best practice is?", ["A mandatory, hard-logic dependency", "A discretionary (soft logic) dependency", "An external dependency on a vendor", "A legal or regulatory dependency"], 1, "Changeable."),
    q(A, "Which dependencies can be changed to compress a schedule?", ["Mandatory", "Discretionary", "Legal", "None"], 1, "Soft logic."),
    q(A, "Two tasks need the same expert at the same time is a?", ["Technical dependency", "Resource dependency", "Legal dependency", "No dependency"], 1, "Shared resource."),
    q(A, "Service A needs API B to exist is a?", ["A resource dependency", "A technical dependency", "A knowledge dependency", "A legal dependency"], 1, "System."),
    q(A, "A design decision must be made before implementation is a?", ["A resource dependency on staff", "A knowledge/decision dependency", "A hardware dependency on kit", "An external dependency on a vendor"], 1, "Information."),
    q(A, "Why are external dependencies riskier?", ["They aren't riskier than internal ones", "You don't control the provider's timeline", "They're cheaper, so they get less testing", "They're faster, so they get less tracking"], 1, "Less control."),
    q(A, "Regulatory approval before launch is?", ["Internal", "External", "Discretionary", "Resource"], 1, "Outside."),
    q(A, "A circular dependency is?", ["A healthy two-way relationship", "A depends on B and B on A — must be broken", "A required pattern in microservices", "An optional, low-risk link"], 1, "Deadlock."),
    q(B, "Why identify dependencies early?", ["It's bureaucracy required by the PMO", "So they're planned, not found when blocked", "It's required by every methodology", "To delay the start of the work safely"], 1, "Proactive."),
    q(B, "A dependency matrix shows?", ["Salaries and grades across the teams", "Which deliverables or teams depend on which", "Budgets and spend for each of the teams", "The code that each team owns and maintains"], 1, "Map."),
    q(B, "SAFe PI planning program boards show?", ["The velocity of each team per sprint", "Team features and cross-team dependencies", "Budgets and spend for each programme", "Salaries and grades for each team"], 1, "Red strings."),
    q(B, "For each dependency, record?", ["Only its name, for the board", "Provider, consumer, need, due date, status", "A colour for the programme board", "Nothing — just track the blockers"], 1, "Details."),
    q(B, "Jira issue links like 'blocks/is blocked by' help?", ["Nothing beyond labelling", "Track dependencies in the tool", "Deploy the dependent work", "Test the dependent work"], 1, "Visibility."),
    q(B, "A chain of five dependent deliverables across teams is?", ["Low risk, if teams are senior", "High risk — any slip cascades", "The ideal way to sequence work", "Irrelevant to the schedule"], 1, "Fragile."),
    q(B, "Network diagrams help dependency management by?", ["They're just decoration in the plan", "They show sequences and the critical path", "They support payroll and cost planning", "They help with hiring and staffing decisions"], 1, "Structure."),
    q(B, "Who provides a dependency should?", ["Not be told until it's needed", "Agree the need, the date and 'done'", "Guess what the consumer wants", "Ignore it if they're busy"], 1, "Commitment."),
    q(B, "Dependencies discovered mid-sprint indicate?", ["Very good, flexible planning", "Gaps in planning or refinement", "Nothing in particular to worry about", "Fast delivery by the teams"], 1, "Improve planning."),
    q(C, "An API contract agreed early enables?", ["Nothing in particular for the teams", "Consumer and provider work in parallel", "Skipping the integration tests entirely", "No need for integration at all"], 1, "Parallel work."),
    q(C, "Mocks and stubs let consumers?", ["Skip their part of the work", "Progress before the provider is done", "Avoid integration entirely", "Deploy straight to production"], 1, "Decoupling."),
    q(C, "Feature flags help coordination by?", ["Adding more risk to each release", "Merging unfinished work safely; enabling later", "Removing the need for automated tests", "Nothing in particular for coordination"], 1, "Decouple deploy from release."),
    q(C, "Scrum of Scrums is?", ["A social event for several teams", "A cross-team sync on dependencies and blockers", "A retrospective run across several teams", "A combined sprint demo for stakeholders"], 1, "Coordination."),
    q(C, "When should an at-risk dependency be escalated?", ["Never", "Early, with options", "After the deadline", "Only if asked"], 1, "Escalate early."),
    q(C, "A good escalation includes?", ["Complaints about the other team", "Problem, impact, options, recommendation", "Who's to blame for the delay", "Nothing beyond the ticket link"], 1, "Constructive."),
    q(C, "'Done' for a dependency means?", ["Code merged into some branch", "The consumer can actually use it", "The ticket is closed", "A demo has been given"], 1, "Usable."),
    q(C, "Acceptance criteria for a dependency deliverable prevent?", ["Nothing in particular for the teams", "Disputes over whether it meets the need", "The need for testing the deliverable", "Deployment of the deliverable to prod"], 1, "Clarity."),
    q(C, "The provider team's roadmap doesn't include your need. TPM should?", ["Wait for their next quarterly roadmap update", "Negotiate priority, escalate if needed, or find alternatives", "Build it secretly inside your own team's codebase", "Give up and drop the dependent feature entirely"], 1, "Influence."),
    q(C, "Regular dependency reviews help?", ["Nothing", "Catch slips early", "Add scope", "Delay"], 1, "Monitoring."),
    q(C, "Contract tests (e.g. Pact) verify?", ["The UI matches the approved designs", "Provider and consumer agree on API behaviour", "Salaries match the agreed pay bands", "Performance meets the agreed SLA"], 1, "Integration safety."),
    q(D, "What should come first in sequencing?", ["UI polish and visual styling", "The riskiest, most depended-on pieces", "Documentation for the end users", "The easiest tasks, for momentum"], 1, "De-risk early."),
    q(D, "Vertical slices reduce dependencies by?", ["Splitting the work by technical layer", "Delivering end-to-end features within one team", "Adding more teams to share the work", "Removing tests from the delivery pipeline"], 1, "Fewer handoffs."),
    q(D, "Team topologies aligned to products help?", ["Nothing in particular", "Fewer cross-team dependencies", "More meetings between teams", "More handoffs between teams"], 1, "Ownership."),
    q(D, "A cutover runbook contains?", ["Salaries and overtime for the cutover team", "Ordered steps, owners, go/no-go points, rollback", "The full source code that's being released", "The marketing plan and comms for launch"], 1, "Coordinated release."),
    q(D, "Why include rollback steps?", ["It's optional for most releases", "To recover safely if the release fails", "It's a legal requirement", "It's decoration in the plan"], 1, "Safety."),
    q(D, "A database migration requires services to deploy in order. Plan with?", ["Hope that it all goes in the right order", "A sequencing plan/runbook and coordination", "Deploy the services in a random order", "Deploy all of the services in parallel"], 1, "Order matters."),
    q(D, "Minimise dependencies on the critical path because?", ["It's a style preference", "Each one can delay the whole project", "The methodology requires it", "It makes the project cheaper"], 1, "Critical risk."),
    q(D, "Platform self-service reduces dependencies by?", ["Adding more tickets to the platform queue", "Teams provision what they need without waiting", "Removing the platform team altogether", "Hiring more platform engineers to help"], 1, "Autonomy."),
    q(D, "Backwards compatibility (expand/contract) helps sequencing by?", ["Nothing in particular for sequencing", "Providers and consumers deploy independently", "It forces a single big-bang release", "It adds extra risk to every deploy"], 1, "Decouple releases."),
    q(D, "Go/no-go checkpoints in a release plan?", ["Decoration on the release plan", "Deciding whether to proceed at each stage", "Optional extras for small releases", "Only for UI changes"], 1, "Control."),
    q(D, "Integrating early and often reduces?", ["Nothing in particular", "Late integration surprises", "The amount of code", "The number of tests"], 1, "Continuous integration."),
    q(A, "Lead time on hardware procurement is a?", ["Internal dependency", "External dependency", "Discretionary dependency", "Not a dependency"], 1, "Vendor."),
    q(B, "Hidden dependencies are often revealed by?", ["Ignoring them until they finally appear", "Walking the end-to-end flow with all teams", "Writing more code, faster, to find them", "Reviewing the budgets for each team"], 1, "Collaborative mapping."),
    q(C, "Who owns tracking cross-team dependencies on a programme?", ["Nobody in particular on the programme", "Typically the TPM / programme manager", "Only the QA team running the tests", "The vendors involved in delivery"], 1, "TPM role."),
    q(D, "Decoupling via events/messaging can?", ["Increase coupling between all the services", "Cut direct runtime dependencies between services", "Remove the need for integration testing", "Add lag to every call between services"], 1, "Async decoupling."),
    q(C, "A provider delivers early but the consumer isn't ready. Issue?", ["None — delivering early is always better", "Waiting or rework if needs change — align timing", "It's the ideal outcome for every programme", "It's required by the programme plan"], 1, "Synchronise."),
    q(B, "RAG status per dependency gives?", ["Nothing useful for the programme", "Quick visibility of at-risk dependencies", "The budget allocated for each one", "Salaries for each team involved"], 1, "Status."),
    q(D, "Big-bang releases across many teams are?", ["Low risk, if planned well", "High risk — prefer incremental", "Required for programmes", "The ideal approach"], 1, "Reduce blast radius."),
    q(A, "Mandatory dependencies are also called?", ["Soft logic", "Hard logic", "Lead", "Lag"], 1, "Inherent."),
  ],
};
