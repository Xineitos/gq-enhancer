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
    q(A, "An internal dependency is?", ["On a vendor", "Within your team or project", "On a regulator", "On another company"], 1, "Inside."),
    q(A, "An external dependency is?", ["Within your team", "On other teams, vendors or regulators", "On yourself", "On a sprint"], 1, "Outside control."),
    q(A, "'You can't test code before it's written' is a?", ["Discretionary", "Mandatory (hard logic) dependency", "External", "Optional"], 1, "Inherent."),
    q(A, "A dependency chosen by preference or best practice is?", ["Mandatory", "Discretionary (soft logic)", "External", "Legal"], 1, "Changeable."),
    q(A, "Which dependencies can be changed to compress a schedule?", ["Mandatory", "Discretionary", "Legal", "None"], 1, "Soft logic."),
    q(A, "Two tasks need the same expert at the same time is a?", ["Technical dependency", "Resource dependency", "Legal dependency", "No dependency"], 1, "Shared resource."),
    q(A, "Service A needs API B to exist is a?", ["Resource", "Technical dependency", "Knowledge", "Legal"], 1, "System."),
    q(A, "A design decision must be made before implementation is a?", ["Resource", "Knowledge/decision dependency", "Hardware", "External"], 1, "Information."),
    q(A, "Why are external dependencies riskier?", ["They aren't", "You don't control the provider's priorities or timeline", "They're cheaper", "They're faster"], 1, "Less control."),
    q(A, "Regulatory approval before launch is?", ["Internal", "External", "Discretionary", "Resource"], 1, "Outside."),
    q(A, "A circular dependency is?", ["Healthy", "A depends on B and B depends on A — must be broken", "Required", "Optional"], 1, "Deadlock."),
    q(B, "Why identify dependencies early?", ["Bureaucracy", "So they're planned instead of discovered when someone is blocked", "Required", "To delay work"], 1, "Proactive."),
    q(B, "A dependency matrix shows?", ["Salaries", "Which deliverables or teams depend on which", "Budgets", "Code"], 1, "Map."),
    q(B, "SAFe PI planning program boards show?", ["Velocity", "Team features and their cross-team dependencies", "Budgets", "Salaries"], 1, "Red strings."),
    q(B, "For each dependency, record?", ["Only name", "Provider, consumer, what's needed, by when, status", "Colour", "Nothing"], 1, "Details."),
    q(B, "Jira issue links like 'blocks/is blocked by' help?", ["Nothing", "Track dependencies in the tool", "Deploy", "Test"], 1, "Visibility."),
    q(B, "A chain of five dependent deliverables across teams is?", ["Low risk", "High risk — any slip cascades", "Ideal", "Irrelevant"], 1, "Fragile."),
    q(B, "Network diagrams help dependency management by?", ["Decoration", "Showing sequences and the critical path", "Payroll", "Hiring"], 1, "Structure."),
    q(B, "Who provides a dependency should?", ["Not be told", "Agree to the need, date and definition of done", "Guess", "Ignore it"], 1, "Commitment."),
    q(B, "Dependencies discovered mid-sprint indicate?", ["Good planning", "Gaps in planning or refinement", "Nothing", "Fast delivery"], 1, "Improve planning."),
    q(C, "An API contract agreed early enables?", ["Nothing", "Consumer and provider to work in parallel", "Skipping tests", "No integration"], 1, "Parallel work."),
    q(C, "Mocks and stubs let consumers?", ["Skip work", "Progress before the provider is finished", "Avoid integration", "Deploy to prod"], 1, "Decoupling."),
    q(C, "Feature flags help coordination by?", ["Adding risk", "Merging and deploying incomplete work safely, enabling it later", "Removing tests", "Nothing"], 1, "Decouple deploy from release."),
    q(C, "Scrum of Scrums is?", ["A party", "A cross-team sync focusing on dependencies and blockers", "A retro", "A demo"], 1, "Coordination."),
    q(C, "When should an at-risk dependency be escalated?", ["Never", "Early, with options", "After the deadline", "Only if asked"], 1, "Escalate early."),
    q(C, "A good escalation includes?", ["Complaints", "Problem, impact, options, recommendation", "Blame", "Nothing"], 1, "Constructive."),
    q(C, "'Done' for a dependency means?", ["Code merged somewhere", "The consumer can actually use it", "Ticket closed", "Demo given"], 1, "Usable."),
    q(C, "Acceptance criteria for a dependency deliverable prevent?", ["Nothing", "Disputes about whether it meets the need", "Testing", "Deployment"], 1, "Clarity."),
    q(C, "The provider team's roadmap doesn't include your need. TPM should?", ["Wait", "Negotiate priority with their lead, escalate if needed, or find alternatives", "Build it secretly", "Give up"], 1, "Influence."),
    q(C, "Regular dependency reviews help?", ["Nothing", "Catch slips early", "Add scope", "Delay"], 1, "Monitoring."),
    q(C, "Contract tests (e.g. Pact) verify?", ["UI", "Provider and consumer agree on API behaviour", "Salaries", "Performance"], 1, "Integration safety."),
    q(D, "What should come first in sequencing?", ["UI polish", "The riskiest and most depended-upon pieces", "Docs", "Easy tasks"], 1, "De-risk early."),
    q(D, "Vertical slices reduce dependencies by?", ["Splitting by layer", "Delivering end-to-end features within one team", "Adding teams", "Removing tests"], 1, "Fewer handoffs."),
    q(D, "Team topologies aligned to products help?", ["Nothing", "Reduce cross-team dependencies", "Add meetings", "Increase handoffs"], 1, "Ownership."),
    q(D, "A cutover runbook contains?", ["Salaries", "Ordered steps, owners, go/no-go checkpoints and rollback", "Code", "Marketing"], 1, "Coordinated release."),
    q(D, "Why include rollback steps?", ["Optional", "To recover safely if the coordinated release fails", "Required by law", "Decoration"], 1, "Safety."),
    q(D, "A database migration requires services to deploy in order. Plan with?", ["Hope", "A sequencing plan/runbook and coordination", "Random order", "Parallel deploys"], 1, "Order matters."),
    q(D, "Minimise dependencies on the critical path because?", ["Style", "Each adds risk of delaying the whole project", "Required", "Cheaper"], 1, "Critical risk."),
    q(D, "Platform self-service reduces dependencies by?", ["Adding tickets", "Letting teams provision what they need without waiting", "Removing platforms", "Hiring"], 1, "Autonomy."),
    q(D, "Backwards compatibility (expand/contract) helps sequencing by?", ["Nothing", "Allowing providers and consumers to deploy independently", "Forcing big-bang", "Adding risk"], 1, "Decouple releases."),
    q(D, "Go/no-go checkpoints in a release plan?", ["Decoration", "Decide whether to proceed at each stage", "Optional", "Only for UI"], 1, "Control."),
    q(D, "Integrating early and often reduces?", ["Nothing", "Late integration surprises", "Code", "Tests"], 1, "Continuous integration."),
    q(A, "Lead time on hardware procurement is a?", ["Internal dependency", "External dependency", "Discretionary dependency", "Not a dependency"], 1, "Vendor."),
    q(B, "Hidden dependencies are often revealed by?", ["Ignoring them", "Walking through the end-to-end flow with all teams", "Coding", "Budgets"], 1, "Collaborative mapping."),
    q(C, "Who owns tracking cross-team dependencies on a programme?", ["Nobody", "Typically the TPM/programme manager", "Only QA", "Vendors"], 1, "TPM role."),
    q(D, "Decoupling via events/messaging can?", ["Increase coupling", "Reduce direct runtime dependencies between services", "Remove testing", "Add lag"], 1, "Async decoupling."),
    q(C, "A provider delivers early but the consumer isn't ready. Issue?", ["None", "Wasted wait or rework if requirements change — align timing", "Ideal", "Required"], 1, "Synchronise."),
    q(B, "RAG status per dependency gives?", ["Nothing", "Quick visibility of at-risk dependencies", "Budgets", "Salaries"], 1, "Status."),
    q(D, "Big-bang releases across many teams are?", ["Low risk", "High risk — prefer incremental where possible", "Required", "Ideal"], 1, "Reduce blast radius."),
    q(A, "Mandatory dependencies are also called?", ["Soft logic", "Hard logic", "Lead", "Lag"], 1, "Inherent."),
  ],
};
