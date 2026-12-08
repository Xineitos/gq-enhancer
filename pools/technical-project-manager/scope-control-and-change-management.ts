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
    q(A, "What does a scope statement describe?", ["Salaries", "Deliverables, objectives, boundaries, acceptance criteria, constraints and assumptions", "Code style", "Team names"], 1, "What's in and out."),
    q(A, "Why list items explicitly out of scope?", ["Filler", "Prevents assumptions and later disputes", "Required by law", "To reduce work"], 1, "Clear boundaries."),
    q(A, "What is a Work Breakdown Structure (WBS)?", ["A schedule", "A hierarchical decomposition of deliverables into work packages", "A budget", "A risk list"], 1, "Decomposition."),
    q(A, "The WBS 100% rule says?", ["Finish 100% on time", "The WBS includes all the work and only the work", "100 tasks maximum", "100% utilisation"], 1, "Complete scope."),
    q(A, "The lowest level of a WBS is a?", ["Milestone", "Work package", "Sprint", "Epic"], 1, "Estimable unit."),
    q(A, "The scope baseline consists of?", ["Only the WBS", "Approved scope statement, WBS and WBS dictionary", "Budget and schedule", "Risk register"], 1, "Baseline components."),
    q(A, "A WBS dictionary provides?", ["Definitions of words", "Details for each WBS element (description, owner, criteria)", "Salaries", "Code"], 1, "Element detail."),
    q(A, "Who should approve the scope baseline?", ["Anyone", "The sponsor/key stakeholders", "Only engineers", "Vendors"], 1, "Authority."),
    q(A, "Why decompose work in a WBS?", ["Bureaucracy", "Smaller pieces are easier to estimate, assign and track", "Required by Agile", "To add scope"], 1, "Manageability."),
    q(A, "In Agile, the closest equivalent of scope definition is?", ["Gantt chart", "Product vision plus a prioritised product backlog", "Contract", "Risk log"], 1, "Backlog."),
    q(A, "Acceptance criteria in a scope statement help?", ["Nothing", "Determine when deliverables are accepted", "Estimate costs", "Hire staff"], 1, "Acceptance."),
    q(B, "What is scope creep?", ["Planned scope changes", "Uncontrolled growth in scope without adjusting time, cost or resources", "Reducing scope", "Testing"], 1, "Unmanaged growth."),
    q(B, "How does scope creep usually happen?", ["One big change", "Many small, unapproved additions", "Budget cuts", "Holidays"], 1, "Death by a thousand cuts."),
    q(B, "Gold-plating vs scope creep?", ["Same", "Gold-plating is the team adding unrequested features; creep usually comes from requests", "Gold-plating is approved", "Creep is approved"], 1, "Source differs."),
    q(B, "Why is gold-plating harmful?", ["It isn't", "It consumes budget and adds risk without agreed value", "It improves quality", "Required"], 1, "Unapproved work."),
    q(B, "A developer adds an extra admin report 'because it was easy'. That's?", ["Good initiative always", "Gold-plating", "Scope baseline", "Change control"], 1, "Unrequested."),
    q(B, "Best defence against scope creep?", ["Saying yes to everything", "A clear baseline, visible backlog and change process", "Ignoring stakeholders", "Longer sprints"], 1, "Discipline."),
    q(B, "'Yes, and here is the impact' is better than?", ["Saying no", "A silent yes that absorbs work invisibly", "Escalating", "Documentation"], 1, "Make trade-offs visible."),
    q(B, "Scope creep commonly causes?", ["Early delivery", "Late delivery, budget overruns and burnout", "Lower costs", "Nothing"], 1, "Consequences."),
    q(B, "A sponsor casually asks a developer for a 'tiny change'. TPM should?", ["Ignore it", "Route it through the backlog or change process", "Have the dev do it quietly", "Refuse rudely"], 1, "Visibility."),
    q(B, "Vague scope at the start makes scope creep?", ["Less likely", "More likely", "Impossible", "Irrelevant"], 1, "Ambiguity invites creep."),
    q(C, "First step of formal change control?", ["Implement the change", "Submit a change request", "Update baselines", "Close the project"], 1, "Request."),
    q(C, "What does impact analysis assess?", ["Font choice", "Effects on scope, schedule, cost, quality, risk and resources", "Team mood", "Salaries"], 1, "Full impact."),
    q(C, "Who approves significant changes?", ["Any developer", "A Change Control Board or designated owner", "The customer's intern", "Nobody"], 1, "Governance."),
    q(C, "Possible outcomes of a change request?", ["Only approve", "Approve, reject or defer", "Only reject", "Ignore"], 1, "Decision options."),
    q(C, "After a change is approved?", ["Nothing", "Update baselines and plans, then communicate", "Delete the request", "Start a new project"], 1, "Keep plans current."),
    q(C, "What is a change log?", ["Code history", "A record of all change requests and their outcomes", "Release notes", "Risk register"], 1, "Audit trail."),
    q(C, "Emergency changes should?", ["Skip documentation forever", "Use an expedited path but still be documented", "Never happen", "Be secret"], 1, "Still tracked."),
    q(C, "Why communicate change decisions to stakeholders?", ["Optional", "Everyone affected must know what changed and why", "Required by law", "To blame"], 1, "Alignment."),
    q(C, "A change is approved verbally but not recorded. Risk?", ["None", "Disputes later about what was agreed", "Faster", "Better quality"], 1, "Document."),
    q(C, "Change control in Agile mostly happens through?", ["CCB meetings", "Backlog prioritisation by the product owner", "Contracts", "Gantt charts"], 1, "Lightweight."),
    q(C, "Should rejected change requests be kept?", ["No", "Yes — the log shows what was considered and why it was rejected", "Only approved", "Delete them"], 1, "History."),
    q(C, "Tracking implementation of approved changes ensures?", ["Nothing", "They're actually delivered as approved", "Faster", "Fewer meetings"], 1, "Follow-through."),
    q(D, "The triple constraint consists of?", ["People, process, tools", "Scope, time and cost (with quality)", "Plan, do, check", "Risk, issue, change"], 1, "Iron triangle."),
    q(D, "If scope increases and the deadline is fixed?", ["Nothing changes", "Cost/resources or quality must change, or scope traded", "Quality improves", "Risk drops"], 1, "Something gives."),
    q(D, "A VP adds a feature mid-project. Good TPM response?", ["Accept silently", "Present options: swap, extend date, add resources, or defer", "Refuse", "Ignore"], 1, "Options."),
    q(D, "Swapping scope means?", ["Adding without removing", "Replacing a lower-priority item with the new request", "Cancelling the project", "Extending the date"], 1, "Trade."),
    q(D, "In Scrum, new requests during a sprint usually?", ["Enter the sprint immediately", "Go to the product backlog for future prioritisation", "Are rejected forever", "Cancel the sprint"], 1, "Protect the sprint."),
    q(D, "When can a Scrum sprint be cancelled?", ["Anytime by anyone", "By the product owner if the sprint goal becomes obsolete", "Never", "By the team lead"], 1, "Rare."),
    q(D, "Tying requests to business objectives helps?", ["Nothing", "Prioritise objectively and say no to low-value work", "Add scope", "Delay"], 1, "Value-driven."),
    q(D, "Deferring a request to phase 2 is?", ["Rejecting it", "A valid option that preserves current commitments", "Gold-plating", "Scope creep"], 1, "Defer."),
    q(D, "A stakeholder insists everything is 'must have'. Technique to help?", ["Accept all", "MoSCoW or forced ranking against objectives", "Ignore them", "Random selection"], 1, "Prioritise."),
    q(D, "Why show cost and schedule impact of a request?", ["To scare", "So decision-makers can make informed trade-offs", "Required", "To delay"], 1, "Informed decisions."),
    q(D, "Who decides priority trade-offs in Scrum?", ["Developers", "Product owner", "Scrum master", "QA"], 1, "Backlog ownership."),
    q(D, "A fixed-price contract with changing scope needs?", ["Nothing", "Formal change orders with agreed price/schedule adjustments", "Free extra work", "Silence"], 1, "Contractual control."),
    q(D, "Quality sits in the middle of the triple constraint because?", ["Decoration", "Changes to scope, time or cost can affect quality", "It's fixed", "It's optional"], 1, "Interdependence."),
    q(A, "A project charter typically includes?", ["Code", "High-level scope, objectives, sponsor and authority for the PM", "Test cases", "Salaries"], 1, "Authorises the project."),
    q(B, "Regular backlog reviews with stakeholders help prevent?", ["Testing", "Hidden scope growth", "Deployment", "Releases"], 1, "Visibility."),
    q(C, "A change request should include?", ["Only a title", "What, why, who requested it, and urgency", "Code", "Budget only"], 1, "Context."),
    q(D, "Saying 'no' to a request is easier when?", ["You're senior", "Priorities and objectives are clear and agreed", "Never", "You're junior"], 1, "Shared criteria."),
  ],
};
