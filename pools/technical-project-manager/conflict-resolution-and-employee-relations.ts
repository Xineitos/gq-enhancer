import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Sources and Early Signs";
const B = "Conflict-Handling Modes";
const C = "Facilitating Difficult Conversations";
const D = "Employee Relations and Escalation";

export const pool: TopicPool = {
  kind: "topic",
  subject: "technical-project-manager",
  topicSlug: "conflict-resolution-and-employee-relations",
  idPrefix: "tpm.conflict",
  questions: [
    q(A, "Common sources of team conflict?", ["Only personalities", "Priorities, resources, roles, technical opinions, communication and schedules", "Only pay", "Only location"], 1, "Many sources."),
    q(A, "Task conflict is about?", ["Personalities", "Ideas and how to do the work", "Salaries", "Holidays"], 1, "Content."),
    q(A, "Relationship conflict is about?", ["Ideas", "Personal friction", "Code", "Tools"], 1, "Personal."),
    q(A, "Which conflict can be healthy?", ["Relationship", "Task conflict about ideas, when handled respectfully", "Both always", "Neither"], 1, "Debate improves decisions."),
    q(A, "Early sign of brewing conflict?", ["High collaboration", "Passive-aggressive comments and withdrawal", "Shared lunches", "Fast reviews"], 1, "Warning signs."),
    q(A, "Unclear roles often cause?", ["Clarity", "Conflict over ownership and decisions", "Speed", "Nothing"], 1, "Ambiguity."),
    q(A, "Cliques forming in a team suggest?", ["Healthy culture", "Possible relationship conflict", "High performance", "Nothing"], 1, "Division."),
    q(A, "Why address conflict early?", ["It resolves itself", "It escalates and damages trust if ignored", "Required by law", "No reason"], 1, "Small to big."),
    q(A, "Schedule pressure tends to?", ["Reduce conflict", "Increase tension and conflict", "Have no effect", "Remove conflict"], 1, "Stress."),
    q(A, "Escalations that skip the team lead indicate?", ["Efficiency", "Possible trust or communication breakdown", "Good process", "Nothing"], 1, "Signal."),
    q(B, "The Thomas-Kilmann model has how many modes?", ["3", "5", "4", "7"], 1, "Five modes."),
    q(B, "Collaborating is?", ["Win-lose", "Win-win problem-solving that meets both parties' needs", "Lose-lose", "Avoiding"], 1, "Integrative."),
    q(B, "Competing is?", ["Win-win", "Assertive and uncooperative (win-lose)", "Yielding", "Splitting"], 1, "Forcing."),
    q(B, "When is competing appropriate?", ["Always", "Emergencies needing quick, decisive action", "Never", "Minor issues"], 1, "Crisis."),
    q(B, "Compromising means?", ["One wins", "Each side gives something up", "Avoiding", "Accommodating"], 1, "Split difference."),
    q(B, "Avoiding is useful when?", ["Always", "Emotions are high or the issue is trivial", "Never", "In emergencies"], 1, "Postpone."),
    q(B, "Accommodating means?", ["Winning", "Yielding to the other party to preserve the relationship", "Avoiding", "Compromising"], 1, "Give in."),
    q(B, "Which mode usually gives the most lasting resolution?", ["Avoiding", "Collaborating / problem-solving", "Competing", "Accommodating"], 1, "Root cause."),
    q(B, "Collaborating requires?", ["Nothing", "Time, trust and willingness to explore needs", "Authority", "Speed"], 1, "Investment."),
    q(B, "The two dimensions of the TKI model are?", ["Speed and cost", "Assertiveness and cooperativeness", "Power and money", "Time and scope"], 1, "Axes."),
    q(B, "Overusing avoiding leads to?", ["Peace", "Unresolved issues that fester", "Better decisions", "Nothing"], 1, "Festering."),
    q(B, "Compromise may be suboptimal because?", ["It's perfect", "Neither party fully gets what they need", "It's slow", "It's illegal"], 1, "Partial."),
    q(C, "Where should a difficult conversation happen?", ["In public", "Privately", "By email", "In the team chat"], 1, "Private."),
    q(C, "Separating people from the problem means?", ["Ignoring people", "Focusing on the issue, not personal attacks", "Firing", "Avoiding"], 1, "Getting to Yes."),
    q(C, "Interests vs positions?", ["Same", "Positions are what people demand; interests are why they want it", "Interests are demands", "Neither matters"], 1, "Underlying needs."),
    q(C, "Active listening includes?", ["Interrupting", "Paraphrasing, asking questions and acknowledging feelings", "Planning your reply", "Checking your phone"], 1, "Understand first."),
    q(C, "'I' statements help because?", ["Shorter", "They describe your perspective without blaming", "Required", "Legal"], 1, "Less defensive."),
    q(C, "Two engineers disagree on architecture. Good facilitation?", ["Pick the senior one", "Agree decision criteria first, then evaluate options against them", "Vote", "Avoid"], 1, "Objective."),
    q(C, "'Disagree and commit' means?", ["Keep arguing", "Once decided, everyone supports the decision even if they disagreed", "Quit", "Ignore"], 1, "Move forward."),
    q(C, "Recording a technical decision (e.g. an ADR) helps?", ["Nothing", "Prevents relitigating and explains reasoning", "Delays", "Hides"], 1, "Record."),
    q(C, "Ending a conflict conversation should include?", ["Nothing", "Agreed concrete next steps", "Blame", "Silence"], 1, "Action."),
    q(C, "Finding shared goals helps because?", ["It doesn't", "It reframes conflict as a joint problem", "It's required", "It's faster"], 1, "Common ground."),
    q(C, "Mediation means?", ["Deciding for them", "A neutral party helps others reach their own agreement", "Punishing", "Avoiding"], 1, "Facilitated."),
    q(C, "Describe behaviour, not character, because?", ["Shorter", "Behaviour can change; character labels provoke defensiveness", "Required", "Legal"], 1, "Actionable."),
    q(D, "Which issues must go to HR promptly?", ["Code style", "Harassment, discrimination, threats, safety or legal violations", "Tabs vs spaces", "Holiday requests"], 1, "Escalate."),
    q(D, "An employee reports harassment and asks you to keep it secret. You should?", ["Promise secrecy", "Explain you must involve HR, while protecting privacy as much as possible", "Ignore it", "Investigate alone"], 1, "Duty to act."),
    q(D, "Retaliation against someone who complains is?", ["Allowed", "Prohibited and often illegal", "Encouraged", "Irrelevant"], 1, "Protection."),
    q(D, "Documentation of employee issues should be?", ["Emotional", "Factual, objective and dated", "Absent", "Gossip"], 1, "Records."),
    q(D, "Should managers investigate serious misconduct alone?", ["Yes", "No — involve HR", "Always", "Only if senior"], 1, "Process."),
    q(D, "Consistency in applying policies matters because?", ["Rules", "Fairness and reduced legal risk", "Speed", "No reason"], 1, "Equal treatment."),
    q(D, "Team cohesion under stress improves with?", ["Blame", "Clear priorities, fair workload, recognition and safe retros", "Overtime", "Silence"], 1, "Practices."),
    q(D, "Retrospectives help with conflict by?", ["Blaming", "Providing a safe, regular forum to raise concerns", "Avoiding", "Replacing HR"], 1, "Outlet."),
    q(D, "A team member feels excluded from meetings. First step?", ["Ignore", "Talk privately to understand and address it", "Tell the team", "Escalate to the CEO"], 1, "Listen."),
    q(D, "Employee relations covers?", ["Only pay", "The relationship between employer and employees, including conflict, grievances and discipline", "Only hiring", "Only training"], 1, "Scope."),
    q(D, "A grievance process allows?", ["Nothing", "Employees to raise formal complaints that are handled fairly", "Firing", "Bonuses"], 1, "Formal channel."),
    q(B, "A low-stakes disagreement about meeting times. Suitable mode?", ["Competing", "Compromising or accommodating", "Escalating", "Litigation"], 1, "Proportionate."),
    q(C, "Before a mediation, the TPM should?", ["Decide the outcome", "Talk to each party separately to understand perspectives", "Tell everyone", "Skip it"], 1, "Prepare."),
    q(A, "Resource scarcity causes conflict because?", ["It doesn't", "Teams compete for the same people or budget", "It's fun", "It's required"], 1, "Competition."),
    q(B, "Forcing a decision repeatedly in non-emergencies erodes?", ["Speed", "Trust and buy-in", "Costs", "Nothing"], 1, "Resentment."),
    q(D, "If a conflict involves potential discrimination, the TPM should?", ["Handle it informally", "Escalate to HR immediately", "Ignore it", "Tell the team"], 1, "Legal risk."),
  ],
};
