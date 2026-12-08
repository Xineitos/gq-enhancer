import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Decision Frameworks";
const B = "Evaluating Trade-offs Under Uncertainty";
const C = "When to Escalate";
const D = "Communicating Decisions";

export const pool: TopicPool = {
  kind: "topic",
  subject: "technical-project-manager",
  topicSlug: "critical-decision-making-under-pressure",
  idPrefix: "tpm.decide",
  questions: [
    q(A, "A 'two-way door' decision is?", ["Irreversible", "Reversible — make it quickly", "Illegal", "Unimportant"], 1, "Amazon framing."),
    q(A, "A 'one-way door' decision deserves?", ["Speed", "Careful analysis — it's hard to reverse", "No thought", "Delegation always"], 1, "Irreversible."),
    q(A, "OODA loop stands for?", ["Own, Organise, Do, Act", "Observe, Orient, Decide, Act", "Open, Order, Deliver, Audit", "None"], 1, "Boyd."),
    q(A, "Cynefin domains?", ["Easy, hard", "Clear, complicated, complex, chaotic (plus confusion)", "Red, green", "Plan, do"], 1, "Sense-making."),
    q(A, "In a chaotic situation (Cynefin), first?", ["Analyse deeply", "Act to stabilise, then sense and respond", "Wait", "Form a committee"], 1, "Act first."),
    q(A, "Complicated (Cynefin) problems are best handled by?", ["Random action", "Analysis and expert input", "Ignoring", "Best practice only"], 1, "Experts."),
    q(A, "Complex (Cynefin) problems call for?", ["Fixed plans", "Safe-to-fail experiments (probe, sense, respond)", "Doing nothing", "Best practice"], 1, "Emergent."),
    q(A, "A weighted decision matrix scores options against?", ["Gut feel", "Weighted criteria", "Alphabet", "Cost only"], 1, "Structured."),
    q(A, "Option A: time 4 (weight 0.5), risk 2 (0.5). Score?", ["2", "3", "4", "6"], 1, "4×0.5 + 2×0.5."),
    q(A, "RAPID roles include?", ["Run, Act, Plan", "Recommend, Agree, Perform, Input, Decide", "Review, Approve", "None"], 1, "Bain decision roles."),
    q(A, "Why clarify who decides?", ["Bureaucracy", "Prevents stalls and endless debate", "Legal", "No reason"], 1, "Decision rights."),
    q(A, "Pre-agreed go/no-go criteria for a launch help because?", ["They don't", "Decisions under pressure become objective and fast", "Legal", "Slower"], 1, "Decide in advance."),
    q(B, "First step in a structured decision?", ["Pick an option", "Define the decision and its deadline", "Escalate", "Vote"], 1, "Frame."),
    q(B, "Which option should always be considered?", ["The most expensive", "Do nothing / status quo", "The newest", "The CEO's"], 1, "Baseline."),
    q(B, "Sunk cost fallacy is?", ["Smart budgeting", "Continuing because of past investment rather than future value", "Cutting losses", "Saving money"], 1, "Bias."),
    q(B, "Anchoring bias is?", ["Stability", "Over-relying on the first piece of information", "Teamwork", "Analysis"], 1, "Bias."),
    q(B, "Groupthink is?", ["Healthy agreement", "Desire for harmony suppressing critical thinking", "Brainstorming", "Diversity"], 1, "Conformity."),
    q(B, "Overconfidence bias leads to?", ["Caution", "Underestimating risks and uncertainty", "Better plans", "Nothing"], 1, "Bias."),
    q(B, "How to counter groupthink?", ["Silence dissent", "Assign a devil's advocate and invite dissent", "Vote quickly", "Let the boss speak first"], 1, "Encourage challenge."),
    q(B, "'Gather just enough data' means?", ["No data", "Enough to decide responsibly, without analysis paralysis", "All possible data", "Only opinions"], 1, "Balance."),
    q(B, "Analysis paralysis is?", ["Good practice", "Over-analysing so no decision gets made", "Fast decisions", "Delegation"], 1, "Stall."),
    q(B, "Expected value thinking multiplies?", ["Cost by time", "Outcomes by their probabilities", "Team size", "Risks by owners"], 1, "Probability-weighted."),
    q(B, "70% chance of +$100k, 30% chance of −$50k. Expected value?", ["$50k", "$55k", "$70k", "$100k"], 1, "70k − 15k."),
    q(B, "'Disagree and commit' prevents?", ["Decisions", "Endless debate after a decision is made", "Feedback", "Escalation"], 1, "Move forward."),
    q(B, "A pre-mortem before a big decision helps?", ["Nothing", "Expose risks by imagining failure", "Delay", "Assign blame"], 1, "Prospective hindsight."),
    q(B, "Time pressure tends to increase reliance on?", ["Data", "Heuristics and biases", "Committees", "Documentation"], 1, "Shortcuts."),
    q(B, "Satisficing means?", ["Optimising perfectly", "Choosing the first option that meets criteria", "Avoiding decisions", "Voting"], 1, "Good enough."),
    q(C, "When should a TPM escalate?", ["Never", "When decisions exceed authority, cross teams/budgets significantly, involve legal/ethical risk, or options are exhausted", "For every decision", "Only at project end"], 1, "Criteria."),
    q(C, "Escalation is?", ["Failure", "A normal tool — late escalation is the failure", "Unprofessional", "Rare always"], 1, "Mindset."),
    q(C, "A good escalation brings?", ["Only the problem", "Problem, impact, options and a recommendation", "Blame", "Emotion"], 1, "Ready to decide."),
    q(C, "Escalation paths and thresholds should be?", ["Improvised", "Defined in advance", "Secret", "Avoided"], 1, "Predictable."),
    q(C, "A security vulnerability is found days before launch. Escalate?", ["No", "Yes — security risk exceeds a single team's authority", "Only after launch", "Only if public"], 1, "High risk."),
    q(C, "Escalating too often without trying options first?", ["Is ideal", "Erodes credibility", "Is required", "Builds trust"], 1, "Balance."),
    q(C, "Escalating early gives leaders?", ["More stress", "More options and time to act", "Less information", "Nothing"], 1, "Time."),
    q(C, "Who should know before you escalate over someone's head?", ["Nobody", "The person involved, where appropriate", "The whole company", "Customers"], 1, "Respect."),
    q(D, "Communicating a decision should include?", ["Only the decision", "Decision, reasoning, alternatives considered, owner and next steps", "Blame", "Nothing"], 1, "Complete."),
    q(D, "Why document decisions (decision log/ADR)?", ["Bureaucracy", "So they aren't relitigated and reasoning is preserved", "Legal only", "No reason"], 1, "Memory."),
    q(D, "In an incident, decisions should come from?", ["Everyone at once", "A single incident commander", "The newest person", "A vote"], 1, "Clear command."),
    q(D, "Acknowledging concerns when announcing a decision?", ["Weak", "Builds buy-in even among those who disagreed", "Unnecessary", "Risky"], 1, "Respect."),
    q(D, "Setting a point to revisit a decision?", ["Indecisive", "Allows correction if new information emerges", "Wasteful", "Illegal"], 1, "Adaptive."),
    q(D, "Who should be told about a decision?", ["Only the team", "Everyone affected", "Nobody", "Only executives"], 1, "Impact-based."),
    q(D, "Communicating a reversal of a decision should?", ["Hide it", "Explain what changed and why", "Blame someone", "Pretend nothing changed"], 1, "Transparency."),
    q(A, "Most decisions in software are?", ["One-way doors", "Two-way doors — reversible", "Illegal", "Irrelevant"], 1, "Bias to action."),
    q(B, "A rollback plan makes a launch decision?", ["Riskier", "More reversible and safer", "Irrelevant", "Slower"], 1, "Reversibility."),
    q(B, "Evaluating trade-offs means?", ["Finding a perfect option", "Weighing what you gain vs what you give up", "Avoiding choice", "Voting"], 1, "Trade-offs."),
    q(A, "Consensus decision-making is best when?", ["Emergencies", "Buy-in is critical and time allows", "Always", "Never"], 1, "Context."),
    q(C, "Ethical concerns about a decision should be?", ["Ignored", "Raised and escalated", "Hidden", "Delayed"], 1, "Integrity."),
    q(D, "Decision fatigue affects?", ["Nobody", "Quality of decisions made late in long sessions", "Only juniors", "Only executives"], 1, "Timing."),
    q(B, "Reversible decisions delayed too long cost?", ["Nothing", "Momentum and opportunity", "Money only", "Legal fees"], 1, "Speed matters."),
    q(A, "Eisenhower matrix separates tasks by?", ["Cost and time", "Urgency and importance", "Owner and team", "Risk and issue"], 1, "Prioritisation."),
  ],
};
