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
    q(A, "Common sources of team conflict?", ["Personality clashes, and nothing else at all", "Priorities, resources, roles, opinions, communication, schedules", "Pay differences between team members, and only that", "Where people sit and which office they work from"], 1, "Many sources."),
    q(A, "Task conflict is about?", ["Clashing personalities on the team", "Ideas and how to do the work", "Salary differences between people", "Holiday clashes in the calendar"], 1, "Content."),
    q(A, "Relationship conflict is about?", ["Disagreement about ideas", "Personal friction", "Disputes about code", "Choice of tools"], 1, "Personal."),
    q(A, "Which conflict can be healthy?", ["Relationship conflict, if it's honest", "Task conflict about ideas, handled respectfully", "Both kinds, in every situation", "Neither kind is ever healthy"], 1, "Debate improves decisions."),
    q(A, "Early sign of brewing conflict?", ["Noticeably more collaboration than usual", "Passive-aggressive comments and withdrawal", "More shared lunches and social chat", "Faster, friendlier code reviews"], 1, "Warning signs."),
    q(A, "Unclear roles often cause?", ["Clearer ownership of the work", "Conflict over ownership and decisions", "Faster delivery as people self-organise", "Nothing noticeable in most teams"], 1, "Ambiguity."),
    q(A, "Cliques forming in a team suggest?", ["A healthy, close-knit culture", "Possible relationship conflict", "Very high performance", "Nothing in particular"], 1, "Division."),
    q(A, "Why address conflict early?", ["It usually resolves itself with time", "It escalates and erodes trust if ignored", "Employment law requires a fast response", "There's no real reason to rush it"], 1, "Small to big."),
    q(A, "Schedule pressure tends to?", ["Reduce conflict in the team", "Increase tension and conflict", "Have no effect on conflict", "Remove conflict entirely"], 1, "Stress."),
    q(A, "Escalations that skip the team lead indicate?", ["An efficient, faster escalation path", "Possible trust or communication breakdown", "A healthy, well-run escalation process", "Nothing in particular about the team"], 1, "Signal."),
    q(B, "The Thomas-Kilmann model has how many modes?", ["3", "5", "4", "7"], 1, "Five modes."),
    q(B, "Collaborating is?", ["A win-lose approach where one side prevails", "Win-win problem-solving meeting both sides' needs", "A lose-lose split where both give up a lot", "Avoiding the issue until it fades away"], 1, "Integrative."),
    q(B, "Competing is?", ["Win-win problem solving with both sides", "Assertive and uncooperative (win-lose)", "Yielding to keep the relationship intact", "Splitting the difference down the middle"], 1, "Forcing."),
    q(B, "When is competing appropriate?", ["Always, as it saves time in meetings", "Emergencies needing fast, decisive action", "Never — it always damages trust", "Minor, low-stakes disagreements"], 1, "Crisis."),
    q(B, "Compromising means?", ["One side gets everything", "Each side gives something up", "Both sides avoid the issue", "One side yields completely"], 1, "Split difference."),
    q(B, "Avoiding is useful when?", ["Always — it keeps the peace", "Emotions are high or the issue is trivial", "Never — every issue needs action", "In emergencies needing a fast call"], 1, "Postpone."),
    q(B, "Accommodating means?", ["Winning the argument outright", "Yielding to keep the relationship", "Avoiding the topic entirely", "Meeting halfway on the issue"], 1, "Give in."),
    q(B, "Which mode usually gives the most lasting resolution?", ["Avoiding the issue", "Collaborating / problem-solving", "Competing to win", "Accommodating the other side"], 1, "Root cause."),
    q(B, "Collaborating requires?", ["Nothing beyond goodwill", "Time, trust and willingness to explore needs", "Formal authority over both parties", "Speed above everything else"], 1, "Investment."),
    q(B, "The two dimensions of the TKI model are?", ["Speed and cost of the outcome", "Assertiveness and cooperativeness", "Power and money held by each side", "Time and scope of the dispute"], 1, "Axes."),
    q(B, "Overusing avoiding leads to?", ["Lasting peace in the team", "Unresolved issues that fester", "Better, calmer decisions", "Nothing in particular"], 1, "Festering."),
    q(B, "Compromise may be suboptimal because?", ["It's always the perfect outcome", "Neither side fully gets what it needs", "It's too slow to be useful", "It's not allowed in most teams"], 1, "Partial."),
    q(C, "Where should a difficult conversation happen?", ["In public", "Privately", "By email", "In the team chat"], 1, "Private."),
    q(C, "Separating people from the problem means?", ["Ignoring the people who are involved", "Focusing on the issue, not personal attacks", "Removing someone from the team quickly", "Avoiding the conversation altogether"], 1, "Getting to Yes."),
    q(C, "Interests vs positions?", ["They mean the same thing", "Positions: what's demanded; interests: why", "Interests are the demands people make", "Neither matters in a negotiation"], 1, "Underlying needs."),
    q(C, "Active listening includes?", ["Interrupting to correct their mistakes quickly", "Paraphrasing, asking questions, acknowledging feelings", "Planning your reply while the other person talks", "Glancing at your phone to keep the meeting on time"], 1, "Understand first."),
    q(C, "'I' statements help because?", ["They're shorter to say", "They state your view without blaming", "They're required in HR meetings", "They're legally safer"], 1, "Less defensive."),
    q(C, "Two engineers disagree on architecture. Good facilitation?", ["Pick the more senior engineer's option", "Agree decision criteria, then score each option", "Put it to a vote of the whole team", "Avoid deciding until it resolves"], 1, "Objective."),
    q(C, "'Disagree and commit' means?", ["Keep arguing until everyone fully agrees", "Once decided, everyone backs it even if they disagreed", "Leave the team if you can't accept the decision", "Ignore the decision quietly and do it your way"], 1, "Move forward."),
    q(C, "Recording a technical decision (e.g. an ADR) helps?", ["Nothing beyond extra paperwork for the team", "Stops relitigating; explains the reasoning", "Delays the work until everyone signs it off", "Hides the reasoning from other teams"], 1, "Record."),
    q(C, "Ending a conflict conversation should include?", ["Nothing formal", "Agreed, concrete next steps", "Who was to blame", "Silence to cool off"], 1, "Action."),
    q(C, "Finding shared goals helps because?", ["It doesn't really help in practice", "It reframes conflict as a shared problem", "It's required by HR in every dispute", "It's faster than formal mediation"], 1, "Common ground."),
    q(C, "Mediation means?", ["Deciding the outcome on their behalf", "A neutral party helps them reach their own deal", "Punishing whoever started the conflict", "Avoiding the issue on their behalf"], 1, "Facilitated."),
    q(C, "Describe behaviour, not character, because?", ["It keeps the feedback shorter and simpler", "Behaviour can change; labels provoke defensiveness", "HR policy requires behaviour-only language", "It's legally safer than describing character"], 1, "Actionable."),
    q(D, "Which issues must go to HR promptly?", ["Arguments about code style and formatting", "Harassment, discrimination, threats, safety, legal breaches", "Debates about tabs versus spaces in the codebase", "Requests for holiday leave over a busy period"], 1, "Escalate."),
    q(D, "An employee reports harassment and asks you to keep it secret. You should?", ["Promise to keep it secret, as they asked", "Explain HR must be told; protect privacy", "Ignore it unless it happens a second time", "Look into it quietly on your own first"], 1, "Duty to act."),
    q(D, "Retaliation against someone who complains is?", ["Allowed if handled discreetly", "Prohibited and often illegal", "Encouraged to deter false claims", "Irrelevant to the TPM's role"], 1, "Protection."),
    q(D, "Documentation of employee issues should be?", ["Emotional, to capture the impact", "Factual, objective and dated", "Absent, to avoid any record", "Based on team gossip"], 1, "Records."),
    q(D, "Should managers investigate serious misconduct alone?", ["Yes", "No — involve HR", "Always", "Only if senior"], 1, "Process."),
    q(D, "Consistency in applying policies matters because?", ["Rules are rules, whatever the case", "Fairness and reduced legal risk", "It's faster to apply the same rule", "There's no real reason for it"], 1, "Equal treatment."),
    q(D, "Team cohesion under stress improves with?", ["Finding someone to blame for the stress", "Clear priorities, fair load, recognition", "Extra overtime so the team catches up", "Staying quiet until the stress passes"], 1, "Practices."),
    q(D, "Retrospectives help with conflict by?", ["Identifying who's to blame", "A safe, regular forum to raise concerns", "Avoiding the hard conversations", "Replacing the role of HR"], 1, "Outlet."),
    q(D, "A team member feels excluded from meetings. First step?", ["Ignore it — the feeling will pass", "Talk privately to understand and address it", "Raise it with the whole team at stand-up", "Escalate it straight to the CEO"], 1, "Listen."),
    q(D, "Employee relations covers?", ["Pay, benefits and pensions, and nothing beyond that", "The employer–employee relationship: conflict, grievances, discipline", "Hiring, recruiting and onboarding new staff, and nothing more", "Training and development programmes for staff, and nothing more"], 1, "Scope."),
    q(D, "A grievance process allows?", ["Nothing beyond informal chats with a manager", "Employees to raise formal complaints handled fairly", "Managers to dismiss people quickly when needed", "Bonuses to be paid to staff on request"], 1, "Formal channel."),
    q(B, "A low-stakes disagreement about meeting times. Suitable mode?", ["Competing to win the argument", "Compromising or accommodating", "Escalating it to HR", "Formal legal action"], 1, "Proportionate."),
    q(C, "Before a mediation, the TPM should?", ["Decide the outcome in advance", "Talk to each party separately first", "Tell the whole team about it", "Skip preparation entirely"], 1, "Prepare."),
    q(A, "Resource scarcity causes conflict because?", ["It doesn't cause conflict", "Teams compete for the same people or budget", "People enjoy competing for resources", "Policy requires competition"], 1, "Competition."),
    q(B, "Forcing a decision repeatedly in non-emergencies erodes?", ["Delivery speed", "Trust and buy-in", "Project costs", "Nothing at all"], 1, "Resentment."),
    q(D, "If a conflict involves potential discrimination, the TPM should?", ["Handle it informally", "Escalate to HR immediately", "Ignore it", "Tell the team"], 1, "Legal risk."),
  ],
};
