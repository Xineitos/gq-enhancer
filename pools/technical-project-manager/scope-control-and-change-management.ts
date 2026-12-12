import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Defining Scope";
const B = "Scope Creep and Gold-Plating";
const C = "Formal Change Control";
const D = "Balancing Stakeholder Requests";

export const pool: TopicPool = {
  kind: "topic",
  subject: "technical-project-manager",
  topicSlug: "scope-control-and-change-management",
  idPrefix: "tpm.scope",
  questions: [
    q(A, "What does a scope statement describe?", ["The team's salaries, roles and reporting lines", "Deliverables, objectives, boundaries, acceptance criteria", "The coding standards and style rules to follow", "The names and contact details of each team member"], 1, "What's in and out."),
    q(A, "Why list items explicitly out of scope?", ["It's filler to make the document longer", "Prevents assumptions and later disputes", "It's required by contract law", "It reduces the amount of work for the team"], 1, "Clear boundaries."),
    q(A, "What is a Work Breakdown Structure (WBS)?", ["A schedule of tasks laid out across the weeks", "A hierarchy breaking deliverables into work packages", "A budget broken down by department and quarter", "A list of project risks ranked by severity"], 1, "Decomposition."),
    q(A, "The WBS 100% rule says?", ["Finish 100% of the work on time", "It holds all the work, and only the work", "No more than 100 tasks in total", "Plan everyone at 100% utilisation"], 1, "Complete scope."),
    q(A, "The lowest level of a WBS is a?", ["Milestone", "Work package", "Sprint", "Epic"], 1, "Estimable unit."),
    q(A, "The scope baseline consists of?", ["The WBS, and nothing else", "Approved scope statement, WBS, WBS dictionary", "The budget and the schedule together", "The risk register and issue log"], 1, "Baseline components."),
    q(A, "A WBS dictionary provides?", ["Definitions of the project's jargon and acronyms", "Details per WBS element (description, owner, criteria)", "Salaries and rates for each of the work packages", "The source code behind each of the elements"], 1, "Element detail."),
    q(A, "Who should approve the scope baseline?", ["Anyone on the delivery team", "The sponsor / key stakeholders", "Only the engineers doing the work", "The vendors supplying components"], 1, "Authority."),
    q(A, "Why decompose work in a WBS?", ["It's bureaucracy that the PMO requires", "Smaller pieces are easier to estimate and track", "Agile frameworks require a WBS for every team", "It's a way to quietly add more scope later"], 1, "Manageability."),
    q(A, "In Agile, the closest equivalent of scope definition is?", ["A Gantt chart of the release", "Product vision plus a prioritised backlog", "A signed contract with the client", "A risk log for the product"], 1, "Backlog."),
    q(A, "Acceptance criteria in a scope statement help?", ["Nothing beyond documentation", "Decide when deliverables are accepted", "Estimate the costs of the work", "Decide which staff to hire"], 1, "Acceptance."),
    q(B, "What is scope creep?", ["Planned, approved changes to the project's scope", "Uncontrolled scope growth, without adjusting time or cost", "Reducing scope so the team can hit a fixed date", "Extra testing added late in the delivery cycle"], 1, "Unmanaged growth."),
    q(B, "How does scope creep usually happen?", ["One big, formally requested change", "Many small, unapproved additions", "Budget cuts in the middle of the project", "Team holidays during busy periods"], 1, "Death by a thousand cuts."),
    q(B, "Gold-plating vs scope creep?", ["They're the same thing under two different names", "Gold-plating: team adds unasked features; creep: requests", "Gold-plating always goes through change control first", "Scope creep is always approved by the sponsor first"], 1, "Source differs."),
    q(B, "Why is gold-plating harmful?", ["It isn't — it delights users and builds goodwill", "It uses budget and adds risk without agreed value", "It always improves the quality of the product", "It's required before the client will sign off"], 1, "Unapproved work."),
    q(B, "A developer adds an extra admin report 'because it was easy'. That's?", ["Good initiative always", "Gold-plating", "Scope baseline", "Change control"], 1, "Unrequested."),
    q(B, "Best defence against scope creep?", ["Saying yes to every request that comes in", "A clear baseline, visible backlog, change process", "Avoiding stakeholders while the team delivers", "Making the sprints longer to absorb requests"], 1, "Discipline."),
    q(B, "'Yes, and here is the impact' is better than?", ["Saying no to every request", "A silent yes that hides the extra work", "Escalating every request upwards", "Writing more documentation"], 1, "Make trade-offs visible."),
    q(B, "Scope creep commonly causes?", ["Delivery ahead of the agreed schedule", "Late delivery, overspend and burnout", "Lower overall costs for the project", "Nothing significant in most projects"], 1, "Consequences."),
    q(B, "A sponsor casually asks a developer for a 'tiny change'. TPM should?", ["Ignore it — it's only a tiny change", "Route it through the backlog or change process", "Let the developer do it quietly this sprint", "Refuse it bluntly in front of the team"], 1, "Visibility."),
    q(B, "Vague scope at the start makes scope creep?", ["Less likely", "More likely", "Impossible", "Irrelevant"], 1, "Ambiguity invites creep."),
    q(C, "First step of formal change control?", ["Implement the change", "Submit a change request", "Update baselines", "Close the project"], 1, "Request."),
    q(C, "What does impact analysis assess?", ["The font and styling of the project documents", "Effects on scope, time, cost, quality, risk, people", "The team's mood and morale after the change", "Salaries and overtime for the delivery team"], 1, "Full impact."),
    q(C, "Who approves significant changes?", ["Any developer on the team", "A Change Control Board or named owner", "The customer's most junior staff", "Nobody — changes just happen"], 1, "Governance."),
    q(C, "Possible outcomes of a change request?", ["Approve, and only approve", "Approve, reject or defer", "Reject, and only reject", "Ignore it until it's raised again"], 1, "Decision options."),
    q(C, "After a change is approved?", ["Nothing further — the approval is enough", "Update baselines and plans; communicate", "Delete the original change request", "Start a brand-new project for the change"], 1, "Keep plans current."),
    q(C, "What is a change log?", ["The code history in Git", "A record of all change requests and outcomes", "The release notes for each version", "The project risk register"], 1, "Audit trail."),
    q(C, "Emergency changes should?", ["Skip documentation entirely", "Take a fast path, but still be documented", "Never be allowed to happen", "Be kept secret from stakeholders"], 1, "Still tracked."),
    q(C, "Why communicate change decisions to stakeholders?", ["It's optional, if time allows", "Everyone affected must know what changed and why", "It's a legal requirement in most cases", "So there's someone to blame later"], 1, "Alignment."),
    q(C, "A change is approved verbally but not recorded. Risk?", ["No real risk at all", "Later disputes about what was agreed", "It's faster, so it's better", "It improves the quality of the work"], 1, "Document."),
    q(C, "Change control in Agile mostly happens through?", ["Change Control Board meetings", "Backlog prioritisation by the PO", "Signed contract amendments", "Updates to the Gantt chart"], 1, "Lightweight."),
    q(C, "Should rejected change requests be kept?", ["No — delete them once the decision is made", "Yes — the log shows what was considered and why", "Only approved ones should ever be kept on file", "Archive them where nobody can see them again"], 1, "History."),
    q(C, "Tracking implementation of approved changes ensures?", ["Nothing in particular", "They're actually delivered as approved", "Faster delivery of every change", "Fewer meetings for the team"], 1, "Follow-through."),
    q(D, "The triple constraint consists of?", ["People, process and the tools used", "Scope, time and cost (with quality)", "Plan, do, check and act cycles", "Risk, issue and change logs"], 1, "Iron triangle."),
    q(D, "If scope increases and the deadline is fixed?", ["Nothing has to change", "Cost, people, quality or scope must give", "Quality improves under pressure", "Risk goes down"], 1, "Something gives."),
    q(D, "A VP adds a feature mid-project. Good TPM response?", ["Accept it silently and absorb the extra work", "Offer options: swap, extend, resource or defer", "Refuse it outright as being out of scope", "Ignore it until the next phase is planned"], 1, "Options."),
    q(D, "Swapping scope means?", ["Adding it without removing anything", "Replacing a lower-priority item with it", "Cancelling the project to restart", "Extending the date to fit it in"], 1, "Trade."),
    q(D, "In Scrum, new requests during a sprint usually?", ["Join the sprint straight away if urgent", "Go to the backlog for later prioritisation", "Get rejected permanently by the team", "Cancel the current sprint to make room"], 1, "Protect the sprint."),
    q(D, "When can a Scrum sprint be cancelled?", ["At any time, by anyone on the team", "By the PO, if the sprint goal is obsolete", "Never — sprints can't be cancelled", "By the team lead, at their discretion"], 1, "Rare."),
    q(D, "Tying requests to business objectives helps?", ["Nothing in particular", "Prioritise objectively; decline low-value work", "Add scope that supports the objectives", "Delay the decision until later"], 1, "Value-driven."),
    q(D, "Deferring a request to phase 2 is?", ["The same as rejecting it outright", "A valid option that keeps current commitments", "A form of gold-plating by the team", "A form of scope creep by stakeholders"], 1, "Defer."),
    q(D, "A stakeholder insists everything is 'must have'. Technique to help?", ["Accept every single item as must-have", "MoSCoW or forced ranking against objectives", "Ignore them until they finally compromise", "Pick the must-haves at random"], 1, "Prioritise."),
    q(D, "Why show cost and schedule impact of a request?", ["To scare them into dropping it", "So deciders can make informed trade-offs", "Because the process requires it", "To delay the request"], 1, "Informed decisions."),
    q(D, "Who decides priority trade-offs in Scrum?", ["Developers", "Product owner", "Scrum master", "QA"], 1, "Backlog ownership."),
    q(D, "A fixed-price contract with changing scope needs?", ["Nothing special", "Formal change orders adjusting price/schedule", "Free extra work to keep the client happy", "Silence until the end"], 1, "Contractual control."),
    q(D, "Quality sits in the middle of the triple constraint because?", ["It's just decoration on the triangle diagram", "Changes to scope, time or cost can affect quality", "Quality is fixed and can never change", "Quality is optional in most projects anyway"], 1, "Interdependence."),
    q(A, "A project charter typically includes?", ["The source code for the product being built", "High-level scope, objectives, sponsor, PM authority", "The test cases written for each of the features", "Salaries and rates for the whole project team"], 1, "Authorises the project."),
    q(B, "Regular backlog reviews with stakeholders help prevent?", ["Testing of the new features", "Hidden scope growth", "Deployments to production", "Releases going out"], 1, "Visibility."),
    q(C, "A change request should include?", ["Only a short title", "What, why, who asked, and urgency", "The code for the change", "The budget, and nothing else"], 1, "Context."),
    q(D, "Saying 'no' to a request is easier when?", ["When you're the most senior person", "When priorities and objectives are agreed", "Never — it's always hard", "When you're new and junior"], 1, "Shared criteria."),
  ],
};
