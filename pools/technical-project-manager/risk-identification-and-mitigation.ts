import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Identifying Risks";
const B = "Assessing Risks";
const C = "Response Strategies";
const D = "Monitoring and Communicating";

export const pool: TopicPool = {
  kind: "topic",
  subject: "technical-project-manager",
  topicSlug: "risk-identification-and-mitigation",
  idPrefix: "tpm.risk",
  questions: [
    q(A, "What is a pre-mortem?", ["A post-project review", "Imagining the project failed and asking why, before it starts", "A budget review", "A code review"], 1, "Prospective hindsight."),
    q(A, "Good risk statement format?", ["Bad things may happen", "Cause → event → effect", "One word", "A deadline"], 1, "Structured."),
    q(A, "Which is a well-written risk?", ["Vendor", "Because the vendor API is in beta, it may change before launch, causing rework", "API issues", "Risky stuff"], 1, "Cause-event-effect."),
    q(A, "Risk identification techniques include?", ["Only guessing", "Brainstorming, checklists, assumption analysis, SWOT, interviews", "Coding", "Deploying"], 1, "Techniques."),
    q(A, "Assumption analysis helps by?", ["Nothing", "Turning shaky assumptions into identified risks", "Removing risks", "Writing code"], 1, "Assumptions → risks."),
    q(A, "Who should help identify risks?", ["The TPM alone", "The team and stakeholders", "Only executives", "Vendors only"], 1, "Many perspectives."),
    q(A, "Lessons-learned from past projects help?", ["Nothing", "Spot recurring risks early", "Increase scope", "Delay work"], 1, "History."),
    q(A, "Risk categories include?", ["Colours", "Technical, organisational, external and project management", "Only technical", "Only budget"], 1, "RBS."),
    q(A, "A key engineer might leave. Category?", ["Technical", "Organisational/resource", "External", "Legal"], 1, "People risk."),
    q(A, "A new regulation may take effect mid-project. Category?", ["Technical", "External", "Resource", "Quality"], 1, "Outside forces."),
    q(A, "When should risk identification happen?", ["Only at kickoff", "Throughout the project", "Only at the end", "Never"], 1, "Continuous."),
    q(A, "Dependencies on other teams are a common source of?", ["Opportunities only", "Risk", "Budget", "Nothing"], 1, "External reliance."),
    q(B, "Qualitative risk score?", ["Cost + time", "Likelihood × impact", "Impact − likelihood", "Number of people"], 1, "Rating."),
    q(B, "What does a probability-impact matrix show?", ["Budgets", "Risks plotted by likelihood and impact", "Salaries", "Schedules"], 1, "Heat map."),
    q(B, "Expected Monetary Value formula?", ["Impact − probability", "Probability × impact", "Impact / probability", "Probability + impact"], 1, "EMV."),
    q(B, "20% chance of a $100k loss. EMV?", ["$100k", "$20k", "$80k", "$5k"], 1, "0.2 × 100k."),
    q(B, "50% chance of a $40k delay cost. EMV?", ["$40k", "$20k", "$10k", "$80k"], 1, "0.5 × 40k."),
    q(B, "Monte Carlo simulation is used for?", ["Writing code", "Modelling the range of possible schedule/cost outcomes", "Hiring", "Testing"], 1, "Quantitative."),
    q(B, "Qualitative vs quantitative risk analysis?", ["Same", "Qualitative ranks with scales; quantitative uses numbers/probabilities", "Quantitative is easier", "Qualitative uses money"], 1, "Difference."),
    q(B, "Low-score risks should be?", ["Deleted", "Kept on a watch list", "Escalated", "Ignored forever"], 1, "Monitor."),
    q(B, "EMV helps size?", ["Team", "Contingency reserve", "Office", "Scope"], 1, "Budget reserve."),
    q(B, "Risk appetite means?", ["Hunger", "How much risk the organisation is willing to accept", "Risk count", "Budget"], 1, "Tolerance."),
    q(C, "Changing the plan to eliminate a risk is?", ["Mitigate", "Avoid", "Transfer", "Accept"], 1, "Remove the cause."),
    q(C, "Reducing likelihood or impact is?", ["Avoid", "Mitigate", "Accept", "Transfer"], 1, "Reduce."),
    q(C, "Buying insurance or using a fixed-price contract is?", ["Avoid", "Transfer", "Mitigate", "Accept"], 1, "Shift impact."),
    q(C, "Acknowledging a risk and setting aside contingency is?", ["Passive acceptance", "Active acceptance", "Transfer", "Avoid"], 1, "Reserve."),
    q(C, "Doing nothing but acknowledging a risk is?", ["Active acceptance", "Passive acceptance", "Mitigation", "Avoidance"], 1, "Deal with it if it happens."),
    q(C, "A risk outside the project's authority should be?", ["Ignored", "Escalated", "Transferred", "Accepted"], 1, "Escalate."),
    q(C, "Switching from a beta library to a proven one is?", ["Mitigate", "Avoid", "Transfer", "Accept"], 1, "Eliminates the risk."),
    q(C, "Building a mock of a vendor API to keep working if it's late is?", ["Avoid", "Mitigate", "Transfer", "Escalate"], 1, "Reduce impact."),
    q(C, "Strategies for opportunities?", ["Avoid, transfer", "Exploit, enhance, share, accept", "Mitigate only", "None"], 1, "Positive risks."),
    q(C, "A contingency plan is?", ["Main plan", "What to do if the risk occurs", "A budget", "A schedule"], 1, "Plan B."),
    q(C, "A trigger is?", ["A gun part", "A signal that a risk is occurring or about to", "A milestone", "A reserve"], 1, "Warning sign."),
    q(C, "A fallback plan is used when?", ["Always", "The contingency plan doesn't work", "Before risks", "Never"], 1, "Plan C."),
    q(C, "Transferring risk usually?", ["Eliminates it", "Shifts impact to a third party, often at a cost", "Ignores it", "Doubles it"], 1, "Still exists."),
    q(D, "What does a risk register contain?", ["Salaries", "ID, description, owner, likelihood, impact, response, trigger, status", "Code", "Schedules"], 1, "Tracking."),
    q(D, "Every risk should have?", ["A colour", "An owner", "A budget", "A sprint"], 1, "Accountability."),
    q(D, "How often should risks be reviewed?", ["Once", "Regularly, e.g. weekly", "Never", "At the end"], 1, "Cadence."),
    q(D, "A risk that has occurred becomes?", ["A milestone", "An issue", "An opportunity", "A requirement"], 1, "Now happening."),
    q(D, "Residual risk is?", ["Eliminated risk", "Risk remaining after the response", "New risk", "Zero"], 1, "Leftover."),
    q(D, "Secondary risks are?", ["Minor risks", "Risks created by implementing a response", "Old risks", "Issues"], 1, "Side effects."),
    q(D, "Risks that have passed should be?", ["Kept active forever", "Closed/retired", "Escalated", "Doubled"], 1, "Clean register."),
    q(D, "Top risks should be reported to stakeholders with?", ["Nothing", "Trend, response and any asks", "Blame", "Only scores"], 1, "Actionable."),
    q(D, "Risk vs issue?", ["Same", "Risk may happen; issue is happening", "Issue is future", "Risk is past"], 1, "Timing."),
    q(D, "Risk burndown charts show?", ["Bugs", "Total risk exposure decreasing over time", "Velocity", "Budget"], 1, "Exposure."),
    q(D, "Why share risks openly instead of hiding them?", ["Required", "Early visibility enables help and decisions", "To scare", "No reason"], 1, "Transparency."),
    q(D, "Risk audits check?", ["Code", "Whether risk processes and responses are effective", "Salaries", "Sprints"], 1, "Process review."),
    q(B, "Impact 5, likelihood 2 vs impact 2, likelihood 5. Same score?", ["No", "Yes — 10 each, but context may favour addressing the high-impact one", "Different", "Neither matters"], 1, "Equal score."),
    q(C, "Adding redundancy (e.g. a second region) is?", ["Avoid", "Mitigate", "Accept", "Transfer"], 1, "Reduce impact."),
    q(A, "SWOT's threats correspond to?", ["Internal weaknesses", "External risks", "Strengths", "Opportunities"], 1, "External negatives."),
  ],
};
