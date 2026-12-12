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
    q(A, "A 'two-way door' decision is?", ["Irreversible — take your time with it", "Reversible — make it quickly", "Illegal without board sign-off", "Unimportant, so skip it"], 1, "Amazon framing."),
    q(A, "A 'one-way door' decision deserves?", ["Speed above everything else", "Careful analysis — it's hard to reverse", "No real thought, just instinct", "Delegation to the newest person"], 1, "Irreversible."),
    q(A, "OODA loop stands for?", ["Own, Organise, Do, Act", "Observe, Orient, Decide, Act", "Open, Order, Deliver, Audit", "None"], 1, "Boyd."),
    q(A, "Cynefin domains?", ["Easy, medium, hard and impossible problems", "Clear, complicated, complex, chaotic (plus confusion)", "Red, amber and green risk levels, plus grey", "Plan, do, check and act, plus a review stage"], 1, "Sense-making."),
    q(A, "In a chaotic situation (Cynefin), first?", ["Analyse the situation deeply first", "Act to stabilise, then sense and respond", "Wait until the picture becomes clear", "Form a committee to study the options"], 1, "Act first."),
    q(A, "Complicated (Cynefin) problems are best handled by?", ["Random action", "Analysis and expert input", "Ignoring", "Best practice only"], 1, "Experts."),
    q(A, "Complex (Cynefin) problems call for?", ["A fixed, detailed plan from the start", "Safe-to-fail experiments (probe, sense, respond)", "Doing nothing until it becomes clear", "Following established best practice"], 1, "Emergent."),
    q(A, "A weighted decision matrix scores options against?", ["Gut feel", "Weighted criteria", "Alphabet", "Cost only"], 1, "Structured."),
    q(A, "Option A: time 4 (weight 0.5), risk 2 (0.5). Score?", ["2", "3", "4", "6"], 1, "4×0.5 + 2×0.5."),
    q(A, "RAPID roles include?", ["Run, Act, Plan, Inform, Deliver", "Recommend, Agree, Perform, Input, Decide", "Review, Approve, Prioritise, Inform, Do", "Request, Assign, Perform, Inspect, Deliver"], 1, "Bain decision roles."),
    q(A, "Why clarify who decides?", ["It's bureaucracy for the PMO", "Prevents stalls and endless debate", "It's a legal requirement", "There's no real reason"], 1, "Decision rights."),
    q(A, "Pre-agreed go/no-go criteria for a launch help because?", ["They don't help in a real crisis", "Pressured decisions become objective and fast", "They're a legal requirement for launches", "They make the decision slower and harder"], 1, "Decide in advance."),
    q(B, "First step in a structured decision?", ["Pick the option that feels best", "Define the decision and its deadline", "Escalate it to leadership", "Put it to a team vote"], 1, "Frame."),
    q(B, "Which option should always be considered?", ["The most expensive", "Do nothing / status quo", "The newest", "The CEO's"], 1, "Baseline."),
    q(B, "Sunk cost fallacy is?", ["Smart budgeting that's based on past history", "Continuing because of past spend, not future value", "Cutting your losses as soon as a project fails", "Saving money by stopping projects early"], 1, "Bias."),
    q(B, "Anchoring bias is?", ["Keeping a team stable under pressure", "Over-relying on the first piece of information", "Working well as a close-knit team", "Careful, step-by-step analysis"], 1, "Bias."),
    q(B, "Groupthink is?", ["Healthy agreement reached after open discussion", "Desire for harmony suppressing critical thinking", "A structured brainstorming session with rules", "Valuing diverse views from across the team"], 1, "Conformity."),
    q(B, "Overconfidence bias leads to?", ["Too much caution about every possible risk", "Underestimating risks and uncertainty", "Better, more realistic plans for delivery", "Nothing in particular for the project"], 1, "Bias."),
    q(B, "How to counter groupthink?", ["Silence anyone who disagrees", "Assign a devil's advocate; invite dissent", "Vote quickly before debate starts", "Let the boss speak first"], 1, "Encourage challenge."),
    q(B, "'Gather just enough data' means?", ["No data at all — trust your instinct", "Enough to decide responsibly, without paralysis", "All possible data before making any decision", "Opinions only, collected from senior people"], 1, "Balance."),
    q(B, "Analysis paralysis is?", ["Good practice for big decisions", "Over-analysing so no decision is made", "Making decisions too quickly", "Delegating every decision"], 1, "Stall."),
    q(B, "Expected value thinking multiplies?", ["Cost multiplied by time", "Outcomes by their probabilities", "Team size by effort", "Risks by their owners"], 1, "Probability-weighted."),
    q(B, "70% chance of +$100k, 30% chance of −$50k. Expected value?", ["$50k", "$55k", "$70k", "$100k"], 1, "70k − 15k."),
    q(B, "'Disagree and commit' prevents?", ["Any decision from being made", "Endless debate after the decision", "Honest feedback from the team", "Escalation to leadership"], 1, "Move forward."),
    q(B, "A pre-mortem before a big decision helps?", ["Nothing in particular for the decision", "Exposing risks by imagining failure", "Delaying the decision until it's safe", "Assigning blame in advance of a failure"], 1, "Prospective hindsight."),
    q(B, "Time pressure tends to increase reliance on?", ["Data", "Heuristics and biases", "Committees", "Documentation"], 1, "Shortcuts."),
    q(B, "Satisficing means?", ["Optimising every option perfectly first", "Taking the first option that meets the criteria", "Avoiding the decision until it's forced", "Putting all the options to a team vote"], 1, "Good enough."),
    q(C, "When should a TPM escalate?", ["Never — a good TPM should solve every problem alone, without help", "When it exceeds authority, spans teams/budgets, or carries legal/ethical risk", "For every single decision, however small, just to be safe and covered", "Only at the end of the project, in the closure report to the sponsor"], 1, "Criteria."),
    q(C, "Escalation is?", ["A sign of failure by the TPM", "A normal tool — late escalation is the failure", "Unprofessional in most organisations", "Always rare and best avoided"], 1, "Mindset."),
    q(C, "A good escalation brings?", ["Only the problem itself, kept brief", "Problem, impact, options, recommendation", "Who's to blame for the problem arising", "Strong emotion, to show how urgent it is"], 1, "Ready to decide."),
    q(C, "Escalation paths and thresholds should be?", ["Improvised", "Defined in advance", "Secret", "Avoided"], 1, "Predictable."),
    q(C, "A security vulnerability is found days before launch. Escalate?", ["No — the team can patch it quietly", "Yes — the risk exceeds one team's authority", "Only after the launch has happened", "Only if it becomes public"], 1, "High risk."),
    q(C, "Escalating too often without trying options first?", ["Is ideal", "Erodes credibility", "Is required", "Builds trust"], 1, "Balance."),
    q(C, "Escalating early gives leaders?", ["More stress for leadership", "More options and time to act", "Less information to work with", "Nothing useful"], 1, "Time."),
    q(C, "Who should know before you escalate over someone's head?", ["Nobody — escalate straight away", "The person involved, where appropriate", "The whole company, for transparency", "The customers who might be affected"], 1, "Respect."),
    q(D, "Communicating a decision should include?", ["Only the decision itself, kept short", "Decision, reasoning, alternatives, owner, next steps", "Who's to blame for the problem behind it", "Nothing — people will find out over time"], 1, "Complete."),
    q(D, "Why document decisions (decision log/ADR)?", ["It's bureaucracy required by the PMO", "So it isn't relitigated and reasoning is kept", "It's only needed for legal and audit reasons", "There's no real reason beyond tidiness"], 1, "Memory."),
    q(D, "In an incident, decisions should come from?", ["Everyone at once, in parallel", "A single incident commander", "The newest person on call", "A vote among responders"], 1, "Clear command."),
    q(D, "Acknowledging concerns when announcing a decision?", ["A sign of weakness from the decision-maker", "Buy-in, even from those who disagreed", "Unnecessary once the decision is made", "Risky, as it tends to reopen the debate"], 1, "Respect."),
    q(D, "Setting a point to revisit a decision?", ["A sign of indecision from leadership", "Room to correct course if new information emerges", "A waste of everyone's time and attention", "Not allowed once a decision has been made"], 1, "Adaptive."),
    q(D, "Who should be told about a decision?", ["Only the team", "Everyone affected", "Nobody", "Only executives"], 1, "Impact-based."),
    q(D, "Communicating a reversal of a decision should?", ["Hide it", "Explain what changed and why", "Blame someone", "Pretend nothing changed"], 1, "Transparency."),
    q(A, "Most decisions in software are?", ["One-way doors", "Two-way doors — reversible", "Illegal without approval", "Irrelevant to delivery"], 1, "Bias to action."),
    q(B, "A rollback plan makes a launch decision?", ["Riskier, as it adds steps", "More reversible and safer", "Irrelevant to the decision", "Slower to execute"], 1, "Reversibility."),
    q(B, "Evaluating trade-offs means?", ["Finding the one perfect option for everyone", "Weighing what you gain vs what you give up", "Avoiding having to choose between options", "Putting the options to a vote of the team"], 1, "Trade-offs."),
    q(A, "Consensus decision-making is best when?", ["In emergencies that need a fast decision", "When buy-in is critical and time allows", "Always, for every decision, large or small", "Never — consensus is always too slow"], 1, "Context."),
    q(C, "Ethical concerns about a decision should be?", ["Ignored if the deadline is close", "Raised and escalated", "Hidden to avoid conflict", "Delayed until after launch"], 1, "Integrity."),
    q(D, "Decision fatigue affects?", ["Nobody who's experienced in their role", "The quality of decisions late in long sessions", "Only the junior members of the team", "Only the executives running the meeting"], 1, "Timing."),
    q(B, "Reversible decisions delayed too long cost?", ["Nothing — reversible means safe", "Momentum and opportunity", "Money, and nothing else", "Legal fees"], 1, "Speed matters."),
    q(A, "Eisenhower matrix separates tasks by?", ["Cost and time", "Urgency and importance", "Owner and team", "Risk and issue"], 1, "Prioritisation."),
  ],
};
